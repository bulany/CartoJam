/**
 * Travel Planner - Core Data, Compact World GeoJSON & Mathematical Engine
 * Zero-build vanilla stack, works in browser and Node.js
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    var exp = factory();
    root.TravelData = exp;
    root.AIRPORTS = exp.AIRPORTS;
    root.WORLD_GEOJSON = exp.WORLD_GEOJSON;
    root.DEFAULT_TRIP = exp.DEFAULT_TRIP;
    root.TravelMath = exp.TravelMath;
    // Backwards compatibility aliases
    root.RendezvousData = exp;
    root.MAJOR_HUBS = exp.AIRPORTS;
  }
})(typeof self !== 'undefined' ? self : this, function () {

  // --- 1. OFFLINE AIRPORT DATABASE (40+ Major Hubs) ---
  var AIRPORTS = [
    { iata: 'SYD', name: 'Sydney Kingsford Smith', city: 'Sydney', country: 'Australia', lat: -33.9461, lng: 151.1772, tz: 'Australia/Sydney', tzOffset: 11 },
    { iata: 'MEL', name: 'Melbourne Airport', city: 'Melbourne', country: 'Australia', lat: -37.6690, lng: 144.8410, tz: 'Australia/Melbourne', tzOffset: 11 },
    { iata: 'BNE', name: 'Brisbane Airport', city: 'Brisbane', country: 'Australia', lat: -27.3842, lng: 153.1175, tz: 'Australia/Brisbane', tzOffset: 10 },
    { iata: 'PER', name: 'Perth Airport', city: 'Perth', country: 'Australia', lat: -31.9403, lng: 115.9668, tz: 'Australia/Perth', tzOffset: 8 },
    { iata: 'AKL', name: 'Auckland Airport', city: 'Auckland', country: 'New Zealand', lat: -37.0082, lng: 174.7850, tz: 'Pacific/Auckland', tzOffset: 13 },
    { iata: 'SIN', name: 'Singapore Changi', city: 'Singapore', country: 'Singapore', lat: 1.3644, lng: 103.9915, tz: 'Asia/Singapore', tzOffset: 8 },
    { iata: 'KUL', name: 'Kuala Lumpur International', city: 'Kuala Lumpur', country: 'Malaysia', lat: 2.7456, lng: 101.7099, tz: 'Asia/Kuala_Lumpur', tzOffset: 8 },
    { iata: 'BKK', name: 'Suvarnabhumi Airport', city: 'Bangkok', country: 'Thailand', lat: 13.6900, lng: 100.7501, tz: 'Asia/Bangkok', tzOffset: 7 },
    { iata: 'CNX', name: 'Chiang Mai International', city: 'Chiang Mai', country: 'Thailand', lat: 18.7668, lng: 98.9626, tz: 'Asia/Bangkok', tzOffset: 7 },
    { iata: 'HKT', name: 'Phuket International', city: 'Phuket', country: 'Thailand', lat: 8.1132, lng: 98.3169, tz: 'Asia/Bangkok', tzOffset: 7 },
    { iata: 'DPS', name: 'Ngurah Rai (Bali)', city: 'Denpasar', country: 'Indonesia', lat: -8.7482, lng: 115.1672, tz: 'Asia/Makassar', tzOffset: 8 },
    { iata: 'CGK', name: 'Soekarno-Hatta', city: 'Jakarta', country: 'Indonesia', lat: -6.1275, lng: 106.6537, tz: 'Asia/Jakarta', tzOffset: 7 },
    { iata: 'HKG', name: 'Hong Kong International', city: 'Hong Kong', country: 'Hong Kong', lat: 22.3080, lng: 113.9185, tz: 'Asia/Hong_Kong', tzOffset: 8 },
    { iata: 'TPE', name: 'Taiwan Taoyuan', city: 'Taipei', country: 'Taiwan', lat: 25.0797, lng: 121.2342, tz: 'Asia/Taipei', tzOffset: 8 },
    { iata: 'HND', name: 'Tokyo Haneda', city: 'Tokyo', country: 'Japan', lat: 35.5494, lng: 139.7798, tz: 'Asia/Tokyo', tzOffset: 9 },
    { iata: 'NRT', name: 'Tokyo Narita', city: 'Tokyo', country: 'Japan', lat: 35.7720, lng: 140.3929, tz: 'Asia/Tokyo', tzOffset: 9 },
    { iata: 'ICN', name: 'Seoul Incheon', city: 'Seoul', country: 'South Korea', lat: 37.4602, lng: 126.4407, tz: 'Asia/Seoul', tzOffset: 9 },
    { iata: 'PEK', name: 'Beijing Capital', city: 'Beijing', country: 'China', lat: 40.0799, lng: 116.6031, tz: 'Asia/Shanghai', tzOffset: 8 },
    { iata: 'PVG', name: 'Shanghai Pudong', city: 'Shanghai', country: 'China', lat: 31.1443, lng: 121.8083, tz: 'Asia/Shanghai', tzOffset: 8 },
    { iata: 'DEL', name: 'Indira Gandhi International', city: 'Delhi', country: 'India', lat: 28.5562, lng: 77.1000, tz: 'Asia/Kolkata', tzOffset: 5.5 },
    { iata: 'BOM', name: 'Chhatrapati Shivaji Maharaj', city: 'Mumbai', country: 'India', lat: 19.0896, lng: 72.8656, tz: 'Asia/Kolkata', tzOffset: 5.5 },
    { iata: 'AUH', name: 'Zayed International', city: 'Abu Dhabi', country: 'United Arab Emirates', lat: 24.4283, lng: 54.6511, tz: 'Asia/Dubai', tzOffset: 4 },
    { iata: 'DXB', name: 'Dubai International', city: 'Dubai', country: 'United Arab Emirates', lat: 25.2532, lng: 55.3657, tz: 'Asia/Dubai', tzOffset: 4 },
    { iata: 'DOH', name: 'Hamad International', city: 'Doha', country: 'Qatar', lat: 25.2731, lng: 51.6081, tz: 'Asia/Qatar', tzOffset: 3 },
    { iata: 'RUH', name: 'King Khalid International', city: 'Riyadh', country: 'Saudi Arabia', lat: 24.9576, lng: 46.6988, tz: 'Asia/Riyadh', tzOffset: 3 },
    { iata: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Turkey', lat: 41.2753, lng: 28.7519, tz: 'Europe/Istanbul', tzOffset: 3 },
    { iata: 'CDG', name: 'Paris Charles de Gaulle', city: 'Paris', country: 'France', lat: 49.0097, lng: 2.5479, tz: 'Europe/Paris', tzOffset: 1 },
    { iata: 'ORY', name: 'Paris Orly', city: 'Paris', country: 'France', lat: 48.7262, lng: 2.3652, tz: 'Europe/Paris', tzOffset: 1 },
    { iata: 'LYS', name: 'Lyon Saint-Exupéry / Part-Dieu', city: 'Lyon', country: 'France', lat: 45.7256, lng: 5.0811, tz: 'Europe/Paris', tzOffset: 1 },
    { iata: 'NCE', name: 'Nice Côte d\'Azur', city: 'Nice', country: 'France', lat: 43.6653, lng: 7.2150, tz: 'Europe/Paris', tzOffset: 1 },
    { iata: 'LHR', name: 'London Heathrow', city: 'London', country: 'United Kingdom', lat: 51.4700, lng: -0.4543, tz: 'Europe/London', tzOffset: 0 },
    { iata: 'LGW', name: 'London Gatwick', city: 'London', country: 'United Kingdom', lat: 51.1537, lng: -0.1821, tz: 'Europe/London', tzOffset: 0 },
    { iata: 'AMS', name: 'Amsterdam Schiphol', city: 'Amsterdam', country: 'Netherlands', lat: 52.3105, lng: 4.7683, tz: 'Europe/Amsterdam', tzOffset: 1 },
    { iata: 'FRA', name: 'Frankfurt am Main', city: 'Frankfurt', country: 'Germany', lat: 50.0379, lng: 8.5622, tz: 'Europe/Berlin', tzOffset: 1 },
    { iata: 'MUC', name: 'Munich Airport', city: 'Munich', country: 'Germany', lat: 48.3537, lng: 11.7750, tz: 'Europe/Berlin', tzOffset: 1 },
    { iata: 'ZRH', name: 'Zurich Airport', city: 'Zurich', country: 'Switzerland', lat: 47.4582, lng: 8.5555, tz: 'Europe/Zurich', tzOffset: 1 },
    { iata: 'GVA', name: 'Geneva Airport', city: 'Geneva', country: 'Switzerland', lat: 46.2370, lng: 6.1092, tz: 'Europe/Zurich', tzOffset: 1 },
    { iata: 'VIE', name: 'Vienna International', city: 'Vienna', country: 'Austria', lat: 48.1103, lng: 16.5697, tz: 'Europe/Vienna', tzOffset: 1 },
    { iata: 'FCO', name: 'Rome Fiumicino', city: 'Rome', country: 'Italy', lat: 41.8003, lng: 12.2389, tz: 'Europe/Rome', tzOffset: 1 },
    { iata: 'MXP', name: 'Milan Malpensa', city: 'Milan', country: 'Italy', lat: 45.6301, lng: 8.7255, tz: 'Europe/Rome', tzOffset: 1 },
    { iata: 'MAD', name: 'Madrid-Barajas', city: 'Madrid', country: 'Spain', lat: 40.4839, lng: -3.5680, tz: 'Europe/Madrid', tzOffset: 1 },
    { iata: 'BCN', name: 'Barcelona-El Prat', city: 'Barcelona', country: 'Spain', lat: 41.2974, lng: 2.0833, tz: 'Europe/Madrid', tzOffset: 1 },
    { iata: 'LIS', name: 'Lisbon Humberto Delgado', city: 'Lisbon', country: 'Portugal', lat: 38.7756, lng: -9.1354, tz: 'Europe/Lisbon', tzOffset: 0 },
    { iata: 'JFK', name: 'New York JFK', city: 'New York', country: 'United States', lat: 40.6413, lng: -73.7781, tz: 'America/New_York', tzOffset: -5 },
    { iata: 'EWR', name: 'Newark Liberty', city: 'New York', country: 'United States', lat: 40.6895, lng: -74.1745, tz: 'America/New_York', tzOffset: -5 },
    { iata: 'BOS', name: 'Boston Logan', city: 'Boston', country: 'United States', lat: 42.3656, lng: -71.0096, tz: 'America/New_York', tzOffset: -5 },
    { iata: 'ORD', name: 'Chicago O\'Hare', city: 'Chicago', country: 'United States', lat: 41.9742, lng: -87.9073, tz: 'America/Chicago', tzOffset: -6 },
    { iata: 'LAX', name: 'Los Angeles International', city: 'Los Angeles', country: 'United States', lat: 33.9416, lng: -118.4085, tz: 'America/Los_Angeles', tzOffset: -8 },
    { iata: 'SFO', name: 'San Francisco International', city: 'San Francisco', country: 'United States', lat: 37.6213, lng: -122.3790, tz: 'America/Los_Angeles', tzOffset: -8 }
  ];

  function searchAirports(query) {
    if (!query) return [];
    var q = query.trim().toUpperCase();
    if (q.length === 0) return [];

    var exact = AIRPORTS.filter(function (a) { return a.iata === q; });
    var startsWithIata = AIRPORTS.filter(function (a) { return a.iata.startsWith(q) && a.iata !== q; });
    var cityOrName = AIRPORTS.filter(function (a) {
      if (a.iata === q || a.iata.startsWith(q)) return false;
      return a.city.toUpperCase().includes(q) || a.name.toUpperCase().includes(q);
    });

    return exact.concat(startsWithIata).concat(cityOrName).slice(0, 8);
  }

  function getAirportByIata(iata) {
    if (!iata) return null;
    var code = iata.trim().toUpperCase();
    return AIRPORTS.find(function (a) { return a.iata === code; }) || {
      iata: code,
      name: code + ' Airport',
      city: code,
      country: '',
      lat: 0,
      lng: 0,
      tz: 'UTC',
      tzOffset: 0
    };
  }

  // --- 2. COMPACT WORLD GEOJSON FOR D3 (OFFLINE-SAFE) ---
  // Clean generalized polygons of major continents and landmasses
  var WORLD_GEOJSON = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'Australia' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [114, -22], [125, -14], [136, -12], [142, -11], [149, -20],
            [153, -28], [150, -37], [138, -35], [128, -32], [115, -34],
            [113, -25], [114, -22]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Eurasia' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [-9, 36], [0, 38], [8, 43], [15, 38], [25, 40], [28, 45],
            [35, 50], [45, 45], [55, 35], [60, 22], [70, 20], [75, 8],
            [80, 15], [90, 22], [100, 15], [105, 10], [108, 18], [120, 25],
            [122, 38], [130, 42], [140, 50], [170, 65], [175, 70], [130, 72],
            [90, 75], [60, 70], [50, 55], [30, 60], [20, 65], [10, 60],
            [5, 52], [0, 48], [-4, 48], [-1, 44], [-8, 42], [-9, 36]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Africa & Arabia' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [-17, 15], [-5, 35], [10, 37], [32, 32], [43, 30], [55, 25],
            [60, 22], [50, 12], [40, -10], [32, -28], [18, -34], [12, -18],
            [9, 4], [-15, 12], [-17, 15]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Americas' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [-168, 65], [-140, 70], [-100, 70], [-60, 60], [-65, 45],
            [-75, 35], [-80, 25], [-95, 20], [-105, 25], [-120, 35],
            [-130, 50], [-168, 65]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'South America' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [-80, 8], [-60, 10], [-35, -5], [-40, -22], [-55, -45],
            [-68, -55], [-75, -45], [-80, -20], [-80, -5], [-80, 8]
          ]]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Southeast Asia Islands' },
        geometry: {
          type: 'Polygon',
          coordinates: [[
            [95, 5], [105, 6], [115, -4], [115, -8], [106, -6],
            [98, -5], [95, 5]
          ]]
        }
      }
    ]
  };

  // --- 3. MATHEMATICAL & GEOGRAPHIC UTILITIES ---
  var DEG2RAD = Math.PI / 180;
  var RAD2DEG = 180 / Math.PI;

  function toRadians(deg) { return deg * DEG2RAD; }
  function toDegrees(rad) { return rad * RAD2DEG; }

  // Haversine distance in km
  function haversineDistance(lat1, lon1, lat2, lon2) {
    var dLat = toRadians(lat2 - lat1);
    var dLon = toRadians(lon2 - lon1);
    var rLat1 = toRadians(lat1);
    var rLat2 = toRadians(lat2);

    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(rLat1) * Math.cos(rLat2) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return 6371 * c;
  }

  // Slerp interpolation between lat/lng points
  function slerpLatLng(lat1, lon1, lat2, lon2, t) {
    if (t <= 0) return { lat: lat1, lng: lon1 };
    if (t >= 1) return { lat: lat2, lng: lon2 };

    var phi1 = toRadians(lat1);
    var theta1 = toRadians(lon1);
    var v1 = [Math.cos(phi1) * Math.cos(theta1), Math.sin(phi1), Math.cos(phi1) * Math.sin(theta1)];

    var phi2 = toRadians(lat2);
    var theta2 = toRadians(lon2);
    var v2 = [Math.cos(phi2) * Math.cos(theta2), Math.sin(phi2), Math.cos(phi2) * Math.sin(theta2)];

    var dot = v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2];
    dot = Math.max(-1, Math.min(1, dot));

    if (dot > 0.99995) {
      return {
        lat: lat1 + (lat2 - lat1) * t,
        lng: lon1 + (lon2 - lon1) * t
      };
    }

    var theta = Math.acos(dot);
    var sinTheta = Math.sin(theta);
    var a = Math.sin((1 - t) * theta) / sinTheta;
    var b = Math.sin(t * theta) / sinTheta;

    var vx = a * v1[0] + b * v2[0];
    var vy = a * v1[1] + b * v2[1];
    var vz = a * v1[2] + b * v2[2];

    var len = Math.sqrt(vx * vx + vy * vy + vz * vz);
    var lat = toDegrees(Math.asin(Math.max(-1, Math.min(1, vy / len))));
    var lng = toDegrees(Math.atan2(vz / len, vx / len));
    return { lat: lat, lng: lng };
  }

  // Bearing in degrees [0, 360)
  function calculateBearing(lat1, lon1, lat2, lon2) {
    var y = Math.sin(toRadians(lon2 - lon1)) * Math.cos(toRadians(lat2));
    var x = Math.cos(toRadians(lat1)) * Math.sin(toRadians(lat2)) -
            Math.sin(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.cos(toRadians(lon2 - lon1));
    var brng = toDegrees(Math.atan2(y, x));
    return (brng + 360) % 360;
  }

  // Format duration minutes into "Xh Ym"
  function formatMinutes(totalMins) {
    if (isNaN(totalMins) || totalMins < 0) return '0m';
    var hrs = Math.floor(totalMins / 60);
    var mins = Math.floor(totalMins % 60);
    if (hrs > 0) {
      return hrs + 'h ' + (mins < 10 ? '0' : '') + mins + 'm';
    }
    return mins + 'm';
  }

  function parseDurationToMinutes(durationStr) {
    if (!durationStr) return 0;
    var str = durationStr.toString().trim().toLowerCase();
    var hMatch = str.match(/(\d+)\s*h/);
    var mMatch = str.match(/(\d+)\s*m/);
    if (hMatch || mMatch) {
      var h = hMatch ? parseInt(hMatch[1], 10) : 0;
      var m = mMatch ? parseInt(mMatch[1], 10) : 0;
      return h * 60 + m;
    }
    if (str.includes(':')) {
      var parts = str.split(':');
      return (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
    }
    var num = parseFloat(str);
    return isNaN(num) ? 0 : Math.round(num * 60);
  }

  // French 24h format with ticking seconds: e.g. "07h10:25"
  function formatFrenchClock(timestampMs, tzOffsetHours) {
    var d = typeof tzOffsetHours === 'number'
      ? new Date(timestampMs + tzOffsetHours * 3600000)
      : new Date(timestampMs);

    var useUtc = typeof tzOffsetHours === 'number';
    var h = useUtc ? d.getUTCHours() : d.getHours();
    var m = useUtc ? d.getUTCMinutes() : d.getMinutes();
    var s = useUtc ? d.getUTCSeconds() : d.getSeconds();

    var hh = (h < 10 ? '0' : '') + h;
    var mm = (m < 10 ? '0' : '') + m;
    var ss = (s < 10 ? '0' : '') + s;

    var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var dayName = days[useUtc ? d.getUTCDay() : d.getDay()];
    var monthName = months[useUtc ? d.getUTCMonth() : d.getMonth()];
    var dateNum = useUtc ? d.getUTCDate() : d.getDate();

    return {
      clock24h: hh + 'h' + mm + ':' + ss,
      hhmm: hh + ':' + mm,
      dateShort: dayName + ', ' + monthName + ' ' + dateNum
    };
  }

  // Parse ISO or numeric timestamp
  function parseTimestamp(val) {
    if (!val) return 0;
    if (typeof val === 'number') return val;
    return new Date(val).getTime();
  }

  // Timing helper for a single leg
  function getLegTiming(leg) {
    var depMs = parseTimestamp(leg.departureTime);
    var arrMs = 0;
    if (leg.arrivalTime) {
      arrMs = parseTimestamp(leg.arrivalTime);
    } else if (leg.durationMinutes) {
      arrMs = depMs + leg.durationMinutes * 60000;
    } else if (leg.duration) {
      arrMs = depMs + parseDurationToMinutes(leg.duration) * 60000;
    } else {
      arrMs = depMs + 2 * 3600000;
    }
    var durationMins = Math.max(1, Math.round((arrMs - depMs) / 60000));
    return { depMs: depMs, arrMs: arrMs, durationMins: durationMins };
  }

  // Determine stage status at scrubbed timestamp
  function evaluateLegAtTime(leg, currentMs) {
    var timing = getLegTiming(leg);
    var dep = timing.depMs;
    var arr = timing.arrMs;

    if (currentMs < dep - 45 * 60000) {
      return { status: 'SCHEDULED', badgeClass: 'badge-scheduled', progress: 0, label: 'Scheduled' };
    }
    if (currentMs < dep) {
      return { status: 'BOARDING', badgeClass: 'badge-boarding', progress: 0, label: 'Boarding' };
    }
    if (currentMs >= dep && currentMs < arr) {
      var dur = Math.max(1, arr - dep);
      var p = Math.max(0, Math.min(1, (currentMs - dep) / dur));
      var isFlight = leg.type !== 'train' && leg.type !== 'car';
      return {
        status: isFlight ? 'IN AIR' : 'EN ROUTE',
        badgeClass: 'badge-in-air',
        progress: p,
        label: isFlight ? 'In Air' : 'En Route'
      };
    }
    return {
      status: leg.type === 'flight' ? 'LANDED' : 'ARRIVED',
      badgeClass: 'badge-landed',
      progress: 1,
      label: leg.type === 'flight' ? 'Landed' : 'Arrived'
    };
  }

  // Trip Bounds with 7h padding before first departure & after final arrival
  function computeTripBounds(trip) {
    var legs = (trip && trip.legs) || [];
    if (legs.length === 0) {
      var now = Date.now();
      return {
        tripStartMs: now,
        tripEndMs: now + 24 * 3600000,
        scrubberMinMs: now - 7 * 3600000,
        scrubberMaxMs: now + 31 * 3600000,
        totalTransitMins: 24 * 60
      };
    }

    var minMs = Infinity;
    var maxMs = -Infinity;

    legs.forEach(function (leg) {
      var t = getLegTiming(leg);
      if (t.depMs < minMs) minMs = t.depMs;
      if (t.arrMs > maxMs) maxMs = t.arrMs;
    });

    var totalTransitMins = Math.round((maxMs - minMs) / 60000);

    return {
      tripStartMs: minMs,
      tripEndMs: maxMs,
      scrubberMinMs: minMs - 7 * 3600000, // ~7 hours before first departure
      scrubberMaxMs: maxMs + 7 * 3600000, // ~7 hours after final arrival
      totalTransitMins: totalTransitMins
    };
  }

  // Compression for shareable URL hash (#data=...)
  function compressTripToHash(trip) {
    try {
      var jsonStr = JSON.stringify(trip);
      var encoded = encodeURIComponent(jsonStr).replace(/%([0-9A-F]{2})/g, function (match, p1) {
        return String.fromCharCode('0x' + p1);
      });
      return btoa(encoded);
    } catch (e) {
      console.warn('Error compressing trip to hash:', e);
      return '';
    }
  }

  function decompressTripFromHash(hashStr) {
    try {
      if (!hashStr) return null;
      var clean = hashStr.replace(/^#data=/, '').replace(/^#trip=/, '').replace(/^#/, '');
      if (!clean) return null;
      var decoded = atob(clean);
      var jsonStr = decodeURIComponent(Array.prototype.map.call(decoded, function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonStr);
    } catch (e) {
      console.warn('Could not parse trip from hash:', e);
      return null;
    }
  }

  // --- 4. ALICE'S DEFAULT TRIP (SYD -> AUH -> CDG -> LYON TGV) ---
  function createDefaultTrip() {
    var baseDate = new Date();
    // Anchor to tomorrow morning at 08:10 local time
    baseDate.setDate(baseDate.getDate() + 1);
    baseDate.setHours(8, 10, 0, 0);

    // Leg 1: EY47 Sydney (SYD) -> Abu Dhabi (AUH) ~14h 25m
    var dep1 = new Date(baseDate.getTime());
    var arr1 = new Date(dep1.getTime() + (14 * 3600000 + 25 * 60000));

    // Leg 2: Layover at AUH ~10h 30m
    var dep2 = new Date(arr1.getTime() + (10 * 3600000 + 30 * 60000));

    // Leg 3: Flight AF645 Abu Dhabi (AUH) -> Paris Charles de Gaulle (CDG) ~7h 15m
    var arr2 = new Date(dep2.getTime() + (7 * 3600000 + 15 * 60000));

    // Leg 4: Transfer buffer ~1h 45m, then TGV Train TGV 6615 Paris CDG -> Lyon Part-Dieu ~2h 00m
    var dep3 = new Date(arr2.getTime() + (1 * 3600000 + 45 * 60000));
    var arr3 = new Date(dep3.getTime() + (2 * 3600000 + 0 * 60000));

    return {
      version: 3,
      travelerName: 'Alice',
      originCity: 'Sydney, Australia',
      destinationCity: 'Lyon, France',
      legs: [
        {
          id: 'leg-1',
          type: 'flight',
          carrier: 'Etihad Airways',
          flightNumber: 'EY47',
          aircraft: 'Airbus A380-800',
          origin: getAirportByIata('SYD'),
          destination: getAirportByIata('AUH'),
          departureTime: dep1.toISOString(),
          arrivalTime: arr1.toISOString(),
          duration: '14h 25m'
        },
        {
          id: 'leg-2',
          type: 'flight',
          carrier: 'Air France',
          flightNumber: 'AF645',
          aircraft: 'Boeing 777-300ER',
          origin: getAirportByIata('AUH'),
          destination: getAirportByIata('CDG'),
          departureTime: dep2.toISOString(),
          arrivalTime: arr2.toISOString(),
          duration: '7h 15m'
        },
        {
          id: 'leg-3',
          type: 'train',
          carrier: 'SNCF Voyageurs',
          flightNumber: 'TGV 6615',
          aircraft: 'TGV INOUI High-Speed Rail',
          origin: {
            iata: 'CDG',
            name: 'Aéroport CDG 2 TGV',
            city: 'Paris',
            country: 'France',
            lat: 49.0097,
            lng: 2.5479,
            tz: 'Europe/Paris',
            tzOffset: 1
          },
          destination: {
            iata: 'LYS',
            name: 'Gare de Lyon-Part-Dieu',
            city: 'Lyon',
            country: 'France',
            lat: 45.7606,
            lng: 4.8595,
            tz: 'Europe/Paris',
            tzOffset: 1
          },
          departureTime: dep3.toISOString(),
          arrivalTime: arr3.toISOString(),
          duration: '2h 00m'
        }
      ]
    };
  }

  var DEFAULT_TRIP = createDefaultTrip();

  return {
    AIRPORTS: AIRPORTS,
    WORLD_GEOJSON: WORLD_GEOJSON,
    DEFAULT_TRIP: DEFAULT_TRIP,
    searchAirports: searchAirports,
    getAirportByIata: getAirportByIata,
    createDefaultTrip: createDefaultTrip,
    TravelMath: {
      haversineDistance: haversineDistance,
      slerpLatLng: slerpLatLng,
      calculateBearing: calculateBearing,
      formatMinutes: formatMinutes,
      parseDurationToMinutes: parseDurationToMinutes,
      formatFrenchClock: formatFrenchClock,
      parseTimestamp: parseTimestamp,
      getLegTiming: getLegTiming,
      evaluateLegAtTime: evaluateLegAtTime,
      computeTripBounds: computeTripBounds,
      compressTripToHash: compressTripToHash,
      decompressTripFromHash: decompressTripFromHash
    },
    // Aliases
    search: searchAirports,
    compressTripToHash: compressTripToHash,
    decompressTripFromHash: decompressTripFromHash,
    computeTripBounds: computeTripBounds,
    formatMinutes: formatMinutes,
    evaluateLegAtTime: evaluateLegAtTime
  };
});
