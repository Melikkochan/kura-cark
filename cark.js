let entries = [];
let ticketCounter = 0;
let spinning = false;
let currentRotation = 0;

const nameInput = document.getElementById('nameInput');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');
const ticketList = document.getElementById('ticketList');
const emptyState = document.getElementById('emptyState');
const countText = document.getElementById('countText');
const spinBtn = document.getElementById('spinBtn');
const canvas = document.getElementById('wheelCanvas');
const ctx = canvas.getContext('2d');
const winnerCard = document.getElementById('winnerCard');
const winnerName = document.getElementById('winnerName');
const removeWinnerCheckbox = document.getElementById('removeWinner');

const SEGMENT_COLORS = ['#F1E7D3', '#C9A227', '#1B2A44', '#A1372A', '#E6D7B8', '#2c3f63'];

addBtn.addEventListener('click', addName);
clearBtn.addEventListener('click', clearAll);
spinBtn.addEventListener('click', spinWheel);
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
  currentRotation = 0;
  canvas.style.transition = 'none';
  canvas.style.transform = 'rotate(0deg)';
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
  spinBtn.disabled = entries.length < 2 || spinning;
  drawWheel();
}

function drawWheel() {
  const size = canvas.width;
  const radius = size / 2;
  ctx.clearRect(0, 0, size, size);

  if (entries.length === 0) {
    ctx.beginPath();
    ctx.arc(radius, radius, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#1B2A44';
    ctx.fill();
    ctx.font = '600 15px Inter, sans-serif';
    ctx.fillStyle = 'rgba(241,231,211,0.4)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Katılımcı ekle', radius, radius);
    return;
  }

  const segmentAngle = (Math.PI * 2) / entries.length;

  entries.forEach((entry, i) => {
    const startAngle = i * segmentAngle;
    const endAngle = startAngle + segmentAngle;
    const color = SEGMENT_COLORS[i % SEGMENT_COLORS.length];

    ctx.beginPath();
    ctx.moveTo(radius, radius);
    ctx.arc(radius, radius, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(15,27,46,0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // label
    const isDark = ['#1B2A44', '#A1372A', '#2c3f63'].includes(color);
    ctx.save();
    ctx.translate(radius, radius);
    ctx.rotate(startAngle + segmentAngle / 2);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isDark ? '#F1E7D3' : '#0F1B2E';
    ctx.font = '600 13px "IBM Plex Mono", monospace';
    const label = entry.name.length > 16 ? entry.name.slice(0, 15) + '…' : entry.name;
    ctx.fillText(label, radius - 16, 0);
    ctx.restore();
  });
}

function spinWheel() {
  if (entries.length < 2 || spinning) return;
  spinning = true;
  spinBtn.disabled = true;
  winnerCard.classList.remove('show');

  const segmentAngleDeg = 360 / entries.length;
  const winnerIndex = Math.floor(Math.random() * entries.length);

  // The pointer sits at the top (0deg / 12 o'clock).
  // Canvas segment i spans [i*seg, (i+1)*seg) starting from angle 0 (3 o'clock, clockwise).
  // We rotate the wheel so the middle of the winning segment lands under the top pointer.
  const winnerMidAngle = winnerIndex * segmentAngleDeg + segmentAngleDeg / 2;
  const extraSpins = 6 + Math.floor(Math.random() * 3); // 6-8 full turns
  // Top of the wheel corresponds to 270deg in canvas angle space.
  // We need: (winnerMidAngle + rotation) mod 360 = 270
  const rotationToTop = ((270 - winnerMidAngle) % 360 + 360) % 360;
  const targetRotation = extraSpins * 360 + rotationToTop;

  currentRotation += targetRotation;
  canvas.style.transition = 'transform 4.5s cubic-bezier(0.15, 0.8, 0.1, 1)';
  canvas.style.transform = `rotate(${currentRotation}deg)`;

  setTimeout(() => {
    const winner = entries[winnerIndex];
    winnerName.textContent = winner.name;
    winnerCard.classList.add('show');

    if (removeWinnerCheckbox.checked) {
      entries.splice(winnerIndex, 1);
      // reset rotation baseline so remaining segments redraw cleanly under pointer
      currentRotation = currentRotation % 360;
      canvas.style.transition = 'none';
      canvas.style.transform = `rotate(${currentRotation}deg)`;
    }

    spinning = false;
    render();
  }, 4600);
}

render();
