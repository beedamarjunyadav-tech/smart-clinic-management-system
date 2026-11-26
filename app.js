// Doctors Data
const doctors = [
  { id: "D1", name: "Dr. Arjun Reddy", specialty: "General Physician", room: "101", slots: ["09:00 AM", "10:00 AM", "11:00 AM"] },
  { id: "D2", name: "Dr. Jayaprakash", specialty: "Pediatrician", room: "102", slots: ["10:00 AM", "11:00 AM", "12:00 PM"] },
  { id: "D3", name: "Dr. Harsha Mehta", specialty: "Cardiologist", room: "103", slots: ["02:00 PM", "03:00 PM", "04:00 PM"] }
];

// Patients Data
let patients = [
  { id: "P1", name: "Arun", phone: "9876543210", history: ["15 Oct 2026: Viral fever & checkup"] },
  { id: "P2", name: "Venkat Sai", phone: "9123456780", history: ["10 Sep 2026: Child routine vaccination"] },
  { id: "P3", name: "Karthikeya", phone: "9789012345", history: ["28 Oct 2026: Blood pressure review"] }
];

// Appointments & Queue Data
let appointments = [
  { token: "T-01", patient: "Arun", doctor: "Dr. Arjun Reddy", date: getToday(), slot: "09:00 AM", type: "Scheduled", reason: "Fever", status: "Serving" },
  { token: "T-02", patient: "Venkat Sai", doctor: "Dr. Jayaprakash", date: getToday(), slot: "10:00 AM", type: "Scheduled", reason: "Checkup", status: "Waiting" },
  { token: "T-03", patient: "Karthikeya", doctor: "Dr. Harsha Mehta", date: getToday(), slot: "02:00 PM", type: "Scheduled", reason: "BP review", status: "Waiting" }
];

let tokenCount = 4;

function getToday() {
  return new Date().toISOString().split("T")[0];
}

// 1. Display Doctor Profiles
function showDoctors() {
  const list = document.getElementById("doctor-list");
  list.innerHTML = "";
  for (let i = 0; i < doctors.length; i++) {
    const doc = doctors[i];
    list.innerHTML += `
      <article class="doctor-card">
        <h3>${doc.name} (${doc.specialty})</h3>
        <p>Room: ${doc.room} | Hours: ${doc.slots[0]} - ${doc.slots[doc.slots.length - 1]} | Slots: ${doc.slots.join(", ")}</p>
      </article>
    `;
  }
}

// 2. Populate Dropdowns
function updateDropdowns() {
  const pSelect = document.getElementById("book-patient");
  const dSelect = document.getElementById("book-doctor");
  const wDocSelect = document.getElementById("walkin-doctor");
  const fDocSelect = document.getElementById("filter-doc");
  const hSelect = document.getElementById("history-patient");

  pSelect.innerHTML = `<option value="">-- Select Patient --</option>`;
  hSelect.innerHTML = `<option value="">-- Select Patient --</option>`;
  for (let i = 0; i < patients.length; i++) {
    const p = patients[i];
    pSelect.innerHTML += `<option value="${p.id}">${p.name} (${p.id})</option>`;
    hSelect.innerHTML += `<option value="${p.id}">${p.name} (${p.id})</option>`;
  }

  dSelect.innerHTML = `<option value="">-- Select Doctor --</option>`;
  wDocSelect.innerHTML = `<option value="">-- Select Doctor --</option>`;
  fDocSelect.innerHTML = `<option value="all">All Doctors</option>`;
  for (let i = 0; i < doctors.length; i++) {
    const d = doctors[i];
    dSelect.innerHTML += `<option value="${d.id}">${d.name}</option>`;
    wDocSelect.innerHTML += `<option value="${d.name}">${d.name}</option>`;
    fDocSelect.innerHTML += `<option value="${d.name}">${d.name}</option>`;
  }
}

// 3. Slot Availability Check
function updateSlots() {
  const docId = document.getElementById("book-doctor").value;
  const date = document.getElementById("book-date").value;
  const slotSelect = document.getElementById("book-slot");
  const status = document.getElementById("slot-status");

  if (!docId || !date) {
    slotSelect.innerHTML = `<option value="">-- Select Doctor & Date First --</option>`;
    status.textContent = "Select doctor & date to see open slots.";
    return;
  }

  const doctor = doctors.find(d => d.id === docId);
  const booked = appointments
    .filter(a => a.doctor === doctor.name && a.date === date && a.status !== "Completed")
    .map(a => a.slot);

  slotSelect.innerHTML = `<option value="">-- Select Slot --</option>`;
  let available = 0;
  for (let i = 0; i < doctor.slots.length; i++) {
    const s = doctor.slots[i];
    if (booked.includes(s)) {
      slotSelect.innerHTML += `<option value="${s}" disabled>${s} (Booked)</option>`;
    } else {
      slotSelect.innerHTML += `<option value="${s}">${s} (Available)</option>`;
      available++;
    }
  }
  status.textContent = `${available} of ${doctor.slots.length} slots available on ${date}.`;
}

// 4. Register Patient
document.getElementById("reg-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const phone = document.getElementById("reg-phone").value.trim();
  const newId = "P" + (patients.length + 1);

  patients.push({ id: newId, name: name, phone: phone, history: ["Registered on " + getToday()] });
  updateDropdowns();
  alert("Patient registered successfully! ID: " + newId);
  this.reset();
  document.getElementById("book-patient").value = newId;
});

