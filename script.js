const BASE = 'https://img1.wsimg.com/isteam/ip/5d9ea9ac-1316-46e6-9fc9-1799679168d0';
const CARD_BACK = `${BASE}/RGL_back.jpg`;

const cards = [
  { id:1, name:'Rider', image:`${BASE}/RGL_1_Rider.jpg`, keywords:['News','Visitor','Speed'] },
  { id:2, name:'Clover', image:`${BASE}/RGL_2_Clover.jpg`, keywords:['Luck','Opportunity','Small joy'] },
  { id:3, name:'Ship', image:`${BASE}/RGL_3_Ship.jpg`, keywords:['Travel','Journey','Commerce'] },
  { id:4, name:'House', image:`${BASE}/RGL_4_House.jpg`, keywords:['Home','Family','Stability'] },
  { id:5, name:'Tree', image:`${BASE}/RGL_5_Tree.jpg`, keywords:['Health','Growth','Roots'] },
  { id:6, name:'Clouds', image:`${BASE}/RGL_6_Clouds.jpg`, keywords:['Confusion','Doubt','Uncertainty'] },
  { id:7, name:'Snake', image:`${BASE}/RGL_7_Snake.jpg`, keywords:['Deception','Complication','Detour'] },
  { id:8, name:'Coffin', image:`${BASE}/RGL_8_Coffin.jpg`, keywords:['Ending','Transformation','Loss'] },
  { id:9, name:'Bouquet', image:`${BASE}/RGL_9_Bouquet.jpg`, keywords:['Gift','Beauty','Happiness'] },
  { id:10, name:'Scythe', image:`${BASE}/RGL_10_Scythe.jpg`, keywords:['Sudden change','Decision','Danger'] },
  { id:11, name:'Whip', image:`${BASE}/RGL_11_Whip.jpg`, keywords:['Conflict','Repetition','Debate'] },
  { id:12, name:'Birds', image:`${BASE}/RGL_12_Birds.jpg`, keywords:['Communication','Anxiety','Couple'] },
  { id:13, name:'Child', image:`${BASE}/RGL_13_Child.jpg`, keywords:['New beginning','Innocence','Small'] },
  { id:14, name:'Fox', image:`${BASE}/RGL_14_Fox.jpg`, keywords:['Cunning','Work','Suspicion'] },
  { id:15, name:'Bear', image:`${BASE}/RGL_15_Bear.jpg`, keywords:['Power','Boss','Finances'] },
  { id:16, name:'Stars', image:`${BASE}/RGL_16_Stars.jpg`, keywords:['Hope','Guidance','Spirituality'] },
  { id:17, name:'Stork', image:`${BASE}/RGL_17_Stork.jpg`, keywords:['Change','Relocation','Improvement'] },
  { id:18, name:'Dog', image:`${BASE}/RGL_18_Dog.jpg`, keywords:['Loyalty','Friend','Trust'] },
  { id:19, name:'Tower', image:`${BASE}/RGL_19_Tower.jpg`, keywords:['Authority','Solitude','Institution'] },
  { id:20, name:'Garden', image:`${BASE}/RGL_20_Garden.jpg`, keywords:['Public','Society','Gathering'] },
  { id:21, name:'Mountain', image:`${BASE}/RGL_21_Mountain.jpg`, keywords:['Obstacle','Delay','Challenge'] },
  { id:22, name:'Crossroads', image:`${BASE}/RGL_22_Crossroads.jpg`, keywords:['Choice','Options','Decision'] },
  { id:23, name:'Mice', image:`${BASE}/RGL_23_Mice.jpg`, keywords:['Loss','Stress','Theft'] },
  { id:24, name:'Heart', image:`${BASE}/RGL_24_Heart.jpg`, keywords:['Love','Romance','Passion'] },
  { id:25, name:'Ring', image:`${BASE}/RGL_25_Ring.jpg`, keywords:['Commitment','Contract','Partnership'] },
  { id:26, name:'Book', image:`${BASE}/RGL_26_Book.jpg`, keywords:['Secret','Knowledge','Education'] },
  { id:27, name:'Letter', image:`${BASE}/RGL_27_Letter.jpg`, keywords:['Message','Document','Email'] },
  { id:28, name:'Man', image:`${BASE}/RGL_28_Man1-dca916b.jpg`, keywords:['Male querent','Significant man'] },
  { id:29, name:'Man (Alt)', image:`${BASE}/RGL_28_Man2-4d7f3cf.jpg`, keywords:['Male querent','Significant man'] },
  { id:30, name:'Woman', image:`${BASE}/RGL_29_Woman1.jpg`, keywords:['Female querent','Significant woman'] },
  { id:31, name:'Woman (Alt)', image:`${BASE}/RGL_29_Woman2.jpg`, keywords:['Female querent','Significant woman'] },
  { id:32, name:'Lilies', image:`${BASE}/RGL_30_Lilies.jpg`, keywords:['Maturity','Wisdom','Sensuality'] },
  { id:33, name:'Sun', image:`${BASE}/RGL_31_Sun.jpg`, keywords:['Success','Vitality','Happiness'] },
  { id:34, name:'Moon', image:`${BASE}/RGL_32_Moon.jpg`, keywords:['Emotions','Intuition','Recognition'] },
  { id:35, name:'Key', image:`${BASE}/RGL_33_Key.jpg`, keywords:['Solution','Achievement','Certainty'] },
  { id:36, name:'Fish', image:`${BASE}/RGL_34_Fish.jpg`, keywords:['Money','Abundance','Independence'] },
  { id:37, name:'Anchor', image:`${BASE}/RGL_35_Anchor.jpg`, keywords:['Stability','Perseverance','Work'] },
  { id:38, name:'Cross', image:`${BASE}/RGL_36_Cross.jpg`, keywords:['Burden','Faith','Suffering'] },
  { id:39, name:'Spirit', image:`${BASE}/RGL_37_Spirit.jpg`, keywords:['Spirituality','Divine','Higher self'] },
  { id:40, name:'Incense Burner', image:`${BASE}/RGL_38_Incense%20Burner.jpg`, keywords:['Purification','Prayer','Ritual'] },
  { id:41, name:'Bed', image:`${BASE}/RGL_39_Bed.jpg`, keywords:['Rest','Intimacy','Recovery'] },
  { id:42, name:'Market', image:`${BASE}/RGL_40_Market.jpg`, keywords:['Trade','Exchange','Abundance'] },
];

