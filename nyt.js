let szavak = [
      {"hu": "alma", "en": "apple"},
      {"hu": "ház", "en": "house"},
      {"hu": "kutya", "en": "dog"},
      {"hu": "macska", "en": "cat"},
      {"hu": "iskola", "en": "school"},
      {"hu": "könyv", "en": "book"},
      {"hu": "szék", "en": "chair"},
      {"hu": "asztal", "en": "table"},
      {"hu": "ablak", "en": "window"},
      {"hu": "autó", "en": "car"},
      {"hu": "bicikli", "en": "bicycle"},
      {"hu": "piros", "en": "red"},
      {"hu": "kék", "en": "blue"},
      {"hu": "zöld", "en": "green"},
      {"hu": "sárga", "en": "yellow"},
      {"hu": "fekete", "en": "black"},
      {"hu": "fehér", "en": "white"},
      {"hu": "barna", "en": "brown"},
      {"hu": "narancs", "en": "orange"},
      {"hu": "rózsaszín", "en": "pink"},
      {"hu": "fa", "en": "tree"},
      {"hu": "virág", "en": "flower"},
      {"hu": "víz", "en": "water"},
      {"hu": "kenyér", "en": "bread"},
      {"hu": "tej", "en": "milk"},
      {"hu": "hús", "en": "meat"},
      {"hu": "tojás", "en": "egg"},
      {"hu": "hal", "en": "fish"},
      {"hu": "alma", "en": "apple"},
      {"hu": "narancs", "en": "orange"},
      {"hu": "banán", "en": "banana"},
      {"hu": "szőlő", "en": "grape"},
      {"hu": "citrom", "en": "lemon"},
      {"hu": "hétfő", "en": "Monday"},
      {"hu": "kedd", "en": "Tuesday"},
      {"hu": "szerda", "en": "Wednesday"},
      {"hu": "csütörtök", "en": "Thursday"},
      {"hu": "péntek", "en": "Friday"},
      {"hu": "szombat", "en": "Saturday"},
      {"hu": "vasárnap", "en": "Sunday"},
      {"hu": "egy", "en": "one"},
      {"hu": "kettő", "en": "two"},
      {"hu": "három", "en": "three"},
      {"hu": "négy", "en": "four"},
      {"hu": "öt", "en": "five"},
      {"hu": "hat", "en": "six"},
      {"hu": "hét", "en": "seven"},
      {"hu": "nyolc", "en": "eight"},
      {"hu": "kilenc", "en": "nine"},
      {"hu": "tíz", "en": "ten"},
      {"hu": "reggel", "en": "morning"},
      {"hu": "dél", "en": "noon"},
      {"hu": "délután", "en": "afternoon"},
      {"hu": "este", "en": "evening"},
      {"hu": "éjszaka", "en": "night"},
      {"hu": "játék", "en": "game"},
      {"hu": "labda", "en": "ball"},
      {"hu": "óra", "en": "clock"},
      {"hu": "zene", "en": "music"},
      {"hu": "film", "en": "movie"},
      {"hu": "ceruza", "en": "pencil"},
      {"hu": "toll", "en": "pen"},
      {"hu": "papír", "en": "paper"},
      {"hu": "füzet", "en": "notebook"},
      {"hu": "kalap", "en": "hat"},
      {"hu": "cipő", "en": "shoe"},
      {"hu": "kabát", "en": "coat"},
      {"hu": "póló", "en": "shirt"},
      {"hu": "nadrág", "en": "pants"},
      {"hu": "eső", "en": "rain"},
      {"hu": "hó", "en": "snow"},
      {"hu": "nap", "en": "sun"},
      {"hu": "felhő", "en": "cloud"},
      {"hu": "szél", "en": "wind"},
      {"hu": "föld", "en": "earth"},
      {"hu": "tenger", "en": "sea"},
      {"hu": "hóember", "en": "snowman"},
      {"hu": "állat", "en": "animal"},
      {"hu": "madár", "en": "bird"},
      {"hu": "ló", "en": "horse"},
      {"hu": "tehén", "en": "cow"},
      {"hu": "disznó", "en": "pig"},
      {"hu": "csirke", "en": "chicken"},
      {"hu": "hal", "en": "fish"},
      {"hu": "elefánt", "en": "elephant"},
      {"hu": "hajó", "en": "boat"},
      {"hu": "repülő", "en": "plane"},
      {"hu": "vonat", "en": "train"},
      {"hu": "busz", "en": "bus"},
      {"hu": "park", "en": "park"},
      {"hu": "kert", "en": "garden"},
      {"hu": "erdő", "en": "forest"},
      {"hu": "hegy", "en": "mountain"},
      {"hu": "tó", "en": "lake"},
      {"hu": "barát", "en": "friend"},
      {"hu": "család", "en": "family"},
      {"hu": "testvér", "en": "sibling"},
      {"hu": "anya", "en": "mother"},
      {"hu": "apa", "en": "father"},
      {"hu": "gyerek", "en": "child"},
      {"hu": "felnőtt", "en": "adult"}
    ];
