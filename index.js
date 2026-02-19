/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _stylesheets_main_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../stylesheets/main.scss */ \"./stylesheets/main.scss\");\n\r\n\r\nlet burgerNav = document.querySelector('.burger_nav');\r\nlet menuButton = document.querySelector('.menu_button');\r\nlet headerNavline = document.querySelector('.header__navline');\r\nlet body = document.querySelector('body');\r\nlet burgerClose = document.querySelector('.burger_close');\r\n\r\nmenuButton.addEventListener('click', () => {\r\n    burgerNav.classList.toggle('menu_hide');\r\n    headerNavline.classList.toggle('hide');\r\n    body.classList.toggle('shadow')\r\n\r\n})\r\n\r\nburgerClose.addEventListener('click', () => {\r\n    burgerNav.classList.toggle('menu_hide');\r\n    headerNavline.classList.toggle('hide');\r\n    body.classList.toggle('shadow')\r\n})\r\n\r\ndocument.addEventListener('click', (e) => {\r\n    const withinBoundaries = e.composedPath().includes(burgerNav);\r\n    const withinButtonBoundaries = e.composedPath().includes(menuButton);\r\n\r\n    if (!withinBoundaries && !withinButtonBoundaries) {\r\n        burgerNav.classList.add('menu_hide');\r\n        headerNavline.classList.remove('hide');\r\n        body.classList.remove('shadow')\r\n    }\r\n})\r\n\r\n//pets slider\r\n\r\nlet petsArrowRight = document.querySelector('.pets_arrowRight');\r\nlet petsArrowLeft = document.querySelector('.pets_arrowLeft');\r\nlet petsAnimals = document.querySelector('.pets__animals');\r\nlet animals = Array.from(document.querySelectorAll('.animal'));\r\nlet areaA = ['area_a1', 'area_a2', 'area_a3', 'area_a4', 'area_a5', 'area_a6'];\r\nlet areaB = ['area_b1', 'area_b2', 'area_b3', 'area_b4', 'area_b5', 'area_b6'];\r\nlet areaC = ['area_c1', 'area_c2', 'area_c3', 'area_c4', 'area_c5', 'area_c6'];\r\nlet animalsInformation = [\r\n    {\r\n        class: 'pandas',\r\n        name: 'giant pandas',\r\n        location: 'Native to Southwest China'\r\n    },\r\n    {\r\n        class: 'eagles',\r\n        name: 'eagles',\r\n        location: 'Native to South America'\r\n    },\r\n    {\r\n        class: 'gorillas',\r\n        name: 'gorillas',\r\n        location: 'Native to Congo'\r\n    },\r\n    {\r\n        class: 'sloth',\r\n        name: 'two-toed sloth',\r\n        location: 'Mesoamerica, South America'\r\n    },\r\n    {\r\n        class: 'cheetahs',\r\n        name: 'cheetahs',\r\n        location: 'Native to Africa'\r\n    },\r\n    {\r\n        class: 'penguins',\r\n        name: 'penguins',\r\n        location: 'Native to Antarctica'\r\n    },\r\n    {\r\n        class: 'alligator',\r\n        name: 'alligators',\r\n        location: 'Native to Southeastern U. S.'\r\n    },\r\n    {\r\n        class: 'arcticFoxes',\r\n        name: 'arctic foxes',\r\n        location: 'Native to Arctic Circle'\r\n    },\r\n    {\r\n        class: 'binturong',\r\n        name: 'Binturong',\r\n        location: 'Rainforests of Southeast Asia'\r\n    },\r\n    {\r\n        class: 'goldfinch',\r\n        name: 'American Goldfinch',\r\n        location: 'North America'\r\n    }\r\n]\r\n\r\nfunction assighnAreas(areaNumber) {\r\n    let tempArea;\r\n    let tempAnimalsInformation = [...animalsInformation];\r\n    tempAnimalsInformation.sort(() => (Math.random() > .5) ? 1 : -1);\r\n\r\n    tempArea = [...areaNumber];\r\n    tempArea.sort(() => (Math.random() > .5) ? 1 : -1);\r\n\r\n    while (tempArea.length) {\r\n        petsAnimals.insertAdjacentHTML('afterbegin', `<div class=\"animal ${tempAnimalsInformation[0].class} ${tempArea.shift()}\">\r\n    <div class=\"animal_image\"></div>\r\n    <div class=\"animal_wrapper\">\r\n        <div class=\"animal_description\">\r\n            <div>\r\n                <h3 class=\"animal_name\">${tempAnimalsInformation[0].name}</h3>\r\n                <p class=\"animal_location\">${tempAnimalsInformation[0].location}</p>\r\n            </div>\r\n            <div class=\"animal_food\"></div>\r\n        </div>\r\n    </div>\r\n</div>`);\r\n        tempAnimalsInformation.shift();\r\n    }\r\n    animals = Array.from(document.querySelectorAll('.animal'));\r\n}\r\n\r\nfunction deleteArea(areaNumber) {\r\n\r\n    areaNumber.forEach(e => {\r\n        for (let i = 0; i < animals.length; i++) {\r\n            if (animals[i].classList.value.includes(e)) {\r\n                animals[i].remove()\r\n            }\r\n        }\r\n    })\r\n\r\n    animals = Array.from(document.querySelectorAll('.animal'));\r\n}\r\n\r\nfunction changeAreasLeft() {\r\n    switch (true) {\r\n        case petsAnimals.classList.contains('first'):\r\n            petsAnimals.classList.remove('first');\r\n            petsAnimals.classList.add('second');\r\n            deleteArea(areaA);\r\n            deleteArea(areaB);\r\n            assighnAreas(areaA);\r\n            assighnAreas(areaB);\r\n            break;\r\n        case petsAnimals.classList.contains('second'):\r\n            petsAnimals.classList.remove('second');\r\n            petsAnimals.classList.add('third');\r\n            deleteArea(areaB);\r\n            deleteArea(areaC);\r\n            assighnAreas(areaB);\r\n            assighnAreas(areaC);\r\n            break;\r\n        case petsAnimals.classList.contains('third'):\r\n            petsAnimals.classList.remove('third');\r\n            petsAnimals.classList.add('first');\r\n            deleteArea(areaC);\r\n            deleteArea(areaA);\r\n            assighnAreas(areaC);\r\n            assighnAreas(areaA);\r\n            break;\r\n    }\r\n}\r\n\r\nfunction changeAreasRight() {\r\n    switch (true) {\r\n        case petsAnimals.classList.contains('third'):\r\n            petsAnimals.classList.remove('third');\r\n            petsAnimals.classList.add('second');\r\n            deleteArea(areaA);\r\n            deleteArea(areaB);\r\n            assighnAreas(areaA);\r\n            assighnAreas(areaB);\r\n            break;\r\n        case petsAnimals.classList.contains('first'):\r\n            petsAnimals.classList.remove('first');\r\n            petsAnimals.classList.add('third');\r\n            deleteArea(areaB);\r\n            deleteArea(areaC);\r\n            assighnAreas(areaB);\r\n            assighnAreas(areaC);\r\n            break;\r\n        case petsAnimals.classList.contains('second'):\r\n            petsAnimals.classList.remove('second');\r\n            petsAnimals.classList.add('first');\r\n            deleteArea(areaC);\r\n            deleteArea(areaA);\r\n            assighnAreas(areaC);\r\n            assighnAreas(areaA);\r\n            break;\r\n    }\r\n}\r\n\r\nassighnAreas(areaA);\r\nassighnAreas(areaB);\r\nassighnAreas(areaC);\r\ndeleteArea(areaA)\r\nassighnAreas(areaA);\r\n\r\npetsArrowLeft.addEventListener('click', () => {\r\n    petsArrowLeft.classList.add('disabled_button');\r\n    petsArrowRight.classList.add('disabled_button');\r\n    petsAnimals.classList.add('transitionOn')\r\n    petsAnimals.classList.add('move_left');\r\n    setTimeout(() => {\r\n        petsAnimals.classList.remove('transitionOn')\r\n        changeAreasLeft();\r\n        petsAnimals.classList.remove('move_left');\r\n        petsArrowLeft.classList.remove('disabled_button');\r\n        petsArrowRight.classList.remove('disabled_button');\r\n    }, 1000)\r\n})\r\n\r\npetsArrowRight.addEventListener('click', () => {\r\n    petsArrowLeft.classList.add('disabled_button');\r\n    petsArrowRight.classList.add('disabled_button');\r\n    petsAnimals.classList.add('transitionOn')\r\n    petsAnimals.classList.add('move_right');\r\n    setTimeout(() => {\r\n        petsAnimals.classList.remove('transitionOn')\r\n        changeAreasRight();\r\n        petsAnimals.classList.remove('move_right');\r\n        petsArrowLeft.classList.remove('disabled_button');\r\n        petsArrowRight.classList.remove('disabled_button');\r\n    }, 1000)\r\n})\r\n\r\n//testimonials slider\r\nlet testimonialsWrapper = document.querySelector('.testimonials__wrapper');\r\nlet names = [\r\n    'Maurice Shepard',\r\n    'Alexander Frederick',\r\n    'Arnould Bachelot',\r\n    'Huistase Brian',\r\n    'Paul Gruber',\r\n    'Tim Mayr',\r\n    'Martino Calbo',\r\n    'Bardo De Calchano',\r\n    'Men De Grizio',\r\n    'Ruberte Quadrado',\r\n    'Aimar Kühn',\r\n    'Ingbert Wahl',\r\n    'Quintus Asina',\r\n    'Titus Aurelius'\r\n];\r\n\r\nlet avatars = [\r\n    'avatar1',\r\n    'avatar2',\r\n    'avatar3',\r\n    'avatar4',\r\n    'avatar5',\r\n    'avatar6',\r\n    'avatar7',\r\n    'avatar8',\r\n    'avatar9',\r\n    'avatar10',\r\n    'avatar11',\r\n];\r\n\r\nlet reviewTime = [\r\n    'Today',\r\n    'Yesterday',\r\n    'Long ago',\r\n    'This week',\r\n]\r\n\r\nlet reviewerLocation = [\r\n    'Austria',\r\n    'USA',\r\n    'Canada',\r\n    'Mexica',\r\n    'Finland',\r\n    'Georgia',\r\n    'Ukraine',\r\n    'Norwey',\r\n    'Finland',\r\n    'China',\r\n    'Singapore'\r\n]\r\n\r\nlet reviews = [\r\n    'As a breeder of exotic animals and alternative livestock, and as the editor and publisher of a magazine which educates people on these animals, it has been a pleasure getting to know the owners of The Oshawa Zoo. They display some of the animals that were born on my farm because I appreciate the facility and the care given to them at Oshawa Zoo. Not only is this zoo a fun place to visit, but it is dedicated to giving its animals a good place in which to live out their lives. I highly recommend seeing for yourself the variety of contented animals found on display within its gates.',\r\n\r\n    'The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.',\r\n\r\n    'Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. Myson delighted very much ljves to watch gouillas.',\r\n\r\n    'The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.',\r\n\r\n    'My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas. Online zoo is one jf the ways to instill a love for animals.The best online zoo I’ve met. My son delighted very much ljves to watch gouillas.',\r\n\r\n    'A fantastic experience for kids and adults alike! If anyone is looking for something to do around Oshawa, the Oshawa Zoo Fun Farm is the place! Plenty of friendly animals, both domestic and exotic. Kids had a wonderful time, got to know and like the animals, especially the babies. They were thrilled to get close to them, be able to feed them and watch them play. We will certainly be back soon to see how our new friends have grown and take more pictures.',\r\n\r\n    'I have been coming to the Oshawa zoo for years with my family. We so enjoy the relaxed atmosphere and the friendly and dedicated staff as well as the ever-evolving selection of animals from around the globe. We are fortunate to have the expertise of the Connell family who are world-renowned zoo-keepers with generations of experience --right here at our local zoo! THANK YOU for sharing these fascinating animal friends with us so that we may learn and increase our understanding of the animal kingdom.'\r\n]\r\n\r\nlet testimonialsInput = document.querySelector('.testimonials_input');\r\n\r\nnames.sort(() => (Math.random() > .5) ? 1 : -1);\r\navatars.sort(() => (Math.random() > .5) ? 1 : -1);\r\nreviewerLocation.sort(() => (Math.random() > .5) ? 1 : -1);\r\n\r\nfor (let i = 0; i < 11; i++) {\r\n    testimonialsWrapper.insertAdjacentHTML('afterbegin', `\r\n    <div class=\"testimonials__card\">\r\n                    <div class=\"testimonials__card_header\">\r\n                        <div class=\"reviewerAvatar ${avatars.shift()}\"></div>\r\n                        <div class=\"reviewerInformation\">\r\n                            <p class=\"reviewerName\">${names.shift()}</p>\r\n                            <p class=\"review_timeAndLocation\">Local ${reviewerLocation.shift()}<span>&#8226;</span>${reviewTime[Math.floor(Math.random() * reviewTime.length)]}</p>\r\n                        </div>\r\n                    </div>\r\n                    <p class=\"testimonial__card_text\">${reviews[Math.floor(Math.random() * reviews.length)]}\r\n                    </p>\r\n                </div>\r\n    `)\r\n}\r\nlet testimonialsCards = Array.from(document.querySelectorAll('.testimonials__card'));\r\n\r\ntestimonialsInput.addEventListener('input', () => {\r\n    testimonialsCards.forEach(e => (\r\n        e.style.left = `${-((testimonialsInput.value - 1) * (testimonialsCards[0].clientWidth + 29))}px`\r\n    ))\r\n})\r\n\r\naddEventListener('resize', (event) => {\r\n    if (window.innerWidth < 1000) {\r\n        testimonialsCards.forEach(e => (\r\n            e.style.left = `0px`\r\n        ))\r\n    }\r\n});\r\n\r\n//testimonials popup\r\nlet testimonialsPopup = document.querySelector('.testimonials_popup');\r\nlet popupClose = document.querySelector('.popup_close');\r\nlet testimonialsCover = document.querySelector('.testimonials_cover')\r\n\r\ntestimonialsCards.forEach(e => (\r\n    e.addEventListener('click', () => {\r\n        if (window.innerWidth < 1000) {\r\n            testimonialsPopup.classList.remove('hide');\r\n            testimonialsPopup.innerHTML = e.innerHTML + '<div class=\"popup_close\"></div>';\r\n            popupClose = document.querySelector('.popup_close');\r\n            testimonialsCover.classList.remove('hide');\r\n\r\n        }\r\n    })\r\n))\r\n\r\ndocument.addEventListener('click', (e) => {\r\n    const withinPopupButtonBoundaries = e.composedPath().includes(popupClose);\r\n    const withinTestimonialsCoverBoundaries = e.composedPath().includes(testimonialsCover);\r\n\r\n    if (withinPopupButtonBoundaries || withinTestimonialsCoverBoundaries) {\r\n        testimonialsPopup.classList.add('hide');\r\n        testimonialsCover.classList.add('hide');\r\n        // headerNavline.classList.remove('hide');\r\n        // body.classList.remove('shadow')\r\n    }\r\n})\r\n\r\n\r\n\r\n\r\n\r\n\n\n//# sourceURL=webpack://online-zoo/./src/index.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"index": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunkonline_zoo"] = self["webpackChunkonline_zoo"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["stylesheets_main_scss"], () => (__webpack_require__("./src/index.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;