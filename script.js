let entries = [];
let ticketCounter = 0;
let spinning = false;

const nameInput = document.getElementById('nameInput');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const ticketList = document.getElementById('ticketList');
const emptyState = document.getElementById('emptyState');
const countText = document.getElementById('countText');
const drumCount = document.getElementById('drumCount');
const drawBtn = document.getElementById('drawBtn');
const drum = document.getElementById('drum');
const winnerCard = document.getElementById('winnerCard');
const winnerName = document.getElementById('winnerName');
const removeWinnerCheckbox = document.getElementById('removeWinner');

addBtn.addEventListener('click', addName);
clearBtn.addEventListener('click', clearAll);
drawBtn.addEventListener('click', drawWinner);
nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addName();
});

function addName() {
  const val = nameInput.value.trim();
  if (!val) return;
  ticketCounter++;
  entries.push({ id: ticketCounter, name: val });
  nameInput.value = '';
  nameInput.focus();
  render();
}

function removeEntry(id) {
  entries = entries.filter(e => e.id !== id);
  render();
}

function clearAll() {
  entries = [];
  winnerCard.classList.remove('show');
  render();
}

function render() {
  ticketList.innerHTML = '';
  if (entries.length === 0) {
    ticketList.appendChild(emptyState);
  } else {
    entries.forEach((entry, i) => {
      const row = document.createElement('div');
      row.className = 'ticket';

      const num = document.createElement('span');
      num.className = 'num';
      num.textContent = '#' + String(i + 1).padStart(3, '0');

      const name = document.createElement('span');
      name.className = 'name';
      name.textContent = entry.name;

      const del = document.createElement('button');
      del.className = 'del';
      del.textContent = '✕';
      del.addEventListener('click', () => removeEntry(entry.id));

      row.appendChild(num);
      row.appendChild(name);
      row.appendChild(del);
      ticketList.appendChild(row);
    });
  }

  countText.textContent = entries.length + ' katılımcı';
  drumCount.textContent = entries.length;
  drawBtn.disabled = entries.length === 0 || spinning;
}

function drawWinner() {
  if (entries.length === 0 || spinning) return;
  spinning = true;
  drawBtn.disabled = true;
  winnerCard.classList.remove('show');
  drum.classList.add('spinning');

  setTimeout(() => {
    drum.classList.remove('spinning');
    const winnerIndex = Math.floor(Math.random() * entries.length);
    const winner = entries[winnerIndex];

    winnerName.textContent = winner.name;
    winnerCard.classList.add('show');

    if (removeWinnerCheckbox.checked) {
      entries.splice(winnerIndex, 1);
    }

    spinning = false;
    render();
  }, 1400);
}

render();
