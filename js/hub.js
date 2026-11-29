const IMG = {
  scene: "pic/1.png",
  hub: "pic/hub_2.png",
  feeder: "pic/feeder_2.png",
  fountain: "pic/water2.png",
  litter: "pic/lashi_2.png",
  camera: "pic/cemera_3.png",
  radar: "pic/radar_3.png"
};

const devices = [
  {
    id: "hub",
    name: "Mobile Hub",
    blurb: "Patrols the room. The camera identifies pets. LiDAR and ranging handle the map and stops.",
    image: IMG.hub,
    scene: { dot: [280, 760], elbow: [120, 620], text: [20, 610], anchor: "start" },
    parts: [
      { id: "lidar", name: "LiDAR", place: "Top", dot: [500, 330], elbow: [640, 70], text: [655, 62], anchor: "start", detail: IMG.radar, uses: ["Scans the room from the top of the hub and turns those distances into a 2D floor map.", "The hub’s position is marked on that map.", "A room such as the balcony can be marked as a no-go zone."] },
      { id: "stop", name: "Stop button", place: "Top, beside the LiDAR", dot: [370, 430], elbow: [40, 250], text: [55, 242], anchor: "start", uses: ["Stops the hub immediately. The stop stays on the local controller and does not need the network."] },
      { id: "camera", name: "RGB camera", place: "Front, angled toward the floor", dot: [640, 480], elbow: [40, 520], text: [55, 512], anchor: "start", detail: IMG.camera, uses: ["Detects and tracks pets, then matches face and coat to an enrolled profile.", "Pet A at the bowl is recorded as eating. Pet B, outside the bowl zone, is not.", "The bowl scale is read with the frame. Here the weight falls by 12 g while Pet A eats.", "The event stored is pet A, feeding, bowl delta −12 g."] },
      { id: "mic", name: "Microphone", place: "Beside the camera", dot: [710, 455], elbow: [40, 680], text: [55, 672], anchor: "start", uses: ["Captures vocal cues. With the video, these can flag possible distress and play an owner-approved recording."] },
      { id: "tof", name: "ToF", place: "Lower front", dot: [520, 690], elbow: [40, 840], text: [55, 832], anchor: "start", uses: ["Measures how close an object is so the hub can slow or stop, including when a pet steps in front."] },
      { id: "led", name: "Status LED", place: "Lower front", dot: [690, 710], elbow: [860, 840], text: [875, 832], anchor: "start", uses: ["Shows the current state, such as patrol, stopped, charging, or waiting to sync."] },
      { id: "speaker", name: "Speaker", place: "Rear", dot: [1290, 210], elbow: [1500, 70], text: [1360, 60], anchor: "end", uses: ["Plays a local cue or an owner-approved recording."] },
      { id: "charge", name: "Charging port", place: "Lower rear", dot: [1320, 380], elbow: [1640, 250], text: [1625, 242], anchor: "end", uses: ["The first release is plugged in by hand. Automatic return-to-dock comes later."] },
      { id: "cliff", name: "Cliff IR", place: "Underside, front edge", dot: [1200, 560], elbow: [1640, 520], text: [1625, 512], anchor: "end", uses: ["Looks for the expected floor reflection and can stop the hub at a possible drop. This protects the hub."] },
      { id: "wheels", name: "Drive wheels", place: "Left and right", dot: [1120, 730], elbow: [420, 910], text: [405, 902], anchor: "end", uses: ["The two wheels move, turn, and stop the hub."] },
      { id: "caster", name: "Rear caster", place: "Rear underside", dot: [1330, 850], elbow: [1640, 900], text: [1625, 892], anchor: "end", uses: ["A passive wheel that lets the drive wheels steer. It does not drive or measure distance."] }
    ]
  },
  {
    id: "feeder",
    name: "Weighing Feeder",
    blurb: "Dispenses food and records the weight change of a meal. The hub camera checks which pet is eating.",
    image: IMG.feeder,
    scene: { dot: [820, 400], elbow: [520, 250], text: [505, 242], anchor: "end" },
    parts: [
      { id: "hopper", name: "Food hopper", place: "Upper body", dot: [1160, 250], elbow: [1160, 60], text: [1175, 52], anchor: "start", uses: ["Stores the kibble and feeds it down to the auger."] },
      { id: "auger", name: "Auger", place: "Inside the chute", dot: [980, 450], elbow: [700, 360], text: [685, 352], anchor: "end", uses: ["Turns to drop a portion into the bowl."] },
      { id: "motor", name: "Dispense motor", place: "Behind the auger", dot: [1280, 450], elbow: [1640, 180], text: [1625, 172], anchor: "end", uses: ["Drives the auger when a meal is released."] },
      { id: "bowl", name: "Bowl", place: "Front of the base", dot: [820, 560], elbow: [520, 640], text: [505, 632], anchor: "end", uses: ["Holds the dispensed food. The hub camera checks who is eating."] },
      { id: "load", name: "Load cell", place: "Under the bowl", dot: [1060, 740], elbow: [700, 880], text: [685, 872], anchor: "end", uses: ["Measures the weight change before and after eating, as one feeding event."] },
      { id: "board", name: "Control board", place: "Inside the base", dot: [1340, 600], elbow: [1640, 680], text: [1625, 672], anchor: "end", uses: ["Runs the dispenser and sends the weight reading to the hub."] }
    ]
  },
  {
    id: "fountain",
    name: "Water Fountain",
    blurb: "Circulates water and records a visit by the change in water weight.",
    image: IMG.fountain,
    scene: { dot: [1040, 500], elbow: [1180, 390], text: [1195, 382], anchor: "start" },
    parts: [
      { id: "spout", name: "Spout", place: "Top of the bowl", dot: [1280, 190], elbow: [1500, 60], text: [1485, 52], anchor: "end", uses: ["Returns filtered water to the bowl."] },
      { id: "reservoir", name: "Reservoir", place: "Inside the body", dot: [960, 380], elbow: [620, 260], text: [605, 252], anchor: "end", uses: ["Holds the water that circulates to the spout."] },
      { id: "pump", name: "Pump and filter", place: "Inside the reservoir", dot: [1100, 490], elbow: [620, 520], text: [605, 512], anchor: "end", uses: ["Circulates and filters the water. Flow alone does not show how much the pet drank."] },
      { id: "level", name: "Level sensor", place: "Reservoir wall", dot: [1390, 490], elbow: [1640, 360], text: [1625, 352], anchor: "end", uses: ["Watches the remaining water so an empty fountain is not read as a pet that stopped drinking."] },
      { id: "fountain-load", name: "Load cell", place: "Inside the base", dot: [1040, 740], elbow: [700, 860], text: [685, 852], anchor: "end", uses: ["Measures the change in water weight to estimate a drink. A missing reading is marked incomplete."] }
    ]
  },
  {
    id: "litter",
    name: "Litter Box",
    blurb: "Records one completed visit. Passing nearby does not count.",
    image: IMG.litter,
    scene: { dot: [1490, 430], elbow: [1560, 160], text: [1545, 150], anchor: "end" },
    parts: [
      { id: "litter-cam", name: "Camera", place: "Front hood", dot: [1000, 300], elbow: [700, 140], text: [685, 132], anchor: "end", uses: ["Sees the pet at the entrance so a real visit can be tied to the right animal."] },
      { id: "litter-sensor", name: "Entrance sensor", place: "Side of the opening", dot: [640, 500], elbow: [80, 420], text: [95, 412], anchor: "start", uses: ["Detects a pet entering, so walking past is not stored as a use."] },
      { id: "tray", name: "Sifting tray", place: "Inside the basin", dot: [1120, 450], elbow: [1500, 220], text: [1515, 212], anchor: "start", uses: ["Separates clumps after a visit so one completed use becomes one event."] },
      { id: "drive", name: "Sift motor", place: "Under the tray", dot: [1200, 690], elbow: [1500, 780], text: [1515, 772], anchor: "start", uses: ["Turns the gear that sifts the tray after the pet leaves."] },
      { id: "weight", name: "Weight sensors", place: "Floor of the base", dot: [880, 800], elbow: [500, 880], text: [485, 872], anchor: "end", uses: ["Sense a pet standing in the box, which confirms the visit."] },
      { id: "bin", name: "Waste drawer", place: "Right side", dot: [1450, 530], elbow: [1640, 460], text: [1625, 452], anchor: "end", uses: ["Collects what the tray sifts out."] }
    ]
  }
];

