import "../stylesheets/main.scss"

//burger menu

let burgerNav = document.querySelector('.burger_nav');
let menuButton = document.querySelector('.menu_button');
let headerNavline = document.querySelector('.header__navline');
let body = document.querySelector('body');
let burgerClose = document.querySelector('.burger_close');

menuButton.addEventListener('click', () => {
    burgerNav.classList.toggle('menu_hide');
    headerNavline.classList.toggle('hide');
    body.classList.toggle('shadow')

})

burgerClose.addEventListener('click', () => {
    burgerNav.classList.toggle('menu_hide');
    headerNavline.classList.toggle('hide');
    body.classList.toggle('shadow')
})

document.addEventListener('click', (e) => {
    const withinBoundaries = e.composedPath().includes(burgerNav);
    const withinButtonBoundaries = e.composedPath().includes(menuButton);

    if (!withinBoundaries && !withinButtonBoundaries) {
        burgerNav.classList.add('menu_hide');
        headerNavline.classList.remove('hide');
        body.classList.remove('shadow')
    }
})

//donation radio

let donationRadioArray = Array.from(document.querySelectorAll('.donation_radio'))
let amountInput = document.querySelector('.amount_input')

for (let i = 0; i < donationRadioArray.length; i++) {
    if (donationRadioArray[i].checked === true) {
        amountInput.value = donationRadioArray[i].value;
    }
}

donationRadioArray.forEach(e => (
    e.addEventListener('click', () => {
        amountInput.value = e.value;
    })
))

amountInput.addEventListener('change', () => {
    for (let i = 0; i < donationRadioArray.length; i++) {
        if (amountInput.value === donationRadioArray[i].value) {
            donationRadioArray[i].checked = true;
        } else {
            donationRadioArray[i].checked = false;
        }
    }
})

amountInput.oninput = function () {
    if (this.value.length > 4) {
        this.value = this.value.slice(0,4); 
    }
}