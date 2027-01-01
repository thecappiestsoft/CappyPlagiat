/* CappyPlagiat – przykładowe, zmyślone prace do wypróbowania aplikacji i do testów. © 2027 CappySoft.pl, licencja MIT */
(function (G) {
'use strict';
const eseje = {
pl: [
['Ala – lasy i klimat.txt', `Dlaczego warto chronić lasy

Lasy są jednym z najważniejszych sprzymierzeńców człowieka w walce ze zmianami klimatu. Drzewa pochłaniają dwutlenek węgla i magazynują go w drewnie, liściach oraz glebie. Jeden stary buk potrafi w ciągu roku związać tyle węgla, ile wydziela samochód podczas kilkutygodniowej podróży. Dlatego każda wycinka dużego obszaru oznacza, że w atmosferze zostaje więcej gazów cieplarnianych.

Las to także dom dla tysięcy gatunków. W martwym pniu mieszkają chrząszcze, grzyby i mchy, a w koronach gniazdują ptaki. Kiedy znika las, zwierzęta tracą nie tylko schronienie, ale również pożywienie. Wiele z nich nie potrafi przystosować się do życia na polach lub w pobliżu miast.

Nie wolno zapominać o wodzie. Korzenie drzew zatrzymują deszcz i powoli oddają go rzekom, dzięki czemu powodzie są rzadsze, a susze mniej dotkliwe. W górach las dodatkowo chroni zbocza przed osuwaniem się ziemi.

Uważam, że ochrona lasów powinna zaczynać się od małych decyzji. Możemy drukować mniej, wybierać papier z recyklingu i sadzić drzewa w swojej okolicy. Jeśli każda klasa w Polsce posadziłaby dziesięć drzew rocznie, po kilku latach powstałby las wielkości sporego miasta.`],
['Bartek – referat o lasach.txt', `Ochrona lasów

Lasy to jeden z najważniejszych sprzymierzeńców ludzi w walce ze zmianami klimatu. Drzewa pochłaniają dwutlenek węgla i magazynują go w drewnie, liściach oraz glebie. W ciągu roku jeden stary buk może związać tyle węgla, ile samochód wydziela podczas podróży trwającej kilka tygodni.

W lesie żyje bardzo dużo zwierząt. Moim ulubionym jest ryś, którego widziałem kiedyś w zoo razem z dziadkiem. Kiedy znika las, zwierzęta tracą nie tylko schronienie, ale również pożywienie. Wiele z nich nie potrafi przystosować się do życia na polach lub w pobliżu miast.

Korzenie drzew zatrzymują deszcz i powoli oddają go rzekom, dzięki czemu powodzie są rzadsze, a susze mniej dotkliwe.

Na koniec chcę napisać, że w naszej szkole zbieramy makulaturę. W zeszłym roku uzbieraliśmy prawie tonę i wygraliśmy konkurs gminny.`],
['Celina – wypracowanie.txt', `Las za moim domem

Od urodzenia mieszkam na skraju puszczy, więc temat ochrony przyrody znam z codziennych spacerów. Zimą śledzę tropy saren, a wiosną liczę kwitnące zawilce. Babcia opowiada, że dawniej rosło tu znacznie więcej świerków, ale zniszczył je kornik i silny wiatr.

Leśniczy, z którym rozmawiałam, tłumaczył mi, że gospodarka leśna to planowanie na sto lat do przodu. Zanim wytnie się dojrzałe drzewa, trzeba wiedzieć, co wyrośnie na ich miejscu. Młodnik wymaga opieki: grodzenia przed jeleniami, usuwania chwastów i przerzedzania.

Największym problemem są dla mnie śmieci. Podczas ostatniej akcji sprzątania znaleźliśmy lodówkę, cztery opony i worek butelek. Szkło może wywołać pożar, a plastik rozpada się na drobinki, które zjadają ptaki.

Sądzę, że najlepszą ochroną lasu jest to, by ludzie poczuli się za niego odpowiedzialni. Kto raz spędzi cały dzień wśród drzew bez telefonu, ten nie wyrzuci tam puszki.`],
['Dawid – praca domowa.txt', `Czy potrzebujemy lasów?

Wielu ludzi myśli o lesie jak o magazynie desek. Tymczasem naukowcy wyliczają dziesiątki innych korzyści, które trudno przeliczyć na złotówki. Przebywanie w zieleni obniża ciśnienie krwi, a w Japonii lekarze przepisują pacjentom leśne kąpiele.

Drewno pozostaje jednak potrzebne. Robimy z niego meble, instrumenty muzyczne i więźby dachowe. Domy drewniane zużywają podczas budowy mniej energii niż betonowe. Rozsądne użytkowanie nie musi więc oznaczać niszczenia.

Przykładem złej drogi jest Amazonia. Pod pastwiska i uprawy soi wypala się tam ogromne połacie dżungli, a uboga gleba po kilku sezonach przestaje rodzić. Mieszkające w puszczy plemiona muszą uciekać.

Moim zdaniem rezerwaty powinny objąć najstarsze fragmenty puszcz, a reszta może służyć ludziom pod warunkiem, że sadzimy więcej, niż ścinamy.`]],
en: [
['Alice – forests and climate.txt', `Why forests are worth protecting

Forests are among the most important allies people have in the fight against climate change. Trees absorb carbon dioxide and store it in their wood, leaves and the soil. In a single year one old beech can lock away as much carbon as a car produces on a journey lasting several weeks. Every large clearance therefore leaves more greenhouse gases in the atmosphere.

A forest is also home to thousands of species. Beetles, fungi and mosses live in dead trunks, while birds nest in the crowns. When a forest disappears, animals lose not only their shelter but also their food. Many of them cannot adapt to living on farmland or close to cities.

We must not forget about water. Tree roots hold back the rain and slowly release it to rivers, so floods are rarer and droughts are less severe. In the mountains a forest also protects slopes from landslides.

I believe that protecting forests should begin with small decisions. We can print less, choose recycled paper and plant trees in our neighbourhood. If every class planted ten trees a year, a forest the size of a town would grow within a few years.`],
['Ben – report on forests.txt', `Protecting forests

Forests are one of the most important allies humans have in the fight against climate change. Trees absorb carbon dioxide and store it in their wood, leaves and the soil. One old beech can, in a single year, lock away as much carbon as a car produces during a journey of several weeks.

Lots of animals live in the forest. My favourite is the lynx, which I once saw at the zoo with my grandfather. When a forest disappears, animals lose not only their shelter but also their food. Many of them cannot adapt to living on farmland or close to cities.

Tree roots hold back the rain and slowly release it to rivers, so floods are rarer and droughts are less severe.

Finally I want to say that our school collects waste paper. Last year we gathered almost a tonne and won the local competition.`],
['Celia – essay.txt', `The wood behind my house

I have lived on the edge of an old wood since I was born, so I know this topic from daily walks. In winter I follow deer tracks, and in spring I count the anemones in bloom. Grandma says far more spruces used to grow here, but bark beetles and strong winds destroyed them.

The ranger I talked to explained that forestry means planning a hundred years ahead. Before mature trees are felled you have to know what will replace them. Young stands need care: fencing against deer, weeding and thinning.

For me the biggest problem is litter. During our last clean-up we found a fridge, four tyres and a sack of bottles. Glass can start a fire, and plastic breaks into crumbs that birds swallow.

I think the best protection is for people to feel responsible for the place. Anyone who spends a whole day among trees without a phone will never drop a can there.`],
['David – homework.txt', `Do we need forests?

Many people see a forest as a warehouse full of planks. Scientists, however, list dozens of other benefits that are hard to express in money. Spending time in greenery lowers blood pressure, and doctors in Japan prescribe forest bathing to their patients.

Timber is still needed, though. We make furniture, musical instruments and roof frames from it. Wooden houses take less energy to build than concrete ones. Sensible use does not have to mean destruction.

The Amazon shows the wrong path. Huge areas of jungle are burned there for pasture and soya, and after a few seasons the poor soil stops yielding. The tribes living there have to flee.

In my opinion reserves should cover the oldest fragments, and the rest may serve people as long as we plant more than we cut.`]]
};
/* Zadanie: program liczy średnią ocen, wypisuje najwyższą i najniższą oraz liczbę ocen niedostatecznych. */
const kod = [
['Ewa', { 'Program.cs': `using System;
using System.Collections.Generic;

namespace Dziennik
{
    class Program
    {
        // pytamy tak długo, aż użytkownik wpisze pustą linię
        static List<int> WczytajOceny()
        {
            List<int> oceny = new List<int>();
            while (true)
            {
                Console.Write("Podaj ocenę (Enter kończy): ");
                string linia = Console.ReadLine();
                if (string.IsNullOrWhiteSpace(linia)) break;
                int ocena;
                if (int.TryParse(linia, out ocena) && ocena >= 1 && ocena <= 6)
                {
                    oceny.Add(ocena);
                }
                else
                {
                    Console.WriteLine("To nie jest ocena od 1 do 6, sprobój jeszcze raz.");
                }
            }
            return oceny;
        }

        static double ObliczSrednia(List<int> oceny)
        {
            double suma = 0;
            foreach (int ocena in oceny)
            {
                suma += ocena;
            }
            if (oceny.Count == 0) return 0;
            return Math.Round(suma / oceny.Count, 2);
        }

        static int PoliczJedynki(List<int> oceny)
        {
            int licznik = 0;
            for (int i = 0; i < oceny.Count; i++)
            {
                if (oceny[i] == 1) licznik++;
            }
            return licznik;
        }

        static void Main(string[] args)
        {
            List<int> oceny = WczytajOceny();
            double srednia = ObliczSrednia(oceny);
            oceny.Sort();
            Console.WriteLine("Średnia: " + srednia);
            if (oceny.Count > 0)
            {
                Console.WriteLine("Najniższa: " + oceny[0]);
                Console.WriteLine("Najwyższa: " + oceny[oceny.Count - 1]);
            }
            Console.WriteLine("Jedynki: " + PoliczJedynki(oceny));
        }
    }
}
` }],
['Filip', { 'Program.cs': `using System;
using System.Collections.Generic;
namespace Zadanie3 {
  class Program {
    static double Przecietna(List<int> tab) {
      double s = 0;
      foreach (int x in tab) { s += x; }
      if (tab.Count == 0) return 0;
      return Math.Round(s / tab.Count, 2);
    }
    static int IleNiedostatecznych(List<int> tab) {
      int ile = 0;
      for (int k = 0; k < tab.Count; k++) {
        if (tab[k] == 1) ile++;
      }
      return ile;
    }
    // pytamy tak długo, aż użytkownik wpisze pustą linię
    static List<int> Dane() {
      List<int> tab = new List<int>();
      while (true) {
        Console.Write("Wpisz stopień: ");
        string wejscie = Console.ReadLine();
        if (string.IsNullOrWhiteSpace(wejscie)) break;
        int n;
        if (int.TryParse(wejscie, out n) && n >= 1 && n <= 6) {
          tab.Add(n);
        } else {
          Console.WriteLine("To nie jest ocena od 1 do 6, sprobój jeszcze raz.");
        }
      }
      return tab;
    }
    static void Main(string[] args) {
      List<int> tab = Dane();
      double wynik = Przecietna(tab);
      tab.Sort();
      Console.WriteLine("Srednia ocen wynosi " + wynik);
      if (tab.Count > 0) {
        Console.WriteLine("Min = " + tab[0]);
        Console.WriteLine("Max = " + tab[tab.Count - 1]);
      }
      Console.WriteLine("Liczba ndst: " + IleNiedostatecznych(tab));
    }
  }
}
` }],
['Gosia', { 'Program.cs': `using System;
using System.Linq;

class Program
{
    static void Main()
    {
        Console.WriteLine("Wpisz oceny oddzielone spacją:");
        var oceny = Console.ReadLine()
            .Split(' ', StringSplitOptions.RemoveEmptyEntries)
            .Select(int.Parse)
            .ToArray();

        if (!oceny.Any())
        {
            Console.WriteLine("Brak ocen");
            return;
        }

        Console.WriteLine($"Średnia {oceny.Average():F2}");
        Console.WriteLine($"Od {oceny.Min()} do {oceny.Max()}");
        Console.WriteLine($"Niedostateczne: {oceny.Count(o => o == 1)}");
    }
}
` }],
['Hubert', { 'Program.cs': `using System;

class Oceny
{
    static int[] tablica = new int[100];
    static int ile = 0;

    static void Main()
    {
        Console.Write("Ile ocen chcesz podać? ");
        ile = Convert.ToInt32(Console.ReadLine());
        int min = 7, max = 0, ndst = 0, suma = 0;
        for (int i = 0; i < ile; i++)
        {
            Console.Write((i + 1) + ". ocena: ");
            tablica[i] = Convert.ToInt32(Console.ReadLine());
            suma = suma + tablica[i];
            if (tablica[i] < min) min = tablica[i];
            if (tablica[i] > max) max = tablica[i];
            switch (tablica[i])
            {
                case 1:
                    ndst = ndst + 1;
                    break;
            }
        }
        Console.WriteLine("Wynik");
        Console.WriteLine("srednia = {0}", (float)suma / ile);
        Console.WriteLine("najmniejsza = {0}, najwieksza = {1}", min, max);
        Console.WriteLine("jedynek bylo {0}", ndst);
        Console.ReadKey();
    }
}
` }],
['Iga', { 'Program.cs': `using System;
using System.IO;
using System.Collections.Generic;

public class Uczen
{
    private readonly Dictionary<int, int> licznik = new Dictionary<int, int>();

    public void Dodaj(int stopien)
    {
        if (!licznik.ContainsKey(stopien)) licznik[stopien] = 0;
        licznik[stopien]++;
    }

    public double Srednia
    {
        get
        {
            int suma = 0, razem = 0;
            foreach (var para in licznik)
            {
                suma += para.Key * para.Value;
                razem += para.Value;
            }
            return razem > 0 ? (double)suma / razem : 0;
        }
    }

    public int Ile(int stopien)
    {
        return licznik.TryGetValue(stopien, out int n) ? n : 0;
    }

    public int Skrajna(bool najwyzsza)
    {
        for (int s = najwyzsza ? 6 : 1; s >= 1 && s <= 6; s += najwyzsza ? -1 : 1)
            if (Ile(s) > 0) return s;
        return 0;
    }
}

public static class Start
{
    public static void Main()
    {
        var uczen = new Uczen();
        foreach (string wiersz in File.ReadAllLines("oceny.txt"))
            uczen.Dodaj(int.Parse(wiersz.Trim()));
        Console.WriteLine("Średnia ocen ucznia: {0:0.00}", uczen.Srednia);
        Console.WriteLine("Najlepsza {0}, najsłabsza {1}", uczen.Skrajna(true), uczen.Skrajna(false));
        Console.WriteLine("Liczba jedynek: {0}", uczen.Ile(1));
    }
}
` }]];
G.CP_PRZYKLAD = { eseje, kod };
})(typeof self === 'object' ? self : globalThis);
