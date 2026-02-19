import "../stylesheets/main.scss"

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

//pets slider

let petsArrowRight = document.querySelector('.pets_arrowRight');
let petsArrowLeft = document.querySelector('.pets_arrowLeft');
let petsAnimals = document.querySelector('.pets__animals');
let animals = Array.from(document.querySelectorAll('.animal'));
let areaA = ['area_a1', 'area_a2', 'area_a3', 'area_a4', 'area_a5', 'area_a6'];
let areaB = ['area_b1', 'area_b2', 'area_b3', 'area_b4', 'area_b5', 'area_b6'];
let areaC = ['area_c1', 'area_c2', 'area_c3', 'area_c4', 'area_c5', 'area_c6'];
let animalsInformation = [
    {
        class: 'pandas',
        name: 'giant pandas',
        location: 'Native to Southwest China'
    },
    {
        class: 'eagles',
        name: 'eagles',
        location: 'Native to South America'
    },
    {
        class: 'gorillas',
        name: 'gorillas',
        location: 'Native to Congo'
    },
    {
        class: 'sloth',
        name: 'two-toed sloth',
        location: 'Mesoamerica, South America'
    },
    {
        class: 'cheetahs',
        name: 'cheetahs',
        location: 'Native to Africa'
    },
    {
        class: 'penguins',
        name: 'penguins',
        location: 'Native to Antarctica'
    },
    {
        class: 'alligator',
        name: 'alligators',
        location: 'Native to Southeastern U. S.'
    },
    {
        class: 'arcticFoxes',
        name: 'arctic foxes',
        location: 'Native to Arctic Circle'
    },
    {
        class: 'binturong',
        name: 'Binturong',
        location: 'Rainforests of Southeast Asia'
    },
    {
        class: 'goldfinch',
        name: 'American Goldfinch',
        location: 'North America'
    }
]

function assighnAreas(areaNumber) {
    let tempArea;
    let tempAnimalsInformation = [...animalsInformation];
    tempAnimalsInformation.sort(() => (Math.random() > .5) ? 1 : -1);

    tempArea = [...areaNumber];
    tempArea.sort(() => (Math.random() > .5) ? 1 : -1);

    while (tempArea.length) {
        petsAnimals.insertAdjacentHTML('afterbegin', `<div class="animal ${tempAnimalsInformation[0].class} ${tempArea.shift()}">
    <div class="animal_image"></div>
    <div class="animal_wrapper">
        <div class="animal_description">
            <div>
                <h3 class="animal_name">${tempAnimalsInformation[0].name}</h3>
                <p class="animal_location">${tempAnimalsInformation[0].location}</p>
            </div>
            <div class="animal_food"></div>
        </div>
    </div>
</div>`);
        tempAnimalsInformation.shift();
    }
    animals = Array.from(document.querySelectorAll('.animal'));
}

function deleteArea(areaNumber) {

    areaNumber.forEach(e => {
        for (let i = 0; i < animals.length; i++) {
            if (animals[i].classList.value.includes(e)) {
                animals[i].remove()
            }
        }
    })

    animals = Array.from(document.querySelectorAll('.animal'));
}

function changeAreasLeft() {
    switch (true) {
        case petsAnimals.classList.contains('first'):
            petsAnimals.classList.remove('first');
            petsAnimals.classList.add('second');
            deleteArea(areaA);
            deleteArea(areaB);
            assighnAreas(areaA);
            assighnAreas(areaB);
            break;
        case petsAnimals.classList.contains('second'):
            petsAnimals.classList.remove('second');
            petsAnimals.classList.add('third');
            deleteArea(areaB);
            deleteArea(areaC);
            assighnAreas(areaB);
            assighnAreas(areaC);
            break;
        case petsAnimals.classList.contains('third'):
            petsAnimals.classList.remove('third');
            petsAnimals.classList.add('first');
            deleteArea(areaC);
            deleteArea(areaA);
            assighnAreas(areaC);
            assighnAreas(areaA);
            break;
    }
}

function changeAreasRight() {
    switch (true) {
        case petsAnimals.classList.contains('third'):
            petsAnimals.classList.remove('third');
            petsAnimals.classList.add('second');
            deleteArea(areaA);
            deleteArea(areaB);
            assighnAreas(areaA);
            assighnAreas(areaB);
            break;
        case petsAnimals.classList.contains('first'):
            petsAnimals.classList.remove('first');
            petsAnimals.classList.add('third');
            deleteArea(areaB);
            deleteArea(areaC);
            assighnAreas(areaB);
            assighnAreas(areaC);
            break;
        case petsAnimals.classList.contains('second'):
            petsAnimals.classList.remove('second');
            petsAnimals.classList.add('first');
            deleteArea(areaC);
            deleteArea(areaA);
            assighnAreas(areaC);
            assighnAreas(areaA);
            break;
    }
}

assighnAreas(areaA);
assighnAreas(areaB);
assighnAreas(areaC);
deleteArea(areaA)
assighnAreas(areaA);

petsArrowLeft.addEventListener('click', () => {
    petsArrowLeft.classList.add('disabled_button');
    petsArrowRight.classList.add('disabled_button');
    petsAnimals.classList.add('transitionOn')
    petsAnimals.classList.add('move_left');
    setTimeout(() => {
        petsAnimals.classList.remove('transitionOn')
        changeAreasLeft();
        petsAnimals.classList.remove('move_left');
        petsArrowLeft.classList.remove('disabled_button');
        petsArrowRight.classList.remove('disabled_button');
    }, 1000)
})

