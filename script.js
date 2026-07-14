console.log("script.js загружен");

document.addEventListener('DOMContentLoaded', () => {

    // ---------------- ФИЛЬТР ----------------

    const typeFilter = document.getElementById('typeFilter');
    const countryFilter = document.getElementById('countryFilter');
    const priceFilter = document.getElementById('priceFilter');

    const cards = document.querySelectorAll('.flower-card');

    function filterCards() {

        if (!typeFilter || !countryFilter || !priceFilter) return;

        const typeValue = typeFilter.value;
        const countryValue = countryFilter.value;
        const priceValue = priceFilter.value;

        cards.forEach(card => {

            const type = card.dataset.name;
            const country = card.dataset.country;
            const price = Number(card.dataset.price);

            let show = true;

            if (typeValue !== 'all' && type !== typeValue)
                show = false;

            if (countryValue !== 'all' && country !== countryValue)
                show = false;

            if (priceValue === 'cheap' && price >= 2500)
                show = false;

            if (priceValue === 'middle' && (price < 2500 || price > 4000))
                show = false;

            if (priceValue === 'expensive' && price <= 4000)
                show = false;

            card.style.display = show ? 'flex' : 'none';

        });

    }

    if (typeFilter) typeFilter.addEventListener('change', filterCards);
    if (countryFilter) countryFilter.addEventListener('change', filterCards);
    if (priceFilter) priceFilter.addEventListener('change', filterCards);



    // ---------------- BURGER ----------------

    const burger = document.getElementById('burger');
    const panel = document.querySelector('.filter-panel');

    if (burger && panel) {
        burger.addEventListener('click', () => {
            panel.classList.toggle('active');
        });
    }



    // ---------------- КНОПКИ ТОВАРОВ (catalog.html) ----------------

    document.querySelectorAll('.flower-btn').forEach(button => {

        button.addEventListener('click', () => {

            const card = button.closest('.flower-card');

            // Переворачиваем карточку
            card.classList.toggle('flipped');

            // Собираем информацию о товаре
            const product = {
                name: card.dataset.name,
                country: card.dataset.country,
                price: card.dataset.price,
                image: card.querySelector('.flower-img').src
            };

            // Получаем корзину
            const basket = JSON.parse(localStorage.getItem('basket')) || [];

            // Добавляем товар
            basket.push(product);

            // Сохраняем
            localStorage.setItem('basket', JSON.stringify(basket));

            console.log(basket);

        });

    });



    // ---------------- ЗЕЛЕНЫЕ КНОПКИ ----------------

    document.querySelectorAll('.price').forEach(button => {

        button.addEventListener('click', () => {

            button.classList.toggle('active');

        });

    });



    // ---------------- КНОПКИ ТОВАРОВ НА ГЛАВНОЙ (index.html) ----------------

    document.querySelectorAll('.card-list .price').forEach(button => {

        button.addEventListener('click', () => {

            const card = button.closest('.card-list');
            if (!card) return;

            const nameEl = card.querySelector('.card-list-header');
            const imgEl = card.querySelector('.card-img');

            const product = {
                name: nameEl ? nameEl.textContent.trim() : '',
                country: '',
                // убираем точки-разделители тысяч, например "150.000" -> "150000"
                price: button.textContent.trim().replace(/\./g, ''),
                image: imgEl ? imgEl.src : ''
            };

            const basket = JSON.parse(localStorage.getItem('basket')) || [];
            basket.push(product);
            localStorage.setItem('basket', JSON.stringify(basket));

            console.log(basket);

        });

    });



    // ---------------- СТРАНИЦА КОРЗИНЫ (basket.html) ----------------

    const basketList = document.querySelector('.basket-list');

    if (basketList) {

        function renderBasket() {

            const basket = JSON.parse(localStorage.getItem('basket')) || [];

            basketList.innerHTML = '';

            if (basket.length === 0) {
                basketList.innerHTML = '<p class="basket-empty">Корзина пуста</p>';
            }

            let total = 0;

            basket.forEach((product, index) => {

                const price = Number(String(product.price).replace(/\D/g, '')) || 0;
                total += price;

                const item = document.createElement('div');
                item.className = 'basket-item';

                item.innerHTML = `
                    <img class="basket-item-img" src="${product.image}" alt="${product.name}">
                    <div class="basket-item-info">
                        <h3>${product.name}</h3>
                        ${product.country ? `<span>${product.country}</span>` : ''}
                    </div>
                    <span class="basket-item-price">${price} ₽</span>
                    <button class="basket-item-remove" data-index="${index}">✕</button>
                `;

                basketList.appendChild(item);

            });

            const basketTotal = document.querySelector('.basket-total');
            if (basketTotal) {
                basketTotal.textContent = basket.length ? `Итого: ${total} ₽` : '';
            }

            basketList.querySelectorAll('.basket-item-remove').forEach(btn => {
                btn.addEventListener('click', () => {
                    const i = Number(btn.dataset.index);
                    const updatedBasket = JSON.parse(localStorage.getItem('basket')) || [];
                    updatedBasket.splice(i, 1);
                    localStorage.setItem('basket', JSON.stringify(updatedBasket));
                    renderBasket();
                });
            });

        }

        renderBasket();

    }

});



//ОЧИСТКА
const clearButton = document.getElementById("clearBasket");

if (clearButton) {

    clearButton.addEventListener("click", () => {

        // очищаем localStorage
        localStorage.removeItem("basket");

        // очищаем содержимое страницы
        document.querySelector(".basket-list").innerHTML = "";
        document.querySelector(".basket-total").innerHTML = "";

        // можно вывести сообщение
        document.querySelector(".basket-list").innerHTML =
            '<p class="basket-empty">Корзина пуста</p>';

    });

}



//ВЫБОР ГОРОДА

const locationBtn = document.getElementById("locationBtn");
const citySelect = document.getElementById("citySelect");

if (locationBtn && citySelect) {

    locationBtn.addEventListener("click", () => {
        citySelect.classList.toggle("active");
    });

}



const paymentBtn = document.querySelector(".icon_bar_main-payment");
const paymentModal = document.getElementById("paymentModal");
const paymentTotal = document.getElementById("paymentTotal");
const closePayment = document.getElementById("closePayment");

paymentBtn.addEventListener("click", () => {

    const basket =
        JSON.parse(localStorage.getItem("basket")) || [];

    let total = 0;

    basket.forEach(item => {
        total += Number(item.price);
    });

    paymentTotal.textContent = total + " ₽";

    paymentModal.classList.add("active");

});

closePayment.addEventListener("click", () => {
    paymentModal.classList.remove("active");
});

document.getElementById("payButton").addEventListener("click", () => {

    alert("Оплата прошла успешно!");

    localStorage.removeItem("basket");

    location.reload();

});