const gtCards = cards.filter(c => c.id !== 29 && c.id !== 31);
const GT_HOUSE_NAMES = gtCards.map(c => c.name);

let selectedContext = '';
let selectedSpread = '';
let drawnCards = [];
let options = ['', ''];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

// Audio
const shufflingAudio = document.getElementById('shuffling-audio');
let audioContext = null;
let userHasInteracted = false;
let isShufflingSound = false;

function initAudioContext() {
  if (audioContext) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioContext = new AC();
  } catch(e) {}
}

function handleUserInteraction() {
  if (userHasInteracted) return;
  userHasInteracted = true;
  initAudioContext();
  if (audioContext && audioContext.state === 'suspended') audioContext.resume();
  if (shufflingAudio) shufflingAudio.load();
}

['click','touchstart','keydown'].forEach(ev => {
  document.addEventListener(ev, handleUserInteraction, { once: true });
});

function createShuffleSound() {
  if (!audioContext || audioContext.state !== 'running') return;
  try {
    const duration = 0.15 + Math.random() * 0.1;
    const sr = audioContext.sampleRate;
    const frames = sr * duration;
    const buf = audioContext.createBuffer(1, frames, sr);
    const data = buf.getChannelData(0);
    let brown = 0;
    for (let i = 0; i < frames; i++) {
      const white = Math.random() * 2 - 1;
      brown = (brown + 0.02 * white) / 1.02;
      const env = Math.sin(i / frames * Math.PI);
      data[i] = brown * env * 0.2;
    }
    const src = audioContext.createBufferSource();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    src.buffer = buf;
    filter.type = 'lowpass';
    filter.frequency.value = 1000 + Math.random() * 600;
    filter.Q.value = 0.3;
    const now = audioContext.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.8, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
    src.connect(filter); filter.connect(gain); gain.connect(audioContext.destination);
    src.start(now); src.stop(now + duration);
  } catch(e) {}
}

function startShufflingAudio() {
  handleUserInteraction();
  if (shufflingAudio) {
    shufflingAudio.currentTime = 0;
    shufflingAudio.volume = 0.4;
    const p = shufflingAudio.play();
    if (p) p.catch(() => startFallbackAudio());
  } else {
    startFallbackAudio();
  }
}

