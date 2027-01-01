# Jak CappyPlagiat porównuje prace

Procent mówi, jaka część jednej pracy ma odpowiednik w drugiej. **To nie jest prawdopodobieństwo ściągania.** Podobieństwo może wynikać z tego samego zadania, źródła albo wspólnej nauki.

## Kroki

1. **Odczyt.** Z dokumentu zostaje tekst, z projektu kod. Pliki wygenerowane i foldery bibliotek (np. `bin`, `obj`, `node_modules`) są pomijane.
2. **Podział.** Tekst dzieli się na słowa bez rozróżniania wielkich i małych liter. Kod dzieli się na symbole, a nazwy zadeklarowane w projekcie są zastępowane jednym znakiem. Dlatego zmiana nazw niczego nie ukrywa.
3. **Odejmowanie.** Pomijana jest bibliografia, materiały nauczyciela i fragmenty, które ma co najmniej 60% prac (od 5 prac, nie mniej niż 4 prace). Cytaty można pominąć w ustawieniach.
4. **Szukanie.** Program znajduje najdłuższe wspólne ciągi. Każde miejsce liczy się tylko raz.
5. **Przeredagowane zdania.** W tekstach porównywane są rdzenie słów, także w zmienionej kolejności.
6. **Dowody.** Osobno wypisywane są wspólne komentarze, napisy, rzadkie nazwy, pliki, obrazy i autorzy. Nie zmieniają procentu.

Najkrótszy wspólny ciąg:

| Czułość | Tekst | Kod |
|---|---|---|
| Niska | 9 słów | 20 symboli |
| Zwykła | 6 słów | 14 symboli |
| Wysoka | 4 słowa | 10 symboli |

## Podpowiedzi

| Podpowiedź | Tekst | Kod |
|---|---|---|
| Zacznij od tej pary | od 30% | od 60% |
| Warto zajrzeć | od 10% | od 35% |
| Niewiele wspólnego | mniej | mniej |

Mocne dowody mogą podnieść podpowiedź. Progi dobraliśmy na małym zbiorze, więc traktuj je jako kolejność czytania, a nie granicę.

Przy ponad 300 parach program najpierw odrzuca te bez wspólnych fragmentów. Można to wyłączyć opcją „Sprawdź dokładnie każdą parę”.

## Sprawdzenie

Test `node tools/test.js` zawiera mały, sztuczny zbiór programów w C#: 20 par kopii i 180 par niezależnych. Program wykrył wszystkie kopie i nie wskazał żadnej niezależnej pary. Na prawdziwych pracach wyniki będą gorsze, zwłaszcza w krótkich zadaniach, które wszyscy rozwiązują podobnie.

## Gdzie się myli

- Krótkie programy i proste zadania są podobne bez ściągania.
- Kod nie jest analizowany jak w kompilatorze. Duża przebudowa programu może ukryć podobieństwo.
- Tłumaczenia, skany i kod przepisany na inny język nie są wykrywane.
- Tekst mocno przepisany własnymi słowami może zostać pominięty.
