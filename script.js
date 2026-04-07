// 1. FUNKCJE POMOCNICZE (Obsługa pamięci przeglądarki)
function pobierzKoszyk() {
    const koszyk = localStorage.getItem('koszykTerraria');
    // Jeśli koszyk jest pusty, zwracamy pustą listę [], jeśli nie - zamieniamy tekst na obiekt
    return koszyk ? JSON.parse(koszyk) : [];
}

function zapiszKoszyk(koszyk) {
    // Zapisujemy listę jako tekst (string) w localStorage
    localStorage.setItem('koszykTerraria', JSON.stringify(koszyk));
}

// 2. LOGIKA DLA STRONY SKLEPU
// Sprawdzamy, czy na stronie są przyciski dodawania
const przyciskiDodaj = document.querySelectorAll('.add-to-cart');

if (przyciskiDodaj.length > 0) {
    przyciskiDodaj.forEach(button => {
        button.addEventListener('click', () => {
            const nazwa = button.getAttribute('data-name');
            const cena = parseInt(button.getAttribute('data-price'));
            
            const koszyk = pobierzKoszyk();
            // Dodajemy produkt z unikalnym ID (potrzebne do usuwania konkretnej sztuki)
            koszyk.push({ nazwa, cena, id: Date.now() });
            
            zapiszKoszyk(koszyk);
            alert(`Dodano ${nazwa} do koszyka!`);
        });
    });
}

// 3. LOGIKA DLA STRONY KOSZYKA
// Sprawdzamy, czy jesteśmy na podstronie koszyka (czy istnieje kontener na produkty)
const kontenerKoszyka = document.getElementById('cart-items');

if (kontenerKoszyka) {
    wyswietlKoszyk();
}

function wyswietlKoszyk() {
    const kontener = document.getElementById('cart-items');
    const sumaSpan = document.getElementById('total-price');
    const koszyk = pobierzKoszyk();
    
    kontener.innerHTML = ''; // Czyścimy listę przed ponownym renderowaniem
    let suma = 0;

    if (koszyk.length === 0) {
        kontener.innerHTML = '<p>Twój koszyk jest pusty. Wypraw się na wyprawę po rudy!</p>';
    } else {
        koszyk.forEach((produkt) => {
            const div = document.createElement('div');
            div.style.borderBottom = "1px solid #ccc"; // Prosty styl oddzielający
            div.style.padding = "10px";
            
            div.innerHTML = `
                <span><strong>${produkt.nazwa}</strong> - ${produkt.cena} zł</span>
                <button onclick="usunZKoszyka(${produkt.id})">Usuń</button>
            `;
            kontener.appendChild(div);
            suma += produkt.cena;
        });
    }

    // Aktualizujemy sumę na Twoim spanie total-price
    if (sumaSpan) {
        sumaSpan.innerText = suma;
    }
}

// 4. USUWANIE Z KOSZYKA
window.usunZKoszyka = function(id) {
    let koszyk = pobierzKoszyk();
    // Tworzymy nową listę bez produktu o danym ID
    koszyk = koszyk.filter(produkt => produkt.id !== id);
    zapiszKoszyk(koszyk);
    wyswietlKoszyk(); // Odświeżamy listę na ekranie
}