document.addEventListener('DOMContentLoaded', () => {
  const inditasGomb = document.getElementById('startBtn');
  const balOszlop = document.getElementById('leftColumn');
  const jobbOszlop = document.getElementById('rightColumn');
  const uzenet = document.getElementById('message');
  const helyesElem = document.getElementById('correctCount');
  const rosszElem = document.getElementById('wrongCount');

  let kivalasztottElemek = [];
  let parokSzama = 0;
  let helyesSzam = 0;
  let rosszSzam = 0;
  const PAROK_DB = 12; 

  inditasGomb.addEventListener('click', jatekIndit);

  function kever(tomb) {
    for (let i = tomb.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tomb[i], tomb[j]] = [tomb[j], tomb[i]];
    }
    return tomb;
  }

  function jatekIndit() {
    
    balOszlop.innerHTML = '';
    jobbOszlop.innerHTML = '';
    uzenet.textContent = '';
    kivalasztottElemek = [];
    parokSzama = 0;
    helyesSzam = 0;
    rosszSzam = 0;
    helyesElem.textContent = '0';
    rosszElem.textContent = '0';

    
    const pool = [...szavak];
    kever(pool);
    const db = Math.min(PAROK_DB, pool.length);
    const valasztott = pool.slice(0, db);

    
    const huLista = valasztott.map((w, i) => ({ szoveg: w.hu, id: i }));
    const enLista = valasztott.map((w, i) => ({ szoveg: w.en, id: i }));
    kever(enLista);

    s
    huLista.forEach(item => {
      const gomb = document.createElement('button');
      gomb.className = 'wordBtn hu';
      gomb.textContent = item.szoveg;
      gomb.dataset.pair = item.id;
      gomb.addEventListener('click', szoraKattintas);
      balOszlop.appendChild(gomb);
    });

    enLista.forEach(item => {
      const gomb = document.createElement('button');
      gomb.className = 'wordBtn en';
      gomb.textContent = item.szoveg;
      gomb.dataset.pair = item.id;
      gomb.addEventListener('click', szoraKattintas);
      jobbOszlop.appendChild(gomb);
    });

    parokSzama = db;
    uzenet.textContent = 'Kattints egy magyar és egy angol szóra a párosításhoz.';
  }

  function szoraKattintas(e) {
    const elem = e.currentTarget;
    if (elem.classList.contains('matched')) return; 
    if (elem.classList.contains('selected')) return; 

    elem.classList.add('selected');
    kivalasztottElemek.push(elem);

    if (kivalasztottElemek.length === 2) {
      const a = kivalasztottElemek[0];
      const b = kivalasztottElemek[1];

      
      const ugyanazOszlop = (a.classList.contains('hu') && b.classList.contains('hu')) ||
                            (a.classList.contains('en') && b.classList.contains('en'));

      if (ugyanazOszlop) {
        
        setTimeout(() => {
          a.classList.remove('selected');
          b.classList.remove('selected');
          kivalasztottElemek = [];
          uzenet.textContent = 'Válassz egy magyar és egy angol szót.';
        }, 300);
        return;
      }

      if (a.dataset.pair === b.dataset.pair) {
        
        setTimeout(() => {
          a.classList.remove('selected');
          b.classList.remove('selected');
          a.classList.add('matched');
          b.classList.add('matched');
          a.disabled = true;
          b.disabled = true;
          kivalasztottElemek = [];
          parokSzama--;
          helyesSzam++;
          helyesElem.textContent = helyesSzam;
          uzenet.textContent = 'Találat!';
          if (parokSzama === 0) {
            uzenet.textContent = 'Gratulálok! Minden páros megtalálva.';
          }
        }, 300);
      } else {
        
        a.classList.add('wrong');
        b.classList.add('wrong');
        rosszSzam++;
        rosszElem.textContent = rosszSzam;
        setTimeout(() => {
          a.classList.remove('selected', 'wrong');
          b.classList.remove('selected', 'wrong');
          kivalasztottElemek = [];
          uzenet.textContent = 'Nem egyeznek. Próbáld újra.';
        }, 600);
      }
    }
  }
});