function startFallbackAudio() {
  if (!audioContext || isShufflingSound) return;
  isShufflingSound = true;
  if (audioContext.state === 'suspended') audioContext.resume();
  function loop() {
    if (!isShufflingSound) return;
    createShuffleSound();
    setTimeout(loop, 250 + Math.random() * 150);
  }
  loop();
}

function stopShufflingAudio() {
  if (shufflingAudio) { shufflingAudio.pause(); shufflingAudio.currentTime = 0; }
  isShufflingSound = false;
}

const stepHistory = [];

function showStep(id) {
  const currentActive = document.querySelector('.step.active');
  if (currentActive) stepHistory.push(currentActive.id.replace('step-', ''));
  $$('.step').forEach(s => s.classList.remove('active'));
  $(`#step-${id}`).classList.add('active');
  // Show/hide back button
  const backBtn = $('#btn-back');
  if (backBtn) backBtn.classList.toggle('hidden', id === 'context' || id === 'reveal');
}

function goBack() {
  if (stepHistory.length > 0) {
    const prev = stepHistory.pop();
    $$('.step').forEach(s => s.classList.remove('active'));
    $(`#step-${prev}`).classList.add('active');
    const backBtn = $('#btn-back');
    if (backBtn) backBtn.classList.toggle('hidden', prev === 'context');
  }
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function optionLabel(i) { return String.fromCharCode(65 + i); }

// Back button
$('#btn-back').addEventListener('click', goBack);

// Context
$$('.context-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedContext = btn.dataset.context;
    showStep('spread');
  });
});

// Spread buttons
$$('.spread-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedSpread = btn.dataset.spread;
    // Set up question step
    $('#selected-context').textContent = selectedContext;
    // Show/hide options section
    const optionsSection = $('#options-section');
    if (selectedSpread === 'optionAB') {
      optionsSection.classList.remove('hidden');
      options = ['', ''];
      renderOptionInputs();
    } else {
      optionsSection.classList.add('hidden');
    }
    showStep('question');
  });
});

function renderOptionInputs() {
  const container = $('#option-inputs');
  container.innerHTML = '';
  options.forEach((val, i) => {
    const row = document.createElement('div');
    row.className = 'option-input-row';
    row.innerHTML = `
      <span class="option-input-label">Option ${optionLabel(i)}</span>
      <input type="text" class="text-input option-val" data-index="${i}" placeholder="Option ${optionLabel(i)}" value="${val}" />
      ${options.length > 2 ? `<button class="btn-remove-option" data-index="${i}">✕</button>` : ''}
    `;
    container.appendChild(row);
  });
  // Re-bind events
  container.querySelectorAll('.option-val').forEach(inp => {
    inp.addEventListener('input', (e) => {
      options[parseInt(e.target.dataset.index)] = e.target.value;
      checkQuestionReady();
    });
  });
  container.querySelectorAll('.btn-remove-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.index);
      options.splice(idx, 1);
      renderOptionInputs();
      checkQuestionReady();
    });
  });
}

$('#btn-add-option').addEventListener('click', () => {
  options.push('');
  renderOptionInputs();
  checkQuestionReady();
});

// Question input
$('#question-input').addEventListener('input', checkQuestionReady);

function checkQuestionReady() {
  const q = $('#question-input').value.trim();
  let ready = !!q;
  if (selectedSpread === 'optionAB') {
    ready = ready && options.every(o => o.trim() !== '');
  }
  $('#btn-to-shuffle').disabled = !ready;
}

$('#btn-to-shuffle').addEventListener('click', () => showStep('shuffle'));

// Shuffle
$('#btn-shuffle').addEventListener('click', () => {
  const stack = $('#card-stack');
  const title = $('#shuffle-title');
  const btn = $('#btn-shuffle');

  stack.classList.remove('float-anim');
  stack.classList.add('shuffle-active');
  title.textContent = 'Shuffling the Cards...';
  btn.classList.add('hidden');
  startShufflingAudio();

  setTimeout(() => {
    stopShufflingAudio();
    stack.classList.remove('shuffle-active');

    let count, deck;
    if (selectedSpread === 'line5') { count = 5; deck = cards; }
    else if (selectedSpread === 'line7') { count = 7; deck = cards; }
    else if (selectedSpread === 'box9') { count = 9; deck = cards; }
    else if (selectedSpread === 'optionAB') { count = options.length * 3; deck = cards; }
    else if (selectedSpread === 'grandTableau') { count = 40; deck = gtCards; }
    else { count = 5; deck = cards; }

    drawnCards = shuffleArray(deck).slice(0, count);
    renderReveal();
  }, 4000);
});

