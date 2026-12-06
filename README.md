# 🎓 MY IT ACADEMY

8 aylıq IT oqıw platforması (Karakalpak tilinde): IT tiykarları, Python, Web, Database, Cybersecurity, AI hám final proyekt.
*8-month IT learning platform in Karakalpak: fundamentals, Python, web, databases, cybersecurity, AI, final project.*

## Imkaniyatlar
- 8 ay, 52 tema: túsindirme, mısal, kod, test, tapsırma
- Audio túsindiriw (browser Text-to-Speech)
- Python kodın saytta isletiw
- Dashboard: progress, test nátiyjesi, oqıw waqtı
- Dark mode, telefonǵa beyimlesken
- Ixtiyariy login hám progress saqlaw (Supabase)

## Iske qosıw
Ápiwayı statik sayt, build kerek emes. `index.html` di brauzerde ash yamasa lokal serverde iske qos:

    python3 -m http.server 8000

## GitHub Pages arqalı baskalarǵa kórsetiw (biypul)
1. Repository → **Settings → Pages**
2. Source: **Deploy from a branch**, Branch: `main`, folder: `/ (root)`
3. Save. 1–2 minuttan soń sayt: `https://<username>.github.io/<repo>/`

## Login (Supabase) sazlaw
1. supabase.com'da project jarat, SQL Editor'de `supabase.sql` di Run et
2. `supabase-config.js` ishindegi `url` hám `publishableKey` mánislerine Project URL hám **publishable/anon public** key di jaz
3. `service_role` yamasa `secret` key di hesh qashan repository'ge qoyma

## Licenziya
MIT — `LICENSE` faylına qara.
# My-IT-Academy

## Jańa login hám registration betleri
- `login.html` — akkauntqa kiriw.
- `registration.html` — jańa akkaunt jaratıw.
- `auth.js` — eki bettiń Supabase autentifikatsiyası.
- `supabase-config.js` — Project URL hám publishable/anon key.
- `supabase.sql` — progress kestesi hám RLS qaǵıydaları (kerek bolsa SQL Editor'de islet).

Tolıq sazlaw boyınsha qollanba: `AUTH_SETUP_RU.md`.
