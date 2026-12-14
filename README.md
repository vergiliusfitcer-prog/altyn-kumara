# Altyn Kumara — multilingual restaurant site engine

`python3 engine/build.py [tenant]` builds `dist/<lang>/*.html` (RU, EN, ZH, KY, KO, DE, TR) with hreflang, canonical, sitemap.xml, robots.txt.
New restaurant = new folder in `tenants/<slug>/` (tenant.json + i18n/*.json).
TODO: real photos, prices, native review of ZH/KY/KO/DE/TR, confirm phone.
