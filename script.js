const presets = {
  quote: {
    name: "Testimonial Quote",
    signal: "The project went well and you want a short written testimonial you can reuse publicly.",
    email:
      "Really appreciate working together on this. Since the result landed well, I wanted to ask for a short testimonial I could use when explaining this kind of work to future clients.",
    dm:
      "Quick ask while the project is still fresh: would you be open to a short testimonial quote I can reuse publicly?",
    case:
      "Suggested frame: keep the ask small and specific, such as two lines on what changed, what felt useful, and who the work helped.",
    referral:
      "If someone in your circle is dealing with a similar bottleneck, a quick intro would also be deeply useful.",
  },
  caseStudy: {
    name: "Case Study Permission",
    signal: "The work created a solid before-and-after story and you want permission to turn it into a public case study.",
    email:
      "This project created a useful before-and-after story. I wanted to ask whether you would be comfortable with me turning it into a short case study, with any details reviewed or anonymized as needed.",
    dm:
      "Would you be open to a short case study version of this project if I keep it accurate and easy for you to approve?",
    case:
      "Suggested frame: offer review rights, light editing, and anonymization so the client does not feel trapped by the ask.",
    referral:
      "If the case study is useful, I can also turn it into a short proof asset you could share internally or with peers.",
  },
  referral: {
    name: "Referral Ask",
    signal: "The client is happy and the best next ask is an introduction to similar buyers.",
    email:
      "Since this engagement went well, I wanted to ask one practical favor: if someone in your network is facing a similar problem, I would appreciate a direct introduction.",
    dm:
      "Small ask from my side: if one or two people come to mind with a similar need, I would appreciate an intro.",
    case:
      "Suggested frame: make the referral request narrow by naming the kind of person, team, or problem you help best.",
    referral:
      "The easier you make the intro target to picture, the more likely the client is to actually send it.",
  },
  video: {
    name: "Video Or Voice Testimonial",
    signal: "The result is strong enough that richer social proof could materially help future sales.",
    email:
      "Because the outcome here was strong, I wanted to see whether you would be open to a very short video or voice testimonial. Even sixty seconds would be enough.",
    dm:
      "Would you be open to a quick voice note or short video testimonial? Even a minute would help a lot.",
    case:
      "Suggested frame: reduce the ask by making the time small, the format flexible, and the prompt simple.",
    referral:
      "If recording feels heavy, fall back to a written quote or a quick intro to someone similar.",
  },
  permission: {
    name: "Logo And Name Permission",
    signal: "The client may allow you to use their name, logo, or project publicly as credibility.",
    email:
      "I also wanted to ask whether I can reference your name or logo when showing this type of work. I would keep that use accurate, selective, and easy for you to review.",
    dm:
      "Separate small ask: would you be comfortable with me referencing your brand or project publicly as proof of this work?",
    case:
      "Suggested frame: make it clear what exactly would be shown and give them a clean no-pressure review step.",
    referral:
      "Permission to name the client often helps as much as a quote, especially when selling similar work later.",
  },
};

const clientLabels = {
  founder: "founder",
  marketing: "marketing team",
  agency: "agency partner",
  operator: "operator",
};

const workLabels = {
  audit: "audit or strategy work",
  build: "project build",
  sprint: "one-off sprint",
  launch: "launch or campaign push",
};

const assetLabels = {
  quote: "short testimonial quote",
  case: "case study permission",
  referral: "referral or intro",
  video: "video or voice testimonial",
};

const toneLines = {
  calm: "Keep the tone calm, appreciative, and low-pressure.",
  warm: "Keep the tone warm and human.",
  firm: "Keep the tone clear and commercially aware.",
  direct: "Keep the tone direct and efficient.",
};

const askLines = {
  1: "Use a very soft ask.",
  2: "Use a light ask with low friction.",
  3: "Use a balanced ask with one clear request.",
  4: "Use a firmer ask and make the format obvious.",
  5: "Use a direct ask and reduce room for vagueness.",
};

const emphasisMap = {
  result: "the result achieved",
  ease: "making the ask easy to answer",
  specific: "one specific format",
  permission: "permission to reuse it publicly",
  intro: "an intro to similar contacts",
};

const presetSelect = document.getElementById("preset");
const presetGrid = document.getElementById("presetGrid");
const form = document.getElementById("proofForm");
const askStrengthInput = document.getElementById("askStrength");
const askStrengthValue = document.getElementById("askStrengthValue");
const sampleButton = document.getElementById("sampleButton");
const walletAddress = document.getElementById("walletAddress");
const copyWalletButton = document.getElementById("copyWalletButton");

const emailTitle = document.getElementById("emailTitle");
const dmTitle = document.getElementById("dmTitle");
const caseTitle = document.getElementById("caseTitle");
const emailText = document.getElementById("emailText");
const dmText = document.getElementById("dmText");
const caseText = document.getElementById("caseText");
const referralText = document.getElementById("referralText");
const ctaText = document.getElementById("ctaText");
const paymentText = document.getElementById("paymentText");

function selectedEmphasis() {
  return [...form.querySelectorAll('input[type="checkbox"]:checked')].map((input) => emphasisMap[input.value]);
}