function renderReveal() {
  const row = $('#cards-row');
  row.innerHTML = '';
  row.className = 'cards-row';

  $('#reveal-context').textContent = selectedContext;
  $('#reveal-question').textContent = $('#question-input').value.trim();
  $('#option-labels').classList.add('hidden');
  $('#card-meanings').classList.add('hidden');

  if (selectedSpread === 'optionAB') {
    row.className = 'option-columns';
    row.style.gridTemplateColumns = `repeat(${options.length}, 1fr)`;

    options.forEach((opt, colIdx) => {
      const col = document.createElement('div');
      col.className = 'option-column';
      const label = document.createElement('div');
      label.className = 'option-label';
      label.textContent = opt || `Option ${optionLabel(colIdx)}`;
      col.appendChild(label);
      for (let r = 0; r < 3; r++) {
        const globalIdx = colIdx * 3 + r;
        const card = drawnCards[globalIdx];
        if (!card) continue;
        const slot = document.createElement('div');
        slot.className = 'card-slot';
        slot.innerHTML = `
          <div class="card-inner" id="card-${globalIdx}">
            <div class="card-face card-back"><img src="${CARD_BACK}" alt="Card back" /></div>
            <div class="card-face card-front"><img src="${card.image}" alt="${card.name}" /></div>
          </div>
        `;
        col.appendChild(slot);
      }
      row.appendChild(col);
    });
  } else {
    if (selectedSpread === 'box9') row.classList.add('grid-box');
    else if (selectedSpread === 'grandTableau') row.classList.add('grid-gt');
    else if (selectedSpread === 'line7') row.classList.add('spread-line7');

    drawnCards.forEach((card, i) => {
      const slot = document.createElement('div');
      slot.className = 'card-slot';
      slot.innerHTML = `
        <div class="card-inner" id="card-${i}">
          <div class="card-face card-back"><img src="${CARD_BACK}" alt="Card back" /></div>
          <div class="card-face card-front"><img src="${card.image}" alt="${card.name}" /></div>
        </div>
      `;
      row.appendChild(slot);
    });
  }

  showStep('reveal');

  const delay = selectedSpread === 'grandTableau' ? 150 : 700;
  drawnCards.forEach((_, i) => {
    setTimeout(() => {
      $(`#card-${i}`).classList.add('flipped');
      // Show meanings list after last card
      if (i === drawnCards.length - 1) {
        renderMeanings();
      }
    }, 600 + i * delay);
  });
}

function renderMeanings() {
  const container = $('#card-meanings');
  container.innerHTML = '<h3>Card Meanings</h3>';
  const grid = document.createElement('div');
  grid.className = 'meanings-grid';
  drawnCards.forEach((card, i) => {
    const item = document.createElement('div');
    item.className = 'meaning-item';
    const housePart = selectedSpread === 'grandTableau' ? ` (in the house of ${GT_HOUSE_NAMES[i]})` : '';
    item.innerHTML = `<span class="meaning-name">${card.name}${housePart}:</span> <span class="meaning-keywords">${card.keywords.join(' · ')}</span>`;
    grid.appendChild(item);
  });
  container.appendChild(grid);
  container.classList.remove('hidden');
}

// New reading
$('#btn-new-reading').addEventListener('click', () => {
  selectedContext = '';
  selectedSpread = '';
  drawnCards = [];
  options = ['', ''];
  $('#question-input').value = '';
  $('#btn-to-shuffle').disabled = true;
  $('#shuffle-title').textContent = 'Ready to Shuffle';
  $('#btn-shuffle').classList.remove('hidden');
  $('#card-stack').classList.add('float-anim');
  $('#option-labels').classList.add('hidden');
  $('#options-section').classList.add('hidden');
  $('#card-meanings').classList.add('hidden');
  stepHistory.length = 0;
  showStep('context');
});
