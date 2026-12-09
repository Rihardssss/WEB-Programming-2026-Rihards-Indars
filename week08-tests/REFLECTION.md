# Individuālā refleksija

## 1. Tests, kas krīt

Kad nomainīju validate() no < 3 uz < 2, sarkans palika tests, kurā bija pārbaudīts pārāk īss teksts. Tests ar 10 rakstzīmēm palika zaļš. Expected un Received rindas parādīja, ka programma atgrieza citu rezultātu nekā bija gaidīts. Tests ar tieši 3 rakstzīmēm ir svarīgs, jo tas pārbauda robežu un var atrast kļūdu, kuru parasts tests var nepamanīt.

## 2. Ko testi neatrod

Kad izdzēsu await pie userEvent.click, darbība vēl nebija pabeigusies, bet tests jau turpinājās. Lint šo kļūdu neatrada, jo tas nepārbauda visu programmas darbību. Bez if (!result.ok) return kļuva problēmas ar rezultāta pārbaudi. npm test parādīja tipa kļūdu, un npm run build arī parādīja, ka kodā ir problēma. Tas nozīmē, ka labāk palaist abas pārbaudes, nevis tikai vienu.

## 3. Kas padara kodu testējamu

filterProjects ir vieglāk pārbaudīt, jo filtrēšana ir atsevišķā funkcijā. Nav jāpalaiž visa programma, lai redzētu vai tā strādā. daysUntil pieņem today kā parametru, tāpēc var pārbaudīt dažādus datumus. Vēl būtu labi atdalīt datu ielādi no lapas koda, jo to pašlaik būtu grūtāk pārbaudīt.

## 4. Sarkans GitHub

Palaidienā ar break validation on purpose kļūda bija testu pārbaudes solī, un nākamie soļi netika palaisti. GitHub Actions ir noderīgs, jo tas automātiski pārbauda kodu arī tad, kad to ieliek GitHub. Tas palīdz komandai, jo citi cilvēki var pamanīt kļūdas pirms koda pievienošanas galvenajai versijai.
