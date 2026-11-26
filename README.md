# City Health Clinic - Clinic Management & Queue System

A simple, accessible, web-based outpatient clinic management system built using **only semantic HTML5 tags and attributes, basic CSS, and beginner-friendly JavaScript** (no external dependencies, build tools, or complex frameworks).

---

## 📌 Problem Statement & Objective

### The Problem
Small clinics often manage patient appointments through manual telephone calls or paper registers. This leads to:
1. Overlapping appointments and double bookings.
2. Uncertain waiting times for patients.
3. Difficulty coordinating unscheduled walk-in patients.
4. Lack of real-time visibility into the daily patient queue.

### The Objective
To build a clean and accessible web application where:
- Patients can view doctor schedules, check slot availability, and book appointments.
- Clinic reception/staff can register patients, issue walk-in tokens, manage the live patient queue, view the daily schedule, and access patient medical history.

---

## 📁 Project File Structure

```text
clinic-management-system/
│
├── index.html       # Semantic HTML5 markup for all 7 sections
├── README.md        # Project guide and documentation
│
├── css/
│   └── styles.css   # Simple, clean, accessible CSS styling
│
└── js/
    └── app.js       # Beginner-friendly JavaScript logic
```

---

## 🧭 Key Features Implemented

1. **Doctor Profiles**: Displays available clinic doctors, specialties, room numbers, and available consultation hours.
2. **Patient Registration**: Registers new patients with name, phone, age, and gender, assigning a unique Patient ID (e.g. `P1`, `P2`, `P3`).
3. **Appointment Scheduling**: Allows booking a specific doctor, date, and time slot.
4. **Slot Availability Check**: Real-time checking that prevents double booking by automatically disabling slots already reserved on that date.
5. **Walk-In Token Generator**: Rapid issuance of sequential tokens (e.g. `T-04`) for walk-in patients arriving directly at the clinic counter.
6. **Live Patient Queue**: Real-time billboard showing **Now Serving** and **Next in Line**, with buttons for staff to "Call Next Patient" and "Complete Visit".
7. **Appointment Status**: Visible status badges tracking patient progress (`Waiting`, `In Consultation`, `Completed`).
8. **Patient Medical History**: Select any registered patient to view their previous consultation dates and clinical notes.
9. **Daily Schedule View**: Formatted table displaying all appointments scheduled for the day.
10. **Search & Filtering**: Live search box to find patients or tokens instantly, alongside a filter by doctor.

---

## 🏷️ Semantic Tags & Attributes Used

This project strictly uses semantic HTML5 elements without generic non-semantic `<div>` or `<span>` wrappers:

- **Landmarks & Layout**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- **Lists & Links**: `<ul>`, `<li>`, `<a>`
- **Headings & Text**: `<h1>`, `<h2>`, `<h3>`, `<p>`, `<strong>`, `<small>`
- **Forms & Inputs**: `<form>`, `<fieldset>`, `<legend>`, `<label>`, `<input>`, `<select>`, `<option>`, `<button>`, `<output>`
- **Tables**: `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`
- **Data & Status**: `<mark>`, `<output>`
- **Semantic Attributes**: `id`, `name`, `type`, `for`, `required`, `placeholder`, `min`, `max`, `scope="col"`, `role="search"`, `aria-label`

---