// 5. Book Appointment
document.getElementById("book-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const pId = document.getElementById("book-patient").value;
  const docId = document.getElementById("book-doctor").value;
  const date = document.getElementById("book-date").value;
  const slot = document.getElementById("book-slot").value;
  const reason = document.getElementById("book-reason").value.trim();

  if (!slot) {
    alert("Please choose an available slot.");
    return;
  }

  const patient = patients.find(p => p.id === pId);
  const doctor = doctors.find(d => d.id === docId);
  const token = "T-0" + tokenCount++;

  appointments.push({
    token: token,
    patient: patient.name,
    doctor: doctor.name,
    date: date,
    slot: slot,
    type: "Scheduled",
    reason: reason,
    status: "Waiting"
  });

  patient.history.push(`${date}: Booked with ${doctor.name} for ${reason}`);
  alert(`Appointment Confirmed! Token Number: ${token}`);
  this.reset();
  document.getElementById("book-date").value = getToday();
  updateSlots();
  renderQueue();
  renderSchedule();
});

// 6. Walk-in Token Generator
document.getElementById("walkin-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("walkin-name").value.trim();
  const doctor = document.getElementById("walkin-doctor").value;
  const token = "T-0" + tokenCount++;

  appointments.push({
    token: token,
    patient: name + " (Walk-in)",
    doctor: doctor,
    date: getToday(),
    slot: "Immediate",
    type: "Walk-in",
    reason: "Walk-in consultation",
    status: "Waiting"
  });

  alert(`Walk-In Token Generated: ${token}`);
  this.reset();
  renderQueue();
  renderSchedule();
});

// 7. Live Queue Rendering & Actions
function renderQueue() {
  const tbody = document.getElementById("queue-tbody");
  tbody.innerHTML = "";
  const today = getToday();
  const active = appointments.filter(a => a.date === today && (a.status === "Waiting" || a.status === "Serving"));

  const serving = active.find(a => a.status === "Serving");
  const next = active.find(a => a.status === "Waiting");

  document.getElementById("serving-info").textContent = serving ? `${serving.token} - ${serving.patient} (${serving.doctor})` : "None";
  document.getElementById("next-info").textContent = next ? `${next.token} - ${next.patient} (${next.doctor})` : "None";

  if (active.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5">Queue is currently empty.</td></tr>`;
    return;
  }

  for (let i = 0; i < active.length; i++) {
    const a = active[i];
    let badgeClass = a.status === "Serving" ? "badge-serving" : "badge-waiting";
    tbody.innerHTML += `
      <tr>
        <td><strong>${a.token}</strong></td>
        <td>${a.patient}</td>
        <td>${a.doctor}</td>
        <td>${a.type}</td>
        <td><mark class="badge ${badgeClass}">${a.status}</mark></td>
      </tr>
    `;
  }
}

document.getElementById("btn-call-next").addEventListener("click", function() {
  const today = getToday();
  const next = appointments.find(a => a.date === today && a.status === "Waiting");
  if (!next) {
    alert("No waiting patients in queue.");
    return;
  }
  const current = appointments.find(a => a.date === today && a.status === "Serving");
  if (current) current.status = "Completed";

  next.status = "Serving";
  renderQueue();
  renderSchedule();
});

document.getElementById("btn-complete-visit").addEventListener("click", function() {
  const today = getToday();
  const current = appointments.find(a => a.date === today && a.status === "Serving");
  if (!current) {
    alert("No patient is currently in consultation.");
    return;
  }
  current.status = "Completed";
  renderQueue();
  renderSchedule();
});

// 8. Daily Schedule & Search Filter
function renderSchedule() {
  const tbody = document.getElementById("schedule-tbody");
  tbody.innerHTML = "";
  const query = document.getElementById("search-input").value.toLowerCase().trim();
  const docFilter = document.getElementById("filter-doc").value;
  const today = getToday();

  let list = appointments.filter(a => a.date === today);
  if (docFilter !== "all") list = list.filter(a => a.doctor === docFilter);
  if (query) {
    list = list.filter(a => a.patient.toLowerCase().includes(query) || a.token.toLowerCase().includes(query));
  }

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6">No appointments found matching filter.</td></tr>`;
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const a = list[i];
    let badgeClass = "badge-waiting";
    if (a.status === "Serving") badgeClass = "badge-serving";
    if (a.status === "Completed") badgeClass = "badge-completed";

    tbody.innerHTML += `
      <tr>
        <td>${a.token}</td>
        <td>${a.patient}</td>
        <td>${a.doctor}</td>
        <td>${a.slot}</td>
        <td>${a.reason}</td>
        <td><mark class="badge ${badgeClass}">${a.status}</mark></td>
      </tr>
    `;
  }
}

document.getElementById("search-input").addEventListener("input", renderSchedule);
document.getElementById("filter-doc").addEventListener("change", renderSchedule);

// 9. Patient Medical History
document.getElementById("history-patient").addEventListener("change", function() {
  const pId = this.value;
  const list = document.getElementById("history-list");
  list.innerHTML = "";
  if (!pId) {
    list.innerHTML = `<li>Select a patient to see history.</li>`;
    return;
  }
  const patient = patients.find(p => p.id === pId);
  for (let i = 0; i < patient.history.length; i++) {
    list.innerHTML += `<li>${patient.history[i]}</li>`;
  }
});

// 10. Initialization
document.getElementById("book-date").value = getToday();
document.getElementById("book-doctor").addEventListener("change", updateSlots);
document.getElementById("book-date").addEventListener("change", updateSlots);

showDoctors();
updateDropdowns();
updateSlots();
renderQueue();
renderSchedule();
