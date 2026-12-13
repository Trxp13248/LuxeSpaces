# LuxeSpaces Studio

LuxeSpaces is a public interior architecture portfolio built with React and Vite. A Node server handles consultation requests and private floorplan uploads. All portfolio images are included in public/images.

## Run locally

Use Node.js 24 LTS and npm. From this directory run:

```sh
npm ci
npm run dev
```

## Deploy

Deploy this directory as a single Node.js 24 web service. Build with `npm ci --include=dev && npm run build` and start with `npm start`. The launch ZIP also includes the verified build. To use it directly, extract it, run `npm ci --omit=dev` and then `npm start`.

Set `NODE_ENV=production`. Mount a private persistent volume outside the application, set `STUDIO_DATA_DIR` to its absolute path, and enable volume backups and a disk quota at the host. Configure `RESEND_API_KEY`, `STUDIO_EMAIL_FROM` and `STUDIO_EMAIL_TO` in the host's runtime settings using the values described below. The server checks the build, required settings and storage write access before listening on the host's `PORT` (default 3000). Use `/healthz` for its startup check.

The production server permits six enquiry attempts, six uploads and thirty Aura requests per client address per ten minutes. Uploads are limited to 15 MiB each. Behind a reverse proxy, set `TRUSTED_PROXY_IPS` to the host's trusted proxy addresses or CIDRs so visitors receive individual limits. Use one application instance with this disk-backed setup.

At cutover, attach `luxespaces.ae` to the service, apply the host's website DNS records and enable HTTPS. Preserve the domain's existing mail and Resend DNS records. Submit one enquiry through the public HTTPS URL and confirm both inboxes against the on-screen reference. Verify a private floorplan survives a service restart.

## Studio records

The default storage location is the server account’s home directory under `.luxespaces`. Set `STUDIO_DATA_DIR` to an absolute private volume path outside the source and public directories to change it. Back up this directory. Each consultation produces a JSON record, and each floorplan produces a file named with the reference shown to the visitor. Only a server operator needs filesystem access to retrieve records. No cloud credentials are required.

To enable both the studio notification and the personalised customer receipt, set `RESEND_API_KEY`, `STUDIO_EMAIL_FROM` (a verified sender), and `STUDIO_EMAIL_TO` in the server environment or in a private `.env` file. A failed email leaves the saved inquiry available. Earlier hosted records must be exported separately from the original services.

## Local account setup

In Resend, add the sending domain `mail.luxespaces.ae`. At your DNS provider, add the exact records listed by Resend for sending and verify the domain in Resend. Keep your existing website and incoming mailbox records in place. Create a sending-only key for the verified domain and enter it as `RESEND_API_KEY` in the private `.env`. Use `STUDIO_EMAIL_FROM="LuxeSpaces Studio <concierge@mail.luxespaces.ae>"` and `STUDIO_EMAIL_TO=contact@luxespaces.ae`.

For model-backed Aura replies, enter an OpenAI project key with Responses API access and available API credit as `OPENAI_API_KEY`. The default model is `gpt-4.1-mini`. Override it with `OPENAI_MODEL` if needed. Restart the local server after changing keys. Aura uses recent chat text for follow-up questions. Floorplan files and attachment messages stay local. The built-in studio guide handles chat when the model is unavailable.

For a live check, submit a consultation with a customer email address you control. Match the same reference in the studio inbox, customer inbox and saved JSON. Upload a sample floorplan through Aura and match its FP reference to the private file on disk.

## Hero photography

The landing-page slideshow shows design inspiration. The photographs are distributed under the [Unsplash License](https://unsplash.com/license).

- [Poolside at dusk by Michael Brown](https://unsplash.com/photos/modern-luxury-home-with-swimming-pools-at-dusk-q6eSeT3euLU)
- [Living with the landscape by Caroline Badran](https://unsplash.com/photos/modern-living-room-with-large-windows-overlooking-nature-aDtv0uDomA0)
- [Interiors above the city by Sophie Peng](https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-large-window-HaP28Y3ZGSg)

