// app.js - Client-side Interactive Logic for Contender Logistics Mockup

const app = {
  // Application State
  state: {
    activeView: 'overview',
    currentQuote: null,
    bookings: [
      {
        id: 'CT-10294',
        date: '2026-06-15',
        originZip: '75201',
        originCity: 'Dallas, TX',
        destZip: '60601',
        destCity: 'Chicago, IL',
        weight: 1200,
        length: 48,
        width: 48,
        height: 60,
        price: 1452.80,
        status: 'transit', // quoted, booked, transit, delivered
        carrier: 'Swift Logistics (API Connected)',
        scenario: 'api',
        shipper: {
          company: 'Acme Industrial Inc',
          address: '456 Industrial Blvd, Suite A',
          contact: 'John Doe',
          phone: '+1 555-9011',
          hours: '08:00 - 17:00'
        },
        consignee: {
          company: 'Global Distributores',
          address: '1200 Warehouse Rd, Dock 4',
          contact: 'Sarah Smith',
          phone: '+1 555-8944',
          hours: '08:00 - 17:00'
        },
        accessorials: ['Cita Previa', 'Rampa Hidráulica'],
        notes: 'Llamar 30 minutos antes de la recolección.'
      },
      {
        id: 'CT-10283',
        date: '2026-06-12',
        originZip: '33101',
        originCity: 'Miami, FL',
        destZip: '30301',
        destCity: 'Atlanta, GA',
        weight: 850,
        length: 40,
        width: 48,
        height: 50,
        price: 890.00,
        status: 'delivered',
        carrier: 'Knight Express (Link Only)',
        scenario: 'link',
        shipper: {
          company: 'Sun Logistics Corp',
          address: '890 Port Blvd',
          contact: 'Alberto Ruiz',
          phone: '+1 555-4022',
          hours: '07:00 - 15:00'
        },
        consignee: {
          company: 'Peach State Goods',
          address: '45 Interstate Way',
          contact: 'Emma Johnson',
          phone: '+1 555-3011',
          hours: '08:00 - 17:00'
        },
        accessorials: ['Entrega Residencial'],
        notes: ''
      },
      {
        id: 'CT-10211',
        date: '2026-06-08',
        originZip: '98101',
        originCity: 'Seattle, WA',
        destZip: '80201',
        destCity: 'Denver, CO',
        weight: 2200,
        length: 48,
        width: 96,
        height: 72,
        price: 2100.50,
        status: 'booked',
        carrier: 'Apex Freight (No Digital Sync)',
        scenario: 'fallback',
        shipper: {
          company: 'Pacific Northwest Mfg',
          address: '110 Rain Forest Way',
          contact: 'David Vance',
          phone: '+1 555-7099',
          hours: '08:00 - 17:00'
        },
        consignee: {
          company: 'Rocky Mountain Depot',
          address: '500 Mile High Rd',
          contact: 'Robert Miller',
          phone: '+1 555-6112',
          hours: '09:00 - 18:00'
        },
        accessorials: ['Entrega Interior'],
        notes: 'Requiere muelle de descarga número 3.'
      }
    ],
    invoices: [
      { id: 'INV-76504', bookingId: 'CT-10294', issueDate: '2026-06-15', dueDate: '2026-07-15', amount: 1452.80, status: 'unpaid' },
      { id: 'INV-76412', bookingId: 'CT-10283', issueDate: '2026-06-12', dueDate: '2026-07-12', amount: 890.00, status: 'paid' },
      { id: 'INV-76390', bookingId: 'CT-10211', issueDate: '2026-06-08', dueDate: '2026-07-08', amount: 2100.50, status: 'paid' }
    ],
    trackingScenario: 'api',
    activeTrackingId: 'CT-10294'
  },

  // Zip Code Autocomplete Data
  zipDB: {
    '10001': 'New York, NY',
    '90001': 'Los Angeles, CA',
    '60601': 'Chicago, IL',
    '75201': 'Dallas, TX',
    '33101': 'Miami, FL',
    '30301': 'Atlanta, GA',
    '98101': 'Seattle, WA',
    '80201': 'Denver, CO',
    '77001': 'Houston, TX',
    '02101': 'Boston, MA'
  },

  // Initialization function
  init() {
    this.setupEventListeners();
    this.renderBookingsTable();
    this.renderOverviewShipments();
    this.renderInvoicesTable();
    this.updateDashboardStats();
    this.setupZipAutocomplete();
    
    // Set default pickup date in form to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('pickupDate').value = tomorrow.toISOString().split('T')[0];

    // Load initial tracking scenario
    this.setTrackingScenario('api');
  },

  setupEventListeners() {
    // Sidebar Navigation toggling
    document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const viewId = item.getAttribute('data-view');
        this.switchView(viewId);
      });
    });

    // Collapse Sidebar Action
    document.getElementById('btnToggleSidebar').addEventListener('click', () => {
      const container = document.getElementById('appContainer');
      container.classList.toggle('collapsed-sidebar');
      const icon = document.querySelector('#btnToggleSidebar svg');
      if (container.classList.contains('collapsed-sidebar')) {
        icon.style.transform = 'rotate(180deg)';
      } else {
        icon.style.transform = 'rotate(0deg)';
      }
    });

    // Notification action trigger
    document.getElementById('btnNotifications').addEventListener('click', () => {
      this.showToast('ℹ️ No hay notificaciones pendientes.');
      document.querySelector('.badge-dot').style.display = 'none';
    });
  },

  // Switch SPA panels
  switchView(viewId) {
    // Hide active panels, show requested
    document.querySelectorAll('.view-panel').forEach(panel => {
      panel.classList.remove('active');
    });
    const targetPanel = document.getElementById(`view-${viewId}`);
    if (targetPanel) {
      targetPanel.classList.add('active');
    }

    // Toggle active state in sidebar menu
    document.querySelectorAll('.sidebar-menu .menu-item').forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('data-view') === viewId) {
        item.classList.add('active');
      }
    });

    // Update Header title and Breadcrumbs
    const viewTitles = {
      overview: 'Overview',
      quotes: 'Solicitar Cotización',
      bookings: 'Mis Reservas',
      tracking: 'Seguimiento de Envíos',
      invoices: 'Facturas y Documentos',
      help: 'Ayuda & Soporte'
    };
    
    document.getElementById('pageTitle').textContent = viewTitles[viewId] || 'Portal';
    document.getElementById('breadcrumbCurrent').textContent = viewTitles[viewId] || 'Portal';

    this.state.activeView = viewId;

    // Reset Quote Form wizard state if entering quotes afresh
    if (viewId === 'quotes' && (!this.state.currentQuote || this.state.currentQuote.completed)) {
      this.goToQuoteStep(1);
      this.resetQuoteForm();
    }

    // Refresh tracking if clicking tracking tab
    if (viewId === 'tracking') {
      this.handleTrackingSearch();
    }
  },

  // Setup ZIP Code autocompleting on input fields
  setupZipAutocomplete() {
    const handleZipInput = (zipInputId, cityInputId) => {
      const zipInput = document.getElementById(zipInputId);
      const cityInput = document.getElementById(cityInputId);

      zipInput.addEventListener('input', () => {
        const val = zipInput.value.trim();
        if (this.zipDB[val]) {
          cityInput.value = this.zipDB[val];
          cityInput.style.borderColor = 'var(--success-color)';
          cityInput.style.backgroundColor = 'var(--success-light)';
        } else if (val.length >= 5) {
          // Fallback guess
          cityInput.value = 'Ciudad Detectada, USA';
          cityInput.style.borderColor = 'var(--border-color)';
          cityInput.style.backgroundColor = '#f1f5f9';
        } else {
          cityInput.value = '';
          cityInput.style.borderColor = 'var(--border-color)';
          cityInput.style.backgroundColor = '';
        }
      });
    };

    handleZipInput('originZip', 'originCity');
    handleZipInput('destZip', 'destCity');
  },

  // Reset quote form variables
  resetQuoteForm() {
    document.getElementById('formQuoteStep1').reset();
    document.getElementById('formDetailedBooking').reset();
    this.state.currentQuote = null;

    // Set tomorrow date again
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('pickupDate').value = tomorrow.toISOString().split('T')[0];

    // Restore inputs visual states
    document.getElementById('originCity').style.borderColor = '';
    document.getElementById('originCity').style.backgroundColor = '';
    document.getElementById('destCity').style.borderColor = '';
    document.getElementById('destCity').style.backgroundColor = '';
  },

  // Control Quote wizard steps
  goToQuoteStep(stepNum) {
    // Hide all panels
    document.getElementById('quoteStep1Panel').style.display = 'none';
    document.getElementById('quoteStep2Panel').style.display = 'none';
    document.getElementById('quoteStep3Panel').style.display = 'none';
    document.getElementById('quoteStep4Panel').style.display = 'none';

    // Show target step panel
    document.getElementById(`quoteStep${stepNum}Panel`).style.display = 'block';

    // Update horizontal progress tracker state
    for (let i = 1; i <= 4; i++) {
      const indicator = document.getElementById(`step${i}Indicator`);
      indicator.classList.remove('active', 'completed');
      
      if (i < stepNum) {
        indicator.classList.add('completed');
      } else if (i === stepNum) {
        indicator.classList.add('active');
      }
    }
  },

  // Calculate simulated rate based on inputs
  handleQuoteSubmit(event) {
    event.preventDefault();

    const oZip = document.getElementById('originZip').value;
    const oCity = document.getElementById('originCity').value || 'Origen Detectado, USA';
    const dZip = document.getElementById('destZip').value;
    const dCity = document.getElementById('destCity').value || 'Destino Detectado, USA';
    const weight = parseFloat(document.getElementById('cargoWeight').value);
    const length = parseFloat(document.getElementById('skidLength').value);
    const width = parseFloat(document.getElementById('skidWidth').value);
    const height = parseFloat(document.getElementById('skidHeight').value);
    const date = document.getElementById('pickupDate').value;

    // Collect accessorials
    const accessorials = [];
    if (document.getElementById('accAppt').checked) accessorials.push('Cita Previa');
    if (document.getElementById('accTailgate').checked) accessorials.push('Rampa Hidráulica');
    if (document.getElementById('accResidential').checked) accessorials.push('Entrega Residencial');
    if (document.getElementById('accInside').checked) accessorials.push('Entrega Interior');

    // Simple pricing algorithm
    let baseRate = 450.00;
    // Calculate distance multiplier based on zip difference (pseudo)
    const zipDiff = Math.abs(parseInt(oZip) - parseInt(dZip)) || 10000;
    const distanceFee = (zipDiff % 800) + 100;
    
    // Cargo volume & weight multiplier
    const volume = (length * width * height) / 1728; // cubic feet
    const weightFee = weight * 0.45;
    const volumeFee = volume * 1.5;

    // Accessorials fees
    const accessorialFee = accessorials.length * 75.00;

    const totalPrice = baseRate + distanceFee + weightFee + volumeFee + accessorialFee;

    // Calculate transit days based on distance pseudo-factor
    const transitDays = Math.max(1, Math.min(6, Math.floor(distanceFee / 200) + 1));

    // Save temporary quote state
    this.state.currentQuote = {
      originZip: oZip,
      originCity: oCity,
      destZip: dZip,
      destCity: dCity,
      weight,
      length,
      width,
      height,
      accessorials,
      price: totalPrice,
      transitDays,
      date,
      completed: false
    };

    // Update Step 2 result panel
    document.getElementById('resultPrice').textContent = `$${totalPrice.toFixed(2)}`;
    document.getElementById('resultTransit').textContent = `Tiempo de tránsito estimado: ${transitDays} ${transitDays === 1 ? 'día' : 'días'}`;

    // Switch to step 2
    this.goToQuoteStep(2);
    this.showToast('✅ Cotización obtenida de forma rápida.');
  },

  // Save Booking Details
  handleBookingSubmit(event) {
    event.preventDefault();

    if (!this.state.currentQuote) return;

    // Generate simulated Booking ID
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const newBookingId = `CT-${randomNum}`;

    // Create booking object
    const booking = {
      id: newBookingId,
      date: this.state.currentQuote.date,
      originZip: this.state.currentQuote.originZip,
      originCity: this.state.currentQuote.originCity,
      destZip: this.state.currentQuote.destZip,
      destCity: this.state.currentQuote.destCity,
      weight: this.state.currentQuote.weight,
      length: this.state.currentQuote.length,
      width: this.state.currentQuote.width,
      height: this.state.currentQuote.height,
      price: this.state.currentQuote.price,
      status: 'booked', // Newly booked status
      carrier: 'Contender Fleet (API Connected)', // Default mock carrier
      scenario: 'api',
      shipper: {
        company: document.getElementById('shipCompany').value,
        address: document.getElementById('shipAddress').value,
        contact: document.getElementById('shipContact').value,
        phone: document.getElementById('shipPhone').value,
        hours: document.getElementById('shipHours').value
      },
      consignee: {
        company: document.getElementById('consCompany').value,
        address: document.getElementById('consAddress').value,
        contact: document.getElementById('consContact').value,
        phone: document.getElementById('consPhone').value,
        hours: document.getElementById('consHours').value
      },
      accessorials: this.state.currentQuote.accessorials,
      notes: document.getElementById('opsInstructions').value
    };

    // Save to active bookings
    this.state.bookings.unshift(booking);

    // Create corresponding invoice
    const newInvoiceId = `INV-${Math.floor(70000 + Math.random() * 9999)}`;
    const issueDate = new Date().toISOString().split('T')[0];
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 30);
    const dueDateStr = dueDate.toISOString().split('T')[0];

    this.state.invoices.unshift({
      id: newInvoiceId,
      bookingId: newBookingId,
      issueDate,
      dueDate: dueDateStr,
      amount: booking.price,
      status: 'unpaid'
    });

    // Update dashboard visual stats & lists
    this.renderBookingsTable();
    this.renderOverviewShipments();
    this.renderInvoicesTable();
    this.updateDashboardStats();

    // Mark current quote as processed and set confirmed ID
    this.state.currentQuote.completed = true;
    this.state.activeTrackingId = newBookingId;
    document.getElementById('confirmedBookingId').textContent = newBookingId;
    document.getElementById('trackingSearchInput').value = newBookingId;

    // Transition to Step 4 Success screen
    this.goToQuoteStep(4);
    this.showToast('🎉 Reserva de envío confirmada con éxito.');
  },

  // Trigger tracking for the newly booked item
  trackNewBooking() {
    this.switchView('tracking');
  },

  // Toggle demo scenarios for tracking
  setTrackingScenario(scenario) {
    this.state.trackingScenario = scenario;

    // Toggle active button style
    document.querySelectorAll('.btn-toggle-scenario').forEach(btn => {
      btn.classList.remove('active');
    });
    if (scenario === 'api') document.getElementById('btnScenarioApi').classList.add('active');
    if (scenario === 'link') document.getElementById('btnScenarioLink').classList.add('active');
    if (scenario === 'fallback') document.getElementById('btnScenarioFallback').classList.add('active');

    // Handle visible columns split based on scenario
    const map = document.getElementById('trackingMapContainer');
    const fallbackCard = document.getElementById('trackingFallbackCard');

    const statusHeader = document.getElementById('trackingStatusHeader');
    const trackingBadge = document.getElementById('trackingStatusBadge');
    
    // Clear and reset timelines
    const timelineContainer = document.getElementById('trackingTimeline');
    timelineContainer.innerHTML = '';

    if (scenario === 'api') {
      map.style.display = 'block';
      fallbackCard.style.display = 'none';
      
      // Update metadata status
      statusHeader.textContent = 'En Tránsito (API GPS)';
      trackingBadge.textContent = 'En Tránsito';
      trackingBadge.className = 'status-badge transit';

      // Load API timeline
      const timelineData = [
        { title: 'En Ruta - Cruzando frontera (Laredo)', desc: 'Sensor GPS indica velocidad promedio 65mph.', time: 'Hoy, 14:30', completed: false, active: true },
        { title: 'Salida de Terminal Dallas', desc: 'Despachado con Swift Logistics, Chofer: Mark K.', time: 'Ayer, 09:15', completed: true },
        { title: 'Carga Completada en Origen', desc: 'Acme Industrial Inc. Recolectado a tiempo.', time: 'Ayer, 08:30', completed: true },
        { title: 'Orden Confirmada', desc: 'Procesado digitalmente en Contender Portal.', time: 'Hace 2 días', completed: true }
      ];
      this.renderTimeline(timelineData);

      // Animate truck along route SVG
      this.animateMapTruck();

    } else if (scenario === 'link') {
      map.style.display = 'none';
      fallbackCard.style.display = 'block';

      // Setup Fallback Card info
      document.getElementById('fallbackCardIcon').textContent = '🔗';
      document.getElementById('fallbackCardTitle').textContent = 'Seguimiento por Link Externo';
      document.getElementById('fallbackCardDesc').textContent = 'Este transportista no reporta geolocalización automatizada a nuestro sistema, pero provee un portal externo público para su rastreo.';
      document.getElementById('fallbackActionArea').innerHTML = `
        <a href="https://www.carrier-tracking-portal.com/track?booking=CT-10283" target="_blank" class="btn btn-primary">
          Ir al Portal Swift Tracker &nearr;
        </a>
      `;

      statusHeader.textContent = 'Muelle de Salida';
      trackingBadge.textContent = 'Despachado';
      trackingBadge.className = 'status-badge transit';

      const timelineData = [
        { title: 'Despachado del Muelle', desc: 'El transportista retiró la carga. Seguimiento GPS disponible en el portal del carrier.', time: 'Hace 3 días', completed: true, active: true },
        { title: 'Carga Completada en Miami', desc: 'Sun Logistics Corp. Documentación de salida firmada.', time: 'Hace 3 días', completed: true },
        { title: 'Orden Creada', desc: 'Monto de flete pre-pagado.', time: 'Hace 4 días', completed: true }
      ];
      this.renderTimeline(timelineData);

    } else if (scenario === 'fallback') {
      map.style.display = 'none';
      fallbackCard.style.display = 'block';

      // Setup Fallback Card info
      document.getElementById('fallbackCardIcon').textContent = '⚠️';
      document.getElementById('fallbackCardTitle').textContent = 'Seguimiento Manual Activo';
      document.getElementById('fallbackCardDesc').textContent = 'Este transportista no posee API digital ni portal público. El estado de la carga se actualiza de forma telefónica / manual por nuestro equipo operativo.';
      document.getElementById('fallbackActionArea').innerHTML = `
        <button class="btn btn-secondary" onclick="app.contactSupportFromTracking()">
          Contactar Agente Operativo
        </button>
      `;

      statusHeader.textContent = 'Verificación Manual Pendiente';
      trackingBadge.textContent = 'Confirmado';
      trackingBadge.className = 'status-badge booked';

      const timelineData = [
        { title: 'Salida Confirmada', desc: 'Confirmado telefónicamente con base operativa. Carga en tránsito hacia Denver.', time: 'Hace 1 día, 18:00', completed: true, active: true },
        { title: 'Recolectado de Seattle', desc: 'Chofer reporta recolección exitosa de carga.', time: 'Hace 2 días, 10:30', completed: true },
        { title: 'Orden Ingresada', desc: 'Pendiente de despacho de vehículo.', time: 'Hace 3 días', completed: true }
      ];
      this.renderTimeline(timelineData);
    }
  },

  // Render tracking timeline items
  renderTimeline(data) {
    const container = document.getElementById('trackingTimeline');
    container.innerHTML = '';

    data.forEach(item => {
      const div = document.createElement('div');
      div.className = `timeline-item ${item.completed ? 'completed' : ''} ${item.active ? 'active' : ''}`;
      
      div.innerHTML = `
        <div class="timeline-icon"></div>
        <div class="timeline-content">
          <div class="timeline-title">${item.title}</div>
          <div class="timeline-desc">${item.desc}</div>
          <div class="timeline-time">${item.time}</div>
        </div>
      `;
      container.appendChild(div);
    });
  },

  // Animate map truck coordinates pseudo-movement
  animateMapTruck() {
    const truck = document.getElementById('truckIconOnMap');
    const route = document.getElementById('trackingRoutePath');
    if (!truck || !route) return;

    // Standard SVG path animation along path
    let percent = 0.45; // Start truck at 45% along the route
    
    // Function to calculate position
    const updatePosition = () => {
      const length = route.getTotalLength();
      const point = route.getPointAtLength(length * percent);
      
      // We set the truck coordinates relative to point
      truck.setAttribute('transform', `translate(${point.x - 360}, ${point.y - 160})`);
    };

    try {
      updatePosition();
    } catch(e) {
      // Fallback if getTotalLength fails on initial hidden render
    }
  },

  // Handle tracking search box
  handleTrackingSearch() {
    const searchVal = document.getElementById('trackingSearchInput').value.trim().toUpperCase();
    if (!searchVal) return;

    // Find if booking exists in state
    const foundBooking = this.state.bookings.find(b => b.id === searchVal);
    
    const statusHeader = document.getElementById('trackingStatusHeader');
    const infoId = document.getElementById('trackingInfoId');
    const shipDate = document.getElementById('trackingInfoShipDate');
    const delDate = document.getElementById('trackingInfoDeliveryDate');
    const badge = document.getElementById('trackingStatusBadge');

    if (foundBooking) {
      // Update UI components
      this.state.activeTrackingId = foundBooking.id;
      infoId.textContent = `Reserva: ${foundBooking.id} | Carrier: ${foundBooking.carrier}`;
      
      // Format dates
      shipDate.textContent = this.formatDisplayDate(foundBooking.date);
      
      const delivery = new Date(foundBooking.date);
      delivery.setDate(delivery.getDate() + 3);
      delDate.textContent = this.formatDisplayDate(delivery.toISOString().split('T')[0]);

      // Set scenario based on booking properties
      this.setTrackingScenario(foundBooking.scenario);

      this.showToast(`🔍 Mostrando estado para envío ${foundBooking.id}`);
    } else {
      // Fallback details if not found, show default search error
      this.showToast(`❌ No se encontró la reserva con ID ${searchVal}`);
    }
  },

  contactSupportFromTracking() {
    document.getElementById('supportSubject').value = `Consulta operativa sobre envío ${this.state.activeTrackingId}`;
    this.switchView('help');
    this.showToast('💬 Redacta tu consulta para el transportista.');
  },

  // Populate Active Bookings Table
  renderBookingsTable() {
    const tableBody = document.getElementById('bookingsTableBody');
    tableBody.innerHTML = '';

    this.state.bookings.forEach(booking => {
      const tr = document.createElement('tr');
      
      const statusLabels = {
        quoted: '<span class="status-badge quoted">Cotizado</span>',
        booked: '<span class="status-badge booked">Reservado</span>',
        transit: '<span class="status-badge transit">En Tránsito</span>',
        delivered: '<span class="status-badge delivered">Entregado</span>'
      };

      tr.innerHTML = `
        <td><strong>${booking.id}</strong></td>
        <td>${this.formatDisplayDate(booking.date)}</td>
        <td>${booking.shipper.company} <br><small style="color:var(--text-light);">${booking.originCity}</small></td>
        <td>${booking.consignee.company} <br><small style="color:var(--text-light);">${booking.destCity}</small></td>
        <td>${booking.weight} lbs <br><small style="color:var(--text-light);">${booking.length}x${booking.width}x${booking.height} in</small></td>
        <td style="font-weight:600; color:var(--primary-color);">$${booking.price.toFixed(2)}</td>
        <td>${statusLabels[booking.status]}</td>
        <td>
          <button class="btn btn-secondary" onclick="app.openBookingDetails('${booking.id}')" style="min-height:30px; padding:0 8px; font-size:0.8rem;">
            Ver Detalles
          </button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  },

  // Populate Overview Panel Table
  renderOverviewShipments() {
    const tableBody = document.getElementById('overviewShipmentsTableBody');
    tableBody.innerHTML = '';

    // Take top 3 shipments
    const recents = this.state.bookings.slice(0, 3);
    
    recents.forEach(booking => {
      const tr = document.createElement('tr');
      const statusLabels = {
        quoted: '<span class="status-badge quoted">Cotizado</span>',
        booked: '<span class="status-badge booked">Reservado</span>',
        transit: '<span class="status-badge transit">En Tránsito</span>',
        delivered: '<span class="status-badge delivered">Entregado</span>'
      };

      tr.innerHTML = `
        <td><strong>${booking.id}</strong></td>
        <td>${booking.originCity} &rarr; ${booking.destCity}</td>
        <td>${this.formatDisplayDate(booking.date)}</td>
        <td style="font-weight:600;">$${booking.price.toFixed(2)}</td>
        <td>${statusLabels[booking.status]}</td>
        <td>
          <button class="btn-link" onclick="app.openBookingDetails('${booking.id}')">Ver</button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  },

  // Populate Invoices List
  renderInvoicesTable() {
    const tableBody = document.getElementById('invoicesTableBody');
    tableBody.innerHTML = '';

    this.state.invoices.forEach(inv => {
      const tr = document.createElement('tr');
      const statusBadge = inv.status === 'paid' 
        ? '<span class="status-badge paid">Pagada</span>' 
        : '<span class="status-badge unpaid">Pendiente</span>';

      tr.innerHTML = `
        <td><strong>${inv.id}</strong></td>
        <td>${inv.bookingId}</td>
        <td>${this.formatDisplayDate(inv.issueDate)}</td>
        <td>${this.formatDisplayDate(inv.dueDate)}</td>
        <td style="font-weight:600;">$${inv.amount.toFixed(2)}</td>
        <td>${statusBadge}</td>
        <td>
          <button class="btn btn-secondary" onclick="app.downloadInvoicePdf('${inv.id}')" style="min-height:30px; padding:0 8px; font-size:0.8rem;">
            Descargar PDF
          </button>
        </td>
      `;
      tableBody.appendChild(tr);
    });
  },

  // Update visual stats in overview counters
  updateDashboardStats() {
    const active = this.state.bookings.filter(b => b.status === 'transit' || b.status === 'booked').length;
    const quotes = this.state.bookings.filter(b => b.status === 'quoted').length + 2; // static base + dynamics
    const unpaid = this.state.invoices.filter(i => i.status === 'unpaid').length;

    document.getElementById('statActiveShipments').textContent = active;
    document.getElementById('statSavedQuotes').textContent = quotes;
    document.getElementById('statPendingInvoices').textContent = unpaid;
  },

  // Open booking modal
  openBookingDetails(bookingId) {
    const booking = this.state.bookings.find(b => b.id === bookingId);
    if (!booking) return;

    // Fill fields
    document.getElementById('modalBookingId').textContent = `Detalles del Envío ${booking.id}`;
    document.getElementById('modalDate').textContent = this.formatDisplayDate(booking.date);
    document.getElementById('modalPrice').textContent = `$${booking.price.toFixed(2)}`;
    document.getElementById('modalCargoDetails').textContent = `${booking.weight} lbs | ${booking.length}x${booking.width}x${booking.height} in`;
    
    // Status in modal
    const statusLabels = {
      quoted: 'Cotizado',
      booked: 'Reservado',
      transit: 'En Tránsito',
      delivered: 'Entregado'
    };
    document.getElementById('modalStatusBadge').textContent = statusLabels[booking.status];
    
    // Shipper
    document.getElementById('modalShipCompany').textContent = booking.shipper.company;
    document.getElementById('modalShipCity').textContent = `${booking.originZip} - ${booking.originCity}`;
    document.getElementById('modalShipAddress').textContent = booking.shipper.address;
    document.getElementById('modalShipContact').textContent = booking.shipper.contact;
    document.getElementById('modalShipPhone').textContent = booking.shipper.phone;
    
    // Consignee
    document.getElementById('modalConsCompany').textContent = booking.consignee.company;
    document.getElementById('modalConsCity').textContent = `${booking.destZip} - ${booking.destCity}`;
    document.getElementById('modalConsAddress').textContent = booking.consignee.address;
    document.getElementById('modalConsContact').textContent = booking.consignee.contact;
    document.getElementById('modalConsPhone').textContent = booking.consignee.phone;

    // Ops details
    document.getElementById('modalAccessorials').textContent = booking.accessorials.length > 0 
      ? booking.accessorials.join(', ') 
      : 'Ninguno solicitado';
    
    document.getElementById('modalOpsNotes').textContent = booking.notes || 'Ninguna especificada';

    // Show modal
    document.getElementById('bookingDetailsModal').classList.add('active');
  },

  closeBookingDetailsModal() {
    document.getElementById('bookingDetailsModal').classList.remove('active');
  },

  // Download pdf mock action
  downloadInvoicePdf(invoiceId) {
    this.showToast(`📄 Descargando Factura ${invoiceId}.pdf...`);
  },

  // Contact support action
  handleSupportSubmit(event) {
    event.preventDefault();
    const subject = document.getElementById('supportSubject').value;
    
    document.getElementById('formSupport').reset();
    this.showToast('✉️ Solicitud de soporte enviada. Te responderemos a la brevedad.');
  },

  // Dynamic FAQs Accordion toggling
  toggleAccordion(element) {
    // If it was already active, close it
    const isActive = element.classList.contains('active');
    
    // Close all other elements
    document.querySelectorAll('.accordion-item').forEach(item => {
      item.classList.remove('active');
    });

    if (!isActive) {
      element.classList.add('active');
    }
  },

  // Helper function to format dates nicely
  formatDisplayDate(dateStr) {
    if (!dateStr) return '';
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]} de ${months[parseInt(parts[1]) - 1]}, ${parts[0]}`;
    }
    return dateStr;
  },

  // Toast alert system helper
  showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      toast.style.animation = 'slideInRight 0.3s reverse';
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, 3500);
  }
};

// Initialize application on load
window.addEventListener('DOMContentLoaded', () => {
  app.init();
});
