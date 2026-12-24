# Customer Feedback Form

The public app displays a customer feedback form and sends each submission to the
configured Google Apps Script web app, which can record responses in Google Sheets.
The app does not expose the QR-code generator or response dashboard to customers and
does not store submitted feedback in their browser.

The Apps Script URL is configured in `src/services/googleSheets.ts`. The web app
must be deployed with access enabled for the intended customers and accept a
JSON-encoded feedback entry in the POST request body.

Use `npm run dev` to run the app locally and `npm run build` to create the production
build.

## Private response dashboard

The admin dashboard is a separate Google Apps Script web app so responses are not
exposed by the public customer form. Replace the existing Apps Script `Code.gs` with
`apps-script/Code.gs` and create an HTML file named `Admin` from
`apps-script/Admin.html` in the project that owns the `Responses` sheet. In
**Project Settings → Script Properties**, set:

- `SPREADSHEET_ID` to the response spreadsheet ID
- `SHEET_NAME` to `Responses` (or the tab name you use)
- `ADMIN_EMAILS` to a comma-separated list of authorized Google account email addresses

Deploy a **new** web app deployment. Set **Execute as** to **User accessing the web
app** and **Who has access** to **Anyone with Google account**. Share the spreadsheet
with each dashboard admin as a viewer; each admin must authorize the script when
prompted. Keep the existing customer form deployment unchanged. The new deployment
URL is the private dashboard URL to bookmark; do not put it in the customer QR code.
