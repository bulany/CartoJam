/**
 * Rendezvous Planner — Travel Planner
 * Single Traveler Journey Engine & Spatial-Temporal Scrubber
 * Zero-build vanilla architecture with D3.js 2D World Map & Auto-Scrolling Itinerary
 */

(function () {
  'use strict';

  var Data = window.TravelData;
  var MathUtil = Data.TravelMath;

  // --- STATE ---
  var state = {
    trip: null,
    bounds: null,
    currentMs: Date.now(),
    isLive: false,
    viewMode: 'itinerary', // 'itinerary' | 'map'
    wizardTempLegs: [],
    wizardCurrentType: 'flight',
    activeAutocompleteTarget: null,
    d3Initialized: false,
    lastScrolledCardId: null
  };

  var dom = {};

  // --- INITIALIZATION ---
  window.addEventListener('DOMContentLoaded', function () {
    cacheDom();
    setupEventListeners();
    setupAutocompleteListeners();

    // Load initial trip
    var loaded = loadTripFromStorageOrHash();
    if (loaded && loaded.legs && loaded.legs.length > 0) {
      applyTrip(loaded);
    } else {
      // Load default Alice trip & open wizard if no prior saved trip
      applyTrip(Data.createDefaultTrip());
      openWizard();
    }

    // Tick loop (clocks and live sync)
    setInterval(onTick, 1000);
  });

  // 1. Cache DOM Elements
  function cacheDom() {
    dom.btnToggleView = document.getElementById('btn-toggle-view');
    dom.toggleViewIcon = document.getElementById('toggle-view-icon');
    dom.toggleViewText = document.getElementById('toggle-view-text');
    dom.btnLoadExample = document.getElementById('btn-load-example');
    dom.btnEditTrip = document.getElementById('btn-edit-trip');
    dom.btnNewTrip = document.getElementById('btn-new-trip');
    dom.btnShareLink = document.getElementById('btn-share-link');

    dom.clockOriginTime = document.getElementById('clock-origin-time');
    dom.clockOriginLocation = document.getElementById('clock-origin-location');
    dom.clockCurrentTime = document.getElementById('clock-current-time');
    dom.clockCurrentLocation = document.getElementById('clock-current-location');
    dom.currentStageTitle = document.getElementById('current-stage-title');
    dom.currentStageStatusChip = document.getElementById('current-stage-status-chip');
    dom.clockDestTime = document.getElementById('clock-dest-time');
    dom.clockDestLocation = document.getElementById('clock-dest-location');

    dom.btnSnapLive = document.getElementById('btn-snap-live');
    dom.liveLabel = document.getElementById('live-label');
    dom.liveCountdownBanner = document.getElementById('live-countdown-banner');
    dom.travelerNameDisplay = document.getElementById('traveler-name-display');
    dom.totalTransitBadge = document.getElementById('total-transit-badge');

    dom.dualTrackWrapper = document.getElementById('dual-track-wrapper');
    dom.trackStageBreakdown = document.getElementById('track-stage-breakdown');
    dom.cumulativeProgressFill = document.getElementById('cumulative-progress-fill');
    dom.scrubberNeedle = document.getElementById('scrubber-needle');
    dom.needleElapsedCounter = document.getElementById('needle-elapsed-counter');
    dom.needleRemainingCounter = document.getElementById('needle-remaining-counter');

    dom.clockViewerTime = document.getElementById('clock-viewer-time');
    dom.clockViewerTz = document.getElementById('clock-viewer-tz');
    dom.clockViewerMatchBadge = document.getElementById('clock-viewer-match-badge');

    dom.itineraryContainer = document.getElementById('itinerary-view-container');
    dom.mapContainer = document.getElementById('map-view-container');
    dom.worldMapSvg = document.getElementById('world-map-svg');
    dom.mapCurrentLegLabel = document.getElementById('map-current-leg-label');

    // Wizard Elements
    dom.modalWizard = document.getElementById('modal-wizard');
    dom.btnCloseWizard = document.getElementById('btn-close-wizard');
    dom.wizardNameInput = document.getElementById('wizard-name-input');
    dom.wizardLegNumber = document.getElementById('wizard-leg-number');
    dom.wizardCarrierName = document.getElementById('wizard-carrier-name');
    dom.wizardOriginInput = document.getElementById('wizard-origin-input');
    dom.wizardDestInput = document.getElementById('wizard-dest-input');
    dom.wizardOriginDropdown = document.getElementById('wizard-origin-dropdown');
    dom.wizardDestDropdown = document.getElementById('wizard-dest-dropdown');
    dom.wizardDepTime = document.getElementById('wizard-dep-time');
    dom.wizardArrTime = document.getElementById('wizard-arr-time');
    dom.wizardFlightPreview = document.getElementById('wizard-flight-preview');
    dom.wizardConfiguredLegs = document.getElementById('wizard-configured-legs');
    dom.btnWizardAddAnother = document.getElementById('btn-wizard-add-another');
    dom.btnWizardFinish = document.getElementById('btn-wizard-finish');

    // Edit Modal
    dom.modalEditTrip = document.getElementById('modal-edit-trip');
    dom.btnCloseEdit = document.getElementById('btn-close-edit');
    dom.editLegsList = document.getElementById('edit-legs-list');
    dom.btnEditAddLeg = document.getElementById('btn-edit-add-leg');
    dom.btnEditCancel = document.getElementById('btn-edit-cancel');
    dom.btnEditSave = document.getElementById('btn-edit-save');

    dom.toast = document.getElementById('toast');
  }

  // 2. State Loading & Serialization
  function loadTripFromStorageOrHash() {
    if (window.location.hash) {
      var fromHash = MathUtil.decompressTripFromHash(window.location.hash);
      if (fromHash && fromHash.legs && fromHash.legs.length > 0) {
        return fromHash;
      }
    }
    try {
      var saved = localStorage.getItem('travel_planner_trip_v3');
      if (saved) {
        var parsed = JSON.parse(saved);
        if (parsed && parsed.legs && parsed.legs.length > 0) return parsed;
      }
    } catch (e) {}
    return null;
  }

  function applyTrip(trip) {
    state.trip = trip;
    state.bounds = MathUtil.computeTripBounds(trip);

    // Save to localStorage
    try {
      localStorage.setItem('travel_planner_trip_v3', JSON.stringify(trip));
    } catch (e) {}

    dom.travelerNameDisplay.textContent = trip.travelerName || 'Alice';
    dom.totalTransitBadge.textContent = 'Total Transit: ' + MathUtil.formatMinutes(state.bounds.totalTransitMins);

    // Default time: if current wall time is within trip, lock to live; else default to 20m before trip start
    var now = Date.now();
    if (now >= state.bounds.tripStartMs && now <= state.bounds.tripEndMs) {
      state.currentMs = now;
      state.isLive = true;
    } else {
      state.currentMs = state.bounds.tripStartMs - 20 * 60000;
      state.isLive = false;
    }

    renderUpperTrackStages();
    renderItineraryCards();
    initOrUpdateD3Map();
    updateLiveStateStyle();
    updateAllViews();
  }

  function loadExampleTrip() {
    applyTrip(Data.createDefaultTrip());
    showToast('Loaded Alice\'s trip: Sydney ➔ Abu Dhabi ➔ Paris ➔ Lyon');
  }

  // 3. Dual-Track Scrubber Rendering
  function renderUpperTrackStages() {
    dom.trackStageBreakdown.innerHTML = '';
    var totalRangeMs = state.bounds.scrubberMaxMs - state.bounds.scrubberMinMs;
    if (totalRangeMs <= 0) return;

    var legs = state.trip.legs || [];
    for (var i = 0; i < legs.length; i++) {
      var leg = legs[i];
      var timing = MathUtil.getLegTiming(leg);

      var leftPct = Math.max(0, ((timing.depMs - state.bounds.scrubberMinMs) / totalRangeMs) * 100);
      var widthPct = Math.max(0.5, ((timing.arrMs - timing.depMs) / totalRangeMs) * 100);

      var seg = document.createElement('div');
      var typeClass = leg.type === 'flight' ? 'flight' : (leg.type === 'train' ? 'ground' : 'ground');
      seg.className = 'track-segment ' + typeClass;
      seg.style.left = leftPct + '%';
      seg.style.width = widthPct + '%';
      seg.textContent = (leg.flightNumber ? leg.flightNumber + ' • ' : '') + MathUtil.formatMinutes(timing.durationMins);
      seg.title = leg.flightNumber + ' (' + leg.origin.iata + ' ➔ ' + leg.destination.iata + ')';
      dom.trackStageBreakdown.appendChild(seg);

      // Layover segment if next leg exists
      if (i < legs.length - 1) {
        var nextLeg = legs[i + 1];
        var nextTiming = MathUtil.getLegTiming(nextLeg);
        var layoverMins = Math.round((nextTiming.depMs - timing.arrMs) / 60000);
        if (layoverMins > 0) {
          var layLeftPct = ((timing.arrMs - state.bounds.scrubberMinMs) / totalRangeMs) * 100;
          var layWidthPct = Math.max(0.5, ((nextTiming.depMs - timing.arrMs) / totalRangeMs) * 100);

          var laySeg = document.createElement('div');
          laySeg.className = 'track-segment layover';
          laySeg.style.left = layLeftPct + '%';
          laySeg.style.width = layWidthPct + '%';
          laySeg.textContent = 'Layover: ' + MathUtil.formatMinutes(layoverMins);
          laySeg.title = 'Layover at ' + leg.destination.iata + ' (' + MathUtil.formatMinutes(layoverMins) + ')';
          dom.trackStageBreakdown.appendChild(laySeg);
        }
      }
    }
  }

  function setTimeFromRatio(ratio) {
    if (!state.bounds) return;
    var totalRangeMs = state.bounds.scrubberMaxMs - state.bounds.scrubberMinMs;
    state.currentMs = state.bounds.scrubberMinMs + ratio * totalRangeMs;
    state.isLive = false;
    updateLiveStateStyle();
    updateAllViews();
  }

  function updateLiveStateStyle() {
    var now = Date.now();
    if (state.isLive) {
      dom.btnSnapLive.classList.add('active');
      dom.liveLabel.textContent = 'Live Synced';

      // Check if real time is before trip
      if (now < state.bounds.tripStartMs) {
        dom.dualTrackWrapper.classList.add('dimmed');
        dom.liveCountdownBanner.style.display = 'inline-block';
        var diffMs = state.bounds.tripStartMs - now;
        dom.liveCountdownBanner.textContent = 'Trip commences in ' + formatCountdown(diffMs);
      } else {
        dom.dualTrackWrapper.classList.remove('dimmed');
        dom.liveCountdownBanner.style.display = 'none';
      }
    } else {
      dom.btnSnapLive.classList.remove('active');
      dom.liveLabel.textContent = 'Snap to Live';
      dom.dualTrackWrapper.classList.remove('dimmed');
      dom.liveCountdownBanner.style.display = 'none';
    }
  }

  function formatCountdown(ms) {
    if (ms <= 0) return '0s';
    var secs = Math.floor(ms / 1000);
    var d = Math.floor(secs / 86400);
    var h = Math.floor((secs % 86400) / 3600);
    var m = Math.floor((secs % 3600) / 60);
    var s = secs % 60;
    if (d > 0) return d + 'd ' + h + 'h ' + m + 'm ' + s + 's';
    return h + 'h ' + m + 'm ' + s + 's';
  }

  // 4. Update All Views (Clocks, Tracks, Active Stage, Map)
  function updateAllViews() {
    if (!state.trip || !state.bounds) return;

    var legs = state.trip.legs || [];
    if (legs.length === 0) return;

    var firstLeg = legs[0];
    var lastLeg = legs[legs.length - 1];
    var totalRangeMs = state.bounds.scrubberMaxMs - state.bounds.scrubberMinMs;

    // 1. Scrubber Needle Position
    var ratio = Math.max(0, Math.min(1, (state.currentMs - state.bounds.scrubberMinMs) / totalRangeMs));
    dom.scrubberNeedle.style.left = (ratio * 100) + '%';
    dom.dualTrackWrapper.setAttribute('aria-valuenow', Math.round(ratio * 1000));

    // 2. Cumulative Progress Fill on Track 2
    var transitDurationMs = state.bounds.tripEndMs - state.bounds.tripStartMs;
    var transitElapsedMs = Math.max(0, Math.min(transitDurationMs, state.currentMs - state.bounds.tripStartMs));
    var transitPct = transitDurationMs > 0 ? (transitElapsedMs / transitDurationMs) * 100 : 0;
    dom.cumulativeProgressFill.style.width = transitPct + '%';

    // Needle elapsed and remaining duration counters
    var elapsedMins = Math.round(transitElapsedMs / 60000);
    var remainingMins = Math.max(0, Math.round((state.bounds.tripEndMs - state.currentMs) / 60000));
    dom.needleElapsedCounter.textContent = MathUtil.formatMinutes(elapsedMins) + ' elapsed';
    dom.needleRemainingCounter.textContent = state.currentMs < state.bounds.tripEndMs
      ? MathUtil.formatMinutes(remainingMins) + ' to arrival'
      : 'Arrived';

    // Edge clamping so counters never overflow screen boundaries
    if (ratio < 0.12) {
      dom.needleElapsedCounter.style.display = elapsedMins <= 0 ? 'none' : 'block';
      dom.needleElapsedCounter.style.right = 'auto';
      dom.needleElapsedCounter.style.left = '18px';
      dom.needleElapsedCounter.style.top = '-48px';
      dom.needleRemainingCounter.style.left = '18px';
      dom.needleRemainingCounter.style.right = 'auto';
      dom.needleRemainingCounter.style.top = '-26px';
    } else if (ratio > 0.88) {
      dom.needleElapsedCounter.style.display = 'block';
      dom.needleElapsedCounter.style.right = '18px';
      dom.needleElapsedCounter.style.left = 'auto';
      dom.needleElapsedCounter.style.top = '-26px';
      dom.needleRemainingCounter.style.right = '18px';
      dom.needleRemainingCounter.style.left = 'auto';
      dom.needleRemainingCounter.style.top = '-48px';
    } else {
      dom.needleElapsedCounter.style.display = 'block';
      dom.needleElapsedCounter.style.right = '18px';
      dom.needleElapsedCounter.style.left = 'auto';
      dom.needleElapsedCounter.style.top = '-26px';
      dom.needleRemainingCounter.style.left = '18px';
      dom.needleRemainingCounter.style.right = 'auto';
      dom.needleRemainingCounter.style.top = '-26px';
    }

    // 3. Three Top Clocks (French 24h format with ticking seconds)
    // Left: Origin
    var origClock = MathUtil.formatFrenchClock(state.currentMs, firstLeg.origin.tzOffset);
    dom.clockOriginTime.textContent = origClock.clock24h;
    dom.clockOriginLocation.textContent = origClock.dateShort + ' • ' + firstLeg.origin.city + ' (' + firstLeg.origin.iata + ')';

    // Right: Destination
    var destClock = MathUtil.formatFrenchClock(state.currentMs, lastLeg.destination.tzOffset);
    dom.clockDestTime.textContent = destClock.clock24h;
    dom.clockDestLocation.textContent = destClock.dateShort + ' • ' + lastLeg.destination.city + ' (' + lastLeg.destination.iata + ')';

    // Center: Active Interpolated Position / Layover Local Time
    var activeInfo = getActiveTravelerInfo(state.currentMs);
    var currClock = MathUtil.formatFrenchClock(state.currentMs, activeInfo.tzOffset);
    dom.clockCurrentTime.textContent = currClock.clock24h;
    dom.clockCurrentLocation.textContent = activeInfo.locationText;
    dom.currentStageTitle.textContent = activeInfo.stageTitle;
    dom.currentStageStatusChip.className = 'status-badge ' + activeInfo.badgeClass;
    dom.currentStageStatusChip.textContent = activeInfo.statusLabel;

    // 4. Observer Browser Local Clock (Below Scrubber)
    var viewerClock = MathUtil.formatFrenchClock(Date.now(), undefined);
    dom.clockViewerTime.textContent = viewerClock.clock24h;
    var viewerOffset = -new Date().getTimezoneOffset() / 60;
    dom.clockViewerTz.textContent = 'UTC' + (viewerOffset >= 0 ? '+' : '') + viewerOffset;

    // Check timezone match
    if (viewerOffset === activeInfo.tzOffset) {
      dom.clockViewerMatchBadge.style.display = 'inline-block';
      dom.clockViewerMatchBadge.textContent = 'Matches Current Stage Time';
    } else if (viewerOffset === lastLeg.destination.tzOffset) {
      dom.clockViewerMatchBadge.style.display = 'inline-block';
      dom.clockViewerMatchBadge.textContent = 'Matches Destination Time';
    } else if (viewerOffset === firstLeg.origin.tzOffset) {
      dom.clockViewerMatchBadge.style.display = 'inline-block';
      dom.clockViewerMatchBadge.textContent = 'Matches Origin Time';
    } else {
      dom.clockViewerMatchBadge.style.display = 'none';
    }

    // 5. Update Itinerary Cards Active States & Auto-Scroll
    updateItineraryCardsProgress(activeInfo);

    // 6. Update 2D D3 Map Marker Position
    updateD3MapMarker(activeInfo);
  }

  // Find active location, timezone, and stage
  function getActiveTravelerInfo(currentMs) {
    var legs = state.trip.legs || [];
    var firstLeg = legs[0];
    var lastLeg = legs[legs.length - 1];
    var firstTiming = MathUtil.getLegTiming(firstLeg);
    var lastTiming = MathUtil.getLegTiming(lastLeg);

    // Case 1: Pre-departure
    if (currentMs < firstTiming.depMs) {
      return {
        stageId: firstLeg.id,
        stageType: 'pre',
        stageTitle: 'Pre-Departure',
        locationText: firstLeg.origin.city + ' (' + firstLeg.origin.iata + ')',
        tzOffset: firstLeg.origin.tzOffset,
        tzName: firstLeg.origin.tz,
        statusLabel: 'Scheduled',
        badgeClass: 'badge-scheduled',
        progress: 0,
        lat: firstLeg.origin.lat,
        lng: firstLeg.origin.lng,
        bearing: 0
      };
    }

    // Case 2: Post-arrival
    if (currentMs >= lastTiming.arrMs) {
      return {
        stageId: lastLeg.id,
        stageType: 'post',
        stageTitle: 'Journey Completed',
        locationText: lastLeg.destination.city + ' (' + lastLeg.destination.iata + ')',
        tzOffset: lastLeg.destination.tzOffset,
        tzName: lastLeg.destination.tz,
        statusLabel: 'Arrived',
        badgeClass: 'badge-landed',
        progress: 1,
        lat: lastLeg.destination.lat,
        lng: lastLeg.destination.lng,
        bearing: 0
      };
    }

    // Case 3: In Transit or Layover
    for (var i = 0; i < legs.length; i++) {
      var leg = legs[i];
      var timing = MathUtil.getLegTiming(leg);

      if (currentMs >= timing.depMs && currentMs < timing.arrMs) {
        var dur = timing.arrMs - timing.depMs;
        var p = (currentMs - timing.depMs) / dur;
        var pos = MathUtil.slerpLatLng(leg.origin.lat, leg.origin.lng, leg.destination.lat, leg.destination.lng, p);
        var bearing = MathUtil.calculateBearing(pos.lat, pos.lng, leg.destination.lat, leg.destination.lng);
        var tzOffset = p < 0.5 ? leg.origin.tzOffset : leg.destination.tzOffset;

        return {
          stageId: leg.id,
          stageType: leg.type,
          legIndex: i,
          leg: leg,
          timing: timing,
          stageTitle: leg.type === 'flight' ? 'Flight ' + leg.flightNumber : (leg.carrier || 'In Transit'),
          locationText: (leg.type === 'flight' ? 'In Flight: ' : 'En Route: ') + leg.origin.iata + ' ➔ ' + leg.destination.iata,
          tzOffset: tzOffset,
          tzName: p < 0.5 ? leg.origin.tz : leg.destination.tz,
          statusLabel: leg.type === 'flight' ? 'In Air' : 'En Route',
          badgeClass: 'badge-in-air',
          progress: p,
          lat: pos.lat,
          lng: pos.lng,
          bearing: bearing
        };
      }

      // Check Layover
      if (i < legs.length - 1) {
        var nextLeg = legs[i + 1];
        var nextTiming = MathUtil.getLegTiming(nextLeg);
        if (currentMs >= timing.arrMs && currentMs < nextTiming.depMs) {
          var layDur = nextTiming.depMs - timing.arrMs;
          var layP = (currentMs - timing.arrMs) / layDur;
          var layElapsedMins = Math.round((currentMs - timing.arrMs) / 60000);
          var layTotalMins = Math.round(layDur / 60000);

          return {
            stageId: 'layover-' + i,
            stageType: 'layover',
            hubIata: leg.destination.iata,
            hubCity: leg.destination.city,
            stageTitle: 'Layover: ' + leg.destination.iata,
            locationText: 'Layover at ' + leg.destination.city + ' (' + leg.destination.iata + ')',
            tzOffset: leg.destination.tzOffset,
            tzName: leg.destination.tz,
            statusLabel: 'Layover',
            badgeClass: 'badge-boarding',
            progress: layP,
            layElapsedMins: layElapsedMins,
            layTotalMins: layTotalMins,
            lat: leg.destination.lat,
            lng: leg.destination.lng,
            bearing: 0
          };
        }
      }
    }

    return {
      stageId: firstLeg.id,
      stageType: 'flight',
      stageTitle: 'In Transit',
      locationText: 'En Route',
      tzOffset: firstLeg.origin.tzOffset,
      statusLabel: 'In Transit',
      badgeClass: 'badge-in-air',
      progress: 0,
      lat: firstLeg.origin.lat,
      lng: firstLeg.origin.lng,
      bearing: 0
    };
  }

  // 5. Itinerary Cards Rendering & Synchronized Auto-Scroll
  function renderItineraryCards() {
    dom.itineraryContainer.innerHTML = '';
    var legs = state.trip.legs || [];

    for (var i = 0; i < legs.length; i++) {
      var leg = legs[i];
      var timing = MathUtil.getLegTiming(leg);

      var card = createItineraryCardDom(leg, timing, i);
      dom.itineraryContainer.appendChild(card);

      // Layover Card between legs
      if (i < legs.length - 1) {
        var nextLeg = legs[i + 1];
        var nextTiming = MathUtil.getLegTiming(nextLeg);
        var layMins = Math.round((nextTiming.depMs - timing.arrMs) / 60000);

        if (layMins > 0) {
          var layCard = createLayoverCardDom(leg.destination, layMins, i);
          dom.itineraryContainer.appendChild(layCard);
        }
      }
    }
  }

  function createItineraryCardDom(leg, timing, index) {
    var card = document.createElement('article');
    card.id = 'card-' + leg.id;
    card.className = 'stage-card';
    card.setAttribute('data-leg-id', leg.id);

    var isFlight = leg.type === 'flight';
    var icon = isFlight ? '✈️' : (leg.type === 'train' ? '🚆' : '🚗');
    var label = leg.flightNumber ? (leg.carrier ? leg.carrier + ' ' : '') + leg.flightNumber : (leg.carrier || 'Transit');

    var depClock = MathUtil.formatFrenchClock(timing.depMs, leg.origin.tzOffset);
    var arrClock = MathUtil.formatFrenchClock(timing.arrMs, leg.destination.tzOffset);

    card.innerHTML = `
      <div class="stage-card-header">
        <div class="stage-meta">
          <span>${icon}</span>
          <span>${label}</span>
          ${leg.aircraft ? '<span style="color: var(--text-dim); font-weight: 500;">• ' + leg.aircraft + '</span>' : ''}
        </div>
        <span class="status-badge badge-scheduled card-status-badge">Scheduled</span>
      </div>

      <div class="flight-geometry-block">
        <div class="hub-node">
          <span class="hub-iata">${leg.origin.iata}</span>
          <span class="hub-city">${leg.origin.city}</span>
          <span class="hub-name">${leg.origin.name}</span>
        </div>

        <div class="flight-track-central">
          <div class="duration-chip mono">${leg.duration || MathUtil.formatMinutes(timing.durationMins)}</div>
          <div class="mini-progress-line">
            <div class="mini-progress-fill" style="width: 0%;"></div>
            <div class="mini-plane-pin" style="left: 0%;">
              ${isFlight ? 
                '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" transform="rotate(90 12 12)"/></svg>' :
                '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h12v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-4-4-8-4z"/></svg>'
              }
            </div>
          </div>
          <div class="flight-live-durations mono">
            <span class="live-elapsed-text">0m elapsed</span>
            <span class="live-remaining-text">-- remaining</span>
          </div>
        </div>

        <div class="hub-node destination">
          <span class="hub-iata">${leg.destination.iata}</span>
          <span class="hub-city">${leg.destination.city}</span>
          <span class="hub-name">${leg.destination.name}</span>
        </div>
      </div>

      <div class="card-schedule-footer">
        <div class="time-slot">
          <span class="slot-label">Departure (${leg.origin.tz || 'Local'})</span>
          <span class="slot-clock mono">${depClock.clock24h}</span>
          <span class="slot-date">${depClock.dateShort}</span>
        </div>
        <div class="time-slot destination">
          <span class="slot-label">Arrival (${leg.destination.tz || 'Local'})</span>
          <span class="slot-clock mono">${arrClock.clock24h}</span>
          <span class="slot-date">${arrClock.dateShort}</span>
        </div>
      </div>
    `;

    return card;
  }

  function createLayoverCardDom(hub, layoverMins, index) {
    var card = document.createElement('div');
    card.id = 'card-layover-' + index;
    card.className = 'layover-stage-card';
    card.setAttribute('data-layover-index', index);

    card.innerHTML = `
      <div class="layover-header">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span>☕</span>
          <span>Layover at ${hub.city} (${hub.iata})</span>
        </div>
        <span class="mono">${MathUtil.formatMinutes(layoverMins)}</span>
      </div>
      <div class="layover-progress-bar">
        <div class="layover-progress-fill" style="width: 0%;"></div>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 11px; color: var(--text-dim);" class="mono">
        <span class="layover-elapsed-label">0m elapsed</span>
        <span>${MathUtil.formatMinutes(layoverMins)} total</span>
      </div>
    `;

    return card;
  }

  function updateItineraryCardsProgress(activeInfo) {
    var cards = dom.itineraryContainer.querySelectorAll('.stage-card, .layover-stage-card');
    var activeCardEl = null;

    cards.forEach(function (card) {
      var isThisActive = (card.id === 'card-' + activeInfo.stageId);
      if (isThisActive) {
        card.classList.add('active-stage');
        activeCardEl = card;
      } else {
        card.classList.remove('active-stage');
      }

      // If it's a flight stage card, update mini-progress bar
      if (card.classList.contains('stage-card')) {
        var badge = card.querySelector('.card-status-badge');
        var fill = card.querySelector('.mini-progress-fill');
        var pin = card.querySelector('.mini-plane-pin');
        var elapsedTxt = card.querySelector('.live-elapsed-text');
        var remainingTxt = card.querySelector('.live-remaining-text');

        var legId = card.getAttribute('data-leg-id');
        var leg = (state.trip.legs || []).find(function (l) { return l.id === legId; });

        if (leg) {
          var legEval = MathUtil.evaluateLegAtTime(leg, state.currentMs);
          badge.className = 'status-badge card-status-badge ' + legEval.badgeClass;
          badge.textContent = legEval.label;

          var pct = Math.round(legEval.progress * 100);
          fill.style.width = pct + '%';
          pin.style.left = pct + '%';

          var timing = MathUtil.getLegTiming(leg);
          if (legEval.status === 'IN AIR' || legEval.status === 'EN ROUTE') {
            var elM = Math.round((state.currentMs - timing.depMs) / 60000);
            var remM = Math.round((timing.arrMs - state.currentMs) / 60000);
            elapsedTxt.textContent = MathUtil.formatMinutes(elM) + ' elapsed';
            remainingTxt.textContent = MathUtil.formatMinutes(remM) + ' to landing';
          } else if (legEval.status === 'LANDED' || legEval.status === 'ARRIVED') {
            elapsedTxt.textContent = MathUtil.formatMinutes(timing.durationMins) + ' completed';
            remainingTxt.textContent = 'Touchdown';
          } else {
            elapsedTxt.textContent = '0m elapsed';
            remainingTxt.textContent = MathUtil.formatMinutes(timing.durationMins) + ' duration';
          }
        }
      }

      // If it's a layover card
      if (card.classList.contains('layover-stage-card')) {
        var layFill = card.querySelector('.layover-progress-fill');
        var layLbl = card.querySelector('.layover-elapsed-label');
        if (isThisActive && activeInfo.stageType === 'layover') {
          var lp = Math.round(activeInfo.progress * 100);
          layFill.style.width = lp + '%';
          layLbl.textContent = MathUtil.formatMinutes(activeInfo.layElapsedMins) + ' / ' + MathUtil.formatMinutes(activeInfo.layTotalMins) + ' elapsed';
        } else {
          layFill.style.width = '0%';
        }
      }
    });

    // Auto-scroll to active card when stage changes
    if (activeCardEl && activeCardEl.id !== state.lastScrolledCardId) {
      state.lastScrolledCardId = activeCardEl.id;
      activeCardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // 6. 2D WORLD MAP (D3.JS / SVG GEOJSON)
  function initOrUpdateD3Map() {
    if (typeof d3 === 'undefined') return;

    var svg = d3.select('#world-map-svg');
    svg.selectAll('*').remove();

    var width = 960;
    var height = 500;

    // Natural Earth or Equirectangular projection
    var projection = d3.geoNaturalEarth1 ? d3.geoNaturalEarth1() : d3.geoEquirectangular();
    projection
      .scale(155)
      .translate([width / 2, height / 2]);

    var path = d3.geoPath().projection(projection);

    // Graticule grid lines
    if (d3.geoGraticule) {
      svg.append('path')
        .datum(d3.geoGraticule()())
        .attr('class', 'map-graticule')
        .attr('d', path);
    }

    // World Landmasses from embedded GeoJSON
    if (Data.WORLD_GEOJSON) {
      svg.append('g')
        .selectAll('path')
        .data(Data.WORLD_GEOJSON.features)
        .enter()
        .append('path')
        .attr('class', 'map-land')
        .attr('d', path);
    }

    // Flight & Ground Route Arcs
    var legs = (state.trip && state.trip.legs) || [];
    var routeGroup = svg.append('g').attr('class', 'map-routes');

    legs.forEach(function (leg) {
      var coords = [];
      var numPts = leg.type === 'flight' ? 40 : 10;
      for (var i = 0; i <= numPts; i++) {
        var t = i / numPts;
        var pt = MathUtil.slerpLatLng(leg.origin.lat, leg.origin.lng, leg.destination.lat, leg.destination.lng, t);
        coords.push([pt.lng, pt.lat]);
      }

      var geoLine = {
        type: 'LineString',
        coordinates: coords
      };

      routeGroup.append('path')
        .datum(geoLine)
        .attr('class', leg.type === 'flight' ? 'map-flight-arc' : 'map-train-path')
        .attr('d', path);
    });

    // Airport Hub Circles and IATA Labels
    var hubGroup = svg.append('g').attr('class', 'map-hubs');
    var renderedHubs = {};

    legs.forEach(function (leg) {
      [leg.origin, leg.destination].forEach(function (hub) {
        if (!hub || renderedHubs[hub.iata]) return;
        renderedHubs[hub.iata] = true;

        var proj = projection([hub.lng, hub.lat]);
        if (!proj) return;

        hubGroup.append('circle')
          .attr('cx', proj[0])
          .attr('cy', proj[1])
          .attr('r', 4.5)
          .attr('class', 'map-hub-circle');

        hubGroup.append('text')
          .attr('x', proj[0] + 7)
          .attr('y', proj[1] + 3)
          .attr('class', 'map-hub-label')
          .text(hub.iata);
      });
    });

    // Active Position Marker
    var activeMarker = svg.append('g').attr('id', 'map-active-marker');
    activeMarker.append('circle')
      .attr('r', 12)
      .attr('fill', 'rgba(56, 189, 248, 0.25)')
      .attr('stroke', '#38bdf8')
      .attr('stroke-width', 1.5);

    activeMarker.append('path')
      .attr('id', 'map-plane-icon')
      .attr('d', 'M0,-7 L3,-2 L10,1 L10,3 L3,2 L2,7 L5,9 L5,10 L0,9 L-5,10 L-5,9 L-2,7 L-3,2 L-10,3 L-10,1 L-3,-2 Z')
      .attr('fill', '#fff');

    state.d3Initialized = true;
    if (state.trip) {
      updateD3MapMarker(getActiveTravelerInfo(state.currentMs));
    }
  }

  function updateD3MapMarker(activeInfo) {
    if (!state.d3Initialized || typeof d3 === 'undefined') return;

    var projection = d3.geoNaturalEarth1 ? d3.geoNaturalEarth1() : d3.geoEquirectangular();
    projection.scale(155).translate([960 / 2, 500 / 2]);

    var proj = projection([activeInfo.lng, activeInfo.lat]);
    if (!proj) return;

    var marker = d3.select('#map-active-marker');
    marker.attr('transform', 'translate(' + proj[0] + ',' + proj[1] + ')');

    var planeIcon = d3.select('#map-plane-icon');
    if (activeInfo.stageType === 'flight') {
      planeIcon.attr('transform', 'rotate(' + (activeInfo.bearing || 0) + ')');
    } else {
      planeIcon.attr('transform', 'rotate(0)');
    }

    dom.mapCurrentLegLabel.textContent = activeInfo.locationText;
  }

  // 7. Event Listeners
  function setupEventListeners() {
    // View Toggle Button (Itinerary vs Map)
    dom.btnToggleView.addEventListener('click', function () {
      if (state.viewMode === 'itinerary') {
        state.viewMode = 'map';
        dom.itineraryContainer.style.display = 'none';
        dom.mapContainer.style.display = 'block';
        dom.toggleViewIcon.textContent = '📋';
        dom.toggleViewText.textContent = 'Itinerary View';
        initOrUpdateD3Map();
      } else {
        state.viewMode = 'itinerary';
        dom.itineraryContainer.style.display = 'flex';
        dom.mapContainer.style.display = 'none';
        dom.toggleViewIcon.textContent = '🗺️';
        dom.toggleViewText.textContent = 'Map View';
      }
    });

    // Scrubber Interaction (Click & Drag)
    var isDragging = false;
    function handleScrubberMove(e) {
      var rect = dom.dualTrackWrapper.getBoundingClientRect();
      var clientX = e.touches ? e.touches[0].clientX : e.clientX;
      var ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      setTimeFromRatio(ratio);
    }

    dom.dualTrackWrapper.addEventListener('mousedown', function (e) {
      isDragging = true;
      handleScrubberMove(e);
    });

    window.addEventListener('mousemove', function (e) {
      if (isDragging) handleScrubberMove(e);
    });

    window.addEventListener('mouseup', function () {
      isDragging = false;
    });

    // Touch support
    dom.dualTrackWrapper.addEventListener('touchstart', function (e) {
      isDragging = true;
      handleScrubberMove(e);
    });
    window.addEventListener('touchmove', function (e) {
      if (isDragging) handleScrubberMove(e);
    });
    window.addEventListener('touchend', function () {
      isDragging = false;
    });

    // Snap to Live Button
    dom.btnSnapLive.addEventListener('click', function () {
      state.isLive = true;
      var now = Date.now();
      // If live is before trip start, keep needle at start
      if (now < state.bounds.tripStartMs) {
        state.currentMs = state.bounds.tripStartMs;
      } else if (now > state.bounds.tripEndMs) {
        state.currentMs = state.bounds.tripEndMs;
      } else {
        state.currentMs = now;
      }
      updateLiveStateStyle();
      updateAllViews();
    });

    // Load Example Trip Button
    dom.btnLoadExample.addEventListener('click', loadExampleTrip);

    // Copy Share Link Button
    dom.btnShareLink.addEventListener('click', function () {
      var hash = MathUtil.compressTripToHash(state.trip);
      var fullUrl = window.location.origin + window.location.pathname + '#data=' + hash;
      window.history.replaceState(null, '', '#data=' + hash);

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullUrl).then(function () {
          showToast('Share link copied to clipboard!');
        }).catch(function () {
          fallbackClipboardCopy(fullUrl);
        });
      } else {
        fallbackClipboardCopy(fullUrl);
      }
    });

    // Open Wizard
    dom.btnNewTrip.addEventListener('click', function () {
      openWizard();
    });

    dom.btnCloseWizard.addEventListener('click', function () {
      dom.modalWizard.style.display = 'none';
    });

    // Open Edit Trip Modal
    dom.btnEditTrip.addEventListener('click', function () {
      openEditModal();
    });
    dom.btnCloseEdit.addEventListener('click', function () {
      dom.modalEditTrip.style.display = 'none';
    });
    dom.btnEditCancel.addEventListener('click', function () {
      dom.modalEditTrip.style.display = 'none';
    });

    // Wizard Controls
    setupWizardEvents();
  }

  // 8. Guided Wizard Logic (Step-by-Step)
  function openWizard() {
    dom.modalWizard.style.display = 'flex';
    dom.wizardNameInput.value = state.trip ? state.trip.travelerName : 'Alice';
    state.wizardTempLegs = [];
    state.wizardCurrentType = 'flight';

    // Set initial departure date to tomorrow 08:10 AM
    var tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(8, 10, 0, 0);
    var depIso = tomorrow.toISOString().slice(0, 16);

    var arrTomorrow = new Date(tomorrow.getTime() + (14 * 3600000 + 25 * 60000));
    var arrIso = arrTomorrow.toISOString().slice(0, 16);

    dom.wizardDepTime.value = depIso;
    dom.wizardArrTime.value = arrIso;
    dom.wizardOriginInput.value = 'Sydney (SYD)';
    dom.wizardOriginInput.setAttribute('data-iata', 'SYD');
    dom.wizardDestInput.value = 'Abu Dhabi (AUH)';
    dom.wizardDestInput.setAttribute('data-iata', 'AUH');
    dom.wizardLegNumber.value = 'EY47';
    dom.wizardCarrierName.value = 'Etihad Airways';

    updateWizardFlightPreview();
    renderWizardConfiguredLegs();

    // Auto-focus traveler name
    setTimeout(function () {
      dom.wizardNameInput.focus();
    }, 100);
  }

  function setupWizardEvents() {
    // Type selector buttons in wizard
    document.querySelectorAll('.wizard-type-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.wizard-type-btn').forEach(function (b) { b.classList.remove('btn-primary'); });
        btn.classList.add('btn-primary');
        state.wizardCurrentType = btn.getAttribute('data-type');

        if (state.wizardCurrentType === 'train') {
          document.getElementById('lbl-leg-number').textContent = 'Train Number';
          document.getElementById('lbl-carrier-name').textContent = 'Rail Operator';
          dom.wizardLegNumber.value = 'TGV 6615';
          dom.wizardCarrierName.value = 'SNCF';
        } else if (state.wizardCurrentType === 'car') {
          document.getElementById('lbl-leg-number').textContent = 'Vehicle / Route';
          document.getElementById('lbl-carrier-name').textContent = 'Service';
          dom.wizardLegNumber.value = 'Cab Transfer';
          dom.wizardCarrierName.value = 'Taxi';
        } else {
          document.getElementById('lbl-leg-number').textContent = 'Flight Number';
          document.getElementById('lbl-carrier-name').textContent = 'Carrier / Airline';
          dom.wizardLegNumber.value = 'EY47';
          dom.wizardCarrierName.value = 'Etihad Airways';
        }
        updateWizardFlightPreview();
      });
    });

    // Enter key progression in wizard inputs
    dom.wizardNameInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        dom.wizardLegNumber.focus();
      }
    });

    dom.wizardLegNumber.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        dom.wizardOriginInput.focus();
      }
    });

    // Live preview update
    [dom.wizardOriginInput, dom.wizardDestInput, dom.wizardDepTime, dom.wizardArrTime, dom.wizardLegNumber].forEach(function (el) {
      el.addEventListener('input', updateWizardFlightPreview);
      el.addEventListener('change', updateWizardFlightPreview);
    });

    // Add Next Leg Button
    dom.btnWizardAddAnother.addEventListener('click', function () {
      saveCurrentWizardLegToTemp();

      // Automatically chain next leg origin to previous destination
      var lastLeg = state.wizardTempLegs[state.wizardTempLegs.length - 1];
      dom.wizardOriginInput.value = lastLeg.destination.city + ' (' + lastLeg.destination.iata + ')';
      dom.wizardOriginInput.setAttribute('data-iata', lastLeg.destination.iata);

      // Default new destination
      if (lastLeg.destination.iata === 'AUH') {
        dom.wizardDestInput.value = 'Paris (CDG)';
        dom.wizardDestInput.setAttribute('data-iata', 'CDG');
        dom.wizardLegNumber.value = 'AF645';
        dom.wizardCarrierName.value = 'Air France';
      } else if (lastLeg.destination.iata === 'CDG') {
        dom.wizardDestInput.value = 'Lyon (LYS)';
        dom.wizardDestInput.setAttribute('data-iata', 'LYS');
        dom.wizardLegNumber.value = 'TGV 6615';
        dom.wizardCarrierName.value = 'SNCF';
      }

      // Next departure time: add 10h layover buffer
      var lastArrMs = new Date(lastLeg.arrivalTime).getTime();
      var nextDep = new Date(lastArrMs + 10 * 3600000);
      var nextArr = new Date(nextDep.getTime() + 7 * 3600000);
      dom.wizardDepTime.value = nextDep.toISOString().slice(0, 16);
      dom.wizardArrTime.value = nextArr.toISOString().slice(0, 16);

      document.getElementById('wizard-leg-title').textContent = 'Add Leg #' + (state.wizardTempLegs.length + 1);
      document.getElementById('wizard-leg-badge').textContent = (state.wizardTempLegs.length + 1);

      updateWizardFlightPreview();
      renderWizardConfiguredLegs();
      dom.wizardDestInput.focus();
    });

    // Finish & View Trip
    dom.btnWizardFinish.addEventListener('click', function () {
      saveCurrentWizardLegToTemp();

      if (state.wizardTempLegs.length === 0) {
        showToast('Please add at least one travel leg.');
        return;
      }

      var travelerName = dom.wizardNameInput.value.trim() || 'Alice';
      var newTrip = {
        version: 3,
        travelerName: travelerName,
        originCity: state.wizardTempLegs[0].origin.city,
        destinationCity: state.wizardTempLegs[state.wizardTempLegs.length - 1].destination.city,
        legs: state.wizardTempLegs
      };

      applyTrip(newTrip);
      dom.modalWizard.style.display = 'none';
      showToast('Trip created successfully!');
    });
  }

  function saveCurrentWizardLegToTemp() {
    var origIata = dom.wizardOriginInput.getAttribute('data-iata') || 'SYD';
    var destIata = dom.wizardDestInput.getAttribute('data-iata') || 'AUH';
    var origAirport = Data.getAirportByIata(origIata);
    var destAirport = Data.getAirportByIata(destIata);

    var depIso = dom.wizardDepTime.value ? new Date(dom.wizardDepTime.value).toISOString() : new Date().toISOString();
    var arrIso = dom.wizardArrTime.value ? new Date(dom.wizardArrTime.value).toISOString() : new Date(Date.now() + 6 * 3600000).toISOString();

    var depMs = new Date(depIso).getTime();
    var arrMs = new Date(arrIso).getTime();
    var durMins = Math.max(1, Math.round((arrMs - depMs) / 60000));

    state.wizardTempLegs.push({
      id: 'leg-' + (state.wizardTempLegs.length + 1),
      type: state.wizardCurrentType,
      carrier: dom.wizardCarrierName.value.trim() || 'Carrier',
      flightNumber: dom.wizardLegNumber.value.trim() || 'Leg ' + (state.wizardTempLegs.length + 1),
      origin: origAirport,
      destination: destAirport,
      departureTime: depIso,
      arrivalTime: arrIso,
      duration: MathUtil.formatMinutes(durMins)
    });
  }

  function updateWizardFlightPreview() {
    var origIata = dom.wizardOriginInput.getAttribute('data-iata') || 'SYD';
    var destIata = dom.wizardDestInput.getAttribute('data-iata') || 'AUH';
    var num = dom.wizardLegNumber.value.trim() || 'Trip Leg';

    var depMs = dom.wizardDepTime.value ? new Date(dom.wizardDepTime.value).getTime() : Date.now();
    var arrMs = dom.wizardArrTime.value ? new Date(dom.wizardArrTime.value).getTime() : depMs + 6 * 3600000;
    var durMins = Math.max(1, Math.round((arrMs - depMs) / 60000));

    var orig = Data.getAirportByIata(origIata);
    var dest = Data.getAirportByIata(destIata);

    var depClock = MathUtil.formatFrenchClock(depMs, orig.tzOffset);
    var arrClock = MathUtil.formatFrenchClock(arrMs, dest.tzOffset);

    dom.wizardFlightPreview.textContent = num + ' • ' + origIata + ' ➔ ' + destIata + ' • ' + MathUtil.formatMinutes(durMins) + ' • Departs ' + depClock.hhmm + ' (' + orig.tz + ') • Arrives ' + arrClock.hhmm + ' (' + dest.tz + ')';
  }

  function renderWizardConfiguredLegs() {
    dom.wizardConfiguredLegs.innerHTML = '';
    state.wizardTempLegs.forEach(function (leg, idx) {
      var item = document.createElement('div');
      item.style.padding = '8px 12px';
      item.style.background = '#1e293b';
      item.style.borderRadius = '6px';
      item.style.display = 'flex';
      item.style.justifyContent = 'space-between';
      item.style.alignItems = 'center';
      item.style.fontSize = '12px';

      item.innerHTML = `
        <span><strong>#${idx + 1}</strong> ${leg.flightNumber}: ${leg.origin.iata} ➔ ${leg.destination.iata} (${leg.duration})</span>
        <button type="button" style="background: none; border: none; color: #f87171; cursor: pointer; font-size: 14px;">&times;</button>
      `;

      item.querySelector('button').addEventListener('click', function () {
        state.wizardTempLegs.splice(idx, 1);
        renderWizardConfiguredLegs();
      });

      dom.wizardConfiguredLegs.appendChild(item);
    });
  }

  // 9. Autocomplete Listeners for Airport Search
  function setupAutocompleteListeners() {
    setupInputAutocomplete(dom.wizardOriginInput, dom.wizardOriginDropdown);
    setupInputAutocomplete(dom.wizardDestInput, dom.wizardDestDropdown);
  }

  function setupInputAutocomplete(inputEl, dropdownEl) {
    inputEl.addEventListener('input', function () {
      var q = inputEl.value.trim();
      if (q.length < 1) {
        dropdownEl.style.display = 'none';
        return;
      }

      var matches = Data.searchAirports(q);
      if (matches.length === 0) {
        dropdownEl.style.display = 'none';
        return;
      }

      dropdownEl.innerHTML = '';
      matches.forEach(function (airport) {
        var row = document.createElement('div');
        row.className = 'autocomplete-row';
        row.innerHTML = `
          <div>
            <strong>${airport.city}</strong>
            <span style="color: var(--text-muted); font-size: 11px;"> • ${airport.name}</span>
          </div>
          <span class="iata-tag">${airport.iata}</span>
        `;

        row.addEventListener('mousedown', function (e) {
          e.preventDefault();
          inputEl.value = airport.city + ' (' + airport.iata + ')';
          inputEl.setAttribute('data-iata', airport.iata);
          dropdownEl.style.display = 'none';
          updateWizardFlightPreview();
        });

        dropdownEl.appendChild(row);
      });

      dropdownEl.style.display = 'block';
    });

    inputEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var firstMatch = dropdownEl.querySelector('.autocomplete-row');
        if (firstMatch) {
          e.preventDefault();
          firstMatch.dispatchEvent(new Event('mousedown'));
        }
      } else if (e.key === 'Escape') {
        dropdownEl.style.display = 'none';
      }
    });

    document.addEventListener('click', function (e) {
      if (!dropdownEl.contains(e.target) && e.target !== inputEl) {
        dropdownEl.style.display = 'none';
      }
    });
  }

  // 10. Edit Modal Logic
  function openEditModal() {
    dom.modalEditTrip.style.display = 'flex';
    dom.editLegsList.innerHTML = '';

    (state.trip.legs || []).forEach(function (leg, idx) {
      var item = document.createElement('div');
      item.style.background = '#0b0f19';
      item.style.padding = '12px';
      item.style.borderRadius = '8px';
      item.style.display = 'flex';
      item.style.justifyContent = 'space-between';
      item.style.alignItems = 'center';
      item.style.gap = '10px';

      item.innerHTML = `
        <div style="flex: 1;">
          <div style="font-size: 13px; font-weight: 700; color: #fff;">#${idx + 1} ${leg.flightNumber} (${leg.type})</div>
          <div style="font-size: 11.5px; color: var(--text-muted);">${leg.origin.city} (${leg.origin.iata}) ➔ ${leg.destination.city} (${leg.destination.iata})</div>
          <div style="font-size: 11px; color: var(--flight-blue-light);">${leg.duration}</div>
        </div>
        <button type="button" class="btn btn-remove" style="color: #f87171; border-color: rgba(248,113,113,0.3);">&times; Remove</button>
      `;

      item.querySelector('.btn-remove').addEventListener('click', function () {
        state.trip.legs.splice(idx, 1);
        openEditModal();
      });

      dom.editLegsList.appendChild(item);
    });

    dom.btnEditSave.onclick = function () {
      applyTrip(state.trip);
      dom.modalEditTrip.style.display = 'none';
      showToast('Itinerary updated!');
    };
  }

  // 11. Clock Ticking
  function onTick() {
    if (state.isLive && state.trip && state.bounds) {
      var now = Date.now();
      if (now < state.bounds.tripStartMs) {
        state.currentMs = state.bounds.tripStartMs;
      } else if (now > state.bounds.tripEndMs) {
        state.currentMs = state.bounds.tripEndMs;
      } else {
        state.currentMs = now;
      }
    }
    updateAllViews();
  }

  // 12. Toast Helper & Fallback Clipboard
  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.add('show');
    setTimeout(function () {
      dom.toast.classList.remove('show');
    }, 2800);
  }

  function fallbackClipboardCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    showToast('Share link copied to clipboard!');
  }

  // Expose global interface for testing & external programmatic control
  window.TravelerApp = {
    state: state,
    setTimeFromRatio: setTimeFromRatio,
    applyTrip: applyTrip,
    loadExampleTrip: loadExampleTrip,
    initOrUpdateD3Map: initOrUpdateD3Map,
    updateAllViews: updateAllViews
  };

})();
