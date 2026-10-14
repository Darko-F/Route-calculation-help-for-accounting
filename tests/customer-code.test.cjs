const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, '../transport-accounting/media/calculator.html'), 'utf8');
function extract(name) {
  const start = html.search(new RegExp(`(?:async )?function ${name}\\(`));
  assert(start >= 0);
  const end = html.slice(start + 1).search(/\n(?:async )?function \w+\(/);
  return html.slice(start, start + 1 + end);
}
function setup(reply = async () => ({ customer_code: 'TUV000001' })) {
  const fields = Object.fromEntries(['customerCode', 'customerVatId', 'customerName'].map(id => [id, { value: '', dataset: {} }]));
  const calls = [], errors = [];
  const context = vm.createContext({
    activeCustomerId: 0, customerCodeRequest: 0,
    document: { getElementById: id => fields[id] },
    postJoomlaAjax: async (method, payload) => { calls.push(method); return reply(method, payload); },
    showDatabaseStatus: message => errors.push(message),
    setEditableInvoice() {}, setActiveDraftRef() {}, renderDraftLines() {}
  });
  vm.runInContext(['getCustomerPayload', 'buildCustomerCodeFromVatId', 'generateNextCustomerCode',
    'applySavedCustomerCode', 'syncCustomerCodeFromVatId', 'clearCurrentCustomerForm'].map(extract).join('\n'), context);
  return { context, fields, calls, errors };
}
const flush = () => new Promise(resolve => setImmediate(resolve));

test('new customer uses the database suggestion and marks it automatic', async () => {
  const { context: c, fields: f, calls } = setup(async () => ({ customer_code: 'TUV000043' }));
  await c.generateNextCustomerCode();
  assert.equal(f.customerCode.value, 'TUV000043');
  assert.equal(c.getCustomerPayload().customer_code_auto, true);
  assert.deepEqual(calls, ['nextCustomerCode']);
});
test('VAT typing replaces the default and keeps following VAT digits', async () => {
  const { context: c, fields: f } = setup();
  await c.generateNextCustomerCode();
  for (const [vat, code] of [['SI', ''], ['SI1', '1'], ['SI12345678', '12345678'], ['SI1234', '1234']]) {
    f.customerVatId.value = vat;
    c.syncCustomerCodeFromVatId();
    assert.equal(f.customerCode.value, code);
    if (code) assert.equal(c.getCustomerPayload().customer_code_auto, false);
  }
  await flush();
  assert.equal(f.customerCode.value, '1234');
});
test('clearing VAT restores a fresh sequential suggestion for a new customer', async () => {
  const { context: c, fields: f } = setup();
  f.customerVatId.value = 'SI123';
  c.syncCustomerCodeFromVatId();
  f.customerVatId.value = '';
  c.syncCustomerCodeFromVatId();
  await flush();
  assert.equal(f.customerCode.value, 'TUV000001');
  assert.equal(c.getCustomerPayload().customer_code_auto, true);
});
test('manual and loaded customer codes remain protected', async () => {
  const { context: c, fields: f, calls } = setup();
  f.customerCode.value = 'CUSTOM';
  f.customerCode.dataset.manuallyEdited = '1';
  f.customerVatId.value = 'SI12345678';
  c.syncCustomerCodeFromVatId();
  await c.generateNextCustomerCode();
  assert.equal(f.customerCode.value, 'CUSTOM');
  assert.equal(c.getCustomerPayload().customer_code_auto, false);
  assert.equal(calls.length, 0);
});
test('slow suggestion never overwrites VAT input or manual edits', async () => {
  for (const type of ['vat', 'manual', 'loaded']) {
    let resolve;
    const { context: c, fields: f } = setup(() => new Promise(r => { resolve = r; }));
    const pending = c.generateNextCustomerCode();
    if (type === 'vat') {
      f.customerVatId.value = 'SI123'; c.syncCustomerCodeFromVatId();
    } else {
      f.customerCode.value = 'CHOSEN';
      if (type === 'manual') f.customerCode.dataset.manuallyEdited = '1';
      else c.activeCustomerId = 7;
    }
    resolve({ customer_code: 'TUV000001' }); await pending;
    assert.equal(f.customerCode.value, type === 'vat' ? '123' : 'CHOSEN');
  }
});
test('reset requests a new code and stale responses cannot replace it', async () => {
  const replies = [];
  const { context: c, fields: f } = setup(() => new Promise(resolve => replies.push(resolve)));
  const first = c.generateNextCustomerCode();
  c.clearCurrentCustomerForm();
  replies[1]({ customer_code: 'TUV000002' }); await flush();
  replies[0]({ customer_code: 'TUV000001' }); await first;
  assert.equal(f.customerCode.value, 'TUV000002');
});
test('server-assigned code is reflected after saving without requesting a new identity', async () => {
  const { context: c, fields: f, calls } = setup();
  await c.generateNextCustomerCode();
  c.activeCustomerId = 3;
  c.applySavedCustomerCode({ customer_code: 'TUV000002' });
  await c.generateNextCustomerCode();
  assert.equal(f.customerCode.value, 'TUV000002');
  assert.equal(c.getCustomerPayload().customer_code_auto, false);
  assert.equal(calls.length, 1);
});
test('saving before suggestion arrives still requests server allocation', () => {
  const { context: c } = setup();
  assert.equal(c.getCustomerPayload().customer_code_auto, true);
});
