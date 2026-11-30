/* ==========================================================================
   CENTRO GIOVO - Organización de Consultorios y Horarios
   Aplicación Oficial - Diseño Simple, Rápido y Flexible
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_VERSION = 'giovo_v26_interactive_week';

  // Consultorios de Centro Giovo
  const ROOMS = [
    { id: '1', name: 'Consultorio 1', type: 'Dermatología / Consultas', tag: '1', badgeClass: '' },
    { id: '2', name: 'Consultorio 2', type: 'Cosmetología & Cirugía Plástica', tag: '2', badgeClass: 'tag-cosmeto' },
    { id: '3', name: 'Consultorio 3', type: 'Dermatología', tag: '3', badgeClass: '' },
    { id: '4', name: 'Consultorio 4', type: 'Dermatología & Especialidades', tag: '4', badgeClass: '' },
    { id: '5', name: 'Consultorio 5', type: 'Dermatología Infantil & Ginecología', tag: '5', badgeClass: '' },
    { id: '6', name: 'Consultorio 6', type: 'Endocrinología & Diabetes', tag: '6', badgeClass: '' },
    { id: '7', name: 'Consultorio 7 (Psico)', type: 'Psicología', tag: '7', badgeClass: 'tag-psico' },
    { id: 'LABO', name: 'Consultorio Labo', type: 'Bioquímica & Extracciones', tag: 'LAB', badgeClass: 'tag-labo' }
  ];

  // 36 Profesionales Activos según Planilla Oficial
  const DEFAULT_DOCTORS = [
    { id: '5', name: 'Dra. GIOVO MARIA ELSA', specialty: 'DERMATOLOGIA' },
    { id: '6', name: 'Dra. REVUELTA CORINA', specialty: 'DERMATOLOGIA' },
    { id: '9', name: 'Dr. ARCE HERNAN', specialty: 'DERMATOLOGIA' },
    { id: '10', name: 'Lic. DIAZ YAMEL', specialty: 'PSICOLOGIA' },
    { id: '14', name: 'Dra. NIEVA BETIANA DEL VALLE', specialty: 'DERMATOLOGIA INFANTIL' },
    { id: '18', name: 'Lic. ACEVEDO MARIA BELEN', specialty: 'PSICOLOGIA' },
    { id: '20', name: 'Lic. ANDRIZZI VERÓNICA CECILIA', specialty: 'PSICOLOGIA' },
    { id: '23', name: 'Dra. ANDRADE MARÍA NOELIA', specialty: 'DERMATOLOGIA' },
    { id: '25', name: 'Dra. SALICH HASSIBE DESIREE', specialty: 'DERMATOLOGIA' },
    { id: '30', name: 'Dra. PALACIO CAROLINA', specialty: 'DERMATOLOGIA' },
    { id: '33', name: 'Bioq. PENA ANA DEL VALLE', specialty: 'BIOQUIMICO' },
    { id: '44', name: 'Dr. OLIVERO MARIANO', specialty: 'ENDOCRINOLOGIA Y DIABETES' },
    { id: '45', name: 'Dr. VERBERCK ANDRES WILFREDO', specialty: 'FLEBOLOGIA' },
    { id: '48', name: 'Csmt. CRESPO VALENTINA', specialty: 'COSMETOLOGIA' },
    { id: '49', name: 'Dra. CHALI CECILIA ROSANA', specialty: 'DERMATOLOGIA' },
    { id: '50', name: 'Dra. PLUTO MÓNICA VIVIANA', specialty: 'DERMATOLOGIA' },
    { id: '51', name: 'Dra. PESCO MARÍA JOSÉ', specialty: 'DERMATOLOGIA' },
    { id: '52', name: 'Dr. HAISAMA RODRIGO EZEQUIEL', specialty: 'DERMATOLOGIA' },
    { id: '53', name: 'Dr. TEIJEIRO ÁLVARO', specialty: 'NEUMONOLOGIA ALERGIA INFANTIL' },
    { id: '54', name: 'Dra. GRINBLAT FLORENCIA', specialty: 'PEDIATRIA' },
    { id: '55', name: 'Dra. GIANA ANA DANIELA', specialty: 'DERMATOLOGIA' },
    { id: '57', name: 'Dra. DE BARAYAZARRA NORMA SUSANA', specialty: 'ALERGIA' },
    { id: '59', name: 'Dra. ARRIETA MARIA SALOME', specialty: 'GINECOLOGIA Y OBSTETRICIA' },
    { id: '61', name: 'Dra. GONZALEZ ELEONORA', specialty: 'DERMATOLOGIA' },
    { id: '63', name: 'Dra. ORTIZ ROJAS GIULIANA', specialty: 'DIABETOLOGIA' },
    { id: '64', name: 'Dr. LUCHETTA GASTON HERNAN', specialty: 'CIRUGIA PLASTICA' },
    { id: '68', name: 'Dra. SANTI CAMILA', specialty: 'ENDOCRINOLOGIA Y DIABETES' },
    { id: '69', name: 'Dra. FARRELL PAMELA MARINA RITA', specialty: 'NEUMONOLOGIA' },
    { id: '70', name: 'Dra. ROMANAZZI CHUMBITA VALENTINA', specialty: 'DERMATOLOGIA' },
    { id: '72', name: 'Dra. SCALERANDI FERMINA', specialty: 'DERMATOLOGIA' },
    { id: '73', name: 'Dra. FUREY FABIOLA', specialty: 'DERMATOLOGIA' },
    { id: '74', name: 'Lic. GIROLA CATALINA', specialty: 'PSICOLOGIA' },
    { id: '75', name: 'Lic. GONZALEZ LAUTARO', specialty: 'PSICOLOGIA' },
    { id: '76', name: 'Lic. HERRERO MARTIN', specialty: 'PSICOLOGIA' },
    { id: '78', name: 'Dr. GONZALEZ RAMIRO PEDRO', specialty: 'ONCOLOGIA' },
    { id: '79', name: 'Dr. VIGIL TORREZ SANTIAGO', specialty: 'UROLOGIA' }
  ];

  // Matriz Oficial Semanal de Turnos
  // day: 0=Lunes, 1=Martes, 2=Miércoles, 3=Jueves, 4=Viernes
  const DEFAULT_SCHEDULE = [
    // === LUNES (0) ===
    { id: 'A_LUN_1', day: 0, roomId: '1', doctorId: '51', startTime: '09:20', endTime: '14:00' },
    { id: 'A_LUN_2', day: 0, roomId: '1', doctorId: '49', startTime: '16:00', endTime: '20:00' },
    { id: 'A_LUN_3', day: 0, roomId: '2', doctorId: '64', startTime: '16:00', endTime: '19:00' },
    { id: 'A_LUN_4', day: 0, roomId: '4', doctorId: '45', startTime: '13:40', endTime: '15:40' },
    { id: 'A_LUN_5', day: 0, roomId: '4', doctorId: '57', startTime: '18:00', endTime: '19:00' },
    { id: 'A_LUN_6', day: 0, roomId: '4', doctorId: '79', startTime: '18:00', endTime: '20:40' },
    { id: 'A_LUN_7', day: 0, roomId: '5', doctorId: '59', startTime: '13:15', endTime: '16:15' },
    { id: 'A_LUN_8', day: 0, roomId: '5', doctorId: '53', startTime: '17:00', endTime: '20:00' },
    { id: 'A_LUN_9', day: 0, roomId: '6', doctorId: '44', startTime: '16:00', endTime: '20:00' },
    { id: 'A_LUN_10', day: 0, roomId: '7', doctorId: '20', startTime: '14:00', endTime: '19:00' },

    // === MARTES (1) ===
    { id: 'A_MAR_1', day: 1, roomId: '1', doctorId: '55', startTime: '09:20', endTime: '12:00' },
    { id: 'A_MAR_2', day: 1, roomId: '1', doctorId: '5', startTime: '16:00', endTime: '19:00' },
    { id: 'A_MAR_3', day: 1, roomId: '3', doctorId: '25', startTime: '16:20', endTime: '19:40' },
    { id: 'A_MAR_4', day: 1, roomId: '4', doctorId: '63', startTime: '11:20', endTime: '13:00' },
    { id: 'A_MAR_5', day: 1, roomId: '4', doctorId: '6', startTime: '15:00', endTime: '18:30' },
    { id: 'A_MAR_6', day: 1, roomId: '5', doctorId: '51', startTime: '13:00', endTime: '15:40' },
    { id: 'A_MAR_7', day: 1, roomId: '5', doctorId: '61', startTime: '17:30', endTime: '19:30' },
    { id: 'A_MAR_8', day: 1, roomId: '6', doctorId: '72', startTime: '14:00', endTime: '15:15' },
    { id: 'A_MAR_9', day: 1, roomId: '6', doctorId: '72', startTime: '16:00', endTime: '19:00' },
    { id: 'A_MAR_10', day: 1, roomId: '7', doctorId: '74', startTime: '08:00', endTime: '13:30' },
    { id: 'A_MAR_11', day: 1, roomId: '7', doctorId: '10', startTime: '15:30', endTime: '19:00' },
    { id: 'A_MAR_12', day: 1, roomId: 'LABO', doctorId: '33', startTime: '07:30', endTime: '10:00' },

    // === MIÉRCOLES (2) ===
    { id: 'A_MIE_1', day: 2, roomId: '1', doctorId: '9', startTime: '16:00', endTime: '19:00' },
    { id: 'A_MIE_2', day: 2, roomId: '2', doctorId: '48', startTime: '13:30', endTime: '18:30' },
    { id: 'A_MIE_3', day: 2, roomId: '3', doctorId: '52', startTime: '10:00', endTime: '14:40' },
    { id: 'A_MIE_4', day: 2, roomId: '3', doctorId: '51', startTime: '15:30', endTime: '19:40' },
    { id: 'A_MIE_5', day: 2, roomId: '4', doctorId: '54', startTime: '10:30', endTime: '13:30' },
    { id: 'A_MIE_6', day: 2, roomId: '4', doctorId: '6', startTime: '15:00', endTime: '19:45' },
    { id: 'A_MIE_7', day: 2, roomId: '5', doctorId: '14', startTime: '15:00', endTime: '19:00' },
    { id: 'A_MIE_8', day: 2, roomId: '6', doctorId: '70', startTime: '13:00', endTime: '14:20' },
    { id: 'A_MIE_9', day: 2, roomId: '6', doctorId: '70', startTime: '15:00', endTime: '18:00' },
    { id: 'A_MIE_10', day: 2, roomId: '7', doctorId: '20', startTime: '10:30', endTime: '13:30' },
    { id: 'A_MIE_11', day: 2, roomId: '7', doctorId: '18', startTime: '15:30', endTime: '20:10' },

    // === JUEVES (3) ===
    { id: 'A_JUE_1', day: 3, roomId: '1', doctorId: '23', startTime: '08:15', endTime: '12:00' },
    { id: 'A_JUE_2', day: 3, roomId: '1', doctorId: '5', startTime: '16:00', endTime: '19:00' },
    { id: 'A_JUE_3', day: 3, roomId: '2', doctorId: '64', startTime: '16:00', endTime: '19:00' },
    { id: 'A_JUE_4', day: 3, roomId: '3', doctorId: '73', startTime: '15:30', endTime: '18:00' },
    { id: 'A_JUE_5', day: 3, roomId: '4', doctorId: '50', startTime: '08:30', endTime: '11:30' },
    { id: 'A_JUE_6', day: 3, roomId: '4', doctorId: '30', startTime: '16:00', endTime: '20:00' },
    { id: 'A_JUE_7', day: 3, roomId: '5', doctorId: '53', startTime: '17:00', endTime: '20:00' },
    { id: 'A_JUE_8', day: 3, roomId: '7', doctorId: '76', startTime: '12:30', endTime: '17:30' },
    { id: 'A_JUE_9', day: 3, roomId: 'LABO', doctorId: '33', startTime: '07:30', endTime: '10:00' },

    // === VIERNES (4) ===
    { id: 'A_VIE_1', day: 4, roomId: '1', doctorId: '9', startTime: '16:00', endTime: '19:00' },
    { id: 'A_VIE_2', day: 4, roomId: '2', doctorId: '48', startTime: '13:30', endTime: '16:30' },
    { id: 'A_VIE_3', day: 4, roomId: '3', doctorId: '52', startTime: '11:00', endTime: '14:00' },
    { id: 'A_VIE_4', day: 4, roomId: '4', doctorId: '51', startTime: '09:20', endTime: '14:00' },
    { id: 'A_VIE_5', day: 4, roomId: '4', doctorId: '78', startTime: '13:00', endTime: '15:00' },
    { id: 'A_VIE_6', day: 4, roomId: '4', doctorId: '69', startTime: '14:00', endTime: '16:00' },
    { id: 'A_VIE_7', day: 4, roomId: '4', doctorId: '6', startTime: '15:00', endTime: '19:00' },
    { id: 'A_VIE_8', day: 4, roomId: '4', doctorId: '30', startTime: '16:00', endTime: '20:00' },
    { id: 'A_VIE_9', day: 4, roomId: '5', doctorId: '14', startTime: '15:00', endTime: '19:00' },
    { id: 'A_VIE_10', day: 4, roomId: '6', doctorId: '44', startTime: '16:00', endTime: '20:00' },
    { id: 'A_VIE_11', day: 4, roomId: '6', doctorId: '68', startTime: '16:00', endTime: '20:00' },
    { id: 'A_VIE_12', day: 4, roomId: '7', doctorId: '75', startTime: '09:00', endTime: '13:00' },
    { id: 'A_VIE_13', day: 4, roomId: '7', doctorId: '20', startTime: '15:00', endTime: '19:00' }
  ];

  const DAY_NAMES = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];

  // Estado de la Aplicación
  let state = {
    currentDay: 'ALL', // Por defecto 'ALL' para mostrar primero la Vista Semanal Completa
    searchQuery: '',
    assignments: [],
    doctors: [],
    pendingDeleteId: null
  };

  // Inicialización
  document.addEventListener('DOMContentLoaded', () => {
    initData();
    render();
  });

  function initData() {
    try {
      const savedVer = localStorage.getItem('giovo_version');
      const savedAssign = localStorage.getItem('giovo_assignments_data');
      const savedDocs = localStorage.getItem('giovo_doctors_data');

      if (savedVer === STORAGE_VERSION && savedAssign && savedDocs) {
        state.assignments = JSON.parse(savedAssign);
        state.doctors = JSON.parse(savedDocs);
      } else {
        // Inicialización oficial
        state.assignments = JSON.parse(JSON.stringify(DEFAULT_SCHEDULE));
        state.doctors = JSON.parse(JSON.stringify(DEFAULT_DOCTORS));
        saveData();
      }
    } catch (e) {
      console.warn('Cargando datos por defecto:', e);
      state.assignments = JSON.parse(JSON.stringify(DEFAULT_SCHEDULE));
      state.doctors = JSON.parse(JSON.stringify(DEFAULT_DOCTORS));
    }

    // Por defecto, mostrar siempre primero la Vista Semanal Completa
    state.currentDay = 'ALL';
  }

  function saveData() {
    try {
      localStorage.setItem('giovo_assignments_data', JSON.stringify(state.assignments));
      localStorage.setItem('giovo_doctors_data', JSON.stringify(state.doctors));
      localStorage.setItem('giovo_version', STORAGE_VERSION);
    } catch (e) {
      console.error('Error guardando en localStorage:', e);
    }
  }

  // Cambio de Día
  function setDay(dayIndex) {
    state.currentDay = dayIndex === 'ALL' ? 'ALL' : parseInt(dayIndex, 10);
    
    document.querySelectorAll('.pill-btn').forEach(btn => {
      const d = btn.getAttribute('data-day');
      if (d === String(state.currentDay)) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    render();
  }

  // Búsqueda en vivo
  function handleSearch(term) {
    state.searchQuery = (term || '').toLowerCase().trim();
    render();
  }

  // Render Principal
  function render() {
    const isWeek = state.currentDay === 'ALL';
    const dayGrid = document.getElementById('dayGrid');
    const weekWrap = document.getElementById('weekTableWrap');
    const viewTitle = document.getElementById('viewTitle');
    const viewSubtitle = document.getElementById('viewSubtitle');

    if (isWeek) {
      dayGrid.style.display = 'none';
      weekWrap.style.display = 'block';
      viewTitle.innerHTML = `<i class="fa-solid fa-table-cells"></i> Agenda Semanal Completa`;
      viewSubtitle.textContent = `Visualización en tabla de todos los consultorios de Lunes a Viernes`;
      renderWeekTable();
    } else {
      dayGrid.style.display = 'grid';
      weekWrap.style.display = 'none';
      const name = DAY_NAMES[state.currentDay] || 'Lunes';
      viewTitle.innerHTML = `<i class="fa-solid fa-calendar-day"></i> Agenda – ${name.toUpperCase()}`;
      viewSubtitle.textContent = `Turnos asignados por consultorio para el día ${name}`;
      renderDayCards();
    }
  }

  // Render Vista por Día (Cards de Consultorios)
  function renderDayCards() {
    const container = document.getElementById('dayGrid');
    if (!container) return;

    const dayTurns = state.assignments.filter(a => a.day === state.currentDay);

    container.innerHTML = ROOMS.map(room => {
      let roomTurns = dayTurns
        .filter(a => a.roomId === room.id)
        .sort((a, b) => a.startTime.localeCompare(b.startTime));

      // Filtrado por buscador si existe
      if (state.searchQuery) {
        roomTurns = roomTurns.filter(a => {
          const doc = state.doctors.find(d => d.id === a.doctorId);
          const dName = doc ? doc.name.toLowerCase() : '';
          const dSpec = doc ? doc.specialty.toLowerCase() : '';
          const rName = room.name.toLowerCase();
          return dName.includes(state.searchQuery) || dSpec.includes(state.searchQuery) || rName.includes(state.searchQuery);
        });

        // Si no coincide y hay búsqueda, no mostramos la card vacía
        const matchRoom = room.name.toLowerCase().includes(state.searchQuery);
        if (roomTurns.length === 0 && !matchRoom) return '';
      }

      const morning = roomTurns.filter(a => a.startTime < '14:00');
      const afternoon = roomTurns.filter(a => a.startTime >= '14:00');

      let body = '';

      if (roomTurns.length === 0) {
        body = `
          <div class="slot-free-box">
            <span class="slot-free-text"><i class="fa-solid fa-circle-check"></i> Disponible Todo el Día</span>
            <button class="btn btn-outline btn-sm" onclick="GiovoApp.openAssignModal('${room.id}', ${state.currentDay})">
              <i class="fa-solid fa-plus"></i> Asignar
            </button>
          </div>
        `;
      } else {
        if (morning.length > 0) {
          body += `<div class="shift-block"><div class="shift-title"><i class="fa-solid fa-sun" style="color:#f59e0b;"></i> Mañana</div>`;
          morning.forEach(a => { body += renderTurnBox(a); });
          body += `</div>`;
        }

        if (afternoon.length > 0) {
          body += `<div class="shift-block"><div class="shift-title"><i class="fa-solid fa-cloud-sun" style="color:#0284c7;"></i> Tarde</div>`;
          afternoon.forEach(a => { body += renderTurnBox(a); });
          body += `</div>`;
        }
      }

      return `
        <div class="room-card">
          <div class="room-card-head">
            <div class="room-tag-title">
              <div class="room-tag ${room.badgeClass || ''}">${room.tag}</div>
              <div class="room-text">
                <h3>${room.name}</h3>
                <span>${room.type}</span>
              </div>
            </div>
            <button class="btn btn-outline btn-sm" onclick="GiovoApp.openAssignModal('${room.id}', ${state.currentDay})">
              <i class="fa-solid fa-plus"></i> Turno
            </button>
          </div>
          <div class="room-card-body">
            ${body}
          </div>
        </div>
      `;
    }).join('');
  }

  // Render item individual de turno
  function renderTurnBox(a) {
    const doc = state.doctors.find(d => d.id === a.doctorId);
    const dName = doc ? doc.name : 'Médico Asignado';
    const dSpec = doc ? doc.specialty : 'General';

    let extraTurnClass = '';
    let extraSpecClass = '';
    if (dSpec.includes('PSICOLOGIA')) {
      extraTurnClass = 'turn-psico';
      extraSpecClass = 'spec-psico';
    } else if (dSpec.includes('COSMETOLOGIA')) {
      extraTurnClass = 'turn-cosmeto';
      extraSpecClass = 'spec-cosmeto';
    } else if (dSpec.includes('BIOQUIMICO')) {
      extraTurnClass = 'turn-labo';
      extraSpecClass = 'spec-labo';
    }

    return `
      <div class="doc-turn-box ${extraTurnClass}">
        <div class="turn-top-row">
          <span class="turn-time"><i class="fa-regular fa-clock"></i> ${a.startTime} – ${a.endTime} hs</span>
          <div class="turn-btn-group">
            <button class="btn-icon" onclick="GiovoApp.editAssignment('${a.id}')" title="Modificar"><i class="fa-solid fa-pen"></i></button>
            <button class="btn-icon del" onclick="GiovoApp.promptDelete('${a.id}')" title="Liberar Turno"><i class="fa-solid fa-trash-can"></i></button>
          </div>
        </div>
        <div class="turn-doctor-name">${dName}</div>
        <div class="turn-bottom-row">
          <span class="spec-badge ${extraSpecClass}">${dSpec}</span>
          ${a.notes ? `<span class="turn-note"><i class="fa-solid fa-tag"></i> ${a.notes}</span>` : ''}
        </div>
      </div>
    `;
  }

  // Render Semana Completa (Tabla)
  function renderWeekTable() {
    const container = document.getElementById('weekTableWrap');
    if (!container) return;

    let html = `
      <table class="week-matrix">
        <thead>
          <tr>
            <th style="width: 160px;"><i class="fa-solid fa-door-open"></i> Consultorio</th>
            <th>Lunes</th>
            <th>Martes</th>
            <th>Miércoles</th>
            <th>Jueves</th>
            <th>Viernes</th>
          </tr>
        </thead>
        <tbody>
    `;

    ROOMS.forEach(room => {
      html += `<tr>`;
      html += `<td class="room-col-name"><strong>${room.name}</strong><br><small style="color:var(--text-muted);">${room.type}</small></td>`;

      for (let day = 0; day < 5; day++) {
        let cellTurns = state.assignments
          .filter(a => a.roomId === room.id && a.day === day)
          .sort((a, b) => a.startTime.localeCompare(b.startTime));

        if (state.searchQuery) {
          cellTurns = cellTurns.filter(a => {
            const doc = state.doctors.find(d => d.id === a.doctorId);
            const dName = doc ? doc.name.toLowerCase() : '';
            const dSpec = doc ? doc.specialty.toLowerCase() : '';
            return dName.includes(state.searchQuery) || dSpec.includes(state.searchQuery);
          });
        }

        html += `<td>`;
        if (cellTurns.length === 0) {
          html += `
            <div class="matrix-empty-cell">
              <span class="matrix-free-text"><i class="fa-solid fa-minus"></i> Libre</span>
              <button class="matrix-add-btn" onclick="GiovoApp.openAssignModal('${room.id}', ${day})" title="Asignar Turno">+ Asignar</button>
            </div>
          `;
        } else {
          cellTurns.forEach(a => {
            const doc = state.doctors.find(d => d.id === a.doctorId);
            const dName = doc ? doc.name : 'Médico';
            const dSpec = doc ? doc.specialty : '';
            let extraEntryClass = '';
            if (dSpec.includes('PSICOLOGIA')) extraEntryClass = 'matrix-psico';
            else if (dSpec.includes('COSMETOLOGIA')) extraEntryClass = 'matrix-cosmeto';
            else if (dSpec.includes('BIOQUIMICO')) extraEntryClass = 'matrix-labo';

            html += `
              <div class="matrix-turn-entry ${extraEntryClass}">
                <div class="matrix-turn-header">
                  <span class="matrix-time"><i class="fa-regular fa-clock"></i> ${a.startTime} – ${a.endTime}</span>
                  <div class="matrix-actions">
                    <button class="btn-icon-xs" onclick="GiovoApp.editAssignment('${a.id}')" title="Modificar Consultorio, Día u Horario"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-icon-xs del" onclick="GiovoApp.promptDelete('${a.id}')" title="Liberar Turno"><i class="fa-solid fa-trash-can"></i></button>
                  </div>
                </div>
                <strong>${dName}</strong>
                <small>${dSpec}</small>
                ${a.notes ? `<span class="matrix-note"><i class="fa-solid fa-tag"></i> ${a.notes}</span>` : ''}
              </div>
            `;
          });
          html += `
            <button class="matrix-cell-add-link" onclick="GiovoApp.openAssignModal('${room.id}', ${day})" title="Agregar otro turno a este consultorio y día">
              <i class="fa-solid fa-plus"></i> Agregar
            </button>
          `;
        }
        html += `</td>`;
      }
      html += `</tr>`;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
  }

  // ==========================================================================
  // Modal: Agregar / Editar Asignación con Soporte de Nuevo Prestador / Especialidad
  // ==========================================================================
  function openAssignModal(preSelectedRoomId = null, preSelectedDay = null, editId = null) {
    const form = document.getElementById('formAssign');
    form.reset();

    const titleEl = document.getElementById('modalAssignTitle');
    const idInput = document.getElementById('assignId');
    const docSelect = document.getElementById('assignDoctor');
    const roomSelect = document.getElementById('assignRoom');
    const daySelect = document.getElementById('assignDay');
    const startInput = document.getElementById('assignStartTime');
    const endInput = document.getElementById('assignEndTime');
    const notesInput = document.getElementById('assignNotes');
    const newDocBox = document.getElementById('newDoctorBox');

    newDocBox.style.display = 'none';

    // Lista de especialidades únicas para el datalist
    const specialties = Array.from(new Set(state.doctors.map(d => d.specialty).filter(Boolean))).sort();
    const datalist = document.getElementById('specialtiesDatalist');
    if (datalist) {
      datalist.innerHTML = specialties.map(s => `<option value="${s}"></option>`).join('');
    }

    // Llenar combo de doctores con opción "+ Agregar Nuevo Prestador..."
    const sortedDocs = state.doctors.slice().sort((a, b) => a.name.localeCompare(b.name));
    docSelect.innerHTML = `
      <option value="">-- Seleccionar Profesional --</option>
      <option value="NEW" style="font-weight:bold; color:var(--primary);">+ [ AGREGAR NUEVO PRESTADOR... ]</option>
      ${sortedDocs.map(d => `<option value="${d.id}">${d.name} (${d.specialty})</option>`).join('')}
    `;

    // Llenar combo de consultorios
    roomSelect.innerHTML = ROOMS.map(r => `<option value="${r.id}">${r.name} – ${r.type}</option>`).join('');

    if (editId) {
      const a = state.assignments.find(item => item.id === editId);
      if (a) {
        titleEl.innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Modificar Consultorio, Día u Horario`;
        idInput.value = a.id;
        docSelect.value = a.doctorId;
        roomSelect.value = a.roomId;
        daySelect.value = a.day;
        startInput.value = a.startTime;
        endInput.value = a.endTime;
        notesInput.value = a.notes || '';
      }
    } else {
      titleEl.innerHTML = `<i class="fa-solid fa-calendar-plus"></i> Asignar Turno de Consultorio`;
      idInput.value = '';
      if (preSelectedRoomId) roomSelect.value = preSelectedRoomId;
      if (preSelectedDay !== null && preSelectedDay !== undefined) {
        daySelect.value = preSelectedDay === 'ALL' ? 0 : preSelectedDay;
      } else {
        daySelect.value = state.currentDay === 'ALL' ? 0 : state.currentDay;
      }
      startInput.value = '15:00';
      endInput.value = '19:00';
    }

    openModal('modalAssign');
  }

  function onDoctorSelectChange(val) {
    const newDocBox = document.getElementById('newDoctorBox');
    const roomSelect = document.getElementById('assignRoom');

    if (val === 'NEW') {
      newDocBox.style.display = 'block';
      document.getElementById('newDocName').focus();
    } else {
      newDocBox.style.display = 'none';

      // Reglas inteligentes de consultorio automático
      const doc = state.doctors.find(d => d.id === val);
      if (doc) {
        if (doc.specialty.includes('PSICOLOGIA')) {
          roomSelect.value = '7'; // Psicología siempre va a Consultorio 7
        } else if (doc.specialty.includes('COSMETOLOGIA')) {
          roomSelect.value = '2'; // Crespo Valentina / Cosmetología siempre al 2
        } else if (doc.specialty.includes('BIOQUIMICO')) {
          roomSelect.value = 'LABO'; // Bioquímica Ana Pena siempre a Labo
        }
      }
    }
  }

  function editAssignment(id) {
    openAssignModal(null, null, id);
  }

  function saveAssignment(e) {
    e.preventDefault();
    const id = document.getElementById('assignId').value;
    let doctorId = document.getElementById('assignDoctor').value;
    const roomId = document.getElementById('assignRoom').value;
    const day = parseInt(document.getElementById('assignDay').value, 10);
    const startTime = document.getElementById('assignStartTime').value;
    const endTime = document.getElementById('assignEndTime').value;
    const notes = document.getElementById('assignNotes').value.trim();

    if (!doctorId) {
      alert('Por favor seleccione un profesional médico o elija agregar uno nuevo.');
      return;
    }

    // Si es un nuevo prestador creado en el acto
    if (doctorId === 'NEW') {
      const newName = document.getElementById('newDocName').value.trim();
      const newSpec = (document.getElementById('newDocSpecialty').value.trim() || 'GENERAL').toUpperCase();

      if (!newName) {
        alert('Por favor ingrese el nombre del nuevo profesional.');
        return;
      }

      const newDoctor = {
        id: 'D_' + Date.now(),
        name: newName,
        specialty: newSpec
      };

      state.doctors.push(newDoctor);
      doctorId = newDoctor.id;
    }

    if (startTime >= endTime) {
      alert('La hora de inicio debe ser anterior a la hora de fin.');
      return;
    }

    if (id) {
      // Modificar existente
      const idx = state.assignments.findIndex(a => a.id === id);
      if (idx >= 0) {
        state.assignments[idx] = { id, day, roomId, doctorId, startTime, endTime, notes };
      }
    } else {
      // Nuevo turno
      const newTurn = {
        id: 'A_' + Date.now(),
        day,
        roomId,
        doctorId,
        startTime,
        endTime,
        notes
      };
      state.assignments.push(newTurn);
    }

    saveData();
    closeModal('modalAssign');
    render();
  }

  // ==========================================================================
  // Eliminación de Turno
  // ==========================================================================
  function promptDelete(id) {
    const a = state.assignments.find(item => item.id === id);
    if (!a) return;

    state.pendingDeleteId = id;
    const doc = state.doctors.find(d => d.id === a.doctorId);
    const room = ROOMS.find(r => r.id === a.roomId);
    const dayName = DAY_NAMES[a.day] || '';

    const msg = document.getElementById('deleteMessage');
    if (msg) {
      msg.innerHTML = `¿Desea liberar el turno de <strong>${doc ? doc.name : 'Profesional'}</strong> en <strong>${room ? room.name : 'Consultorio'}</strong> los días <strong>${dayName}</strong> (${a.startTime} a ${a.endTime} hs)?`;
    }

    openModal('modalDelete');
  }

  function confirmDelete() {
    if (!state.pendingDeleteId) return;
    state.assignments = state.assignments.filter(a => a.id !== state.pendingDeleteId);
    saveData();
    closeModal('modalDelete');
    state.pendingDeleteId = null;
    render();
  }

  // Modales helpers
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  }

  // Escape y clic exterior
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
    }
  });

  document.addEventListener('click', (e) => {
    if (e.target.classList && e.target.classList.contains('modal-overlay')) {
      e.target.classList.remove('active');
    }
  });

  // Exportar funciones globales
  window.GiovoApp = {
    setDay,
    handleSearch,
    openAssignModal,
    onDoctorSelectChange,
    editAssignment,
    saveAssignment,
    promptDelete,
    confirmDelete,
    closeModal,
    openModal
  };

})();
