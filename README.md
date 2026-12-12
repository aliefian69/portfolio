# Aliefian El Islamy: AI systems portfolio

**Live site: https://portofolio.aliefian.tech**

I build AI systems that take over repetitive work in hiring, sales, finance and content. This repository holds the portfolio site: 14 projects with screenshots and how each one runs, plus two demos you can click through.

## Projects

| Project | Type | Main tools |
|---|---|---|
| One click researches a prospect and drafts the email | Client work | React, TypeScript, Supabase, Perplexity API, OpenAI, n8n |
| The ad-spend spreadsheet that fills itself | Client work | n8n, Meta Ads API, Google Sheets API, JavaScript |
| A crypto trading bot with its own control dashboard (Binance demo account) | In-house | Python, Flask, ccxt, pandas |
| A rack of phones operated from one screen | In-house | Python, aiohttp, ADB, scrcpy |
| Human resource operating system | In-house | React, TypeScript, Supabase, GPT-4o Vision, Transformers.js |
| Brief to approved design in one place | In-house | React, TypeScript, Supabase, Google Drive API |
| Digital invitations and QR check-in for a wedding | In-house | Next.js, PostgreSQL, Docker |
| One control room to approve and schedule every video | In-house | Python, ffmpeg, Whisper, Claude |
| Every job applicant scored before HR opens the inbox | Demo build | n8n, LLM, WhatsApp API |
| AI answers the chat and books the appointment | Demo build | React, FastAPI, Supabase, pgvector, Claude, WhatsApp Cloud API |
| Shopee ads audit and control | Demo build | React, Flask, Shopee Open API, Claude, OpenAI |
| Daily entries turn into financial reports | Demo build | React, TypeScript, Supabase, Claude |
| [Overdue loans now chase themselves](https://portofolio.aliefian.tech/demo/simpan-pinjam/) | Demo build | HTML, CSS, JavaScript |
| [Goods credit in one back office](https://portofolio.aliefian.tech/demo/kredit-barang/) | Demo build | HTML, CSS, JavaScript |

## What is in this repository

The site is plain HTML, CSS and JavaScript with no build step.

- `index.html`, `app.js`, `style.css`: the page
- `content.js`, `data.js`, `i18n.js`: project text in English and Indonesian
- `latar.js`: the Art Deco background
- `lemo-deco.js`: drawing engine from Lemo-Opuscar by LemoLab (MIT licence, notice in the file)
- `assets/`: screenshots and AI-made videos and visuals
- `demo/`: the two clickable demos

The source code of the products shown is private. Client names, logos and revenue figures are blurred, and the data in the screenshots and demos is sample data.

## Run it locally

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Contact

- Email: aliefianislami@gmail.com
- LinkedIn: https://www.linkedin.com/in/aliefian-el-islamy/
