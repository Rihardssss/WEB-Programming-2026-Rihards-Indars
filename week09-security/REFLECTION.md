# Individuālā refleksija

## 1. Viena rinda koda

Kad izmantoju {project.description}, teksts tika parādīts kā parasts teksts. Bet ar dangerouslySetInnerHTML pārlūks sāka uztvert tekstu kā HTML kodu. Tāpēc varēja notikt XSS uzbrukums. Uzbrukums palika arī pēc lapas pārlādes, jo bīstamais teksts bija saglabāts datos. Script tags nenostrādāja, jo pārlūks tos neizpildīja šādā veidā, bet img onerror nostrādāja, jo tas izmantoja attēla kļūdu. Tas parāda, ka nepietiek izdzēst tikai script tagus.

## 2. Divas aizsardzības līnijas

Ar renderRichText vien nepietiek, tāpēc vajag arī CSP. Tā ir vēl viena aizsardzība, kas neļauj pārlūkam palaist nedrošu kodu. 4.2. sadaļā redzēju, ka ar nepareizu CSP dažas lietas varēja tikt bloķētas vai arī nedrošs kods vēl darbojās. Preview režīmā to var pārbaudīt tuvāk tam, kā lapa strādās īstajā vidē.

## 3. Svešs kods tavā lapā

npm audit atrada dažas drošības problēmas izmantotajās pakotnēs. Ne visas problēmas nonāk lietotāja pārlūkā, jo dažas ir tikai izstrādes rīkos. To var pārbaudīt ar npm audit un apskatot, kuras pakotnes tiek izmantotas projektā.

## 4. Tavs lēmums

Es pieteikšanās tokenu glabātu drošā HttpOnly cookie. Tas ir labāk nekā localStorage, jo JavaScript nevar vienkārši nolasīt šo tokenu. Tomēr joprojām bīstams ir CSRF uzbrukums. Pret to var aizsargāties ar SameSite iestatījumu un CSRF pārbaudēm.
