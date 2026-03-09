# Sample Checkout Product

A non-custodial, open-source checkout page for stablecoin donations. Based on [Buy Me a Bagel](https://github.com/allscale-io/buy_me_a_bagel).

## Features

- Preset and custom donation amounts
- Light and dark themes
- Message support for supporters
- Status polling for payment confirmation
- Rate-limited serverless API endpoints
- Mobile responsive design
- No runtime dependencies

## Setup

1. Clone the repo
2. Edit `config.js` with your name, bio, presets, and socials
3. Deploy to Vercel

## Payment Integration

The API endpoints in `api/checkout.js` and `api/status.js` are currently stubbed out. To enable real payments, integrate with a payment provider like [Allscale](https://allscale.io).

## Project Structure

```
├── index.html          # The donation page
├── config.js           # Your name, bio, presets, theme
├── app.js              # Frontend logic (checkout flow, status polling)
├── assets/style.css    # Styling (light + dark theme)
├── api/
│   ├── checkout.js     # Serverless function: creates checkout intent (stub)
│   └── status.js       # Serverless function: polls payment status (stub)
├── badge/badge.svg     # Embeddable badge
├── .env.example        # Template for environment variables
├── vercel.json         # Vercel routing config
└── package.json        # Project metadata
```

## License

MIT
