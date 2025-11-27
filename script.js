const prokerData = {
  "ECHO": "Setiap percakapan punya asal-usul. Konten default ECHO.",
  "Challenge Royale": "Konten default Challenge Royale.",
  "Today's Slide": "Konten default Today's Slide."
};

// Cek admin atau user (sederhana, prompt)
const isAdmin = confirm("Apakah Anda admin? Tekan 'OK' jika admin, 'Cancel' jika user.");

// Generate proker
const prokerGrid = document.querySelector('.proker-grid');

function renderProker() {
  prokerGrid.innerHTML = '';
  for (let key in prokerData) {
    const div = document.createElement('div');
    div.classList.add('proker-item');
    div.innerHTML = `<h3>${key}</h3><p>${prokerData[key].substring(0, 60)}...</p>`;
    div.addEventListener('click', () => openModal(key));
    prokerGrid.appendChild(div);
  }
}

renderProker();

// Modal
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const closeBtn = document.querySelector('.close');
const saveBtn = document.getElementById('save-btn');

function openModal(name) {
  modal.style.display = 'block';
  modalTitle.textContent = name;
  modalText.value = prokerData[name];
  saveBtn.style.display = isAdmin ? 'inline-block' : 'none';
}

closeBtn.onclick = () => { modal.style.display = 'none'; }
window.onclick = (e) => { if(e.target == modal) modal.style.display='none'; }

// Save button
saveBtn.onclick = () => {
  const key = modalTitle.textContent;
  prokerData[key] = modalText.value;
  localStorage.setItem('prokerData', JSON.stringify(prokerData));
  renderProker();
  modal.style.display = 'none';
}

// Load from localStorage
const savedData = JSON.parse(localStorage.getItem('prokerData'));
if(savedData) {
  for(let key in savedData) prokerData[key] = savedData[key];
}
renderProker();
