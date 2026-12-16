# Transport Accounting – Route, Country VAT & Invoice Calculator

Transport Accounting is a Joomla 6 site module for taxi and passenger transfer invoicing. It calculates route distance, estimates the split between the country of origin and foreign countries, prepares invoice text, and exports invoice data for PDF and accounting programs such as Minimax through XML workflows.

## Version 2.1.3 — Keep entered country km

The country VAT split has a new, unchecked-by-default **Keep entered country km** checkbox. When checked, recalculating keeps each country's km exactly as entered instead of adjusting the remaining km to the route total, and the total route becomes the sum of the country km.

Install [the combined 2.1.3 package](downloads/pkg_transport_accounting_v2.1.3.zip) over an existing Transport Accounting 2.x installation. Package/module/component are 2.1.3; the unchanged update-key plugin is 2.0.0. See [release notes](VERSION_SUMMARY.md) and [HTML documentation](transport-accounting/documentation.html). PHP syntax checks and JavaScript tests pass. Live Joomla verification remains pending.

## Version 2.1.2 — Security fix for frontend data access

Frontend AJAX requests now require a logged-in Joomla user whose access levels include a published site Transport Accounting module, in addition to a valid session token. In 2.1.1 and earlier, guests could read, change and delete customers, invoices and draft lines through `com_ajax`. All 2.x installations should update. Staff who already see the module keep working without configuration changes; keep every module instance restricted to staff access levels.

Install [the combined 2.1.2 package](downloads/pkg_transport_accounting_v2.1.2.zip) over an existing Transport Accounting 2.x installation. Package/module/component are 2.1.2; the unchanged update-key plugin is 2.0.0. See [release notes](VERSION_SUMMARY.md) and [HTML documentation](transport-accounting/documentation.html). PHP syntax checks, a stubbed authorization test and JavaScript tests pass. Live Joomla verification remains pending.

## Version 2.1.1 — Automatic customer codes

New customers receive the next available `TUV000001`, `TUV000002`, etc. from the application database. Saving checks the sequence again and retries a concurrent code collision. Entering a VAT ID replaces the automatic code with its digits; manually edited and loaded customer codes retain their existing behavior. The saved code is reflected in the form, invoice and draft data. Codes held only in Minimax must be checked separately.

Removed the attribution line beneath the map; source and license credits remain in the boundary assets and [third-party notices](THIRD_PARTY_NOTICES.md).

Install [the combined 2.1.1 package](downloads/pkg_transport_accounting_v2.1.1.zip) over an existing Transport Accounting 2.x installation. Package/module/component are 2.1.1; the unchanged update-key plugin is 2.0.0. See [release notes](VERSION_SUMMARY.md) and [HTML documentation](transport-accounting/documentation.html). JavaScript tests and package integrity checks pass. PHP runtime and live Joomla/Minimax verification remain pending.

## Version 2.1.0 — Advances, XML exports and Slovenia boundaries

Record received advances in administrator with configurable DDV (default 9.5%) and separate advance, VAT liability and VAT clearing accounts. Each invoice offers `AV XML 1`, `AV XML 2`, etc. for its advances and **Zaključni XML / Final XML** for the remaining invoice accounting. Without advances, **Invoice XML** exports the full invoice. Final export is available before the service date; bank receipts are matched separately in Minimax.

Advance XML names are unified as `TA-26-0007-AV-1.xml`. The frontend and administrator share the exporter, with versioned assets to refresh browser caches. The large bottom XML button is removed. Fast mode and its fallback now use the official GURS Slovenia boundary, including polygon holes and attribution.

Install [the combined 2.1.0 package](downloads/pkg_transport_accounting_v2.1.0.zip) over Transport Accounting 2.0.0. The installer adds saved advance settings to payment records; existing payments remain ordinary payments. See [Minimax setup](docs/MINIMAX_ADVANCES.md), [HTML documentation](transport-accounting/documentation.html), and [release notes](VERSION_SUMMARY.md). Package/module/component are 2.1.0; the unchanged update-key plugin is 2.0.0. Automated tests and XML schema validation pass; live Joomla/Minimax verification is still required.

## Version 2.0.0 — Transport Accounting rename

**Transport Accounting** is the new name for **Route Calculation Help for Accounting**. The new commercial name describes the extension's three principal functions more clearly: route and distance calculation, country-based VAT calculation, and invoice/accounting preparation.

The calculator's functionality remains unchanged, but version 2.0.0 also adopts the new name in every Joomla identifier: `pkg_transport_accounting`, `mod_transport_accounting`, `com_transport_accounting`, and `plg_installer_transportaccountingupdatekey`. Joomla therefore treats 2.0.0 as a new extension rather than an in-place update of the former identifiers.

