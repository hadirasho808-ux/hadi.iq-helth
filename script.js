// script.js

let appointments = JSON.parse(localStorage.getItem('appointments')) || [];

const appointmentsList = document.getElementById('appointments');
const addBtn = document.getElementById('addBtn');
const searchInput = document.getElementById('searchInput');

function saveAppointments() {
    localStorage.setItem('appointments', JSON.stringify(appointments));
}

function renderAppointments() {
    appointmentsList.innerHTML = '';
    const searchTerm = searchInput.value.toLowerCase();

    appointments.forEach((appt, index) => {
        if (
            appt.patient.toLowerCase().includes(searchTerm) ||
            appt.doctor.toLowerCase().includes(searchTerm)
        ) {
            const li = document.createElement('li');
            li.style.backgroundColor = appt.color;

            li.innerHTML = `
                <span>${appt.patient} - ${appt.doctor} <br> ${appt.date} ${appt.time}</span>
                <div>
                    <button class="edit" onclick="editAppointment(${index})">تعديل</button>
                    <button class="delete" onclick="deleteAppointment(${index})">حذف</button>
                </div>
            `;
            appointmentsList.appendChild(li);
        }
    });
}

function addAppointment() {
    const patientName = document.getElementById('patientName').value;
    const doctorSelect = document.getElementById('doctorSelect');
    const doctor = doctorSelect.value;
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('appointmentTime').value;
    const color = doctorSelect.selectedOptions[0].dataset.color;

    if (!patientName || !doctor || !date || !time) {
        alert('الرجاء تعبئة جميع الحقول');
        return;
    }

    appointments.push({ patient: patientName, doctor, date, time, color });
    saveAppointments();
    renderAppointments();

    document.getElementById('patientName').value = '';
    doctorSelect.value = '';
    document.getElementById('appointmentDate').value = '';
    document.getElementById('appointmentTime').value = '';
}

function editAppointment(index) {
    const appt = appointments[index];
    const newPatient = prompt('تعديل اسم المريض:', appt.patient);
    const newDate = prompt('تعديل التاريخ:', appt.date);
    const newTime = prompt('تعديل الوقت:', appt.time);

    if (newPatient && newDate && newTime) {
        appointments[index].patient = newPatient;
        appointments[index].date = newDate;
        appointments[index].time = newTime;
        saveAppointments();
        renderAppointments();
    }
}

function deleteAppointment(index) {
    if (confirm('هل أنت متأكد من حذف هذا الموعد؟')) {
        appointments.splice(index, 1);
        saveAppointments();
        renderAppointments();
    }
}

addBtn.addEventListener('click', addAppointment);
searchInput.addEventListener('input', renderAppointments);

// initial render
renderAppointments();
