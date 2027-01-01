# CappyPlagiat – wspólne fragmenty w pracach uczniów

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyPlagiat na CappySoft.pl](https://cappysoft.pl/2027/01/01/cappyplagiat/)

**Aplikacja: https://app.cappysoft.pl/CappyPlagiat/**

Narzędzie dla nauczyciela. Dodajesz prace całej klasy, a program znajduje wspólne fragmenty i pokazuje je obok siebie. Działa na dokumentach, kodzie i całych projektach w ZIP.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Prace nie opuszczają komputera. Aplikacja działa po polsku i po angielsku.

## Co potrafi

- **Porównuje każdą pracę z każdą**, a na życzenie także z archiwum z poprzednich lat.
- **Dokumenty:** DOCX, PDF, ODT, RTF, PPTX, ODP, XLSX, ODS, TXT, MD, CSV. Znajduje też przeredagowane zdania.
- **Kod:** ponad 30 języków i projekty, np. Android, WPF, Windows Forms, Unity, Godot, strony WWW. Zmiana nazw zmiennych i układu kodu nie ukrywa podobieństwa.
- **Dowody:** te same komentarze, napisy, rzadkie nazwy, identyczne pliki i obrazy, autor pliku.
- **Odejmuje wspólny materiał:** szablon zadania i to, co ma większość klasy.
- **Ocena i notatka** nauczyciela przy każdej parze, raport PDF, HTML, CSV i JSON, na życzenie z kodami zamiast nazwisk.
- **Kopia zapasowa** w jednym pliku `.cappyworkspace`, na życzenie z hasłem.

## Czego nie robi

- Nie wydaje wyroków. Pokazuje wspólne fragmenty, a ocena należy do nauczyciela.
- Nie szuka w internecie, nie czyta skanów i nie rozpoznaje tekstów napisanych przez AI.
- Nie porównuje kodu między różnymi językami ani historii Git.
- Nigdy nie uruchamia prac uczniów.

Jak powstaje wynik i gdzie się myli: [METODA.md](METODA.md). Dostępność: [DOSTEPNOSC.md](DOSTEPNOSC.md).

## Dane

Nie ma serwera ani konta. Domyślnie prace są tylko w otwartej aplikacji i znikają po jej zamknięciu. Możesz zapisać je do pliku albo na ekranie „Dane” włączyć zapamiętywanie na tym komputerze (w folderze przeglądarki). Szczegóły dla dyrektora lub inspektora danych: [Prywatność](https://app.cappysoft.pl/CappyPlagiat/#prywatnosc).

## Testy

    node tools/test.js
    node tools/przegladarka.js

Drugi wymaga Chrome. Plik `js/silnik/pdf-modul.js` składa `tools/zloz-pdf.js` z kodu [CappyPDF](https://github.com/thecappiestsoft/CappyPDF).

Licencja MIT. © 2027 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyPlagiat/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop). Aby wydać nową wersję, podnieś numer `version` w `desktop/package.json` na gałęzi `main`: paczki, tag i wydanie powstaną same.
