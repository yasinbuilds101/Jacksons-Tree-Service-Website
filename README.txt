JACKSON'S TREE SERVICE, LLC — WEBSITE
Ready-to-deploy static website (no build step required)
========================================================

WHAT'S INSIDE
  index.html          The complete one-page website
  404.html            Friendly not-found page (used by most hosts)
  css/styles.css      All styling (design system: "growth rings" motif)
  js/main.js          Navigation, hero crossfade, ring counter, FAQ, estimate form
  assets/img/         Optimized photos + the ORIGINAL company logo
                      (logo-jacksons-tree-service.png is the untouched original file)
  assets/fonts/       Bricolage Grotesque (SIL Open Font License — OFL.txt included)
  favicon, site.webmanifest, robots.txt, sitemap.xml

DEPLOY IN 4 STEPS
  1. Unzip this folder.
  2. Upload EVERYTHING inside it (the files, not the folder itself) to your
     web root — "public_html" on cPanel, or drag the folder into
     Netlify / Cloudflare Pages / GitHub Pages.
  3. Point your domain (www.jacksonstreeandstump.com) at the host as usual.
  4. Open the site. Done — there is no build or database step.

NOTE ON LOCAL PREVIEW: web fonts are blocked by browsers when you open
index.html by double-clicking it (file:// restriction). Preview with a local
server instead (e.g. "npx serve" or "python3 -m http.server") — or just
upload; every real host serves over HTTP where fonts work perfectly.

QUICK EDITS (open index.html in any text editor)
  - Phone numbers: search for "(919) 230-2790" and "(919) 832-5212".
    Keep the href="tel:+19192302790" format (digits only after tel:+).
  - Address / hours: the contact section and the footer.
  - The estimate form does NOT send email by itself (no backend needed).
    It builds the visitor's request and shows it with a tap-to-call button.
    To receive it by email instead, sign up at formspree.io (free) and
    replace the form handling in js/main.js, or ask a developer to wire
    your host's form endpoint (Netlify Forms works out of the box if you
    add the attribute  netlify  to the <form> tag).

CREDITS
  - Photography: the company's own truck, crane and job-site photos
    (from the previous jacksonstreeandstump.com site).
  - Reviews: real Google reviews by Wallace Campbell and Karen Moorefield,
    plus the 4.8 / 78-review average from the company's listing data.
  - Font: Bricolage Grotesque by Mathieu Triay, SIL Open Font License 1.1.

(c) 2026 Jackson's Tree Service, LLC — Raleigh, NC