function state() {
  return {
    presetKey: presetSelect.value,
    clientType: document.getElementById("clientType").value,
    workType: document.getElementById("workType").value,
    assetType: document.getElementById("assetType").value,
    tone: document.getElementById("tone").value,
    askStrength: Number(askStrengthInput.value),
    emphasis: selectedEmphasis(),
    context: document.getElementById("context").value.trim(),
  };
}

function askLabel(level) {
  if (level <= 2) return "Soft";
  if (level === 3) return "Balanced";
  if (level === 4) return "Firm";
  return "Direct";
}

function renderPresetCards(activeKey) {
  presetGrid.innerHTML = "";

  Object.entries(presets).forEach(([key, preset]) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = `preset-card${activeKey === key ? " is-active" : ""}`;
    card.innerHTML = `
      <p class="eyebrow">Preset</p>
      <h3>${preset.name}</h3>
      <strong>${preset.signal}</strong>
    `;

    card.addEventListener("click", () => {
      presetSelect.value = key;
      update();
    });

    presetGrid.appendChild(card);
  });
}

function emphasisLine(items) {
  if (!items.length) {
    return "Keep the ask specific and easy to complete.";
  }

  return `Emphasize ${items.join(", ")}.`;
}

function contextLine(note) {
  if (!note) {
    return "Context: make the ask smaller than a favor and clearer than a general compliment.";
  }

  return `Context: ${note}.`;
}

function buildReply(base, data, mode) {
  const closeLine =
    mode === "case"
      ? "Make the review step explicit so the client feels safe saying yes."
      : "Close with one simple action the client can take quickly.";

  return [
    base,
    "",
    `Client: ${clientLabels[data.clientType]}. Completed work: ${workLabels[data.workType]}. Requested asset: ${assetLabels[data.assetType]}.`,
    toneLines[data.tone],
    askLines[data.askStrength],
    emphasisLine(data.emphasis),
    contextLine(data.context),
    closeLine,
  ].join("\n");
}

function buildOutput(data) {
  const preset = presets[data.presetKey];
  const email = buildReply(preset.email, data, "email");
  const dm = buildReply(preset.dm, data, "dm");
  const caseNote = buildReply(preset.case, data, "case");

  const referral = [
    preset.referral,
    `Tone: ${toneLines[data.tone]}`,
    `Ask strength: ${askLabel(data.askStrength)}.`,
    "If relevant, name the exact kind of person or company you want the intro to point toward.",
  ].join("\n");

  const cta = [
    `Suggested close CTA for this ${clientLabels[data.clientType]} client:`,
    "",
    `If you are open to it, send over a short ${assetLabels[data.assetType]} reply here and I can shape it into the cleanest reusable version from my side.`,
  ].join("\n");

  const payment = [
    "Preferred settlement: USDT or ETH to 0xB3e9568A9cbB624403743340358c85CCce130893",
    "",
    "Use this wallet for testimonial systems, referral-flow rewrites, or custom case study support.",
  ].join("\n");

  return { preset, email, dm, caseNote, referral, cta, payment };
}

function update() {
  const data = state();
  const result = buildOutput(data);

  askStrengthValue.textContent = askLabel(data.askStrength);
  emailTitle.textContent = `${result.preset.name} email`;
  dmTitle.textContent = `${result.preset.name} chat`;
  caseTitle.textContent = `${result.preset.name} permission`;
  emailText.textContent = result.email;
  dmText.textContent = result.dm;
  caseText.textContent = result.caseNote;
  referralText.textContent = result.referral;
  ctaText.textContent = result.cta;
  paymentText.textContent = result.payment;

  renderPresetCards(data.presetKey);
}

function fillPresetOptions() {
  Object.entries(presets).forEach(([key, preset]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = preset.name;
    presetSelect.appendChild(option);
  });
}

function randomChoice(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function loadSample() {
  presetSelect.value = randomChoice(Object.keys(presets));
  document.getElementById("clientType").value = randomChoice(Object.keys(clientLabels));
  document.getElementById("workType").value = randomChoice(Object.keys(workLabels));
  document.getElementById("assetType").value = randomChoice(Object.keys(assetLabels));
  document.getElementById("tone").value = randomChoice(Object.keys(toneLines));
  askStrengthInput.value = String(1 + Math.floor(Math.random() * 5));
  document.getElementById("context").value = randomChoice([
    "The client was happy with the outcome and mentioned the result internally already.",
    "There is a clean before-and-after story that would make a useful case study.",
    "A short intro to similar founders would likely be more useful than a broad referral ask.",
  ]);

  [...form.querySelectorAll('input[type="checkbox"]')].forEach((checkbox) => {
    checkbox.checked = Math.random() > 0.5;
  });

  update();
}

async function copyText(button, text) {
  const original = button.textContent;
  await navigator.clipboard.writeText(text);
  button.textContent = "Copied";
  setTimeout(() => {
    button.textContent = original;
  }, 1400);
}

fillPresetOptions();
presetSelect.value = "quote";

form.addEventListener("input", update);
form.addEventListener("change", update);
sampleButton.addEventListener("click", loadSample);

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.target);
    copyText(button, target.textContent);
  });
});

copyWalletButton.addEventListener("click", () => copyText(copyWalletButton, walletAddress.textContent));

update();
