/* ==========================================================================
   KawsayBand — Interactive Product & Live Telemetry Simulation
   ========================================================================== */

(() => {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Hardware Anatomy Data (Faithful to Official Reference Image)
  // ------------------------------------------------------------------------
  const ANATOMY_DATA = {
    oled: {
      title: 'Pantalla OLED Compacta Integrada',
      desc: 'Encapsulada al ras de la banda azul marino oscura para evitar golpes o enganches. Muestra en un vistazo señal celular, Wi-Fi, bloqueo GPS, batería, ritmo cardíaco en tiempo real y el código de identificación único.',
      specs: [
        'Cristal templado anti-rayaduras con alto contraste bajo luz solar',
        'Consumo ultra bajo con activación por giro de muñeca o toque',
        'Indicador visual directo de ID de paciente o mascota (ej. ID 0048291042)'
      ],
      actionText: 'Probar Pulso en OLED',
      actionType: 'pulse'
    },
    qr: {
      title: 'Módulo Metálico Chakana QR / NFC',
      desc: 'Placa de acero quirúrgico con diseño escalonado Chakana. Integra código QR grabado por láser y chip NFC pasivo junto a simbología médica universal para acceso inmediato sin necesidad de batería ni apps instaladas.',
      specs: [
        'Lectura instantánea por cámara (QR) o proximidad (NFC 13.56 MHz)',
        'Muestra alergias, grupo sanguíneo, medicación o datos del dueño',
        'Grabado indeleble resistente al agua, sudor y fricción diaria'
      ],
      actionText: 'Simular Escaneo QR / NFC',
      actionType: 'qr'
    },
    sos: {
      title: 'Botón de Pánico SOS Alado',
      desc: 'Emblema metálico alado con botón central táctil en acabado bronce. Diseñado para localizarse fácilmente al tacto sin mirar la pulsera; mantenerlo presionado 1.8 s dispara la alerta prioritaria.',
      specs: [
        'Confirmación háptica por vibración para evitar falsas alarmas',
        'Envío automático de coordenadas GPS y audio ambiental de 15 s',
        'En modo collar, activa destello LED y tono audible de localización'
      ],
      actionText: 'Probar Alerta SOS en Dashboard',
      actionType: 'sos'
    },
    band: {
      title: 'Banda Ajustable Oscura con Tejido Geométrico',
      desc: 'Correa ergonómica en azul abisal oscuro con detalle geométrico andino en relieve. Reemplaza el estilo rígido tradicional por un ajuste seguro, lavable e intercambiable entre muñeca y collar.',
      specs: [
        'Silicona médica hipoalergénica y transpirable para uso 24/7',
        'Broche de seguridad doble anti-apertura accidental',
        'Compatible con correa de muñeca (S/M/L) y collar reforzado IP68'
      ],
      actionText: 'Ver Modos Pulsera y Collar',
      actionType: 'modes'
    },
    sensors: {
      title: 'Sensores Biométricos & Movimiento 6-Ejes',
      desc: 'Integrados en la cara interna del núcleo compacto para medir frecuencia cardíaca (PPG), saturación de oxígeno (SpO₂), temperatura cutánea, caídas bruscas o periodos prolongados de inactividad.',
      specs: [
        'Acelerómetro y giroscopio de 6 ejes para detección inteligente de caídas',
        'Monitoreo continuo de ritmo cardíaco y anomalías de pulso',
        'Algoritmos diferenciados para fisiología humana y actividad canina/felina'
      ],
      actionText: 'Ir al Monitor Biométrico',
      actionType: 'dashboard'
    }
  };

  // ------------------------------------------------------------------------
  // 2. Feature Explorer Data
  // ------------------------------------------------------------------------
  const FEATURES_DATA = {
    gps: {
      badge: 'MÓDULO 01 · GEOLOCALIZACIÓN',
      title: 'GPS Multi-Constelación + Wi-Fi Positioning',
      desc: 'Combina GPS, GLONASS y triangulación Wi-Fi/LTE-M para localizar con precisión tanto en parques abiertos como dentro de edificios. Configura geocercas inteligentes alrededor del hogar, centro de salud o ruta habitual.',
      visualTitle: 'ESTADO DE SEÑAL SIMULADO',
      visualMain: '12 satélites enganchados · Precisión ±2.4 metros',
      visualBadge: 'GEOCERCA ACTIVA',
      metrics: [
        { val: '±2.4 m', label: 'Precisión exterior' },
        { val: '5 días', label: 'Autonomía modo eco' },
        { val: '15 s', label: 'Refresco en alerta' }
      ]
    },
    sos: {
      badge: 'MÓDULO 02 · EMERGENCIA',
      title: 'Botón SOS Táctil con Respuesta Prioritaria',
      desc: 'El emblema alado frontal integra un pulsador mecánico de alta sensibilidad. Al mantenerlo presionado 1.8 segundos, notifica simultáneamente a todos los cuidadores con ubicación en vivo y canal de voz bidireccional.',
      visualTitle: 'PROTOCOLO DE RESPUESTA',
      visualMain: 'Pulsación 1.8 s → Vibración háptica → Push + SMS + Llamada',
      visualBadge: 'LATENCIA < 1.8s',
      metrics: [
        { val: '1.8 s', label: 'Tiempo de activación' },
        { val: 'Hasta 5', label: 'Contactos en cascada' },
        { val: '15 s', label: 'Clip de audio seguro' }
      ]
    },
    motion: {
      badge: 'MÓDULO 03 · BIOMETRÍA Y MOVIMIENTO',
      title: 'Detección de Caídas, Pulso y Actividad',
      desc: 'El sensor inercial de 6 ejes distingue entre sentarse rápido y una caída real con impacto. Junto al sensor óptico PPG, detecta taquicardias, bradicardias o inactividad inusual tanto en personas como en mascotas.',
      visualTitle: 'ANÁLISIS INERCIAL EN BORDO',
      visualMain: 'Vector impacto + ángulo de reposo + verificación de pulso',
      visualBadge: 'IA DE BORDE',
      metrics: [
        { val: '96.4%', label: 'Precisión en caídas' },
        { val: '24/7', label: 'Lectura cardíaca PPG' },
        { val: 'IP68', label: 'Sumergible 1.5 m' }
      ]
    },
    qr: {
      badge: 'MÓDULO 04 · IDENTIDAD PASIVA',
      title: 'Placa Chakana con QR Grabado + NFC Integrado',
      desc: 'Aunque el dispositivo pierda conectividad o batería tras días fuera de casa, cualquier persona con un smartphone puede leer la placa Chakana y acceder a la ficha médica de emergencia o contactar al cuidador.',
      visualTitle: 'ACCESO SIN BATERÍA',
      visualMain: 'Escaneo QR estándar o toque NFC → Ficha web cifrada',
      visualBadge: 'SIEMPRE ACTIVO',
      metrics: [
        { val: '0 mAh', label: 'Energía requerida' },
        { val: '< 1 s', label: 'Apertura de ficha' },
        { val: 'Privado', label: 'Datos sensibles protegidos' }
      ]
    },
    app: {
      badge: 'MÓDULO 05 · CONECTIVIDAD MÓVIL',
      title: 'App KawsayCare: Todo el Ecosistema en tu Bolsillo',
      desc: 'Administra múltiples dispositivos (familiares y mascotas) desde una sola cuenta. Comparte permisos temporales con cuidadores, revisa historial de rutas, configura recordatorios de medicación y activa sonido o llamada directa.',
      visualTitle: 'SINCRONIZACIÓN HÍBRIDA',
      visualMain: 'Bluetooth Low Energy (cerca) + LTE-M Cloud (a distancia)',
      visualBadge: 'IOS & ANDROID',
      metrics: [
        { val: 'Multi-perfil', label: 'Personas y mascotas' },
        { val: '30 días', label: 'Historial de rutas' },
        { val: 'CIFRADO', label: 'TLS 1.3 extremo a extremo' }
      ]
    }
  };

  // ------------------------------------------------------------------------
  // 3. Dashboard Profiles State
  // ------------------------------------------------------------------------
  const profiles = {
    person: {
      key: 'person',
      name: 'Elena Quispe',
      subtitle: 'Pulsera #01 · Adulto Mayor',
      idCode: 'ID 0048291042',
      baseHr: 76,
      hr: 76,
      spo2: 98,
      temp: 36.6,
      battery: 94,
      motion: 'Caminata suave',
      zoneName: 'ZONA SEGURA: HOGAR',
      locationLabel: 'Av. Salaverry · Zona Hogar',
      latBase: -12.0942,
      lonBase: -77.0365,
      homeX: 290,
      homeY: 175,
      posX: 295,
      posY: 175,
      trail: [
        [258, 188],
        [272, 180],
        [285, 172],
        [295, 175]
      ],
      safeRadiusPx: 95,
      safeRadiusMeters: 250,
      breached: false,
      sosActive: false,
      fallActive: false,
      medical: {
        tipo: 'Persona Vulnerable (74 años)',
        sangre: 'O Positivo (O+)',
        condicion: 'Hipertensión leve · Desorientación ocasional',
        alergias: 'Penicilina',
        contacto: 'Carlos Quispe (Hijo) · +51 987 654 321'
      },
      alerts: [
        {
          id: 1,
          title: 'Chequeo biométrico dentro de parámetros normales',
          meta: 'Hace 3 min · Pulsera #01',
          severity: 'ok',
          active: false
        },
        {
          id: 2,
          title: 'Recordatorio: Toma de medicación vespertina confirmada',
          meta: 'Hace 42 min · App Móvil',
          severity: 'warn',
          active: true
        }
      ]
    },
    pet: {
      key: 'pet',
      name: 'Inti (Golden)',
      subtitle: 'Collar #02 · Mascota',
      idCode: 'ID 0091847205',
      baseHr: 92,
      hr: 92,
      spo2: 99,
      temp: 38.4,
      battery: 91,
      motion: 'Trote en parque',
      zoneName: 'ZONA SEGURA: PARQUE + CASA',
      locationLabel: 'Parque Central · Sector Norte',
      latBase: -12.0931,
      lonBase: -77.0351,
      homeX: 330,
      homeY: 175,
      posX: 356,
      posY: 172,
      trail: [
        [305, 182],
        [324, 176],
        [342, 169],
        [356, 172]
      ],
      safeRadiusPx: 95,
      safeRadiusMeters: 250,
      breached: false,
      sosActive: false,
      fallActive: false,
      medical: {
        tipo: 'Mascota (Golden Retriever · 4 años)',
        sangre: 'DEA 1.1 Positivo',
        condicion: 'Vacunas al día · Microchipped',
        alergias: 'Ninguna conocida',
        contacto: 'Lucía Mendoza (Dueña) · +51 912 345 678'
      },
      alerts: [
        {
          id: 101,
          title: 'Actividad alta detectada: Paseo en Parque Central',
          meta: 'Hace 5 min · Collar #02',
          severity: 'ok',
          active: false
        }
      ]
    }
  };

  let activeProfileKey = 'person';
  let alertSeq = 200;

  // ------------------------------------------------------------------------
  // 4. DOM References
  // ------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const toastContainer = document.getElementById('toastContainer');

  // Hero OLED
  const heroOledHr = document.getElementById('heroOledHr');
  const heroOledId = document.getElementById('heroOledId');
  const heroPulseTestBtn = document.getElementById('heroPulseTestBtn');

  // Anatomy
  const hotspotPins = document.querySelectorAll('.hotspot-pin');
  const anatomyTabs = document.querySelectorAll('.anatomy-tab');
  const anatomyTitle = document.getElementById('anatomyTitle');
  const anatomyDesc = document.getElementById('anatomyDesc');
  const anatomySpecs = document.getElementById('anatomySpecs');
  const anatomyActionBtn = document.getElementById('anatomyActionBtn');
  let currentAnatomyPart = 'oled';

  // Modes
  const modeBtns = document.querySelectorAll('.mode-btn');
  const cardModeWrist = document.getElementById('cardModeWrist');
  const cardModeCollar = document.getElementById('cardModeCollar');

  // Feature Explorer
  const explorerItems = document.querySelectorAll('.explorer-item');
  const expBadge = document.getElementById('expBadge');
  const expTitle = document.getElementById('expTitle');
  const expDesc = document.getElementById('expDesc');
  const expVisual = document.getElementById('expVisual');
  const expMetrics = document.getElementById('expMetrics');

  // Dashboard
  const profilePills = document.querySelectorAll('.profile-pill');
  const dotPerson = document.getElementById('dotPerson');
  const dotPet = document.getElementById('dotPet');
  const geoStatusBadge = document.getElementById('geoStatusBadge');
  const healthStatusBadge = document.getElementById('healthStatusBadge');
  const alertCountBadge = document.getElementById('alertCountBadge');

  const safeZoneCircle = document.getElementById('safeZoneCircle');
  const safeZoneLabel = document.getElementById('safeZoneLabel');
  const gpsTrail = document.getElementById('gpsTrail');
  const gpsMarker = document.getElementById('gpsMarker');
  const markerCore = document.getElementById('markerCore');
  const markerPulse = document.getElementById('markerPulse');
  const hudCoords = document.getElementById('hudCoords');
  const hudLocationName = document.getElementById('hudLocationName');
  const hudLastSync = document.getElementById('hudLastSync');
  const geofenceRadiusInput = document.getElementById('geofenceRadius');
  const geofenceValueLabel = document.getElementById('geofenceValueLabel');

  const teleHr = document.getElementById('teleHr');
  const teleSpo2 = document.getElementById('teleSpo2');
  const teleMotion = document.getElementById('teleMotion');
  const teleBattery = document.getElementById('teleBattery');
  const ecgTempLabel = document.getElementById('ecgTempLabel');
  const alertsList = document.getElementById('alertsList');

  // Simulation Buttons
  const simSosBtn = document.getElementById('simSosBtn');
  const simFallBtn = document.getElementById('simFallBtn');
  const simBreachBtn = document.getElementById('simBreachBtn');
  const simResetBtn = document.getElementById('simResetBtn');
  const centerDeviceBtn = document.getElementById('centerDeviceBtn');

  // Mobile Phone Mockup & QR
  const phoneProfileName = document.getElementById('phoneProfileName');
  const phoneSafeText = document.getElementById('phoneSafeText');
  const phoneHr = document.getElementById('phoneHr');
  const phoneBattery = document.getElementById('phoneBattery');
  const phoneLastAlert = document.getElementById('phoneLastAlert');
  const phoneRingBtn = document.getElementById('phoneRingBtn');
  const phoneCallBtn = document.getElementById('phoneCallBtn');
  const qrCardOwner = document.getElementById('qrCardOwner');

  // Modal
  const qrModal = document.getElementById('qrModal');
  const qrModalBody = document.getElementById('qrModalBody');
  const openQrModalBtn = document.getElementById('openQrModalBtn');
  const openQrModalBtn2 = document.getElementById('openQrModalBtn2');
  const closeQrModalBtn = document.getElementById('closeQrModalBtn');
  const closeQrModalBtn2 = document.getElementById('closeQrModalBtn2');
  const modalNotifyFamilyBtn = document.getElementById('modalNotifyFamilyBtn');

  // ------------------------------------------------------------------------
  // 5. Helper: Toast Notification
  // ------------------------------------------------------------------------
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  // ------------------------------------------------------------------------
  // 6. Navbar & Scroll Reveal
  // ------------------------------------------------------------------------
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  });

  navToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('mobile-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      navbar.classList.remove('mobile-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // ------------------------------------------------------------------------
  // 7. Hardware Anatomy Interaction
  // ------------------------------------------------------------------------
  function selectAnatomyPart(partKey) {
    const data = ANATOMY_DATA[partKey];
    if (!data) return;
    currentAnatomyPart = partKey;

    hotspotPins.forEach((btn) => btn.classList.toggle('active', btn.dataset.part === partKey));
    anatomyTabs.forEach((btn) => btn.classList.toggle('active', btn.dataset.part === partKey));

    anatomyTitle.textContent = data.title;
    anatomyDesc.textContent = data.desc;
    anatomySpecs.innerHTML = data.specs
      .map((item) => `<li><span class="spec-dot"></span>${item}</li>`)
      .join('');
    anatomyActionBtn.textContent = data.actionText;
  }

  hotspotPins.forEach((btn) => btn.addEventListener('click', () => selectAnatomyPart(btn.dataset.part)));
  anatomyTabs.forEach((btn) => btn.addEventListener('click', () => selectAnatomyPart(btn.dataset.part)));

  anatomyActionBtn.addEventListener('click', () => {
    const type = ANATOMY_DATA[currentAnatomyPart].actionType;
    if (type === 'qr') {
      openQrModal();
    } else if (type === 'sos') {
      document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => triggerSosSimulation(), 450);
    } else if (type === 'modes') {
      document.getElementById('usos').scrollIntoView({ behavior: 'smooth' });
    } else if (type === 'pulse') {
      triggerHeroPulseTest();
    } else {
      document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Hero OLED Pulse Simulation
  function triggerHeroPulseTest() {
    const simulated = Math.floor(82 + Math.random() * 28);
    heroOledHr.textContent = simulated;
    showToast(`Pantalla OLED actualizada: ♥ ${simulated} BPM · GPS bloqueado.`);
  }
  heroPulseTestBtn.addEventListener('click', triggerHeroPulseTest);

  // ------------------------------------------------------------------------
  // 8. Modes Switcher (Pulsera vs Collar)
  // ------------------------------------------------------------------------
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      modeBtns.forEach((b) => b.classList.toggle('active', b === btn));

      if (mode === 'all') {
        cardModeWrist.style.display = 'flex';
        cardModeCollar.style.display = 'flex';
        cardModeWrist.classList.add('highlighted');
        cardModeCollar.classList.remove('highlighted');
      } else if (mode === 'wrist') {
        cardModeWrist.style.display = 'flex';
        cardModeCollar.style.display = 'none';
        cardModeWrist.classList.add('highlighted');
      } else {
        cardModeWrist.style.display = 'none';
        cardModeCollar.style.display = 'flex';
        cardModeCollar.classList.add('highlighted');
      }
    });
  });

  // ------------------------------------------------------------------------
  // 9. Feature Explorer Interaction
  // ------------------------------------------------------------------------
  explorerItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.feature;
      const feat = FEATURES_DATA[key];
      if (!feat) return;

      explorerItems.forEach((item) => item.classList.toggle('active', item === btn));
      expBadge.textContent = feat.badge;
      expTitle.textContent = feat.title;
      expDesc.textContent = feat.desc;
      expVisual.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; flex-wrap:wrap;">
          <div>
            <div style="font-family:var(--font-mono); font-size:0.76rem; color:var(--lavender-300); margin-bottom:0.35rem;">${feat.visualTitle}</div>
            <div style="font-size:1.05rem; font-weight:600;">${feat.visualMain}</div>
          </div>
          <span class="dash-badge">${feat.visualBadge}</span>
        </div>
      `;
      expMetrics.innerHTML = feat.metrics
        .map(
          (m) => `
          <div class="explorer-metric">
            <strong>${m.val}</strong>
            <span>${m.label}</span>
          </div>`
        )
        .join('');
    });
  });

  // ------------------------------------------------------------------------
  // 10. Dashboard Rendering & Live Telemetry
  // ------------------------------------------------------------------------
  function addAlert(profile, title, severity) {
    alertSeq += 1;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    profile.alerts.unshift({
      id: alertSeq,
      title,
      meta: `${hh}:${mm}:${ss} · ${profile.subtitle}`,
      severity,
      active: severity !== 'ok'
    });
    if (profile.alerts.length > 10) profile.alerts.pop();
  }

  function renderDashboard() {
    const p = profiles[activeProfileKey];

    // Profile pills & status dots
    profilePills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.profile === activeProfileKey);
    });
    dotPerson.classList.toggle('alert', profiles.person.sosActive || profiles.person.breached || profiles.person.fallActive);
    dotPet.classList.toggle('alert', profiles.pet.sosActive || profiles.pet.breached || profiles.pet.fallActive);

    // Safe Zone Circle & Distance Check
    const dx = p.posX - p.homeX;
    const dy = p.posY - p.homeY;
    const dist = Math.hypot(dx, dy);
    p.breached = dist > p.safeRadiusPx;

    safeZoneCircle.setAttribute('cx', p.homeX);
    safeZoneCircle.setAttribute('cy', p.homeY);
    safeZoneCircle.setAttribute('r', p.safeRadiusPx);
    safeZoneLabel.setAttribute('x', p.homeX);
    safeZoneLabel.setAttribute('y', Math.max(18, p.homeY - p.safeRadiusPx - 8));
    safeZoneLabel.textContent = p.zoneName;

    if (p.breached) {
      safeZoneCircle.setAttribute('fill', 'url(#breachZoneGrad)');
      safeZoneCircle.setAttribute('stroke', '#fb7185');
      geoStatusBadge.textContent = 'FUERA DE ZONA SEGURA';
      geoStatusBadge.className = 'dash-badge danger';
    } else {
      safeZoneCircle.setAttribute('fill', 'url(#safeZoneGrad)');
      safeZoneCircle.setAttribute('stroke', '#34d399');
      geoStatusBadge.textContent = 'DENTRO DE ZONA SEGURA';
      geoStatusBadge.className = 'dash-badge';
    }

    // Marker & Trail
    gpsMarker.setAttribute('transform', `translate(${p.posX.toFixed(1)}, ${p.posY.toFixed(1)})`);
    const isEmergency = p.sosActive || p.breached || p.fallActive;
    markerCore.setAttribute('fill', isEmergency ? '#fb7185' : '#a78bfa');
    markerPulse.setAttribute('fill', isEmergency ? 'rgba(251,113,133,0.38)' : 'rgba(167,139,250,0.28)');
    gpsTrail.setAttribute('points', p.trail.map((pt) => `${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(' '));

    // Coords HUD
    const lat = (p.latBase + (175 - p.posY) * 0.00004).toFixed(4);
    const lon = (p.lonBase + (p.posX - 290) * 0.00004).toFixed(4);
    hudCoords.textContent = `LAT ${lat} · LON ${lon}`;
    hudLocationName.textContent = p.breached ? '⚠️ Fuera de perímetro asignado' : p.locationLabel;

    // Geofence Slider Sync
    geofenceRadiusInput.value = p.safeRadiusMeters;
    geofenceValueLabel.textContent = `${p.safeRadiusMeters} m`;

    // Telemetry Values
    teleHr.textContent = Math.round(p.hr);
    teleSpo2.textContent = p.spo2;
    teleMotion.textContent = p.motion;
    teleBattery.textContent = p.battery;
    ecgTempLabel.textContent = `TEMP: ${p.temp.toFixed(1)} °C`;

    if (p.sosActive || p.fallActive) {
      healthStatusBadge.textContent = p.sosActive ? 'EMERGENCIA SOS' : 'POSIBLE CAÍDA';
      healthStatusBadge.className = 'dash-badge danger';
    } else if (p.hr > 112) {
      healthStatusBadge.textContent = 'PULSO ELEVADO';
      healthStatusBadge.className = 'dash-badge warn';
    } else {
      healthStatusBadge.textContent = 'ESTABLE';
      healthStatusBadge.className = 'dash-badge';
    }

    // Sync Hero OLED & Phone Mockup & QR card
    heroOledHr.textContent = Math.round(p.hr);
    heroOledId.textContent = p.idCode;
    phoneProfileName.textContent = p.name;
    phoneHr.textContent = Math.round(p.hr);
    phoneBattery.textContent = `🔋 ${p.battery}%`;
    phoneSafeText.textContent = p.breached ? 'Fuera de Zona' : 'Zona Segura';
    phoneSafeText.style.color = p.breached ? 'var(--rose-alert)' : 'var(--emerald-ok)';
    phoneLastAlert.textContent = p.alerts[0] ? p.alerts[0].title : 'Sin eventos recientes';
    qrCardOwner.textContent = `${p.name} · ${p.idCode}`;

    // Alerts Feed
    const activeAlerts = p.alerts.filter((a) => a.active);
    const hasCritical = activeAlerts.some((a) => a.severity === 'critical');
    alertCountBadge.textContent = `${activeAlerts.length} ${activeAlerts.length === 1 ? 'ACTIVA' : 'ACTIVAS'}`;
    alertCountBadge.className = hasCritical
      ? 'dash-badge danger'
      : activeAlerts.length > 0
      ? 'dash-badge warn'
      : 'dash-badge';

    alertsList.innerHTML = p.alerts
      .map(
        (al) => `
      <div class="alert-item severity-${al.severity}">
        <div>
          <div class="alert-title">${al.title}</div>
          <div class="alert-meta">${al.meta}</div>
        </div>
        ${
          al.active
            ? `<button class="alert-resolve-btn" data-alert-id="${al.id}" type="button">Atender</button>`
            : `<span style="font-size:0.72rem; color:var(--emerald-ok); font-family:var(--font-mono);">OK</span>`
        }
      </div>`
      )
      .join('');
  }

  // Resolve individual alert
  alertsList.addEventListener('click', (e) => {
    const btn = e.target.closest('.alert-resolve-btn');
    if (!btn) return;
    const id = Number(btn.dataset.alertId);
    const p = profiles[activeProfileKey];
    const target = p.alerts.find((a) => a.id === id);
    if (target) {
      target.active = false;
      target.severity = 'ok';
      showToast('Alerta marcada como atendida por el cuidador.');
      renderDashboard();
    }
  });

  // Switch Profile
  profilePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeProfileKey = pill.dataset.profile;
      renderDashboard();
    });
  });

  // Geofence Slider
  geofenceRadiusInput.addEventListener('input', (e) => {
    const meters = Number(e.target.value);
    const p = profiles[activeProfileKey];
    p.safeRadiusMeters = meters;
    p.safeRadiusPx = Math.round(45 + ((meters - 120) / 300) * 115);
    renderDashboard();
  });

  // Center Device inside Safe Zone
  centerDeviceBtn.addEventListener('click', () => {
    const p = profiles[activeProfileKey];
    p.posX = p.homeX + 6;
    p.posY = p.homeY - 4;
    p.trail.push([p.posX, p.posY]);
    if (p.trail.length > 8) p.trail.shift();
    p.breached = false;
    addAlert(p, 'Dispositivo reubicado dentro de la zona segura', 'ok');
    renderDashboard();
    showToast(`${p.name} centrado dentro de la zona segura.`);
  });

  // Simulation Triggers
  function triggerSosSimulation() {
    const p = profiles[activeProfileKey];
    p.sosActive = true;
    p.hr = activeProfileKey === 'person' ? 124 : 138;
    p.motion = 'Botón SOS presionado';
    addAlert(p, '🚨 ALERTA SOS ALADA ACTIVADA — Ubicación GPS + Audio enviados', 'critical');
    renderDashboard();
    showToast(`🚨 Botón SOS activado en ${p.name}. Notificando cuidadores...`);
  }

  simSosBtn.addEventListener('click', triggerSosSimulation);

  simFallBtn.addEventListener('click', () => {
    const p = profiles[activeProfileKey];
    p.fallActive = true;
    p.hr = activeProfileKey === 'person' ? 114 : 132;
    p.motion = activeProfileKey === 'person' ? 'Impacto + Inactividad' : 'Carrera brusca / Salto';
    const msg =
      activeProfileKey === 'person'
        ? '⚠️ Sensor 6-ejes detectó posible caída sin movimiento posterior'
        : '⚠️ Actividad anómala detectada: Carrera sostenida fuera de patrón';
    addAlert(p, msg, 'critical');
    renderDashboard();
    showToast('Evento de sensor de movimiento simulado.');
  });

  simBreachBtn.addEventListener('click', () => {
    const p = profiles[activeProfileKey];
    p.posX = Math.min(565, p.homeX + p.safeRadiusPx + 42);
    p.posY = Math.max(45, p.homeY - p.safeRadiusPx * 0.55);
    p.trail.push([p.posX, p.posY]);
    if (p.trail.length > 8) p.trail.shift();
    p.hr = p.baseHr + 18;
    p.motion = 'Desplazamiento rápido';
    addAlert(p, `📍 Alerta de geocerca: ${p.name} salió del radio seguro (${p.safeRadiusMeters} m)`, 'critical');
    renderDashboard();
    showToast(`⚠️ ${p.name} salió de la zona segura.`);
  });

  simResetBtn.addEventListener('click', () => {
    const p = profiles[activeProfileKey];
    p.sosActive = false;
    p.fallActive = false;
    p.breached = false;
    p.hr = p.baseHr;
    p.motion = activeProfileKey === 'person' ? 'Caminata suave' : 'Trote en parque';
    p.posX = p.homeX + 5;
    p.posY = p.homeY;
    p.trail = [
      [p.homeX - 30, p.homeY + 12],
      [p.homeX - 16, p.homeY + 4],
      [p.homeX - 4, p.homeY - 3],
      [p.posX, p.posY]
    ];
    p.alerts.forEach((a) => {
      a.active = false;
      if (a.severity === 'critical') a.severity = 'ok';
    });
    addAlert(p, 'Sistema restablecido: parámetros estables en zona segura', 'ok');
    renderDashboard();
    showToast('Simulación restablecida a estado normal.');
  });

  // Phone App Buttons
  phoneRingBtn.addEventListener('click', () => {
    const p = profiles[activeProfileKey];
    addAlert(p, '🔊 Tono localizador y LED lavanda activados desde App Móvil', 'warn');
    renderDashboard();
    showToast(`Emitiendo señal sonora en el dispositivo de ${p.name}.`);
  });

  phoneCallBtn.addEventListener('click', () => {
    const p = profiles[activeProfileKey];
    showToast(`📞 Estableciendo canal de voz bidireccional con ${p.name}...`);
  });

  // ------------------------------------------------------------------------
  // 11. Real-Time Subtle Telemetry Drift & Live PPG/ECG Canvas Animation
  // ------------------------------------------------------------------------
  let syncSeconds = 2;
  setInterval(() => {
    syncSeconds = (syncSeconds + 1) % 6;
    hudLastSync.textContent = `Sincronizado hace ${syncSeconds + 1} s`;

    const p = profiles[activeProfileKey];
    if (!p.sosActive && !p.fallActive) {
      const target = p.breached ? p.baseHr + 16 : p.baseHr;
      p.hr = Math.max(58, Math.min(145, p.hr + (target - p.hr) * 0.25 + (Math.random() - 0.5) * 2.2));

      // Subtle random walk inside safe area when not breached
      if (!p.breached) {
        const nextX = p.posX + (Math.random() - 0.5) * 6;
        const nextY = p.posY + (Math.random() - 0.5) * 6;
        if (Math.hypot(nextX - p.homeX, nextY - p.homeY) < p.safeRadiusPx * 0.72) {
          p.posX = nextX;
          p.posY = nextY;
          p.trail.push([p.posX, p.posY]);
          if (p.trail.length > 8) p.trail.shift();
        }
      }
      renderDashboard();
    }
  }, 2200);

  // Smooth 60fps ECG / PPG Canvas Waveform
  const ecgCanvas = document.getElementById('ecgCanvas');
  const ctx = ecgCanvas.getContext('2d');
  let ecgPhase = 0;
  const ecgPoints = new Array(150).fill(37);

  function drawEcg() {
    const p = profiles[activeProfileKey];
    const w = ecgCanvas.width;
    const h = ecgCanvas.height;
    const speed = Math.max(0.08, p.hr / 620);
    ecgPhase = (ecgPhase + speed) % 1;

    // Synthesize realistic P-QRS-T cardiac pulse shape
    let y = h * 0.55;
    if (ecgPhase > 0.12 && ecgPhase < 0.2) {
      y -= Math.sin(((ecgPhase - 0.12) / 0.08) * Math.PI) * 6;
    } else if (ecgPhase >= 0.28 && ecgPhase < 0.32) {
      y += 7;
    } else if (ecgPhase >= 0.32 && ecgPhase < 0.37) {
      y -= 28;
    } else if (ecgPhase >= 0.37 && ecgPhase < 0.42) {
      y += 12;
    } else if (ecgPhase >= 0.52 && ecgPhase < 0.66) {
      y -= Math.sin(((ecgPhase - 0.52) / 0.14) * Math.PI) * 9;
    }

    ecgPoints.shift();
    ecgPoints.push(y);

    ctx.clearRect(0, 0, w, h);

    // Subtle horizontal grid line
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.55);
    ctx.lineTo(w, h * 0.55);
    ctx.stroke();

    // Waveform path
    ctx.strokeStyle = p.sosActive || p.fallActive ? '#fb7185' : '#c4b5fd';
    ctx.lineWidth = 2.2;
    ctx.shadowColor = p.sosActive || p.fallActive ? '#fb7185' : '#a78bfa';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ecgPoints.forEach((pt, idx) => {
      const px = (idx / (ecgPoints.length - 1)) * w;
      if (idx === 0) ctx.moveTo(px, pt);
      else ctx.lineTo(px, pt);
    });
    ctx.stroke();
    ctx.shadowBlur = 0;

    requestAnimationFrame(drawEcg);
  }

  // ------------------------------------------------------------------------
  // 12. QR / NFC Emergency Card Modal
  // ------------------------------------------------------------------------
  function openQrModal() {
    const p = profiles[activeProfileKey];
    qrModalBody.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(15,28,62,0.75); padding:0.9rem 1rem; border-radius:12px; border:1px solid var(--border-subtle);">
        <div>
          <div style="font-family:var(--font-mono); font-size:0.72rem; color:var(--lavender-300);">${p.idCode}</div>
          <div style="font-size:1.2rem; font-weight:700;">${p.name}</div>
          <div style="font-size:0.82rem; color:var(--text-secondary);">${p.medical.tipo}</div>
        </div>
        <span class="dash-badge">VERIFICADO</span>
      </div>
      <div style="display:grid; gap:0.55rem; font-size:0.9rem;">
        <div class="tele-box"><span style="color:var(--text-muted); font-size:0.75rem; display:block;">Grupo Sanguíneo</span><strong>${p.medical.sangre}</strong></div>
        <div class="tele-box"><span style="color:var(--text-muted); font-size:0.75rem; display:block;">Condición Médica</span><strong>${p.medical.condicion}</strong></div>
        <div class="tele-box"><span style="color:var(--text-muted); font-size:0.75rem; display:block;">Alergias Críticas</span><strong style="color:var(--rose-alert);">${p.medical.alergias}</strong></div>
        <div class="tele-box"><span style="color:var(--text-muted); font-size:0.75rem; display:block;">Contacto de Emergencia</span><strong style="color:var(--lavender-200);">${p.medical.contacto}</strong></div>
      </div>
    `;
    qrModal.classList.add('open');
  }

  function closeQrModal() {
    qrModal.classList.remove('open');
  }

  openQrModalBtn.addEventListener('click', openQrModal);
  openQrModalBtn2.addEventListener('click', openQrModal);
  closeQrModalBtn.addEventListener('click', closeQrModal);
  closeQrModalBtn2.addEventListener('click', closeQrModal);
  qrModal.addEventListener('click', (e) => {
    if (e.target === qrModal) closeQrModal();
  });

  modalNotifyFamilyBtn.addEventListener('click', () => {
    const p = profiles[activeProfileKey];
    addAlert(p, '📲 Escaneo QR/NFC reportado por tercero — Coordenadas de lectura enviadas', 'warn');
    renderDashboard();
    closeQrModal();
    showToast('Cuidadores notificados del escaneo de la placa Chakana QR/NFC.');
  });

  // ------------------------------------------------------------------------
  // 13. Init
  // ------------------------------------------------------------------------
  renderDashboard();
  requestAnimationFrame(drawEcg);
})();