const title = document.getElementById("title");
const lede = document.getElementById("lede");
const back = document.getElementById("back");
const frame = document.getElementById("frame");
const detail = document.getElementById("detail");
const list = document.getElementById("list");
const listTitle = document.getElementById("list-title");

let current = null;
let view = { level: 1 };

function calloutMarkup(mark, pressed) {
  const [x, y] = mark.dot;
  const [x2, y2] = mark.elbow;
  const attr = mark.device
    ? `data-device="${mark.device}"`
    : `data-part="${mark.id}"`;
  return `
    <g class="callout" ${attr} role="button" tabindex="0" aria-label="${mark.label || mark.name}" ${pressed ? 'aria-pressed="true"' : ""}>
      <line class="grab" x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" />
      <line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" />
      <circle cx="${x}" cy="${y}" r="11" />
      <text x="${mark.text[0]}" y="${mark.text[1]}" text-anchor="${mark.anchor}">${mark.label || mark.name}</text>
    </g>
  `;
}

function overlay(marks, pressedId, dense) {
  const cls = dense ? "overlay dense" : "overlay";
  return `<svg class="${cls}" viewBox="0 0 1672 941">${marks.map((mark) => calloutMarkup(mark, Boolean(pressedId) && mark.id === pressedId)).join("")}</svg>`;
}

