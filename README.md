# LuxeSpaces Studio

LuxeSpaces is a Dubai interior design studio. I built the site to show our work and give clients a straightforward way to start a project. They can browse selected commissions, compare a room before and after its fit-out, get an idea of project costs, and request a consultation.

Aura, the studio’s chat assistant, answers project questions and accepts floorplans for studio review. The enquiry form sends a confirmation to the client and a copy of the details to the studio when email is configured.

[Visit luxespaces.ae](https://luxespaces.ae/)

## Run locally

Use Node.js 24 and npm. From the project folder, run:

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. The frontend uses React, Vite and Tailwind CSS. The backend uses Node.js and Express.

## Optional local settings

Add these to a private `.env` file as needed. Keep API keys out of Git.

| Setting | Purpose |
| --- | --- |
| `RESEND_API_KEY`, `STUDIO_EMAIL_FROM`, `STUDIO_EMAIL_TO` | Enable enquiry emails. Use a verified Resend sender and a studio inbox you can check. |
| `OPENAI_API_KEY` | Enables AI replies in Aura. Aura uses the built-in studio guide when AI replies are unavailable. |
| `STUDIO_DATA_DIR` | Sets a private directory for enquiry records and uploaded floorplans. The default is `.luxespaces` in your home directory. |

## Photography

- [Interiors above the city by Sophie Peng](https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-large-window-HaP28Y3ZGSg)
- [Living with the landscape by Caroline Badran](https://unsplash.com/photos/modern-living-room-with-large-windows-overlooking-nature-aDtv0uDomA0)
- [A lounge above the skyline by Faheem Ahamad](https://www.pexels.com/photo/40756962/)
- [Poolside at dusk by Michael Brown](https://unsplash.com/photos/modern-luxury-home-with-swimming-pools-at-dusk-q6eSeT3euLU)
