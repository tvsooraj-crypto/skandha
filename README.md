# Skandha Holidays

Travel business website for Skandha Holidays, with WhatsApp enquiries for Kerala and Karnataka destinations and vehicle options.

## Local development

```powershell
npm.cmd run dev
```

Update `business.whatsappNumbers` in `src/data/site.js` with the business numbers in international format before publishing. Destination and vehicle enquiry messages include the selected item.

## Search visibility

`npm run build` creates HTML for the home page, the destinations index, and each destination detail page. It also creates `dist/sitemap.xml`; `public/robots.txt` points crawlers to it. Page titles, descriptions, canonical URLs, social previews, and structured data are defined in `src/data/seo.js`.

The canonical domain is `https://www.skandaholidays.net`. If the domain changes, update it in `src/data/seo.js` and `public/robots.txt`. After deploying, submit `https://www.skandaholidays.net/sitemap.xml` to the site's Search Console property.