function showDetail(item) {
  detail.innerHTML = `
    <div class="detail-top">
      <h3>${item.name}</h3>
      ${item.badge ? `<span class="badge">${item.badge}</span>` : ""}
    </div>
    ${item.place ? `<p class="place"><b>Where</b> ${item.place}</p>` : `<p class="place">${item.blurb}</p>`}
    ${item.uses ? `<ol class="uses">${item.uses.map((line) => `<li>${line}</li>`).join("")}</ol>` : ""}
  `;
}

function renderScene() {
  current = null;
  view = { level: 1 };
  title.textContent = "The room";
  lede.textContent = "A dot, a line, and a label mark each device. Select one to open its diagram.";
  back.hidden = true;
  listTitle.textContent = "Devices";
  const marks = devices.map((device) => ({ ...device.scene, device: device.id, label: device.name }));
  frame.innerHTML = `
    <img src="${IMG.scene}" alt="Living room with the mobile hub, weighing feeder, water fountain, and litter box" />
    ${overlay(marks)}
  `;
  list.innerHTML = devices.map((device) => `
    <button type="button" class="part" data-device="${device.id}">
      <strong>${device.name}</strong>
    </button>
  `).join("");
  showDetail({
    name: "Choose a device",
    blurb: "The hub is on the rug, the feeder is beside the cat, the fountain is by the cabinet, and the litter box is in the next room."
  });
}

function renderDevice(id, nextPart) {
  const device = devices.find((item) => item.id === id);
  const part = device.parts.find((item) => item.id === nextPart) || device.parts[0];
  current = id;
  view = { level: 2, device: id, part: part.id };
  title.textContent = device.name;
  lede.textContent = device.blurb;
  back.hidden = false;
  listTitle.textContent = "Parts";
  frame.innerHTML = `
    <img src="${device.image}" alt="${device.name} diagram" />
    ${overlay(device.parts, part.id, true)}
  `;
  list.innerHTML = device.parts.map((item) => `
    <button type="button" class="part" data-part="${item.id}" aria-pressed="${item.id === part.id}">
      <strong>${item.name}</strong>
      <em>${item.detail ? "Opens a closer view" : item.place}</em>
    </button>
  `).join("");
  showDetail(part.detail ? { name: part.name, blurb: "This part has a closer view. Select it to open that picture." } : part);
  back.textContent = "Back to the room";
}

function renderDetail(id, partId) {
  const device = devices.find((item) => item.id === id);
  const part = device.parts.find((item) => item.id === partId);
  current = id;
  view = { level: 3, device: id, part: partId };
  title.textContent = part.name;
  lede.textContent = device.name;
  back.hidden = false;
  back.textContent = "Back to " + device.name;
  listTitle.textContent = "This view";
  frame.innerHTML = `<img src="${part.detail}" alt="${part.name} detail" />`;
  list.innerHTML = "";
  showDetail(part);
}

function openFrom(node) {
  if (node.dataset.device) {
    renderDevice(node.dataset.device);
    return;
  }
  if (!node.dataset.part || !current) return;
  const device = devices.find((item) => item.id === current);
  const part = device.parts.find((item) => item.id === node.dataset.part);
  if (part.detail) renderDetail(current, part.id);
  else renderDevice(current, part.id);
}

frame.addEventListener("click", (event) => {
  const node = event.target.closest("[data-device], [data-part]");
  if (node) openFrom(node);
});

frame.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const node = event.target.closest("[data-device], [data-part]");
  if (!node) return;
  event.preventDefault();
  openFrom(node);
});

list.addEventListener("click", (event) => {
  const node = event.target.closest("[data-device], [data-part]");
  if (node) openFrom(node);
});

back.addEventListener("click", () => {
  if (view.level === 3) renderDevice(view.device, view.part);
  else renderScene();
});
renderScene();
