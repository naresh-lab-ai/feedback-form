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
