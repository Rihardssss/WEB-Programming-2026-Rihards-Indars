# CampusFlow drošības audits

## 1. Audita tabula

| Apdraudējums | Kur CampusFlow | Kas to aptur | Pārbaudīts ar |
|---|---|---|---|
| XSS caur projekta aprakstu | `ProjectDetailsPage.tsx`, `localStorage` | React ekranēšana, `renderRichText`, CSP | `richText.test.tsx`, 3.1. un 4.2. izmēģinājums |
| XSS caur projekta nosaukumu | `ProjectCard.tsx`, `ProjectDetailsPage.tsx` | React ekranēšana (`{project.title}`), CSP | 3.1. izmēģinājums ar `<img onerror>` nosaukumā |
| Svešs skripts no citas vietnes | visa lapa | CSP `script-src 'self'`, `object-src 'none'` | `npm run preview`, Network → Response Headers |
| Datu sūtīšana uz svešu serveri | `api.ts`, `WeatherCard.tsx` | CSP `connect-src 'self' https://api.open-meteo.com` | 4.2. izmēģinājums 2 (izņemts open-meteo → laikapstākļi nestrādā) |
| Lapa ielikta svešā `iframe` (clickjacking) | visa lapa | CSP `frame-ancestors 'none'` | `preview` galvene |
| Ievainojamas atkarības | `node_modules`, `package-lock.json` | `npm audit`, GitHub Actions solis `Audit dependencies` | `npm audit`, 5.2. izmēģinājums ar `lodash@4.17.20` |
| Bojāti dati `localStorage` | `App.tsx`, `useLocalStorage.ts` | type guard `isProjectList` pirms datu izmantošanas | `guards.ts`, ar rokām izmainīts `localStorage` |

## 2. CSP

- `default-src 'self'` — viss, kam nav savas rindas, drīkst nākt tikai no pašas lapas.
- `script-src 'self'` — skripti tikai no pašas lapas faila; iebūvēti skripti un `onerror=` atribūti netiek izpildīti.
- `style-src 'self'` — stili tikai no pašas lapas CSS faila.
- `img-src 'self' data:` — attēli no pašas lapas un `data:` adreses.
- `connect-src 'self' https://api.open-meteo.com` — `fetch` drīkst iet tikai uz pašu lapu un laikapstākļu API.
- `object-src 'none'` — aizliegti `<object>` un `<embed>` (spraudņi).
- `base-uri 'self'` — `<base>` tags nevar pārvirzīt relatīvās saites uz citu vietni.
- `form-action 'self'` — formas drīkst sūtīt tikai uz pašu lapu.
- `frame-ancestors 'none'` — citas lapas nevar ielikt CampusFlow `iframe` iekšā.

## 3. Atkarības

`npm audit` atrada 0 ievainojamību. Ar `lodash@4.17.20` audits rādīja 1 **high** ievainojamību (`lodash <=4.17.23`: command injection, code injection caur `_.template`, ReDoS, prototype pollution). Labots jaunākā versijā, `npm audit fix` to novērš. Pēc `npm uninstall lodash` atkal 0 ievainojamību.

`--audit-level=high` tāpēc, ka `low` un `moderate` atrodas bieži, nereti `devDependencies`, kas lietotāja pārlūkā nenonāk, un tām ne vienmēr ir labojums. Ja CI krīt katru reizi, to sāk ignorēt. **high** un **critical** gan jālabo uzreiz, tāpēc tie aptur palaidienu.

## 4. Tokens un CSRF

**CSRF** — sveša lapa liek lietotāja pārlūkam nosūtīt pieprasījumu uz mūsu vietni, un pārlūks pats pievieno lietotāja sīkfailu. Piemērs: lietotājs ir pieteicies CampusFlow, atver sveša lapu, kurā ir slēpta forma, kas automātiski nosūta `POST /projects/delete` uz CampusFlow. Serveris redz derīgu sīkfailu un izdzēš projektu.

**SameSite=Strict** — sīkfails netiek sūtīts nevienā pieprasījumā, kas nāk no citas vietnes, arī ja lietotājs uzspiež saiti. **SameSite=Lax** — netiek sūtīts citu vietņu `POST`, `iframe` un `fetch` pieprasījumos, bet tiek sūtīts, ja lietotājs atver saiti (parasta `GET` navigācija).

**Mans lēmums:** tokenu glabātu sīkfailā ar `HttpOnly; Secure; SameSite=Lax`. `HttpOnly` dēļ XSS skripts to nevar nolasīt (izmēģinājumā ar `alert(localStorage...)` redzēju, ka no `localStorage` var nolasīt visu). Pret CSRF klāt liktu CSRF tokenu katrai datu mainīšanas darbībai un servera pusē pārbaudītu `Origin` galveni. Datus mainītu tikai ar `POST`/`PUT`/`DELETE`, nekad ar `GET`.
