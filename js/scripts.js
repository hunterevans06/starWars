import { films } from '../data/films.js';

const btnGrid = document.querySelector("#gridIcon");
const btnList = document.querySelector("#listIcon");
const pageBody = document.querySelector("body");
const parentDiv = document.querySelector(".parent");

btnGrid.addEventListener('click', () => pageBody.className = "gridLayout");
btnList.addEventListener('click', () => pageBody.className = "listLayout");

// Populate sections with film data
films.forEach((film, index) => {
    const section = document.createElement('section');
    const imageUrl = `https://resources.dgmuvu.com/films/${index + 1}.webp`;
    section.innerHTML = `
        <img src="${imageUrl}" alt="${film.title} Poster">
        <h2>${film.title}</h2>
        <p><strong>Episode:</strong> ${film.episode_id}</p>
        <p><strong>Director:</strong> ${film.director}</p>
        <p><strong>Producer:</strong> ${film.producer}</p>
        <p><strong>Release Date:</strong> ${film.release_date}</p>
    `;
    parentDiv.appendChild(section);
});

// Remove the sample sections
const sampleSections = document.querySelectorAll('section');
sampleSections.forEach((section, index) => {
    if (index < 15) {
        section.remove();
    }
});