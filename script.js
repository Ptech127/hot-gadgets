
const phoneContainer = document.getElementById('phoneContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const modal = document.getElementById('detailsModal');
const modalContent = document.getElementById('modalContent');

const lorem = "There are many variations of passages of available, but the majority have suffered";

async function fetchPhones(query = 'iphone') {
  const url = `https://openapi.programming-hero.com/api/phones?search=${query}`;
  const res = await fetch(url);
  const data = await res.json();
  displayPhones(data.data.slice(0, 6)); 
}

function displayPhones(phones) {
  phoneContainer.innerHTML = '';
  phones.forEach(phone => {
    const div = document.createElement('div');
    div.classList.add('phone-card');
    div.innerHTML = `
      <img src="${phone.image}" alt="${phone.phone_name}">
      <h3>${phone.phone_name}</h3>
      <p>${lorem}</p>
      <button class="show-details-btn" onclick="showDetails('${phone.slug}')">SHOW DETAILS</button>
    `;
    phoneContainer.appendChild(div);
  });
}

async function showDetails(slug) {
  const url = `https://openapi.programming-hero.com/api/phone/${slug}`;
  const res = await fetch(url);
  const data = await res.json();
  const phone = data.data;
  
  modalContent.innerHTML = `
    <img src="${phone.image}" alt="">
    <h2>${phone.name}</h2>
    <p><b>Brand:</b> ${phone.brand}</p>
    <p><b>Storage:</b> ${phone.mainFeatures?.storage || 'N/A'}</p>
    <p><b>Display Size:</b> ${phone.mainFeatures?.displaySize || 'N/A'}</p>
    <p><b>ChipSet:</b> ${phone.mainFeatures?.chipSet || 'N/A'}</p>
    <p><b>Memory:</b> ${phone.mainFeatures?.memory || 'N/A'}</p>
    <p><b>Sensors:</b> ${phone.mainFeatures?.sensors?.join(', ') || 'N/A'}</p>
    <button class="close-btn" onclick="modal.style.display='none'">CLOSE</button>
  `;
  modal.style.display = 'block';
}

searchBtn.addEventListener('click', () => fetchPhones(searchInput.value));
window.addEventListener('DOMContentLoaded', () => fetchPhones('iphone'));