petsArrowRight.addEventListener('click', () => {
    petsArrowLeft.classList.add('disabled_button');
    petsArrowRight.classList.add('disabled_button');
    petsAnimals.classList.add('transitionOn')
    petsAnimals.classList.add('move_right');
    setTimeout(() => {
        petsAnimals.classList.remove('transitionOn')
        changeAreasRight();
        petsAnimals.classList.remove('move_right');
        petsArrowLeft.classList.remove('disabled_button');
        petsArrowRight.classList.remove('disabled_button');
    }, 1000)
})

//testimonials slider
let testimonialsWrapper = document.querySelector('.testimonials__wrapper');
let names = [
    'Maurice Shepard',
    'Alexander Frederick',
    'Arnould Bachelot',
    'Huistase Brian',
    'Paul Gruber',
    'Tim Mayr',
    'Martino Calbo',
    'Bardo De Calchano',
    'Men De Grizio',
    'Ruberte Quadrado',
    'Aimar Kühn',
    'Ingbert Wahl',
    'Quintus Asina',
    'Titus Aurelius'
];

let avatars = [
    'avatar1',
    'avatar2',
    'avatar3',
    'avatar4',
    'avatar5',
    'avatar6',
    'avatar7',
    'avatar8',
    'avatar9',
    'avatar10',
    'avatar11',
];

let reviewTime = [
    'Today',
    'Yesterday',
    'Long ago',
    'This week',
]

let reviewerLocation = [
    'Austria',
    'USA',
    'Canada',
    'Mexica',
    'Finland',
    'Georgia',
    'Ukraine',
    'Norwey',
    'Finland',
    'China',
    'Singapore'
]

let reviews = [
    'As a breeder of exotic animals and alternative livestock, and as the editor and publisher of a magazine which educates people on these animals, it has been a pleasure getting to know the owners of The Oshawa Zoo. They display some of the animals that were born on my farm because I appreciate the facility and the care given to them at Oshawa Zoo. Not only is this zoo a fun place to visit, but it is dedicated to giving its animals a good place in which to live out their lives. I highly recommend seeing for yourself the variety of contented animals found on display within its gates.',

    'The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.',

    'Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. Myson delighted very much ljves to watch gouillas.',

    'The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.',

    'My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas.',

    'A fantastic experience for kids and adults alike! If anyone is looking for something to do around Oshawa, the Oshawa Zoo Fun Farm is the place! Plenty of friendly animals, both domestic and exotic. Kids had a wonderful time, got to know and like the animals, especially the babies. They were thrilled to get close to them, be able to feed them and watch them play. We will certainly be back soon to see how our new friends have grown and take more pictures.',

    'I have been coming to the Oshawa zoo for years with my family. We so enjoy the relaxed atmosphere and the friendly and dedicated staff as well as the ever-evolving selection of animals from around the globe. We are fortunate to have the expertise of the Connell family who are world-renowned zoo-keepers with generations of experience --right here at our local zoo! THANK YOU for sharing these fascinating animal friends with us so that we may learn and increase our understanding of the animal kingdom.'
]

let testimonialsInput = document.querySelector('.testimonials_input');

names.sort(() => (Math.random() > .5) ? 1 : -1);
avatars.sort(() => (Math.random() > .5) ? 1 : -1);
reviewerLocation.sort(() => (Math.random() > .5) ? 1 : -1);

for (let i = 0; i < 11; i++) {
    testimonialsWrapper.insertAdjacentHTML('afterbegin', `
    <div class="testimonials__card">
                    <div class="testimonials__card_header">
                        <div class="reviewerAvatar ${avatars.shift()}"></div>
                        <div class="reviewerInformation">
                            <p class="reviewerName">${names.shift()}</p>
                            <p class="review_timeAndLocation">Local ${reviewerLocation.shift()}<span>&#8226;</span>${reviewTime[Math.floor(Math.random() * reviewTime.length)]}</p>
                        </div>
                    </div>
                    <p class="testimonial__card_text">${reviews[Math.floor(Math.random() * reviews.length)]}
                    </p>
                </div>
    `)
}
let testimonialsCards = Array.from(document.querySelectorAll('.testimonials__card'));

testimonialsInput.addEventListener('input', () => {
    testimonialsCards.forEach(e => (
        e.style.left = `${-((testimonialsInput.value - 1) * (testimonialsCards[0].clientWidth + 29))}px`
    ))
})

addEventListener('resize', (event) => {
    if (window.innerWidth < 1000) {
        testimonialsCards.forEach(e => (
            e.style.left = `0px`
        ))
    }
});

//testimonials popup
let testimonialsPopup = document.querySelector('.testimonials_popup');
let popupClose = document.querySelector('.popup_close');
let testimonialsCover = document.querySelector('.testimonials_cover')

testimonialsCards.forEach(e => (
    e.addEventListener('click', () => {
        if (window.innerWidth < 1000) {
            testimonialsPopup.classList.remove('hide');
            testimonialsPopup.innerHTML = e.innerHTML + '<div class="popup_close"></div>';
            popupClose = document.querySelector('.popup_close');
            testimonialsCover.classList.remove('hide');

        }
    })
))

document.addEventListener('click', (e) => {
    const withinPopupButtonBoundaries = e.composedPath().includes(popupClose);
    const withinTestimonialsCoverBoundaries = e.composedPath().includes(testimonialsCover);

    if (withinPopupButtonBoundaries || withinTestimonialsCoverBoundaries) {
        testimonialsPopup.classList.add('hide');
        testimonialsCover.classList.add('hide');
        // headerNavline.classList.remove('hide');
        // body.classList.remove('shadow')
    }
})