Existing customers, invoices, drafts, payments, module instances, and global settings can be migrated manually to the new database tables and extension records. Back up the Joomla database and verify the copied records before uninstalling the former extension. Newly generated invoice numbers use `TA-YY-NNNN`, while migrated historical invoice numbers should remain unchanged.

See [VERSION_SUMMARY.md](VERSION_SUMMARY.md) for the complete 2.0.0 change summary and earlier release history.

## Features

- Google Maps route calculation with pickup, drop-off, extra stops, and return trip support
- Country-of-origin / foreign-country kilometer split
- Gross price, net price, VAT, and taxable base calculation
- Saved customer details and reusable invoice history in Joomla database tables
- New customers receive sequential codes (`TUV000001`, `TUV000002`, …), checked against saved application customers again on save. Entering a VAT ID replaces the automatic code with its digits; manually edited and loaded customer codes retain their existing behavior. Codes held only in Minimax must be checked separately.
- PDF invoice generation
- Minimax XML export
- Separate administrator component for paginated invoice and pro forma management
- Invoice payment tracking with unpaid, partially paid, and paid statuses
- Unicode payment-confirmation PDFs with payment history and remaining balance
- Minimax avans exports with configurable DDV (default 9.5%) and final invoices that deduct advances and their DDV; see [setup and workflow](docs/MINIMAX_ADVANCES.md)
- Configurable company details, country accounts, and a separate additional-cost revenue account
- Global Minimax country accounts with optional per-Joomla-module overrides merged by ISO country code
- Selectable invoice issue date and configurable additional-cost treatment
- English and Slovenian Joomla language files

## Demo

Demo: https://builder.topoweryou.com/routecalculationhelp/

## Requirements

- Joomla 6
- PHP version supported by Joomla 6
- MySQL or MariaDB supported by Joomla 6
- Google Maps JavaScript API key
- Google Maps APIs enabled for the key:
  - Maps JavaScript API
  - Routes API
  - Places API
  - Geocoding API, if using Google reverse geocoding split mode

## Updates

Subscribers receive extension updates through the Joomla updater. A subscriber
download key is required for private update downloads.

After purchase, enter your subscriber key with the suite's other shared settings:

```text
Components -> Transport Accounting -> Options -> Subscriber update key
```

The field is directly below **Google Maps API key**. The bundled installer
helper reads this shared option and appends it to protected combined-suite
downloads. Keep the helper plugin enabled; it has no separate key field.

The public Joomla update feed is:

```text
https://shop.topoweryou.com/files/updatesxml/transport-accounting-package.xml
```

Release ZIPs are stored outside the public web root under the VirtueMart Safe
Path at `vmfiles/salefiles/routecalculationhelp` and are served only through the
protected VirtueMart Update Key Manager download endpoint.

## Default Configuration

The included configuration is currently ready for Slovenia, Italy, Croatia, Austria, Germany, and Hungary, with editable base-country settings, foreign-country settings, VAT rates, PDF notes, and revenue accounts.

Additional countries can be added on demand when you need another border polygon, VAT setup, invoice text, or account mapping.

## Configuration on Demand

On request, we provide configuration adjusted to your needs. Get in touch at: https://topoweryou.com/services

## Installation

For a new installation, install the combined suite ZIP package in Joomla:

1. Go to Joomla Administrator.
2. Open System -> Install -> Extensions.
3. Upload `pkg_transport_accounting_v2.1.3.zip`.
4. Open Content -> Site Modules.
5. Create or open Transport Accounting.
6. Open Components -> Transport Accounting -> Options, then enter the shared settings. Each module can independently choose global or module settings for Google Maps, company/PDF, and countries. Minimax can use only global settings or layer optional module overrides over them.
7. Publish the module in the desired position.

The suite installs the site module, administrator-only document management
component, and update-download helper. Enter the subscriber key in the
component's global Options and keep the helper plugin enabled before using
protected updates. Install and update the suite only through the combined
package so all extensions remain on the same compatible release. Document management is available under Joomla
Administrator → Components → Transport Accounting.

## Source Package

The source code is in:

```text
transport-accounting/
```

The supported installable suite is distributed as:

```text
pkg_transport_accounting_vx.x.x.zip
```

## Release Build

After updating the suite, module, and enclosed extension versions and package
references, run:

```bash
scripts/build-release.sh
```

The script builds and validates all ZIPs, updates the package download URL and
SHA-256 checksum, and makes the advertised suite ZIP trackable by Git. Commit
that generated suite ZIP with the update feed so the server can never advertise
a package that was omitted from deployment.

## Security

Do not commit real Google API keys. Configure the key in the Joomla component Options and restrict it in Google Cloud to your website domain.

## License

GNU General Public License version 2 or later. See `transport-accounting/LICENSE.txt`.

Author: Darko Fatur

Copyright (C) 2026 topoweryou.com
