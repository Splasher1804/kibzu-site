# kibzu.eu

Site-ul de prezentare Kibzu. Tot ce e în `site/` ajunge pe https://kibzu.eu în cel mult 5 minute după ce e urcat pe ramura `main`.

- Serverul copiază fișierele peste cele existente. Nu șterge nimic: un fișier scos de aici se șterge și de pe server, din cPanel.
- Modificările făcute direct în cPanel se pierd la următoarea copiere. Se lucrează doar aici.
- `.htaccess` stă doar pe server și nu se adaugă aici: are setările găzduirii și redirecționarea `/masa`.
- Nu se scot: `googlee64a4e1be710a1a8.html` (verificarea Google), `.well-known/assetlinks.json` (linkurile care deschid aplicația Android), `confidentialitate.html` și `stergere-cont.html` (cerute de magazine).
- Depozitul e public. Fără parole, chei sau date personale.
