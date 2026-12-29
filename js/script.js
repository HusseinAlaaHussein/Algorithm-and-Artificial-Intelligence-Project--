/* زاد — نموذج واجهة أمامية. البيانات محلية للعرض والتجربة فقط. */
(() => {
  "use strict";
  // مفتاح Publishable عام ومصمم للاستخدام في المتصفح؛ حماية الصفوف مطبقة عبر RLS.
  const SUPABASE_URL = "https://xjfqbankajiorwjwcjnz.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_IBUEKa3D0r0SR-f78GoIyQ_vpwaaWT9";
  const supabaseClient = window.supabase?.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
  );
  const KEY = "zad-food-rescue-demo-v1";
  const ROLE = {
    restaurant: {
      title: "المطعم",
      sample: "مطعم سفرة البلد",
      icon: "♨",
      nav: [
        ["overview", "⌂", "نظرة عامة"],
        ["donations", "▧", "تبرعاتي"],
        ["requests", "↗", "طلبات الاستلام"],
      ],
    },
    charity: {
      title: "الجمعية",
      sample: "جمعية رسالة",
      icon: "♡",
      nav: [
        ["overview", "⌂", "نظرة عامة"],
        ["browse", "⌕", "التبرعات المتاحة"],
        ["requests", "▧", "طلباتي"],
        ["tracking", "⌖", "تتبع التوصيل"],
      ],
    },
    admin: {
      title: "الإدارة",
      sample: "مسؤولة المنصة",
      icon: "▦",
      nav: [
        ["overview", "⌂", "نظرة عامة"],
        ["review", "✓", "مراجعة التبرعات"],
        ["charities", "♡", "الجمعيات"],
        ["activity", "◷", "النشاط"],
      ],
    },
  };
  const now = Date.now();
  const after = (hours) => new Date(now + hours * 3600000).toISOString();
  const seed = {
    donations: [
      {
        id: "ZD-2048",
        title: "وجبات دجاج وأرز",
        category: "وجبات جاهزة",
        quantity: 32,
        unit: "وجبة",
        restaurantId: "rest-demo",
        restaurant: "سفرة البلد",
        region: "مدينة قنا",
        address: "شارع الجمهورية، قنا",
        pickupLatitude: 26.1705,
        pickupLongitude: 32.724,
        pickup: "اليوم · ٤:٠٠–٦:٠٠ م",
        expiry: after(3),
        notes: "معبأة في علب فردية، تحتوي على دجاج وأرز.",
        status: "available",
        emoji: "🍱",
        tone: "",
      },
      {
        id: "ZD-2047",
        title: "مخبوزات طازجة متنوعة",
        category: "مخبوزات",
        quantity: 18,
        unit: "صندوق",
        restaurantId: "rest-bakery",
        restaurant: "مخبز الحارة",
        region: "قوص، قنا",
        address: "قرب محطة قوص",
        pickupLatitude: 25.91544,
        pickupLongitude: 32.76287,
        pickup: "اليوم · ٥:٠٠–٧:٠٠ م",
        expiry: after(5),
        notes: "مخبوزات من إنتاج اليوم.",
        status: "available",
        emoji: "🥐",
        tone: "",
      },
      {
        id: "ZD-2046",
        title: "خضروات وفاكهة موسمية",
        category: "خضروات وفاكهة",
        quantity: 24,
        unit: "كيلو",
        restaurantId: "rest-market",
        restaurant: "سوق الخير",
        region: "نجع حمادي، قنا",
        address: "وسط نجع حمادي",
        pickupLatitude: 26.04949,
        pickupLongitude: 32.24142,
        pickup: "اليوم · ٦:٠٠–٨:٠٠ م",
        expiry: after(8),
        notes: "منتجات طازجة متنوعة.",
        status: "review",
        emoji: "🥬",
        tone: "green",
      },
      {
        id: "ZD-2045",
        title: "أرز وخضار مطهو",
        category: "وجبات جاهزة",
        quantity: 45,
        unit: "وجبة",
        restaurantId: "rest-demo",
        restaurant: "سفرة البلد",
        region: "مدينة قنا",
        address: "شارع بورسعيد، قنا",
        pickupLatitude: 26.157,
        pickupLongitude: 32.729,
        pickup: "اليوم · ٤:٣٠–٦:٣٠ م",
        expiry: after(4),
        notes: "وجبات نباتية، جاهزة للاستلام.",
        status: "reserved",
        emoji: "🍛",
        tone: "lilac",
      },
      {
        id: "ZD-2044",
        title: "خبز بلدي طازج",
        category: "مخبوزات",
        quantity: 60,
        unit: "قطعة",
        restaurantId: "rest-bakery",
        restaurant: "مخبز الحارة",
        region: "قفط، قنا",
        address: "وسط قفط",
        pickupLatitude: 25.99845,
        pickupLongitude: 32.818077,
        pickup: "اليوم · ٣:٠٠–٥:٠٠ م",
        expiry: after(12),
        notes: "خبز اليوم.",
        status: "available",
        emoji: "🫓",
        tone: "",
      },
      {
        id: "ZD-2043",
        title: "سلطات خضراء طازجة",
        category: "خضروات وفاكهة",
        quantity: 15,
        unit: "صندوق",
        restaurantId: "rest-green",
        restaurant: "جرين بول",
        region: "نقادة، قنا",
        address: "وسط نقادة",
        pickupLatitude: 25.901067,
        pickupLongitude: 32.72392,
        pickup: "اليوم · ٥:٠٠–٧:٠٠ م",
        expiry: after(6),
        notes: "تُحفظ مبردة.",
        status: "available",
        emoji: "🥗",
        tone: "green",
      },
    ],
    charities: [
      {
        id: "charity-demo",
        name: "جمعية رسالة",
        region: "قنا",
        verified: true,
        requests: 0,
      },
      {
        id: "charity-food",
        name: "بنك الطعام المصري",
        region: "قفط، قنا",
        verified: true,
        requests: 0,
      },
      {
        id: "charity-kheir",
        name: "جمعية مصر الخير",
        region: "نجع حمادي، قنا",
        verified: false,
        requests: 0,
      },
    ],
    requests: [
      {
        id: "RQ-5101",
        donationId: "ZD-2045",
        charityId: "charity-demo",
        charity: "جمعية رسالة",
        restaurantId: "rest-demo",
        restaurant: "سفرة البلد",
        status: "confirmed",
        created: after(-1),
      },
    ],
    log: [
      {
        text: "تم نشر تبرع وجبات الدجاج",
        who: "سفرة البلد",
        when: after(-0.2),
      },
      {
        text: "جمعية رسالة طلبت استلام أرز وخضار",
        who: "جمعية رسالة",
        when: after(-0.5),
      },
      {
        text: "تم توثيق جمعية بنك الطعام المصري",
        who: "الإدارة",
        when: after(-2),
      },
    ],
  };
  const byId = (id) => document.getElementById(id);
  let sortingModule = null;
  let sortingUnavailableNotified = false;
  let binarySearchModule = null;
  let binarySearchUnavailableNotified = false;
  let shortestPathModule = null;
  let googleMapsLoading = null;
  const sortingModuleReady =
    typeof window.createSortingModule === "function"
      ? window
          .createSortingModule({
            print: (message) => console.log(message),
            printErr: (message) => console.error(message),
          })
          .then((module) => {
            sortingModule = module;
            return module;
          })
          .catch((error) => {
            console.error("C++ sorting module could not be loaded.", error);
            return null;
          })
      : Promise.resolve(null);
  const binarySearchModuleReady =
    typeof window.createBinarySearchModule === "function"
      ? window
          .createBinarySearchModule({
            print: (message) => console.log(message),
            printErr: (message) => console.error(message),
          })
          .then((module) => {
            binarySearchModule = module;
            return module;
          })
          .catch((error) => {
            console.error(
              "C++ binary search module could not be loaded.",
              error,
            );
            return null;
          })
      : Promise.resolve(null);
  const shortestPathModuleReady =
    typeof window.createShortestPathModule === "function"
      ? window
          .createShortestPathModule({
            print: (message) => console.log(message),
            printErr: (message) => console.error(message),
          })
          .then((module) => {
            shortestPathModule = module;
            return module;
          })
          .catch((error) => {
            console.error(
              "C++ shortest path module could not be loaded.",
              error,
            );
            return null;
          })
      : Promise.resolve(null);

  // Educational approximation: place coordinates are approximate; road lengths are illustrative.
  const QENA_ROUTE_GRAPH = {
    nodes: [
      { name: "وسط قنا", district: "مركز قنا", lat: 26.17, lng: 32.72722 },
      { name: "جامعة قنا", district: "مركز قنا", lat: 26.1921, lng: 32.7452 },
      { name: "دندرة", district: "مركز قنا", lat: 26.169, lng: 32.6571 },
      { name: "دشنا", district: "مركز دشنا", lat: 26.1191, lng: 32.4631 },
      { name: "الوقف", district: "مركز الوقف", lat: 26.08657, lng: 32.42265 },
      { name: "فرشوط", district: "مركز فرشوط", lat: 26.0542, lng: 32.1649 },
      {
        name: "نجع حمادي",
        district: "مركز نجع حمادي",
        lat: 26.04949,
        lng: 32.24142,
      },
      {
        name: "أبو تشت",
        district: "مركز أبو تشت",
        lat: 26.120393,
        lng: 32.095431,
      },
      { name: "قفط", district: "مركز قفط", lat: 25.99845, lng: 32.818077 },
      { name: "قوص", district: "مركز قوص", lat: 25.91544, lng: 32.76287 },
      { name: "نقادة", district: "مركز نقادة", lat: 25.901067, lng: 32.72392 },
      { name: "قنا الجديدة", district: "مركز قنا", lat: 26.235, lng: 32.74 },
      { name: "محطة قنا", district: "مركز قنا", lat: 26.16259, lng: 32.72712 },
      { name: "شارع بورسعيد", district: "مركز قنا", lat: 26.157, lng: 32.729 },
      {
        name: "شارع الجمهورية",
        district: "مركز قنا",
        lat: 26.1705,
        lng: 32.724,
      },
      {
        name: "القمانة",
        district: "مركز نجع حمادي",
        lat: 26.015821,
        lng: 32.239945,
      },
      {
        name: "بهجورة",
        district: "مركز نجع حمادي",
        lat: 26.0586,
        lng: 32.210657,
      },
      {
        name: "أولاد نجم بهجورة",
        district: "مركز نجع حمادي",
        lat: 26.087009,
        lng: 32.206299,
      },
      {
        name: "الرزقة",
        district: "مركز أبو تشت",
        lat: 26.118747,
        lng: 32.145906,
      },
      {
        name: "الحلفاية قبلي",
        district: "مركز الوقف",
        lat: 26.054866,
        lng: 32.381552,
      },
      {
        name: "الحلفاية بحري",
        district: "مركز الوقف",
        lat: 26.028082,
        lng: 32.368432,
      },
      {
        name: "الغربي سلامية",
        district: "مركز نجع حمادي",
        lat: 26.08271,
        lng: 32.259176,
      },
      { name: "البراهمة", district: "مركز قفط", lat: 26.014308, lng: 32.79766 },
      { name: "البلاص", district: "مركز قفط", lat: 26.020152, lng: 32.766256 },
      {
        name: "الأشراف القبلية",
        district: "مركز قنا",
        lat: 26.111221,
        lng: 32.763106,
      },
      {
        name: "الأشراف الغربية",
        district: "مركز قنا",
        lat: 26.095999,
        lng: 32.768771,
      },
      { name: "جراجوس", district: "مركز قوص", lat: 25.871979, lng: 32.755853 },
      { name: "الحلة", district: "مركز قوص", lat: 25.906946, lng: 32.739429 },
      {
        name: "الشعراني",
        district: "مركز قوص",
        lat: 25.896328,
        lng: 32.743424,
      },
      { name: "الحراجية", district: "مركز قوص", lat: 25.94639, lng: 32.77611 },
      { name: "طوخ", district: "مركز نقادة", lat: 25.93408, lng: 32.741013 },
      {
        name: "البحري قمولا",
        district: "مركز نقادة",
        lat: 25.836798,
        lng: 32.731985,
      },
    ],
    roads: [
      [0, 1, 5000],
      [0, 2, 8500],
      [0, 8, 25000],
      [0, 11, 15000],
      [0, 12, 1400],
      [12, 13, 1200],
      [13, 14, 1800],
      [14, 0, 1500],
      [2, 3, 22000],
      [3, 4, 6500],
      [4, 5, 25000],
      [5, 6, 8500],
      [5, 7, 14000],
      [6, 7, 17000],
      [8, 9, 12000],
      [9, 10, 7500],
      [8, 10, 22000],
      [3, 6, 24000],
      [2, 11, 12000],
      [6, 15, 7500],
      [6, 16, 4500],
      [16, 17, 3500],
      [7, 18, 6500],
      [4, 19, 5000],
      [19, 20, 3500],
      [6, 21, 5000],
      [8, 22, 4500],
      [8, 23, 5500],
      [0, 24, 7000],
      [0, 25, 8500],
      [9, 26, 8500],
      [9, 27, 5500],
      [9, 28, 6500],
      [9, 29, 9000],
      [10, 30, 6500],
      [10, 31, 13000],
      [15, 16, 6000],
      [24, 25, 5000],
    ],
  };
  function qenaLocationSelect(latitudeField, longitudeField) {
    return (
      '<label class="qena-location-select">اختر نقطة تعليمية داخل قنا<select data-qena-location-select data-lat-field="' +
      safe(latitudeField) +
      '" data-lng-field="' +
      safe(longitudeField) +
      '"><option value="">اختر أقرب نقطة…</option>' +
      Object.entries(
        QENA_ROUTE_GRAPH.nodes.reduce((groups, node) => {
          (groups[node.district] ||= []).push(node);
          return groups;
        }, {}),
      )
        .map(
          ([district, nodes]) =>
            '<optgroup label="' +
            safe(district) +
            '">' +
            nodes
              .map(
                (node) =>
                  '<option value="' +
                  node.lat +
                  "," +
                  node.lng +
                  '">' +
                  safe(node.name) +
                  "</option>",
              )
              .join("") +
            "</optgroup>",
        )
        .join("") +
      "</select><small>سيُملأ خط العرض والطول تلقائيًا.</small></label>"
    );
  }
  function bindQenaLocationSelects(root) {
    root.querySelectorAll("[data-qena-location-select]").forEach((select) => {
      // The donation dialog lives in static HTML, so its select starts with
      // only the placeholder. Fill it here; generated forms already have options.
      if (select.options.length <= 1) {
        const groups = QENA_ROUTE_GRAPH.nodes.reduce((result, node) => {
          (result[node.district] ||= []).push(node);
          return result;
        }, {});
        Object.entries(groups).forEach(([district, nodes]) => {
          const group = document.createElement("optgroup");
          group.label = district;
          nodes.forEach((node) => {
            const option = document.createElement("option");
            option.value = node.lat + "," + node.lng;
            option.textContent = node.name;
            group.appendChild(option);
          });
          select.appendChild(group);
        });
      }
      if (select.dataset.bound === "true") return;
      select.dataset.bound = "true";
      select.addEventListener("change", () => {
        if (!select.value) return;
        const [latitude, longitude] = select.value.split(",");
        const form = select.closest("form");
        if (!form) return;
        form.elements[select.dataset.latField].value = latitude;
        form.elements[select.dataset.lngField].value = longitude;
        toast("تم اختيار النقطة وملء الإحداثيات. احفظ الموقع أو أرسل النموذج.");
      });
    });
  }
  function qenaLocationIndex(value, defaultIndex) {
    const normalized = String(value || "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/[\s،,؛;\-_/]+/g, "");
    const matches = [
      ["القمانه", 15],
      ["القمان", 15],
      ["بهجوره", 16],
      ["اولادنجم", 17],
      ["الرزقه", 18],
      ["الحلفايهقبلي", 19],
      ["الحلفايهبحري", 20],
      ["الغربيسلاميه", 21],
      ["سلاميه", 21],
      ["البراهمه", 22],
      ["البلاص", 23],
      ["الاشرافالقبليه", 24],
      ["الاشرافالغربيه", 25],
      ["جراجوس", 26],
      ["الحله", 27],
      ["الشعراني", 28],
      ["الحراجيه", 29],
      ["البحريقمولا", 31],
      ["نجعحمادي", 6],
      ["ابوتشت", 7],
      ["نقاده", 10],
      ["دندره", 2],
      ["الوقف", 4],
      ["دشنا", 3],
      ["فرشوط", 5],
      ["قفط", 8],
      ["قوص", 9],
      ["قناالجديده", 11],
      ["شارعالمحطه", 12],
      ["بورسعيد", 13],
      ["الجمهوريه", 14],
      ["جامعه", 1],
    ];
    for (const [name, index] of matches)
      if (normalized.includes(name)) return index;
    if (normalized.includes("قنا")) return defaultIndex;
    return null;
  }
  function qenaNodeForLocation(latitude, longitude, address, region) {
    const coordinateNode = nearestQenaNode(latitude, longitude);
    if (coordinateNode !== null) return coordinateNode;
    const description = [address, region].filter(Boolean).join(" ");
    return qenaLocationIndex(description, 0);
  }
  function nearestQenaNode(latitude, longitude) {
    const lat = Number(latitude);
    const lng = Number(longitude);
    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    )
      return null;
    const distance = (a, b) => {
      const rad = (degrees) => (degrees * Math.PI) / 180;
      const dLat = rad(b.lat - a.lat);
      const dLng = rad(b.lng - a.lng);
      const value =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
      return 6371000 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
    };
    const point = { lat, lng };
    let nearest = -1;
    let nearestMeters = Infinity;
    QENA_ROUTE_GRAPH.nodes.forEach((node, index) => {
      const meters = distance(point, node);
      if (meters < nearestMeters) {
        nearestMeters = meters;
        nearest = index;
      }
    });
    return nearestMeters <= 25000 ? nearest : null;
  }
  function captureCurrentLocation(form, latitudeField, longitudeField) {
    if (!navigator.geolocation)
      return toast(
        "المتصفح لا يدعم تحديد الموقع. أدخل الإحداثيات يدويًا من Google Maps.",
      );
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        form.elements[latitudeField].value = coords.latitude.toFixed(6);
        form.elements[longitudeField].value = coords.longitude.toFixed(6);
        toast("تم تحديد الإحداثيات. راجعها وتأكد أن الموقع داخل شبكة قنا.");
      },
      () =>
        toast(
          "تعذر تحديد الموقع. اسمح للموقع بالوصول للموقع أو أدخل الإحداثيات يدويًا.",
        ),
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 30000,
      },
    );
  }
  function buildRoadMatrix() {
    const count = QENA_ROUTE_GRAPH.nodes.length;
    const matrix = new Int32Array(count * count);
    QENA_ROUTE_GRAPH.roads.forEach(([from, to, meters]) => {
      matrix[from * count + to] = meters;
      matrix[to * count + from] = meters;
    });
    return matrix;
  }
  function findShortestRoute(start, destination) {
    if (!shortestPathModule) return null;
    const count = QENA_ROUTE_GRAPH.nodes.length;
    const roads = buildRoadMatrix();
    const routeBuffer = new Int32Array(count);
    const roadsPointer = shortestPathModule._malloc(roads.byteLength);
    const routePointer = shortestPathModule._malloc(routeBuffer.byteLength);
    if (!roadsPointer || !routePointer) {
      if (roadsPointer) shortestPathModule._free(roadsPointer);
      if (routePointer) shortestPathModule._free(routePointer);
      throw new Error("Could not allocate route memory.");
    }
    try {
      const roadsOffset = roadsPointer / Int32Array.BYTES_PER_ELEMENT;
      const routeOffset = routePointer / Int32Array.BYTES_PER_ELEMENT;
      shortestPathModule.HEAP32.set(roads, roadsOffset);
      const length = shortestPathModule._findShortestPath(
        roadsPointer,
        count,
        start,
        destination,
        routePointer,
        count,
      );
      if (!length) return null;
      const path = Array.from(
        shortestPathModule.HEAP32.slice(routeOffset, routeOffset + length),
      );
      let distance = 0;
      for (let i = 1; i < path.length; i++)
        distance += roads[path[i - 1] * count + path[i]];
      return { path, distance };
    } finally {
      shortestPathModule._free(routePointer);
      shortestPathModule._free(roadsPointer);
    }
  }
  function googleDirectionsUrl(route, origin, destination) {
    const places = route.path.map((i) => QENA_ROUTE_GRAPH.nodes[i]);
    const url = new URL("https://www.google.com/maps/dir/");
    url.searchParams.set("api", "1");
    url.searchParams.set("origin", origin.lat + "," + origin.lng);
    url.searchParams.set(
      "destination",
      destination.lat + "," + destination.lng,
    );
    if (places.length > 2)
      url.searchParams.set(
        "waypoints",
        places
          .slice(1, -1)
          .map((p) => p.lat + "," + p.lng)
          .join("|"),
      );
    return url.toString();
  }
  function loadGoogleMaps() {
    if (window.google && window.google.maps) return Promise.resolve();
    if (!window.GOOGLE_MAPS_API_KEY)
      return Promise.reject(
        new Error("أضف مفتاح Google Maps إلى js/mapsConfig.js."),
      );
    if (googleMapsLoading) return googleMapsLoading;
    googleMapsLoading = new Promise((resolve, reject) => {
      const callback = "zadGoogleMapsReady";
      window[callback] = () => {
        delete window[callback];
        resolve();
      };
      const script = document.createElement("script");
      script.src =
        "https://maps.googleapis.com/maps/api/js?key=" +
        encodeURIComponent(window.GOOGLE_MAPS_API_KEY) +
        "&callback=" +
        callback +
        "&loading=async";
      script.async = true;
      script.onerror = () =>
        reject(new Error("راجع تفعيل Maps JavaScript API وتقييد المفتاح."));
      document.head.appendChild(script);
    });
    return googleMapsLoading;
  }
  function demoRouteDiagram(route, origin, destination) {
    const nodes = QENA_ROUTE_GRAPH.nodes;
    const routeNodes = route.path.map((index) => nodes[index]);
    const extentNodes = [...routeNodes, origin, destination];
    const longitudeScale = Math.cos(26 * Math.PI / 180);
    const xs = extentNodes.map((node) => node.lng * longitudeScale);
    const ys = extentNodes.map((node) => -node.lat);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const scale = Math.min(560 / Math.max(maxX - minX, 0.025), 200 / Math.max(maxY - minY, 0.025));
    const centerX = (minX + maxX) / 2, centerY = (minY + maxY) / 2;
    const point = (node) => [
      320 + (node.lng * longitudeScale - centerX) * scale,
      130 + (-node.lat - centerY) * scale,
    ];
    const points = nodes.map(point);
    const roads = QENA_ROUTE_GRAPH.roads.map(([from, to]) =>
      '<line x1="' + points[from][0] + '" y1="' + points[from][1] + '" x2="' + points[to][0] + '" y2="' + points[to][1] + '" />',
    ).join("");
    const path = [point(origin), ...route.path.map((index) => points[index]), point(destination)]
      .map((position) => position.join(",")).join(" ");
    const markers = route.path.map((index, position) => {
      const [x, y] = points[index];
      const endpoint = position === 0 || position === route.path.length - 1;
      return '<circle cx="' + x + '" cy="' + y + '" r="' + (endpoint ? 7 : 4) + '" fill="' +
        (position === 0 ? '#b85c35' : '#23734c') + '" stroke="#fffdf5" stroke-width="2" />';
    }).join("");
    return '<div class="route-map route-map-demo"><svg viewBox="0 0 640 260" role="img" aria-label="رسم تعليمي للمسار بين موقع الاستلام والجمعية" style="display:block;width:100%;height:100%">' +
      '<rect width="640" height="260" fill="#eef1df" /><g stroke="#c5d2bb" stroke-width="3">' + roads + '</g>' +
      (route.path.length ? '<polyline points="' + path + '" fill="none" stroke="#fffdf5" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />' +
      '<polyline points="' + path + '" fill="none" stroke="#23734c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />' : '') +
      markers + [origin, destination].map((node, index) => {
        const [x, y] = point(node);
        return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' +
          (index === 0 ? '#b85c35' : '#23734c') + '" stroke="#fffdf5" stroke-width="2" />';
      }).join("") + '</svg></div><div class="route-note">خريطة تعليمية محلية · البرتقالي موقع الاستلام، والأخضر موقع الجمعية. المسافة تقريبية.</div>';
  }
  function initializeRouteMaps() {
    document.querySelectorAll("[data-shortest-route]").forEach((panel) => {
      if (panel.dataset.ready === "true") return;
      panel.dataset.ready = "true";
      const start = Number(panel.dataset.routeStart);
      const end = Number(panel.dataset.routeEnd);
      const route = user?.demo && (start < 0 || end < 0)
        ? { path: [], distance: 0 }
        : findShortestRoute(start, end);
      if (!route) {
        panel.innerHTML =
          '<div class="route-message" role="status">تعذر حساب المسار. شغّل build-shortest-path-wasm.bat أولًا.</div>';
        return;
      }
      const places = route.path.map((i) => QENA_ROUTE_GRAPH.nodes[i]);
      const origin = {
        lat: Number(panel.dataset.originLat),
        lng: Number(panel.dataset.originLng),
      };
      const destination = {
        lat: Number(panel.dataset.destinationLat),
        lng: Number(panel.dataset.destinationLng),
      };
      const mapId = panel.dataset.mapId;
      const distanceKm = new Intl.NumberFormat("ar-EG", {
        maximumFractionDigits: 1,
      }).format(route.distance / 1000);
      const stations = places.map((place) => safe(place.name)).join(" ← ");
      const routeSummary = !places.length
        ? '<div class="route-note">الموقعان ظاهران على الخريطة. حساب المسار التعليمي متاح داخل شبكة قنا فقط.</div>'
        :
        '<div class="route-head"><div><strong>أقصر مسار محسوب بـ Dijkstra</strong><small>' +
        safe(places[0].name) +
        " إلى " +
        safe(places[places.length - 1].name) +
        '</small></div><span class="route-distance">' +
        distanceKm +
        " كم</span></div>" +
        '<div class="route-stations"><b>محطات المسار:</b> ' +
        stations +
        "</div>";
      if (user?.demo && !window.GOOGLE_MAPS_API_KEY) {
        panel.innerHTML = routeSummary + demoRouteDiagram(route, origin, destination);
        return;
      }
      panel.innerHTML = routeSummary +
        '<div class="route-map" id="' +
        safe(mapId) +
        '" role="img" aria-label="خريطة أقصر طريق تعليمي في قنا"></div>' +
        '<div class="route-note">شبكة تعليمية مبسطة داخل قنا؛ المسافة تقريبية وليست توجيهًا ملاحيًا لحظيًا. إذا كان المدخل «قنا» فقط تُستخدم نقطة تمثيلية.</div>' +
        '<a class="route-google-link" href="' +
        safe(googleDirectionsUrl(route, origin, destination)) +
        '" target="_blank" rel="noopener noreferrer">افتح مواقع الاستلام والجمعية على Google Maps ↗</a>';
      const mapElement = byId(mapId);
      loadGoogleMaps()
        .then(() => {
          const map = new window.google.maps.Map(mapElement, {
            center: origin,
            zoom: 11,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: true,
          });
          const points = [
            origin,
            ...places.map((place) => ({ lat: place.lat, lng: place.lng })),
            destination,
          ];
          if (route.path.length) new window.google.maps.Polyline({
            path: points,
            geodesic: true,
            strokeColor: "#18845d",
            strokeOpacity: 0.95,
            strokeWeight: 5,
            map,
          });
          const bounds = new window.google.maps.LatLngBounds();
          places.forEach((place, index) => {
            const position = { lat: place.lat, lng: place.lng };
            bounds.extend(position);
            new window.google.maps.Marker({
              position,
              map,
              title: place.name,
              label: { text: String(index + 1), color: "#ffffff" },
            });
          });
          [
            { point: origin, title: "موقع استلام التبرع", label: "م" },
            { point: destination, title: "موقع الجمعية", label: "ج" },
          ].forEach(({ point, title, label }) => {
            bounds.extend(point);
            new window.google.maps.Marker({
              position: point,
              map,
              title,
              label: { text: label, color: "#ffffff" },
            });
          });
          map.fitBounds(bounds, 36);
        })
        .catch((error) => {
          console.warn("Google map unavailable:", error.message);
          if (user?.demo) {
            panel.innerHTML = routeSummary + demoRouteDiagram(route, origin, destination);
            return;
          }
          mapElement.classList.add("route-map-unavailable");
          mapElement.innerHTML =
            "<div><b>المسار حُسب بالخوارزمية</b><br>أضف المفتاح في <code>js/mapsConfig.js</code> وفعّل Maps JavaScript API.</div>";
        });
    });
  }

  function sortDonationsWithCpp(donations, sortMode) {
    if (!donations.length) return [];
    if (!sortingModule) {
      if (!sortingUnavailableNotified) {
        toast(
          "خوارزمية الترتيب C++ غير جاهزة. شغّل build-sorting-wasm.bat أولًا.",
        );
        sortingUnavailableNotified = true;
      }
      return donations;
    }

    const records = new Float64Array(donations.length * 4);
    const unitCodes = new Map();
    donations.forEach((donation, index) => {
      if (!unitCodes.has(donation.unit))
        unitCodes.set(donation.unit, unitCodes.size + 1);
      records[index * 4] = index;
      records[index * 4 + 1] = Number(donation.quantity) || 0;
      records[index * 4 + 2] = unitCodes.get(donation.unit);
      records[index * 4 + 3] = Date.parse(donation.expiry) || 0;
    });

    const pointer = sortingModule._malloc(records.byteLength);
    if (!pointer) throw new Error("Could not allocate WebAssembly memory.");
    try {
      const offset = pointer / Float64Array.BYTES_PER_ELEMENT;
      sortingModule.HEAPF64.set(records, offset);
      sortingModule._sortDonationsForWeb(
        pointer,
        donations.length,
        sortMode === "expiry" ? 0 : 1,
      );
      return Array.from({ length: donations.length }, (_, index) => {
        const originalIndex = sortingModule.HEAPF64[offset + index * 4];
        return donations[originalIndex];
      }).filter(Boolean);
    } finally {
      sortingModule._free(pointer);
    }
  }
  function findDonationByIdWithCpp(donations, targetId) {
    if (!binarySearchModule) {
      if (!binarySearchUnavailableNotified) {
        toast(
          "خوارزمية البحث الثنائي غير جاهزة. شغّل build-binary-search-wasm.bat أولًا.",
        );
        binarySearchUnavailableNotified = true;
      }
      return [];
    }

    const sorted = donations
      .map((donation) => ({ donation, id: publicDonationNumber(donation) }))
      .filter((item) => Number.isInteger(item.id) && item.id >= 0)
      .sort((first, second) => first.id - second.id);
    if (!sorted.length) return [];

    const ids = new Int32Array(sorted.map((item) => item.id));
    const pointer = binarySearchModule._malloc(ids.byteLength);
    if (!pointer) throw new Error("Could not allocate WebAssembly memory.");
    try {
      const offset = pointer / Int32Array.BYTES_PER_ELEMENT;
      binarySearchModule.HEAP32.set(ids, offset);
      const foundIndex = binarySearchModule._binarySearchDonationId(
        pointer,
        ids.length,
        targetId,
      );
      return foundIndex < 0 ? [] : [sorted[foundIndex].donation];
    } finally {
      binarySearchModule._free(pointer);
    }
  }
  const safe = (value) =>
    String(value == null ? "" : value).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const ar = (value) => String(value).replace(/[0-9]/g, (n) => "٠١٢٣٤٥٦٧٨٩"[n]);
  const westernDigits = (value) =>
    String(value).replace(/[٠-٩۰-۹]/g, (digit) =>
      String(digit.charCodeAt(0) - (digit >= "۰" ? 1776 : 1632)),
    );
  const publicDonationNumber = (donation) => {
    if (donation.public_id != null) return Number(donation.public_id);
    const match = String(donation.id || "").match(/(\d+)$/);
    return match ? Number(match[1]) : null;
  };
  const storage = {
    read() {
      try {
        const parsed = JSON.parse(sessionStorage.getItem(KEY));
        if (parsed && parsed.donations && parsed.requests && parsed.charities)
          return parsed;
      } catch (_) {}
      return JSON.parse(JSON.stringify(seed));
    },
    write() {
      try {
        sessionStorage.setItem(KEY, JSON.stringify(db));
      } catch (_) {
        toast("تعذر حفظ البيانات في هذا المتصفح.");
      }
    },
    clear() {
      try {
        sessionStorage.removeItem(KEY);
        sessionStorage.removeItem(KEY + ":session");
        // Remove demo data saved by older versions of the site.
        localStorage.removeItem(KEY);
        localStorage.removeItem(KEY + ":session");
      } catch (_) {}
    },
  };
  // A page reload starts a fresh demo. Role switches within the page retain it.
  storage.clear();
  let db = storage.read();
  let user = null;
  let page = "overview";
  let category = "الكل";
  let ordering = "expiry";
  let searchText = "";
  let recommendationState = { loading: false, result: null, error: "", need: null };
  let toastTimer;
  let donationNotice = null;
  let authRole = null;
  let authMode = "signin";
  const statusText = {
    available: "متاح",
    review: "بانتظار المراجعة",
    reserved: "تم الحجز",
    rejected: "مرفوض",
    declined: "مرفوض",
    waiting: "بانتظار تأكيد المطعم",
    confirmed: "تم تأكيد الاستلام",
    pickup: "جاري الاستلام",
    delivered: "تم التسليم",
  };
  const badge = (status) =>
    '<span class="badge ' +
    (status === "available" || status === "delivered"
      ? ""
      : status === "review" || status === "waiting"
        ? "pending"
        : status === "rejected"
          ? "danger"
          : "reserved") +
    '">' +
    safe(statusText[status] || status) +
    "</span>";
  function toast(message) {
    const el = byId("toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }
  function log(text, who) {
    db.log.unshift({ text, who, when: new Date().toISOString() });
    db.log = db.log.slice(0, 30);
  }
  function dateLabel(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "—";
    return new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    }).format(d);
  }
  function remaining(iso) {
    const delta = Math.max(0, new Date(iso).getTime() - Date.now());
    const hrs = Math.floor(delta / 3600000);
    const mins = Math.floor((delta % 3600000) / 60000);
    return hrs
      ? "ينتهي خلال " + ar(hrs) + " س"
      : "ينتهي خلال " + ar(mins) + " د";
  }
  function getDonation(id) {
    return db.donations.find((d) => d.id === id);
  }
  function roleIconSvg(role) {
    const icons = {
      restaurant:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 18h20l-2 7H8l-2-7Z"/><path d="M9 14c1-4 4-6 7-6s6 2 7 6"/><path d="M12 5v4M20 5v4"/></svg>',
      charity:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 25s-9-5.7-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.3-9 12-9 12Z"/><path d="M4 23h5l3-4 4 5 3-4h9"/></svg>',
      admin:
        '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="6" width="18" height="21" rx="3"/><path d="M12 13h8M12 18h8M12 23h5"/><path d="M12 6V4h8v2"/></svg>',
    };
    return icons[role] || icons.admin;
  }
  function donationIconSvg() {
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 34h40l-4 15H16l-4-15Z"/><path d="M18 30c2-10 8-16 14-16s12 6 14 16"/><path d="M26 10v7M38 10v7"/></svg>';
  }
  const SHOWCASE_FOODS = [
    { category: "وجبات جاهزة", title: "دجاج وأرز بالخضار", image: "meals.jpg", unit: "وجبة" },
    { category: "مخبوزات", title: "خبز طازج متنوع", image: "bakery.jpg", unit: "قطعة" },
    { category: "خضروات وفاكهة", title: "خضروات موسمية", image: "produce.jpg", unit: "كيلو" },
    { category: "معلبات ومواد جافة", title: "معلبات وبقوليات", image: "dry-goods.jpg", unit: "علبة" },
  ];
  function showcaseImage(category) {
    const food = SHOWCASE_FOODS.find((item) => item.category === category);
    return food ? "../image/zad-showcase/" + food.image : "";
  }
  function publicShowcase() {
    return '<section id="public-showcase" class="public-showcase" aria-labelledby="showcase-title">' +
      '<div class="showcase-heading"><div><h2 id="showcase-title">استكشف أنواع التبرعات</h2><p>أمثلة مصورة توضح ما يمكن للمطاعم مشاركته مع الجمعيات.</p></div><span class="showcase-label">عرض توضيحي</span></div>' +
      '<div class="showcase-filters" role="group" aria-label="تصفية الأمثلة"><button type="button" data-showcase-filter="all" aria-pressed="true">الكل</button>' +
      SHOWCASE_FOODS.map((food) => '<button type="button" data-showcase-filter="' + safe(food.category) + '" aria-pressed="false">' + safe(food.category) + '</button>').join("") + '</div>' +
      '<div class="showcase-grid">' + SHOWCASE_FOODS.map((food) =>
        '<article class="showcase-card" data-showcase-category="' + safe(food.category) + '"><div class="showcase-image"><img src="' + safe(showcaseImage(food.category)) + '" alt="' + safe(food.title) + '" loading="lazy"></div><div class="showcase-card-copy"><span>' + safe(food.category) + '</span><h3>' + safe(food.title) + '</h3><p>وحدة التبرع · ' + safe(food.unit) + '</p></div></article>'
      ).join("") + '</div></section>';
  }
  function welcome() {
    byId("welcome").classList.remove("hidden");
    byId("dashboard").classList.add("hidden");
    byId("welcome").innerHTML =
      '<div class="welcome-copy"><h1>ربط فائض الطعام من المطاعم بالجمعيات</h1><p>مكان واحد يجمع المطاعم والجمعيات — من أول تبرع، إلى لحظة وصول الوجبة.</p><figure class="welcome-photo"><div class="photo-frames" aria-hidden="true"><img src="../image/zad-showcase/bakery.jpg" alt="" width="1000" height="562"><img src="../image/zad-showcase/meals.jpg" alt="" width="1000" height="667"><img src="../image/zad-showcase/produce.jpg" alt="" width="960" height="643"></div><figcaption><span>أمثلة من المخبوزات والوجبات والخضروات</span><label class="photo-pause"><input type="checkbox"> إيقاف تبديل الصور</label></figcaption></figure><ol class="rescue-flow" aria-label="مراحل وصول التبرع"><li><span class="flow-node">١</span><span>تبرع المطعم</span></li><li><span class="flow-node">٢</span><span>مراجعة الإدارة</span></li><li><span class="flow-node">٣</span><span>استلام الجمعية</span></li></ol><div class="welcome-proof"><span class="proof-icon">♡</span><span><b>كل تبرع يحدث فرقًا</b><small>اختر مساحتك وابدأ المشاركة</small></span><span class="proof-arrow">←</span></div></div><div class="role-area"><div class="role-intro"><h2>كيف ستشارك اليوم؟</h2><p>اختر نوع حسابك لفتح المساحة المناسبة لك.</p></div><div class="role-grid"><button class="role-card" data-role="restaurant"><span class="role-icon restaurant-icon">' +
      roleIconSvg("restaurant") +
      '</span><span class="role-text"><b>أنا مطعم</b><small>أشارك الطعام الفائض بسهولة</small></span><span class="role-arrow">←</span></button><button class="role-card" data-role="charity"><span class="role-icon charity-icon">' +
      roleIconSvg("charity") +
      '</span><span class="role-text"><b>أنا جمعية</b><small>أجد تبرعات قريبة وأطلبها</small></span><span class="role-arrow">←</span></button><button class="role-card admin-role" data-role="admin"><span class="role-icon admin-icon">' +
      roleIconSvg("admin") +
      '</span><span class="role-text"><b>إدارة المنصة</b><small>أراجع الطلبات وأتابع الأثر</small></span><span class="role-arrow">←</span></button></div><div class="demo-caption"><span>✦</span> دخول تجريبي مباشر — بدون كلمة مرور</div></div>';
    const welcomeSection = byId("welcome");
    welcomeSection.querySelector(".welcome-copy").insertAdjacentHTML("beforeend", '<a class="showcase-link" href="#public-showcase">استكشف أمثلة التبرعات <span aria-hidden="true">←</span></a>');
    welcomeSection.insertAdjacentHTML("beforeend", publicShowcase());
    welcomeSection.querySelectorAll("[data-showcase-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.showcaseFilter;
        welcomeSection.querySelectorAll("[data-showcase-filter]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        welcomeSection.querySelectorAll("[data-showcase-category]").forEach((card) => {
          card.hidden = filter !== "all" && card.dataset.showcaseCategory !== filter;
        });
      });
    });
    welcomeSection
      .querySelectorAll("[data-role]")
      .forEach((button) =>
        button.addEventListener("click", () => enter(button.dataset.role)),
      );
  }
  function enter(role) {
    authRole = role;
    authMode = "signin";
    renderAuth();
  }
  function demoEnter(role) {
    // Always load the isolated demo state when entering a demo role.
    db = storage.read();
    const sample = ROLE[role].sample;
    const name = role === "admin" ? "مريم خالد" : sample;
    user = {
      role: role,
      id:
        role === "restaurant"
          ? "rest-demo"
          : role === "charity"
            ? "charity-demo"
            : "admin-demo",
      name: name,
      organization: sample,
      ...(role === "charity"
        ? {
            region: "قنا",
            address: "موقع تجريبي عند جامعة قنا",
            latitude: 26.1921,
            longitude: 32.7452,
            ...db.demoLocation,
          }
        : {}),
      demo: true,
    };
    page = "overview";
    category = "الكل";
    searchText = "";
    render();
  }
  function renderAuth() {
    const role = ROLE[authRole];
    const isAdmin = authRole === "admin";
    byId("welcome").classList.remove("hidden");
    byId("dashboard").classList.add("hidden");
    byId("welcome").innerHTML =
      '<div class="welcome-copy auth-intro"><h1>حسابات زاد</h1><p>سجّل الدخول لربط التبرعات والطلبات بحسابك وقاعدة البيانات.</p><div class="welcome-proof"><span class="proof-icon">♡</span><span><b>بياناتك تبقى في حسابك</b><small>صلاحيات منفصلة لكل دور</small></span><span class="proof-arrow">←</span></div></div>' +
      '<div class="role-area auth-panel"><button class="auth-back" type="button" data-back>← العودة لاختيار الدور</button><div class="auth-role"><span class="role-icon ' +
      (authRole === "restaurant"
        ? "restaurant-icon"
        : authRole === "charity"
          ? "charity-icon"
          : "admin-icon") +
      '">' +
      roleIconSvg(authRole) +
      "</span><span><h2>" +
      role.title +
      "</h2><p>" +
      (authMode === "signup" ? "إنشاء حساب جديد" : "الدخول إلى حسابك") +
      '</p></span></div><div class="auth-tabs"><button type="button" data-auth-mode="signin" class="' +
      (authMode === "signin" ? "active" : "") +
      '">تسجيل الدخول</button>' +
      (isAdmin
        ? ""
        : '<button type="button" data-auth-mode="signup" class="' +
          (authMode === "signup" ? "active" : "") +
          '">إنشاء حساب</button>') +
      '</div><form id="auth-form" class="auth-form"><label>البريد الإلكتروني<input name="email" type="email" autocomplete="email" required placeholder="name@example.com"></label><label>كلمة المرور<input name="password" type="password" autocomplete="' +
      (authMode === "signup" ? "new-password" : "current-password") +
      '" minlength="8" required placeholder="٨ أحرف على الأقل"></label>' +
      (authMode === "signup" && !isAdmin
        ? '<label>اسم المطعم أو الجمعية<input name="organization" required maxlength="100" placeholder="الاسم الذي سيظهر للمستخدمين"></label><label>المنطقة<input name="region" maxlength="100" placeholder="قنا، مصر"></label>' +
          (authRole === "charity"
            ? '<label>عنوان الجمعية<input name="address" required maxlength="160" placeholder="الشارع والمنطقة، قنا"></label><div class="location-capture"><strong>حدد موقع الجمعية</strong><p>اختر نقطة من شبكة قنا لتملأ الإحداثيات تلقائيًا، أو استخدم موقع الجهاز.</p>' +
              qenaLocationSelect("latitude", "longitude") +
              '<div class="location-grid"><label>خط العرض<input name="latitude" type="number" step="any" min="-90" max="90" required placeholder="26.17"></label><label>خط الطول<input name="longitude" type="number" step="any" min="-180" max="180" required placeholder="32.72722"></label></div><button class="btn btn-quiet btn-sm" type="button" data-geolocate data-lat-field="latitude" data-lng-field="longitude">استخدم موقعي الحالي</button></div>'
            : "")
        : "") +
      '<button class="btn btn-primary auth-submit" type="submit">' +
      (authMode === "signup" ? "إنشاء الحساب" : "تسجيل الدخول") +
      '</button></form><p class="auth-note">' +
      (isAdmin
        ? "حساب الإدارة يُنشأ ويُفعّل بواسطة مسؤول قاعدة البيانات."
        : "تفعيل الحساب تلقائيًا مفعّل حاليًا؛ أدخل البريد وكلمة المرور نفسيهما عند تسجيل الدخول.") +
      '</p><button type="button" class="demo-link" data-demo="' +
      authRole +
      '">متابعة بنسخة تجريبية محلية</button></div>';
    byId("welcome")
      .querySelector("[data-back]")
      .addEventListener("click", welcome);
    byId("welcome")
      .querySelectorAll("[data-auth-mode]")
      .forEach((button) =>
        button.addEventListener("click", () => {
          authMode = button.dataset.authMode;
          renderAuth();
        }),
      );
    byId("welcome")
      .querySelector("[data-demo]")
      .addEventListener("click", () => demoEnter(authRole));
    const authForm = byId("auth-form");
    bindQenaLocationSelects(authForm);
    authForm.addEventListener("submit", submitAuth);
    authForm
      .querySelectorAll("[data-geolocate]")
      .forEach((button) =>
        button.addEventListener("click", () =>
          captureCurrentLocation(
            authForm,
            button.dataset.latField,
            button.dataset.lngField,
          ),
        ),
      );
  }
  async function submitAuth(event) {
    event.preventDefault();
    if (!supabaseClient)
      return toast("تعذر تحميل اتصال قاعدة البيانات. أعد تحميل الصفحة.");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim().toLowerCase();
    const password = String(form.get("password"));
    let result;
    if (authMode === "signup") {
      const organization = String(form.get("organization") || "").trim();
      result = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            role: authRole,
            organization_name: organization,
            region: String(form.get("region") || "").trim(),
          },
        },
      });
      if (result.error) return toast(authMessage(result.error));
      if (!result.data.session)
        return toast(
          "تم إنشاء الحساب، لكن لم تبدأ جلسة الدخول. جرّب تسجيل الدخول الآن أو راجع مسؤول قاعدة البيانات.",
        );
      const { data, error } = await supabaseClient
        .from("profiles")
        .select("*")
        .eq("id", result.data.user.id)
        .single();
      if (error)
        return toast("تعذر إنشاء ملف الحساب تلقائيًا: " + authMessage(error));
      if (authRole === "charity") {
        const { data: updatedProfile, error: locationError } =
          await supabaseClient
            .from("profiles")
            .update({
              address: String(form.get("address") || "").trim(),
              latitude: Number(form.get("latitude")),
              longitude: Number(form.get("longitude")),
            })
            .eq("id", data.id)
            .select("*")
            .single();
        if (locationError)
          return toast(
            "تم إنشاء الحساب لكن تعذر حفظ موقع الجمعية: " +
              authMessage(locationError),
          );
        return activateProfile(updatedProfile);
      }
      return activateProfile(data);
    }
    result = await supabaseClient.auth.signInWithPassword({ email, password });
    if (result.error) return toast(authMessage(result.error));
    const { data: profile, error } = await supabaseClient
      .from("profiles")
      .select("*")
      .eq("id", result.data.user.id)
      .single();
    if (error || !profile) {
      await supabaseClient.auth.signOut();
      return toast("لا يوجد ملف مستخدم مفعّل لهذا الحساب.");
    }
    if (profile.role !== authRole) {
      await supabaseClient.auth.signOut();
      return toast("هذا الحساب مسجّل بدور مختلف. اختر الدور الصحيح.");
    }
    activateProfile(profile);
  }
  function authMessage(error) {
    const message = String(error?.message || "").toLowerCase();
    if (
      error.code === "23505" ||
      message.includes("user already registered") ||
      message.includes("already registered")
    )
      return "هذا البريد مسجل بالفعل. اختر تسجيل الدخول واستخدم كلمة المرور التي أنشأت بها الحساب.";
    if (error.code === "23514") return "نوع الحساب غير مسموح.";
    if (message.includes("invalid login credentials"))
      return "البريد أو كلمة المرور غير صحيحين. راجع البريد، وتأكد من كلمة المرور التي استخدمتها عند إنشاء الحساب.";
    if (message.includes("email not confirmed"))
      return "هذا الحساب لم يُفعّل بعد. تواصل مع مسؤول المشروع ليفعّله من لوحة Supabase.";
    if (message.includes("invalid email"))
      return "صيغة البريد الإلكتروني غير صحيحة. راجع البريد وحاول مرة أخرى.";
    if (message.includes("permission denied") && message.includes("profiles"))
      return "لم تُضبط صلاحية حفظ موقع الجمعية في Supabase بعد. افتح SQL Editor وشغّل مرة واحدة ملف database/location_fields.sql الموجود في المشروع.";
    if (message.includes("permission denied") && message.includes("donations"))
      return "لم تُضبط صلاحية تصحيح موقع التبرع في Supabase بعد. افتح SQL Editor وشغّل مرة واحدة ملف database/location_fields.sql الموجود في المشروع.";
    return error.message || "تعذر إكمال العملية. حاول مرة أخرى.";
  }
  async function activateProfile(profile) {
    user = {
      id: profile.id,
      role: profile.role,
      name: profile.name,
      organization: profile.organization_name,
      region: profile.region,
      address: profile.address || "",
      latitude: profile.latitude,
      longitude: profile.longitude,
      demo: false,
    };
    localStorage.removeItem(KEY + ":session");
    page = "overview";
    category = "الكل";
    searchText = "";
    db = { donations: [], charities: [], requests: [], log: [] };
    await loadRemoteData();
    render();
  }
  async function loadRemoteData() {
    const [donationsResult, requestsResult] = await Promise.all([
      supabaseClient
        .from("donations")
        .select("*")
        .order("created_at", { ascending: false }),
      supabaseClient
        .from("requests")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);
    if (donationsResult.error || requestsResult.error) {
      toast(authMessage(donationsResult.error || requestsResult.error));
      return false;
    }
    db.donations = donationsResult.data.map((d) => ({
      ...d,
      restaurantId: d.restaurant_user_id,
      restaurant: d.restaurant_name,
      expiry: d.expires_at,
      pickupLatitude: d.pickup_latitude,
      pickupLongitude: d.pickup_longitude,
    }));
    await Promise.all(db.donations.filter((d) => d.photo_path).map(async (d) => {
      const { data, error } = await supabaseClient.storage
        .from("donation-images")
        .createSignedUrl(d.photo_path, 3600);
      d.photoUrl = error ? "" : data.signedUrl;
    }));
    db.requests = requestsResult.data.map((r) => ({
      ...r,
      donationId: r.donation_id,
      charityId: r.charity_user_id,
      restaurantId: r.restaurant_user_id,
      charity: r.charity_name,
      restaurant: r.restaurant_name,
      created: r.created_at,
    }));
    db.donations.forEach((donation) => {
      const request = db.requests.find(
        (row) =>
          row.donationId === donation.id &&
          ["waiting", "confirmed", "pickup", "delivered"].includes(row.status),
      );
      if (request && request.status !== "declined")
        donation.status =
          request.status === "delivered" ? "delivered" : "reserved";
    });
    if (user.role === "admin") {
      const { data: profiles, error } = await supabaseClient
        .from("profiles")
        .select(
          "id,role,organization_name,region,address,latitude,longitude,verified",
        )
        .eq("role", "charity");
      if (!error)
        db.charities = profiles.map((p) => ({
          id: p.id,
          name: p.organization_name,
          region: p.region,
          address: p.address,
          latitude: p.latitude,
          longitude: p.longitude,
          verified: p.verified,
          requests: db.requests.filter((r) => r.charityId === p.id).length,
        }));
    } else if (user.role === "charity") {
      db.charities = [
        {
          id: user.id,
          name: user.organization,
          region: user.region,
          address: user.address,
          latitude: user.latitude,
          longitude: user.longitude,
          verified: true,
          requests: db.requests.length,
        },
      ];
    }
    // Activity is derived from persisted creation records; demo actions still use the local log.
    db.log = [
      ...db.donations.map((d) => ({
        text: "أُضيف تبرع: " + d.title,
        who: d.restaurant || "مطعم مشارك",
        when: d.created_at || new Date().toISOString(),
      })),
      ...db.requests.map((r) => ({
        text: "سُجل طلب استلام للتبرع " + r.donationId,
        who: r.charity || "جمعية مشاركة",
        when: r.created || new Date().toISOString(),
      })),
    ].sort((a, b) => new Date(b.when) - new Date(a.when));
    return true;
  }
  async function exit() {
    if (user && !user.demo && supabaseClient)
      await supabaseClient.auth.signOut();
    user = null;
    localStorage.removeItem(KEY + ":session");
    welcome();
  }
  function navigationIcon(pageName) {
    const paths = {
      overview: '<path d="M3 11 12 4l9 7v9H3z"/><path d="M9 20v-7h6v7"/>',
      donations: '<path d="M3 12h18l-2 7H5zM6 9c1-3 3-5 6-5s5 2 6 5"/>',
      browse: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
      requests: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"/>',
      tracking: '<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h5a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h8"/>',
      review: '<path d="M6 3h12v18H6zM9 12l2 2 4-5"/>',
      charities: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"/>',
      activity: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
      (paths[pageName] || '<circle cx="12" cy="12" r="8"/>') + '</svg>';
  }
  function navLink(item) {
    return (
      '<button class="nav-link ' +
      (page === item[0] ? "active" : "") +
      '" data-page="' +
      item[0] +
      '" aria-current="' +
      (page === item[0] ? "page" : "false") +
      '"><span class="nav-icon">' +
      navigationIcon(item[0]) +
      "</span>" +
      item[2] +
      "</button>"
    );
  }
  function shell(body) {
    const r = ROLE[user.role];
    return (
      '<aside class="sidebar"><div class="sidebar-brand"><span class="brand-mark"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 29h8c5 0 6-8 11-8h5"/><circle cx="8" cy="29" r="2.5"/><circle cx="18" cy="21" r="2.5"/><circle cx="32" cy="21" r="2.5"/><path d="M23 12c4-5 9-5 12-5-1 5-4 9-9 9"/></svg></span><span><b>زاد</b><small>لإنقاذ الطعام</small></span></div><div class="profile-mini"><span class="profile-avatar">' +
      safe(user.organization.slice(0, 1)) +
      "</span><span><b>" +
      safe(user.organization) +
      "</b><small>" +
      r.title +
      " · " +
      (user.demo ? "حساب تجريبي" : "حساب متصل") +
      '</small></span></div><div class="nav-caption">مساحة ' +
      r.title +
      '</div><nav class="side-nav">' +
      r.nav.map(navLink).join("") +
      '</nav><div class="nav-spacer"></div>' +
      (user.demo
        ? '<div class="demo-box"><b>وضع تجريبي</b><p>تستمر التغييرات عند تبديل الأدوار في هذا التبويب. تنتهي عند إنهاء التجربة أو إغلاق التبويب.</p></div>'
        : '<div class="demo-box live-box"><b>قاعدة البيانات متصلة</b><p>المعروض مرتبط بحسابك على Supabase.</p></div>') +
      '<button class="switch-role" data-exit>' + (user.demo ? '↩ تغيير الدور' : '↩ تغيير الدور / خروج') + '</button></aside><section class="dashboard-main"><header class="dash-top"><div class="crumb">زاد <span>/</span> <b>' +
      safe(r.title) +
      " · " +
      safe(pageTitle(page)) +
      '</b></div><div class="dash-actions"><span class="today">' +
      new Intl.DateTimeFormat("ar-EG", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }).format(new Date()) +
      "</span>" +
      (user.demo ? '<button class="btn btn-quiet btn-sm" data-reset>إنهاء جلسة التجربة</button>' : "") +
      (user.role === "restaurant"
        ? '<button class="btn btn-primary" data-add>＋ تبرع جديد</button>'
        : "") +
      '</div></header><div class="page-content">' +
      body +
      "</div></section>"
    );
  }
  function pageTitle(p) {
    const list = ROLE[user.role].nav.find((n) => n[0] === p);
    return list ? list[2] : "نظرة عامة";
  }
  function heading(eyebrow, title, desc, action) {
    return (
      '<div class="page-heading"><div><span class="eyebrow">' +
      safe(eyebrow) +
      "</span><h1>" +
      title +
      "</h1><p>" +
      desc +
      "</p></div>" +
      (action || "") +
      "</div>"
    );
  }
  function stat(label, value, unit, icon, tone, foot) {
    return (
      '<article class="stat-card"><div class="stat-head"><span>' +
      label +
      '</span><span class="stat-icon ' +
      tone +
      '">' +
      icon +
      '</span></div><div class="stat-value">' +
      ar(value) +
      " <small>" +
      unit +
      '</small></div><div class="stat-foot">' +
      foot +
      "</div></article>"
    );
  }
  function stats(items) {
    return '<div class="stats-grid">' + items.join("") + "</div>";
  }
  function foodCover(d) {
    const photo = d.photoUrl || showcaseImage(d.category);
    return '<div class="food-cover ' + safe(d.tone) + '">' +
      (photo
        ? '<img class="food-photo" src="' + safe(photo) + '" alt="' + safe(d.photoUrl ? "صورة " + d.title : "صورة توضيحية لفئة " + d.category) + '" loading="lazy">'
        : '<span class="food-emoji">' + donationIconSvg() + '</span>') +
      '<span class="food-tag">' + safe(d.category) + (d.photoUrl ? "" : " · صورة توضيحية") + '</span></div>';
  }
  function foodCard(d, withButton) {
    const requested = db.requests.some(
      (r) =>
        r.donationId === d.id &&
        r.charityId === user.id &&
        r.status !== "cancelled",
    );
    const button = withButton
      ? user.role === "charity"
        ? requested
          ? '<button class="btn btn-quiet btn-sm" disabled>تم إرسال الطلب</button>'
          : d.status === "available"
            ? '<button class="btn btn-primary btn-sm" data-request="' +
              safe(d.id) +
              '">طلب الاستلام</button>'
            : '<button class="btn btn-quiet btn-sm" disabled>' +
              (d.status === "reserved"
                ? "تم طلبها بالفعل"
                : "غير متاحة للاستلام") +
              "</button>"
        : '<button class="btn btn-quiet btn-sm" data-details="' +
          safe(d.id) +
          '">التفاصيل ←</button>'
      : "";
    return (
      '<article class="food-card">' +
      foodCover(d) +
      '<div class="food-content">' +
      badge(d.status) +
      "<h3>" +
      safe(d.title) +
      '</h3><div class="food-restaurant">' +
      safe(d.restaurant) +
      " · " +
      safe(d.region) +
      "</div>" +
      (publicDonationNumber(d) != null
        ? '<div class="public-id">رقم التبرع: ' +
          ar(publicDonationNumber(d)) +
          "</div>"
        : "") +
      '<div class="food-meta"><span>الكمية <b>' +
      ar(d.quantity) +
      " " +
      safe(d.unit) +
      "</b></span><span>" +
      remaining(d.expiry) +
      '</span></div><div class="food-footer"><span class="expiry">⌖ ' +
      safe(d.pickup) +
      "</span>" +
      button +
      "</div></div></article>"
    );
  }
  function foodGrid(items, withButton) {
    return (
      '<div class="food-grid">' +
      (items.length
        ? items.map((d) => foodCard(d, withButton)).join("")
        : '<div class="empty-state">لا توجد نتائج هنا حاليًا. جرّب تعديل البحث أو الفلتر.</div>') +
      "</div>"
    );
  }
  function restaurantHome() {
    const mine = db.donations.filter((d) => d.restaurantId === user.id);
    const waiting = db.requests.filter(
      (r) => r.restaurantId === user.id && r.status === "waiting",
    );
    const active = mine.filter((d) => d.status === "available").length;
    return (
      heading(
        "مساحة المطعم",
        "أهلًا بك، " + safe(user.organization),
        "تابع تبرعاتك وطلبات الاستلام من مكان واحد.",
      ) +
      stats([
        stat(
          "تبرعاتي المنشورة",
          mine.length,
          "تبرع",
          "▧",
          "green",
          "إجمالي التبرعات المسجلة",
        ),
        stat(
          "متاحة للجمعيات",
          active,
          "تبرع",
          "✳",
          "amber",
          "بانتظار طلب الاستلام",
        ),
        stat(
          "طلبات جديدة",
          waiting.length,
          "طلب",
          "↗",
          "lilac",
          "تحتاج إلى تأكيدك",
        ),
        stat(
          "وجبات تم إنقاذها",
          db.requests.filter(
            (r) => r.restaurantId === user.id && r.status === "delivered",
          ).length * 32,
          "وجبة",
          "♡",
          "blue",
          "بمساعدة الجمعيات الشريكة",
        ),
      ]) +
      '<div class="section-title"><div><h2>طلبات استلام تحتاج ردّك</h2><p>قبول الطلب يحجز التبرع للجمعية</p></div><button class="btn btn-quiet btn-sm" data-page="requests">عرض الطلبات</button></div>' +
      requestTable(waiting, "restaurant") +
      '<div class="section-title"><div><h2>أحدث تبرعاتك</h2><p>آخر ما شاركته مع المجتمع</p></div><button class="btn btn-quiet btn-sm" data-page="donations">كل التبرعات</button></div>' +
      foodGrid(mine.slice(0, 3), false)
    );
  }
  function restaurantDonations() {
    const mine = db.donations.filter((d) => d.restaurantId === user.id);
    const needsLocation = mine.filter(
      (d) => nearestQenaNode(d.pickupLatitude, d.pickupLongitude) === null,
    );
    const locationEditor = needsLocation.length
      ? '<section class="location-fix-list"><h3>تصحيح مواقع التبرعات</h3><p>اختر نقطة داخل شبكة قنا للتبرع الذي لا يظهر مساره أو تقع إحداثياته خارج قنا.</p>' +
        needsLocation
          .map(
            (d) =>
              '<form class="location-capture" data-donation-location-form data-donation-id="' +
              safe(d.id) +
              '"><strong>' +
              safe(d.title) +
              " · " +
              safe(d.id) +
              "</strong>" +
              qenaLocationSelect("pickup_latitude", "pickup_longitude") +
              '<input type="hidden" name="pickup_latitude" value="' +
              safe(d.pickupLatitude == null ? "" : d.pickupLatitude) +
              '"><input type="hidden" name="pickup_longitude" value="' +
              safe(d.pickupLongitude == null ? "" : d.pickupLongitude) +
              '"><button class="btn btn-primary btn-sm" type="submit">حفظ موقع الاستلام</button></form>',
          )
          .join("") +
        "</section>"
      : "";
    return (
      heading(
        "إدارة الفائض",
        "تبرعاتي",
        "أضف فائض الطعام وتابع حالته حتى الاستلام.",
        '<button class="btn btn-primary" data-add>＋ أضف تبرعًا</button>',
      ) +
      (donationNotice && donationNotice.restaurantId === user.id
        ? '<div class="notice donation-success" role="status"><strong>✓ تم إرسال التبرع بنجاح</strong><br>طلبك للتبرع بـ <b>' +
          safe(donationNotice.title) +
          "</b> الآن تحت المراجعة لدى الإدارة. رقم التتبع: <b>" +
          safe(donationNotice.id) +
          '</b>. سيظهر للجمعيات بعد موافقة الإدارة.<button class="notice-dismiss" data-dismiss-donation-notice aria-label="إخفاء">×</button></div>'
        : "") +
      '<div class="notice"><strong>كيف تعمل؟</strong> أرسل التبرع للمراجعة، وبعد موافقة الإدارة سيظهر للجمعيات القريبة.</div>' +
      locationEditor +
      foodGrid(mine, false)
    );
  }
  function restaurantRequests() {
    const mine = db.requests.filter((r) => r.restaurantId === user.id);
    return (
      heading(
        "تنسيق الاستلام",
        "طلبات الجمعيات",
        "راجع طلبات الاستلام وحدّث حالة التوصيل.",
      ) + requestTable(mine, "restaurant")
    );
  }
  function charityHome() {
    const available = db.donations.filter((d) => d.status === "available");
    const mine = db.requests.filter((r) => r.charityId === user.id);
    return (
      heading(
        "مساحة الجمعية",
        "أهلًا بك، " + safe(user.organization),
        "تبرعات قريبة تنتظر من يصل بها للمستفيدين.",
      ) +
      stats([
        stat(
          "تبرعات متاحة",
          available.length,
          "تبرع",
          "▧",
          "green",
          "يمكنك طلب استلامها الآن",
        ),
        stat(
          "طلباتي",
          mine.length,
          "طلب",
          "↗",
          "lilac",
          "طلبات أرسلتها للمطاعم",
        ),
        stat(
          "بانتظار التأكيد",
          mine.filter((r) => r.status === "waiting").length,
          "طلب",
          "◷",
          "amber",
          "المطعم يراجع الطلب",
        ),
        stat(
          "تم استلامها",
          mine.filter((r) => r.status === "delivered").length,
          "تبرع",
          "✓",
          "blue",
          "وجبات وصلت لمستحقيها",
        ),
      ]) +
      '<div class="notice"><strong>معلومة:</strong> التبرعات مرتبة حسب وقت الانتهاء؛ اطلب ما تستطيع استلامه خلال الفترة المحددة.</div><div class="section-title"><div><h2>فرص قريبة منك</h2><p>اختيار سريع من التبرعات المتاحة</p></div><button class="btn btn-quiet btn-sm" data-page="browse">استكشف الكل ←</button></div>' +
      foodGrid(available.slice(0, 3), true)
    );
  }
  // Keep the request form's vocabulary aligned with the restaurant donation
  // form. Availability still comes only from Supabase when the agent runs.
  const RECOMMENDATION_CATEGORIES = [
    "وجبات جاهزة",
    "مخبوزات",
    "خضروات وفاكهة",
    "معلبات ومواد جافة",
  ];
  const RECOMMENDATION_UNITS = [
    "وجبة",
    "صندوق",
    "كيلو",
    "قطعة",
    "علبة",
    "عبوة",
  ];

  // Used only to explain the current live inventory, never to hide choices.
  function recommendationDonationPairs() {
    const pairs = new Map();
    if (!user || user.demo) return pairs;
    const now = Date.now();
    db.donations.forEach((donation) => {
      const category = String(donation.category || "").trim();
      const unit = String(donation.unit || "").trim();
      const expiry = new Date(donation.expires_at || donation.expiry).getTime();
      if (
        donation.status !== "available" ||
        !category ||
        !unit ||
        !Number.isFinite(expiry) ||
        expiry <= now ||
        !Number.isFinite(Number(donation.quantity)) ||
        Number(donation.quantity) <= 0
      )
        return;
      if (!pairs.has(category)) pairs.set(category, new Set());
      pairs.get(category).add(unit);
    });
    return pairs;
  }

  function recommendationPanel() {
    const state = recommendationState;
    const pairs = recommendationDonationPairs();
    const categories = RECOMMENDATION_CATEGORIES;
    const selectedCategory = categories.includes(state.need?.category)
      ? state.need.category
      : categories[0] || "";
    const units = RECOMMENDATION_UNITS;
    const selectedUnit = units.includes(state.need?.unit)
      ? state.need.unit
      : units[0] || "";
    const categoryOptions = categories.length
      ? categories
          .map(
            (value) =>
              '<option value="' +
              safe(value) +
              '"' +
              (value === selectedCategory ? " selected" : "") +
              ">" +
              safe(value) +
              "</option>",
          )
          .join("")
      : '<option value="">لا توجد تبرعات متاحة الآن</option>';
    const unitOptions = units.length
      ? units
          .map(
            (value) =>
              '<option value="' +
              safe(value) +
              '"' +
              (value === selectedUnit ? " selected" : "") +
              ">" +
              safe(value) +
              "</option>",
          )
          .join("")
      : '<option value="">لا توجد وحدات متاحة</option>';
    const availablePairCount = pairs.get(selectedCategory)?.size || 0;
    const pairHint =
      '<p class="ai-message" role="note">تظهر هنا كل أنواع الطعام ووحدات القياس المعتمدة. التوصيات نفسها تُحسب من التبرعات المتاحة المطابقة في قاعدة البيانات.' +
      (availablePairCount
        ? " توجد " + ar(availablePairCount) + " وحدة متاحة لهذا النوع حاليًا."
        : " لا توجد تبرعات متاحة بهذا النوع حاليًا؛ يمكنك اختيار النوع وسيخبرك المساعد إن لم يجد تطابقًا.") +
      "</p>";
    const content = state.loading
      ? '<p class="ai-message" role="status">يحدّث الوكيل التبرعات ثم يفحصها ويرتب المناسب منها…</p>'
      : state.error
        ? '<p class="ai-message ai-error" role="alert">' + safe(state.error) + '</p>'
        : state.result
          ? agentSummary(state.result) +
            (state.result.recommendations || []).map((item) =>
              '<article class="ai-result"><div class="ai-result-head"><div><small>التوصية ' + ar(item.rank) + '</small><h3>' + safe(item.title) + '</h3></div><span class="ai-score">' + ar(item.score) + ' / 100</span></div><p class="ai-result-meta">معرّف التبرع: ' + (item.public_id == null ? 'غير متاح' : ar(item.public_id)) + ' · الكمية: ' + ar(item.quantity) + ' ' + safe(item.unit) + ' · ' + safe(remaining(item.expires_at)) + '</p><div class="ai-distance">مسافة المسار: <strong>' + (item.distance_km == null ? 'غير متاحة' : ar(Number(item.distance_km).toFixed(1)) + ' كم') + '</strong></div><ul>' + (item.reasons || []).concat(item.route_note ? [item.route_note] : []).map((reason) => '<li>' + safe(reason) + '</li>').join('') + '</ul><button class="btn btn-primary btn-sm" type="button" data-agent-request="' + safe(item.donation_id) + '">اطلب استلام هذا التبرع</button><small class="ai-disclaimer">الوكيل يرتب الخيارات فقط. لن يُرسل طلب إلا بعد تأكيدك.</small></article>'
            ).join("")
          : user.demo
            ? '<p class="ai-message">مساعد التوصية يقرأ التبرعات الحقيقية من Supabase. سجّل الدخول بحساب الجمعية لاستخدامه؛ بيانات الدخول التجريبي المحلية ليست مصدرًا للتوصية.</p>'
            : !Object.keys(db.donations || {}).length
              ? '<p class="ai-message">لا توجد تبرعات مقروءة من Supabase حالتها متاحة وموعدها لم ينتهِ. إذا كانت الإدارة ترى تبرعات، فتحققوا من سياسات RLS التي تسمح للجمعيات بقراءة المتاح منها.</p>'
              : '<p class="ai-message">اختر نوع الطعام ووحدة القياس المطلوبة. سيحدّث المساعد التبرعات من قاعدة Supabase عند الطلب.</p>';
    const noDatabaseOptions = user.demo;
    return (
      '<section class="ai-recommendations" aria-labelledby="ai-recommendations-title"><div class="ai-heading"><span>✦ وكيل التوصية الذكي</span><h2 id="ai-recommendations-title">ما الطعام الذي تحتاجه الجمعية؟</h2><p>يحدّد الوكيل هدفه من احتياجك، ثم يفحص التبرعات المتاحة ويرتبها ببحث Greedy Best-First Search. تأتي البيانات من Supabase، وتُحسب مسافة الطريق بخوارزمية Dijkstra الحالية عند توفر المواقع.</p></div><form id="recommendation-form" class="ai-form"><label>نوع الطعام<select name="category" required ' +
      (noDatabaseOptions ? "disabled" : "") +
      ">" +
      categoryOptions +
      '</select></label><label>الكمية المطلوبة<input name="quantity" type="number" min="0.1" step="any" value="10" required></label><label>وحدة القياس<select name="unit" required ' +
      (noDatabaseOptions ? "disabled" : "") +
      ">" +
      unitOptions +
      '</select></label><label>أولوية الاحتياج<select name="priority"><option value="1">1 - عادية</option><option value="2">2</option><option value="3" selected>3 - متوسطة</option><option value="4">4</option><option value="5">5 - عاجلة</option></select></label><button class="btn btn-primary ai-submit" type="submit" ' +
      (state.loading || noDatabaseOptions ? "disabled" : "") +
      ">" +
      (state.loading ? "جارٍ الحساب…" : "اعرض التوصيات") +
      '</button></form>' + pairHint + '<div class="ai-output">' +
      content +
      "</div></section>"
    );
  }
  function agentSummary(result) {
    const rejected = result.rejected_donations || [];
    return (
      '<div class="ai-message ai-agent" role="status"><p><strong>هدف الوكيل:</strong> ' +
      safe(result.goal?.description || "") +
      '</p><p><strong>الإجراء المختار:</strong> ' +
      safe(agentActionText[result.selected_action] || result.selected_action || "") +
      " — " + safe(result.message || "") + "</p>" +
      (rejected.length
        ? '<details><summary>تبرعات استُبعدت (' + ar(rejected.length) + ")</summary><ul>" +
          rejected.slice(0, 10).map((item) =>
            "<li>" + safe(item.title || item.donation_id) + ": " + safe(item.reason) + "</li>",
          ).join("") + "</ul></details>"
        : "") +
      '<small class="ai-disclaimer">' + safe(result.route_disclaimer || "") + "</small></div>"
    );
  }
  const AGENT_URL = "https://zad-food-rescue-api.vercel.app/agent/run";
  const agentActionText = {
    present_recommendations: "عرض التوصيات",
    ask_user_for_confirmation: "طلب تأكيد الجمعية",
    ask_for_more_information: "طلب معلومات إضافية",
    no_feasible_donations: "لا توجد تبرعات مناسبة",
  };
  async function buildAgentPercept(need, selectedDonationId) {
    await shortestPathModuleReady;
    const charityNode = qenaNodeForLocation(
      user.latitude,
      user.longitude,
      user.address,
      user.region,
    );
    const charityHasSavedLocation = charityNode !== null;
    const donations = db.donations
      .filter((donation) => donation.status === "available")
      .map((donation) => {
        const pickupNode = qenaNodeForLocation(
          donation.pickupLatitude,
          donation.pickupLongitude,
          donation.address,
          donation.region,
        );
        const route =
          pickupNode === null || charityNode === null
            ? null
            : findShortestRoute(pickupNode, charityNode);
        return {
          id: String(donation.id),
          public_id:
            donation.public_id == null ? null : Number(donation.public_id),
          title: String(donation.title || "تبرع غذائي"),
          category: String(donation.category || ""),
          quantity: Number(donation.quantity),
          unit: String(donation.unit || ""),
          expires_at: donation.expires_at || donation.expiry,
          status: "available",
          distance_km: route ? route.distance / 1000 : null,
          pickup_latitude: donation.pickupLatitude ?? null,
          pickup_longitude: donation.pickupLongitude ?? null,
        };
      });
    const percept = {
      charity: {
        id: String(user.id),
        name: user.organization || "",
        address: user.address || "",
        latitude: user.latitude ?? null,
        longitude: user.longitude ?? null,
        has_saved_location: charityHasSavedLocation,
      },
      need,
      donations,
      limit: 5,
      timestamp: new Date().toISOString(),
      source: "supabase",
    };
    if (selectedDonationId)
      percept.selected_donation_id = String(selectedDonationId);
    return percept;
  }
  async function callAgent(percept) {
    const response = await fetch(AGENT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(percept),
    });
    const result = await response.json();
    if (!response.ok)
      throw new Error(result.detail?.[0]?.msg || "تعذر تشغيل الوكيل.");
    return result;
  }
  function agentErrorMessage(error) {
    return error instanceof TypeError
      ? "تعذر الاتصال بخدمة Python. تأكد أن الخادم يعمل على المنفذ 8000."
      : error.message || "حدث خطأ أثناء تشغيل الوكيل.";
  }
  async function refreshForAgent() {
    if (!user || user.demo || !supabaseClient)
      throw new Error("سجّل الدخول بحساب جمعية حقيقي حتى يقرأ الوكيل التبرعات من Supabase.");
    if (!(await loadRemoteData()))
      throw new Error("تعذر تحديث بيانات Supabase؛ لم نشغّل الوكيل على بيانات قديمة.");
  }
  async function requestRecommendations(need) {
    recommendationState = { loading: true, result: null, error: "", need };
    render();
    try {
      await refreshForAgent();
      const result = await callAgent(await buildAgentPercept(need));
      recommendationState = { loading: false, result, error: "", need };
    } catch (error) {
      recommendationState = {
        loading: false,
        result: null,
        need,
        error: error instanceof TypeError
          ? "تعذر الاتصال بخدمة Python. تأكد أن نافذة الترمينال التي تشغل الخدمة ما زالت مفتوحة على المنفذ 8000."
          : error.message || "حدث خطأ أثناء حساب التوصيات.",
      };
    }
    render();
  }
  async function confirmAgentRequest(id) {
    const need = recommendationState.need;
    if (!need) return;
    try {
      await refreshForAgent();
      const result = await callAgent(await buildAgentPercept(need, id));
      if (result.selected_action !== "ask_user_for_confirmation") {
        recommendationState = { loading: false, result, error: "", need };
        render();
        return toast("لم يعد هذا التبرع متاحًا أو مناسبًا. حدّثنا التوصيات.");
      }
      const picked = (result.recommendations || []).find(
        (item) => item.donation_id === String(id),
      );
      const label = picked ? "«" + picked.title + "»" : "هذا التبرع";
      if (!window.confirm("هل تريد إرسال طلب استلام " + label + " إلى المطعم؟"))
        return;
    } catch (error) {
      return toast(agentErrorMessage(error));
    }
    await requestDonation(String(id));
    void requestRecommendations(need);
  }
  function browse() {
    const query = searchText.trim();
    const normalizedQuery = westernDigits(query);
    const validNumber = /^\d+$/.test(normalizedQuery);
    const searchNumber = query && validNumber ? Number(normalizedQuery) : null;
    const filteredDonations = !query
      ? db.donations.filter(
          (d) =>
            d.status === "available" &&
            (category === "الكل" || d.category === category),
        )
      : validNumber &&
          Number.isSafeInteger(searchNumber) &&
          searchNumber <= 2147483647
        ? findDonationByIdWithCpp(db.donations, searchNumber)
        : [];
    const list = sortDonationsWithCpp(filteredDonations, ordering);
    return (
      heading(
        "اختَر ما يناسب احتياجك",
        "التبرعات المتاحة",
        "ابحث عن التبرع باستخدام رقمه التسلسلي الظاهر على البطاقة.",
      ) +
      recommendationPanel() +
      '<div class="toolbar"><label class="search-box"><input id="donation-search" type="search" inputmode="numeric" pattern="[0-9٠-٩۰-۹]*" value="' +
      safe(searchText) +
      '" placeholder="اكتب رقم التبرع" aria-label="البحث برقم التبرع"></label><select id="order-by" class="select-small" aria-label="ترتيب النتائج"><option value="expiry" ' +
      (ordering === "expiry" ? "selected" : "") +
      '>الأقرب انتهاءً (افتراضي)</option><option value="quantity" ' +
      (ordering === "quantity" ? "selected" : "") +
      '>الكمية الأكبر حسب الوحدة</option></select></div><small class="sort-hint">الترتيب يبدأ تلقائيًا بالأقرب انتهاءً؛ ويمكن تغييره للكمية الأكبر حسب الوحدة. البحث برقم التبرع فقط.</small><div class="filter-row">' +
      ["الكل", "وجبات جاهزة", "مخبوزات", "خضروات وفاكهة", "معلبات ومواد جافة"]
        .map(
          (c) =>
            '<button class="filter-chip ' +
            (category === c ? "active" : "") +
            '" data-category="' +
            safe(c) +
            '">' +
            safe(c) +
            "</button>",
        )
        .join("") +
      "</div>" +
      foodGrid(list, true) +
      '<p class="stat-foot">ترتيب التبرعات ينفذه Merge Sort بلغة C++ عبر WebAssembly.</p>'
    );
  }
  function charityRequests() {
    return (
      heading(
        "الطلبات التي أرسلتها",
        "طلباتي",
        "تابع رد المطعم وحالة كل عملية استلام.",
      ) +
      requestTable(
        db.requests.filter((r) => r.charityId === user.id),
        "charity",
      )
    );
  }
  function requestTable(items, mode) {
    if (!items.length)
      return '<div class="empty-state">لا توجد طلبات حاليًا.</div>';
    return (
      '<div class="table-wrap"><table><thead><tr><th>رقم الطلب</th><th>التبرع</th><th>' +
      (mode === "restaurant" ? "الجمعية" : "المطعم") +
      "</th><th>الحالة</th><th>الإجراء</th></tr></thead><tbody>" +
      items
        .map((r) => {
          const d = getDonation(r.donationId) || {};
          let actions = "—";
          if (mode === "restaurant" && r.status === "waiting")
            actions =
              '<span class="table-actions"><button class="btn btn-primary btn-sm" data-accept="' +
              safe(r.id) +
              '">قبول</button><button class="btn btn-danger btn-sm" data-decline="' +
              safe(r.id) +
              '">رفض</button></span>';
          else if (mode === "restaurant" && r.status === "confirmed")
            actions =
              '<button class="btn btn-quiet btn-sm" data-progress="' +
              safe(r.id) +
              '">بدء الاستلام</button>';
          else if (mode === "restaurant" && r.status === "pickup")
            actions =
              '<button class="btn btn-primary btn-sm" data-progress="' +
              safe(r.id) +
              '">تأكيد التسليم</button>';
          return (
            "<tr><td><b>" +
            safe(r.id) +
            '</b><span class="table-sub">' +
            dateLabel(r.created) +
            '</span></td><td><span class="table-title">' +
            safe(d.title || "تبرع") +
            '</span><span class="table-sub">' +
            safe(d.id || "") +
            "</span></td><td>" +
            safe(mode === "restaurant" ? r.charity : r.restaurant) +
            "</td><td>" +
            badge(r.status) +
            "</td><td>" +
            actions +
            "</td></tr>"
          );
        })
        .join("") +
      "</tbody></table></div>"
    );
  }
  function charityTracking() {
    const mine = db.requests.filter(
      (r) =>
        r.charityId === user.id &&
        ["waiting", "confirmed", "pickup", "delivered"].includes(r.status),
    );
    const rows = mine
      .map((r) => {
        const d = getDonation(r.donationId) || {};
        const stages = ["confirmed", "pickup", "delivered"];
        const ix = stages.indexOf(r.status);
        const origin = nearestQenaNode(d.pickupLatitude, d.pickupLongitude);
        const destination = nearestQenaNode(user.latitude, user.longitude);
        const hasPickupCoordinates =
          d.pickupLatitude != null &&
          d.pickupLatitude !== "" &&
          d.pickupLongitude != null &&
          d.pickupLongitude !== "";
        const hasCharityCoordinates =
          Boolean(String(user.address || "").trim()) &&
          user.latitude != null &&
          user.latitude !== "" &&
          user.longitude != null &&
          user.longitude !== "";
        const mapId =
          "route-map-" + String(r.id).replace(/[^a-zA-Z0-9_-]/g, "-");
        const routeContent =
          r.status === "waiting"
            ? '<section class="route-panel"><div class="route-message" role="status">أرسلنا طلبك للمطعم. ستظهر الخريطة هنا بعد موافقة المطعم.</div></section>'
            : !hasPickupCoordinates
              ? '<section class="route-panel"><div class="route-message" role="status">لم تُسجّل إحداثيات الاستلام لهذا التبرع. أضفها عند إنشاء التبرع من حساب المطعم.</div></section>'
              : !hasCharityCoordinates
                ? '<section class="route-panel"><div class="route-message" role="status">لم يُحفظ موقع الجمعية. اضغط «حفظ موقع الجمعية»؛ إذا ظهر رفض صلاحية، شغّل database/location_fields.sql في Supabase SQL Editor أولًا.</div></section>'
                : !user.demo && (origin === null || destination === null)
                  ? '<section class="route-panel"><div class="route-message" role="status">الإحداثيات خارج شبكة المسارات التعليمية في قنا. اختر نقطة صحيحة داخل قنا من Google Maps.</div></section>'
                  : '<section class="route-panel" data-shortest-route data-route-start="' +
                    (origin ?? -1) +
                    '" data-route-end="' +
                    (destination ?? -1) +
                    '" data-origin-lat="' +
                    Number(d.pickupLatitude) +
                    '" data-origin-lng="' +
                    Number(d.pickupLongitude) +
                    '" data-destination-lat="' +
                    Number(user.latitude) +
                    '" data-destination-lng="' +
                    Number(user.longitude) +
                    '" data-map-id="' +
                    safe(mapId) +
                    '"></section>';
        return (
          '<article class="tracking-card"><div><h3>' +
          safe(d.title || "تبرع") +
          "</h3><p>" +
          safe(d.id || "") +
          " · " +
          safe(r.restaurant) +
          '</p></div><div class="tracking-steps">' +
          ["تأكيد المطعم", "الاستلام", "تم التسليم"]
            .map(
              (label, i) =>
                '<span class="track-step ' +
                (i <= ix ? "done" : "") +
                '"><i class="step-dot">' +
                (i < ix ? "✓" : ar(i + 1)) +
                "</i>" +
                label +
                "</span>",
            )
            .join("") +
          "</div><div>" +
          badge(r.status) +
          "</div>" +
          routeContent +
          "</article>"
        );
      })
      .join("");
    const form =
      '<form class="toolbar" id="track-form"><label class="search-box"><input id="track-code" placeholder="ابحث برقم التبرع أو الطلب" aria-label="رقم التبرع أو الطلب"></label><button class="btn btn-quiet">بحث</button></form><div id="track-result"></div>';
    const locationForm =
      '<form id="charity-location-form" class="location-capture location-settings"><div><strong>موقع الجمعية</strong><p>سجّل عنوان الجمعية وإحداثياتها مرة واحدة ليستخدمها التتبع مع كل الطلبات.</p></div><label>العنوان<input name="address" required maxlength="160" value="' +
      safe(user.address || "") +
      '" placeholder="الشارع والمنطقة، قنا"></label>' +
      qenaLocationSelect("latitude", "longitude") +
      '<div class="location-grid"><label>خط العرض<input name="latitude" type="number" step="any" min="-90" max="90" required value="' +
      (user.latitude != null &&
      user.latitude !== "" &&
      Number.isFinite(Number(user.latitude))
        ? Number(user.latitude)
        : "") +
      '" placeholder="26.17"></label><label>خط الطول<input name="longitude" type="number" step="any" min="-180" max="180" required value="' +
      (user.longitude != null &&
      user.longitude !== "" &&
      Number.isFinite(Number(user.longitude))
        ? Number(user.longitude)
        : "") +
      '" placeholder="32.72722"></label></div><button class="btn btn-quiet btn-sm" type="button" data-geolocate data-lat-field="latitude" data-lng-field="longitude">استخدم موقعي الحالي</button><button class="btn btn-primary btn-sm" type="submit">حفظ موقع الجمعية</button></form>';
    return (
      heading(
        "رحلة التبرع",
        "تتبع الاستلام",
        "تابع حالة الطلب من قبول المطعم إلى تسليم الطعام.",
      ) +
      '<div class="notice"><strong>لتسجيل طلب استلام جديد:</strong><p>افتح التبرعات المتاحة، واختر الوجبة المناسبة، ثم اضغط «طلب الاستلام». سيظهر طلبك في «طلباتي»، وبعد موافقة المطعم ستجده هنا للتتبع.</p><button class="btn btn-primary btn-sm" data-page="browse">افتح التبرعات المتاحة</button></div>' +
      form +
      locationForm +
      '<div class="notice route-preparation"><strong>مسار تعليمي في قنا</strong><p>بعد تأكيد المطعم للطلب، يحسب Dijkstra أقصر مسار من إحداثيات الاستلام إلى إحداثيات الجمعية. المسافة تقريبية وليست ملاحة مباشرة على الطرق.</p></div>' +
      '<div class="section-title"><div><h2>عمليات الاستلام</h2><p>الطلبات المؤكدة من المطاعم</p></div><button class="btn btn-quiet btn-sm" data-refresh-routes>تحديث التتبع</button></div>' +
      '<div class="tracking-list">' +
      (rows ||
        '<div class="empty-state">لا توجد عمليات استلام مؤكدة بعد.</div>') +
      "</div>"
    );
  }
  function adminHome() {
    const waiting = db.donations.filter((d) => d.status === "review");
    return (
      heading(
        "مركز التحكم",
        "نظرة عامة على زاد",
        "تابع التبرعات والطلبات ونشاط المجتمع.",
      ) +
      stats([
        stat(
          "إجمالي التبرعات",
          db.donations.length,
          "تبرع",
          "▧",
          "green",
          user.demo ? "بيانات تجريبية محلية" : "من قاعدة البيانات",
        ),
        stat(
          "تحتاج مراجعة",
          waiting.length,
          "تبرع",
          "◷",
          "amber",
          "راجعها قبل عرضها",
        ),
        stat(
          "جمعيات موثقة",
          db.charities.filter((c) => c.verified).length,
          "جمعية",
          "♡",
          "lilac",
          "من إجمالي " + ar(db.charities.length),
        ),
        stat(
          "طلبات الاستلام",
          db.requests.length,
          "طلب",
          "↗",
          "blue",
          "من المطاعم والجمعيات",
        ),
      ]) +
      '<div class="section-title"><div><h2>بانتظار موافقة الإدارة</h2><p>التبرعات التي أرسلها المطعم للمراجعة</p></div><button class="btn btn-quiet btn-sm" data-page="review">مراجعة الكل ←</button></div>' +
      moderationTable(waiting.slice(0, 4)) +
      '<div class="section-title"><div><h2>آخر نشاط على المنصة</h2><p>أحدث التبرعات وطلبات الاستلام المسجلة</p></div></div>' +
      activityList(db.log.slice(0, 4))
    );
  }
  function moderationTable(items) {
    if (!items.length)
      return '<div class="empty-state">لا توجد تبرعات بانتظار المراجعة.</div>';
    return (
      '<div class="table-wrap"><table><thead><tr><th>التبرع</th><th>المطعم</th><th>الكمية</th><th>انتهاء الصلاحية</th><th>الإجراء</th></tr></thead><tbody>' +
      items
        .map(
          (d) =>
            "<tr><td><b>" +
            safe(d.title) +
            '</b><span class="table-sub">' +
            safe(d.id) +
            "</span>" +
            (d.public_id != null
              ? '<span class="table-sub">الرقم التسلسلي: ' +
                ar(d.public_id) +
                "</span>"
              : "") +
            "</td><td>" +
            safe(d.restaurant) +
            "</td><td>" +
            ar(d.quantity) +
            " " +
            safe(d.unit) +
            "</td><td>" +
            dateLabel(d.expiry) +
            '</td><td><span class="table-actions"><button class="btn btn-primary btn-sm" data-approve="' +
            safe(d.id) +
            '">قبول</button><button class="btn btn-danger btn-sm" data-reject="' +
            safe(d.id) +
            '">رفض</button></span></td></tr>',
        )
        .join("") +
      "</tbody></table></div>"
    );
  }
  function adminReview() {
    return (
      heading(
        "التحقق قبل النشر",
        "مراجعة التبرعات",
        "اقبل التبرعات المناسبة لتصبح متاحة للجمعيات.",
      ) + moderationTable(db.donations.filter((d) => d.status === "review"))
    );
  }
  function adminCharities() {
    return (
      heading(
        "مجتمع زاد",
        "الجمعيات المسجلة",
        "راجع طلبات التوثيق وتابع حالة الجهات الشريكة.",
      ) +
      '<div class="table-wrap"><table><thead><tr><th>الجمعية</th><th>المنطقة</th><th>الحالة</th><th>الإجراء</th></tr></thead><tbody>' +
      db.charities
        .map(
          (c) =>
            "<tr><td><b>" +
            safe(c.name) +
            '</b><span class="table-sub">حساب تجريبي</span></td><td>' +
            safe(c.region) +
            "</td><td>" +
            badge(c.verified ? "available" : "review") +
            "</td><td>" +
            (!c.verified
              ? '<button class="btn btn-primary btn-sm" data-verify="' +
                safe(c.id) +
                '">توثيق الجمعية</button>'
              : "—") +
            "</td></tr>",
        )
        .join("") +
      "</tbody></table></div>"
    );
  }
  function activityList(items) {
    return (
      '<div class="card-surface">' +
      items
        .map(
          (a) =>
            '<div class="activity-line"><span class="activity-marker">✳</span><span><b>' +
            safe(a.text) +
            "</b><small>" +
            safe(a.who) +
            " · " +
            dateLabel(a.when) +
            "</small></span></div>",
        )
        .join("") +
      "</div>"
    );
  }
  function adminActivity() {
    return (
      heading(
        "متابعة حركة المنصة",
        "سجل النشاط",
        "أحدث التبرعات وطلبات الاستلام المسجلة في قاعدة البيانات.",
      ) + activityList(db.log)
    );
  }
  function render() {
    if (!user) {
      welcome();
      return;
    }
    byId("welcome").classList.add("hidden");
    const dash = byId("dashboard");
    dash.classList.remove("hidden");
    const screens = {
      restaurant: {
        overview: restaurantHome,
        donations: restaurantDonations,
        requests: restaurantRequests,
      },
      charity: {
        overview: charityHome,
        browse: browse,
        requests: charityRequests,
        tracking: charityTracking,
      },
      admin: {
        overview: adminHome,
        review: adminReview,
        charities: adminCharities,
        activity: adminActivity,
      },
    };
    const fn =
      (screens[user.role] && screens[user.role][page]) ||
      screens[user.role].overview;
    dash.innerHTML = shell(fn());
    // Keep column headings available beside values in the compact table layout.
    dash.querySelectorAll(".table-wrap table").forEach((table) => {
      const labels = Array.from(table.querySelectorAll("thead th"), (th) => th.textContent.trim());
      table.querySelectorAll("tbody tr").forEach((row) => {
        Array.from(row.cells).forEach((cell, index) => {
          cell.dataset.label = labels[index] || "";
        });
      });
    });
    const recommendationForm = byId("recommendation-form");
    if (recommendationForm && recommendationState.need) {
      const categorySelect = recommendationForm.elements.category;
      const unitSelect = recommendationForm.elements.unit;
      if (
        Array.from(categorySelect.options).some(
          (option) => option.value === recommendationState.need.category,
        )
      )
        categorySelect.value = recommendationState.need.category;
      recommendationForm.elements.quantity.value = recommendationState.need.quantity;
      if (
        Array.from(unitSelect.options).some(
          (option) => option.value === recommendationState.need.unit,
        )
      )
        unitSelect.value = recommendationState.need.unit;
      recommendationForm.elements.priority.value = recommendationState.need.priority;
    }
    bindDashboard();
    if (user.role === "charity" && page === "tracking") initializeRouteMaps();
  }
  function bindDashboard() {
    byId("dashboard")
      .querySelectorAll("[data-page]")
      .forEach((btn) =>
        btn.addEventListener("click", () => {
          page = btn.dataset.page;
          searchText = "";
          render();
        }),
      );
    byId("dashboard")
      .querySelectorAll("[data-exit]")
      .forEach((btn) => btn.addEventListener("click", exit));
    byId("dashboard")
      .querySelectorAll("[data-reset]")
      .forEach((btn) =>
        btn.addEventListener("click", () => {
          if (
            window.confirm(
              "ستنتهي جلسة التجربة وتعود بيانات جميع الأدوار إلى حالتها الأصلية. هل تريد المتابعة؟",
            )
          ) {
            if (!user?.demo) return;
            storage.clear();
            db = storage.read();
            user = null;
            welcome();
            toast("تمت استعادة بيانات العرض.");
          }
        }),
      );
    byId("dashboard")
      .querySelectorAll("[data-dismiss-donation-notice]")
      .forEach((btn) =>
        btn.addEventListener("click", () => {
          donationNotice = null;
          render();
        }),
      );
    byId("dashboard")
      .querySelectorAll("[data-add]")
      .forEach((btn) => btn.addEventListener("click", openDonation));
    byId("dashboard")
      .querySelectorAll("[data-category]")
      .forEach((btn) =>
        btn.addEventListener("click", () => {
          category = btn.dataset.category;
          render();
        }),
      );
    byId("dashboard")
      .querySelectorAll("[data-request]")
      .forEach((btn) =>
        btn.addEventListener("click", () =>
          requestDonation(btn.dataset.request),
        ),
      );
    byId("dashboard")
      .querySelectorAll("[data-agent-request]")
      .forEach((btn) =>
        btn.addEventListener("click", () =>
          void confirmAgentRequest(btn.dataset.agentRequest),
        ),
      );
    byId("dashboard")
      .querySelectorAll("[data-accept]")
      .forEach((btn) =>
        btn.addEventListener("click", () =>
          updateRequest(btn.dataset.accept, "confirmed"),
        ),
      );
    byId("dashboard")
      .querySelectorAll("[data-decline]")
      .forEach((btn) =>
        btn.addEventListener("click", () =>
          updateRequest(btn.dataset.decline, "declined"),
        ),
      );
    byId("dashboard")
      .querySelectorAll("[data-progress]")
      .forEach((btn) =>
        btn.addEventListener("click", () =>
          progressRequest(btn.dataset.progress),
        ),
      );
    byId("dashboard")
      .querySelectorAll("[data-approve]")
      .forEach((btn) =>
        btn.addEventListener("click", () =>
          moderateDonation(btn.dataset.approve, "available"),
        ),
      );
    byId("dashboard")
      .querySelectorAll("[data-reject]")
      .forEach((btn) =>
        btn.addEventListener("click", () =>
          moderateDonation(btn.dataset.reject, "rejected"),
        ),
      );
    byId("dashboard")
      .querySelectorAll("[data-verify]")
      .forEach((btn) =>
        btn.addEventListener("click", async () => {
          const c = db.charities.find((x) => x.id === btn.dataset.verify);
          if (c) {
            if (!user.demo) {
              const { error } = await supabaseClient
                .from("profiles")
                .update({ verified: true })
                .eq("id", c.id);
              if (error) return toast(authMessage(error));
              await loadRemoteData();
              render();
              return toast("تم توثيق الجمعية بنجاح.");
            }
            c.verified = true;
            log("تم توثيق " + c.name, "الإدارة");
            saveRender("تم توثيق الجمعية بنجاح");
          }
        }),
      );
    byId("dashboard")
      .querySelectorAll("[data-details]")
      .forEach((btn) =>
        btn.addEventListener("click", () => details(btn.dataset.details)),
      );
    const recommendationForm = byId("recommendation-form");
    if (recommendationForm) {
      recommendationForm.elements.category.addEventListener("change", () => {
        const units = Array.from(
          RECOMMENDATION_UNITS,
        );
        const previousUnit = recommendationForm.elements.unit.value;
        recommendationForm.elements.unit.innerHTML = units
          .map(
            (unit) =>
              '<option value="' + safe(unit) + '"' +
              (unit === previousUnit ? " selected" : "") +
              ">" + safe(unit) + "</option>",
          )
          .join("");
      });
      recommendationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(recommendationForm);
        const quantity = Number(formData.get("quantity"));
        if (!Number.isFinite(quantity) || quantity <= 0)
          return toast("أدخل كمية أكبر من صفر.");
        void requestRecommendations({
          category: String(formData.get("category")),
          quantity,
          unit: String(formData.get("unit")),
          priority: Number(formData.get("priority")),
        });
      });
    }
    const search = byId("donation-search");
    if (search)
      search.addEventListener("input", (e) => {
        searchText = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = byId("donation-search");
        next.focus();
        next.setSelectionRange(pos, pos);
      });
    const sort = byId("order-by");
    if (sort)
      sort.addEventListener("change", (e) => {
        ordering = e.target.value;
        render();
      });
    const refreshRoutes = byId("dashboard").querySelector(
      "[data-refresh-routes]",
    );
    if (refreshRoutes)
      refreshRoutes.addEventListener("click", async () => {
        refreshRoutes.disabled = true;
        if (!user?.demo) await loadRemoteData();
        render();
      });
    const form = byId("track-form");
    if (form)
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        trackSearch(byId("track-code").value);
      });
    byId("dashboard")
      .querySelectorAll("[data-geolocate]")
      .forEach((button) =>
        button.addEventListener("click", () =>
          captureCurrentLocation(
            button.closest("form"),
            button.dataset.latField,
            button.dataset.lngField,
          ),
        ),
      );
    const charityLocationForm = byId("charity-location-form");
    bindQenaLocationSelects(byId("dashboard"));
    if (charityLocationForm)
      charityLocationForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const values = new FormData(charityLocationForm);
        const location = {
          address: String(values.get("address") || "").trim(),
          latitude: Number(values.get("latitude")),
          longitude: Number(values.get("longitude")),
        };
        if (
          !location.address ||
          !Number.isFinite(location.latitude) ||
          !Number.isFinite(location.longitude)
        )
          return toast("أدخل عنوان الجمعية وإحداثيات صحيحة.");
        if (user.demo) {
          Object.assign(user, location);
          db.demoLocation = location;
          return saveRender("تم حفظ موقع الجمعية في بيانات التجربة.");
        }
        const { error } = await supabaseClient
          .from("profiles")
          .update(location)
          .eq("id", user.id);
        if (error) return toast(authMessage(error));
        Object.assign(user, location);
        await loadRemoteData();
        render();
        toast("تم حفظ موقع الجمعية.");
      });
    byId("dashboard")
      .querySelectorAll("[data-donation-location-form]")
      .forEach((form) =>
        form.addEventListener("submit", async (event) => {
          event.preventDefault();
          const latitude = Number(form.elements.pickup_latitude.value);
          const longitude = Number(form.elements.pickup_longitude.value);
          if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            nearestQenaNode(latitude, longitude) === null
          )
            return toast("اختر نقطة من شبكة قنا قبل الحفظ.");
          const donation = getDonation(form.dataset.donationId);
          if (!donation)
            return toast("تعذر العثور على التبرع. حدّث الصفحة وحاول مرة أخرى.");
          if (user.demo) {
            donation.pickupLatitude = latitude;
            donation.pickupLongitude = longitude;
            return saveRender("تم تصحيح موقع الاستلام في بيانات التجربة.");
          }
          const { error } = await supabaseClient
            .from("donations")
            .update({
              pickup_latitude: latitude,
              pickup_longitude: longitude,
            })
            .eq("id", donation.id)
            .eq("restaurant_user_id", user.id)
            .select("id")
            .single();
          if (error) return toast(authMessage(error));
          await loadRemoteData();
          render();
          toast("تم حفظ موقع الاستلام. حدّث صفحة التتبع في حساب الجمعية.");
        }),
      );
  }
  function saveRender(message) {
    if (user && user.demo) storage.write();
    render();
    if (message) toast(message);
  }
  async function requestDonation(id) {
    const d = getDonation(id);
    if (!d || d.status !== "available")
      return toast("هذا التبرع لم يعد متاحًا.");
    const existing = db.requests.find(
      (r) =>
        r.donationId === id &&
        r.charityId === user.id &&
        r.status !== "declined",
    );
    if (existing) return toast("سبق أن أرسلت طلبًا لهذا التبرع.");
    if (!user.demo) {
      const { error } = await supabaseClient.from("requests").insert({
        id: "RQ-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
        donation_id: id,
        charity_user_id: user.id,
        restaurant_user_id: d.restaurantId,
        charity_name: user.organization,
        restaurant_name: d.restaurant,
      });
      if (error)
        return toast(
          error.code === "23505"
            ? "سبق لجمعية أخرى أن طلبت هذا التبرع."
            : authMessage(error),
        );
      await loadRemoteData();
      render();
      return toast("تم إرسال طلبك إلى المطعم. بانتظار تأكيده.");
    }
    const r = {
      id: "RQ-" + Math.floor(5100 + Math.random() * 8900),
      donationId: id,
      charityId: user.id,
      charity: user.organization,
      restaurantId: d.restaurantId,
      restaurant: d.restaurant,
      status: "waiting",
      created: new Date().toISOString(),
    };
    db.requests.unshift(r);
    d.status = "reserved";
    const charity = db.charities.find((c) => c.id === user.id);
    if (charity) charity.requests++;
    log(user.organization + " طلبت استلام " + d.title, user.organization);
    saveRender("تم إرسال طلبك إلى المطعم. بانتظار تأكيده.");
  }
  async function updateRequest(id, next) {
    const r = db.requests.find((x) => x.id === id);
    if (!r) return;
    const d = getDonation(r.donationId);
    if (!user.demo) {
      const { error } = await supabaseClient
        .from("requests")
        .update({ status: next })
        .eq("id", id);
      if (error) return toast(authMessage(error));
      await loadRemoteData();
      render();
      return toast(
        next === "confirmed"
          ? "تم قبول الطلب."
          : "تم رفض الطلب وإعادة التبرع إلى المتاح.",
      );
    }
    if (next === "confirmed") {
      r.status = "confirmed";
      if (d) d.status = "reserved";
      log("تم تأكيد استلام " + (d ? d.title : "تبرع"), user.organization);
      saveRender("تم قبول الطلب. سيظهر موعد الاستلام للجمعية.");
    } else {
      r.status = "declined";
      if (d) d.status = "available";
      log("تعذر تأكيد طلب " + (d ? d.title : "تبرع"), user.organization);
      saveRender("تم رفض الطلب وإعادة التبرع إلى المتاح.");
    }
  }
  async function progressRequest(id) {
    const r = db.requests.find((x) => x.id === id);
    if (!r) return;
    if (r.status === "confirmed") r.status = "pickup";
    else if (r.status === "pickup") r.status = "delivered";
    else return toast("تم تسليم هذا التبرع بالفعل.");
    const d = getDonation(r.donationId);
    if (!user.demo) {
      const { error } = await supabaseClient
        .from("requests")
        .update({ status: r.status })
        .eq("id", id);
      if (error) return toast(authMessage(error));
      await loadRemoteData();
      render();
      return toast(
        r.status === "delivered"
          ? "تم تسجيل اكتمال الاستلام والتسليم."
          : "تم تحديث الحالة إلى جاري الاستلام.",
      );
    }
    if (d && r.status === "delivered") d.status = "delivered";
    log(
      r.status === "delivered"
        ? "تم تسليم " + (d ? d.title : "التبرع")
        : "بدأ استلام " + (d ? d.title : "التبرع"),
      user.organization,
    );
    saveRender(
      r.status === "delivered"
        ? "تم تسجيل اكتمال الاستلام والتسليم."
        : "تم تحديث الحالة إلى جاري الاستلام.",
    );
  }
  async function moderateDonation(id, next) {
    const d = getDonation(id);
    if (!d || d.status !== "review") return;
    if (!user.demo) {
      const { error } = await supabaseClient
        .from("donations")
        .update({ status: next })
        .eq("id", id);
      if (error) return toast(authMessage(error));
      await loadRemoteData();
      render();
      return toast(
        next === "available"
          ? "تم قبول التبرع وأصبح متاحًا للجمعيات."
          : "تم رفض التبرع.",
      );
    }
    d.status = next;
    log(
      (next === "available" ? "تم قبول " : "تم رفض ") + "تبرع " + d.title,
      "الإدارة",
    );
    saveRender(
      next === "available"
        ? "تم قبول التبرع وأصبح متاحًا للجمعيات."
        : "تم رفض التبرع.",
    );
  }
  function openDonation() {
    const form = byId("donation-form");
    const defaultExpiry = new Date(Date.now() + 6 * 3600000);
    defaultExpiry.setMinutes(
      Math.ceil(defaultExpiry.getMinutes() / 15) * 15,
      0,
      0,
    );
    form.elements.expiry.min = new Date().toISOString().slice(0, 16);
    form.elements.expiry.value = new Date(
      defaultExpiry.getTime() - defaultExpiry.getTimezoneOffset() * 60000,
    )
      .toISOString()
      .slice(0, 16);
    byId("donation-dialog").showModal();
  }
  function details(id) {
    const d = getDonation(id);
    if (!d) return;
    const dialog = byId("details-dialog");
    dialog.innerHTML =
      '<div class="details-inner"><div class="modal-head"><span class="kicker">تفاصيل التبرع</span><button type="button" class="close-button" data-close>×</button></div>' +
      foodCover(d) +
      "<h2>" +
      safe(d.title) +
      '</h2><div class="detail-row"><span>المطعم</span><b>' +
      safe(d.restaurant) +
      '</b></div><div class="detail-row"><span>الكمية</span><b>' +
      ar(d.quantity) +
      " " +
      safe(d.unit) +
      '</b></div><div class="detail-row"><span>الموقع</span><b>' +
      safe(d.address) +
      '</b></div><div class="detail-row"><span>فترة الاستلام</span><b>' +
      safe(d.pickup) +
      '</b></div><div class="detail-row"><span>الصلاحية</span><b>' +
      dateLabel(d.expiry) +
      '</b></div><div class="detail-row"><span>ملاحظات</span><b>' +
      safe(d.notes || "لا توجد") +
      '</b></div><div class="modal-actions"><button class="btn btn-quiet" data-close>إغلاق</button></div></div>';
    dialog.showModal();
    dialog
      .querySelectorAll("[data-close]")
      .forEach((b) => b.addEventListener("click", () => dialog.close()));
  }
  function trackSearch(value) {
    const q = value.trim().toLowerCase();
    const req = db.requests.find(
      (r) =>
        r.charityId === user.id &&
        (r.id.toLowerCase() === q || r.donationId.toLowerCase() === q),
    );
    const result = byId("track-result");
    if (!req) {
      result.innerHTML =
        '<div class="notice">لم نعثر على طلب بهذا الرقم في حسابك.</div>';
      return;
    }
    const d = getDonation(req.donationId) || {};
    result.innerHTML =
      '<article class="tracking-card"><div><h3>' +
      safe(d.title || "تبرع") +
      "</h3><p>" +
      safe(req.id) +
      " · " +
      safe(req.restaurant) +
      '</p></div><div class="tracking-steps">' +
      ["تأكيد المطعم", "الاستلام", "تم التسليم"]
        .map(
          (label, i) =>
            '<span class="track-step ' +
            (i <= ["confirmed", "pickup", "delivered"].indexOf(req.status)
              ? "done"
              : "") +
            '"><i class="step-dot">' +
            ar(i + 1) +
            "</i>" +
            label +
            "</span>",
        )
        .join("") +
      "</div><div>" +
      badge(req.status) +
      "</div></article>";
  }
  byId("donation-dialog")
    .querySelectorAll("[data-close]")
    .forEach((btn) =>
      btn.addEventListener("click", () => byId("donation-dialog").close()),
    );
  byId("donation-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!user || user.role !== "restaurant") return;
    const form = e.currentTarget;
    if (form.dataset.submitting === "true") return;
    const f = new FormData(form);
    const expiry = new Date(f.get("expiry"));
    if (isNaN(expiry) || expiry.getTime() <= Date.now())
      return toast("اختر موعد انتهاء في المستقبل.");
    const pickupLatitude = Number(f.get("pickup_latitude"));
    const pickupLongitude = Number(f.get("pickup_longitude"));
    if (
      !Number.isFinite(pickupLatitude) ||
      pickupLatitude < -90 ||
      pickupLatitude > 90 ||
      !Number.isFinite(pickupLongitude) ||
      pickupLongitude < -180 ||
      pickupLongitude > 180
    )
      return toast("أدخل إحداثيات صحيحة لمكان استلام التبرع.");
    const submitButton =
      e.submitter || form.querySelector('button[type="submit"]');
    const submitLabel = submitButton ? submitButton.innerHTML : "";
    let uploadedPhotoPath = null;
    form.dataset.submitting = "true";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "جارٍ إرسال التبرع…";
    }
    try {
      const imageFile = f.get("image");
      if (imageFile && imageFile.size > 0) {
        if (!["image/jpeg", "image/png", "image/webp"].includes(imageFile.type))
          throw new Error("اختر صورة بصيغة JPEG أو PNG أو WebP.");
        if (imageFile.size > 5 * 1024 * 1024)
          throw new Error("حجم الصورة يجب ألا يزيد على 5 ميجابايت.");
        if (user.demo && imageFile.size > 400 * 1024)
          throw new Error("في الحساب التجريبي اختر صورة أصغر من 400 كيلوبايت للحفظ المحلي.");
      }
      const id = "ZD-" + crypto.randomUUID().slice(0, 8).toUpperCase();
      const donation = {
        id: id,
        title: f.get("title").trim(),
        category: f.get("category"),
        quantity: Number(f.get("quantity")),
        unit: f.get("unit"),
        restaurantId: user.id,
        restaurant: user.organization,
        region: f.get("address").trim(),
        address: f.get("address").trim(),
        pickupLatitude,
        pickupLongitude,
        pickup: f.get("pickup"),
        expiry: expiry.toISOString(),
        notes: f.get("notes").trim(),
        status: "review",
        emoji:
          f.get("category") === "مخبوزات"
            ? "🥐"
            : f.get("category") === "خضروات وفاكهة"
              ? "🥗"
              : "🍲",
        tone: f.get("category") === "خضروات وفاكهة" ? "green" : "",
      };
      if (imageFile && imageFile.size > 0) {
        if (user.demo) {
          donation.photoUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = () => reject(new Error("تعذرت قراءة الصورة."));
            reader.readAsDataURL(imageFile);
          });
        } else {
          const extension = imageFile.type === "image/jpeg" ? "jpg" : imageFile.type.split("/")[1];
          uploadedPhotoPath = user.id + "/" + id + "." + extension;
          const { error: uploadError } = await supabaseClient.storage
            .from("donation-images")
            .upload(uploadedPhotoPath, imageFile, { contentType: imageFile.type, upsert: false });
          if (uploadError) throw uploadError;
          donation.photo_path = uploadedPhotoPath;
          const { data: signedImage, error: signedError } = await supabaseClient.storage
            .from("donation-images")
            .createSignedUrl(uploadedPhotoPath, 3600);
          if (signedError) throw signedError;
          donation.photoUrl = signedImage.signedUrl;
        }
      }
      if (user.demo) {
        donation.public_id =
          Math.max(
            0,
            ...db.donations.map(publicDonationNumber).filter(Number.isFinite),
          ) + 1;
        db.donations.unshift(donation);
        storage.write();
      } else {
        const { data: insertedDonation, error } = await supabaseClient
          .from("donations")
          .insert({
            id: donation.id,
            title: donation.title,
            category: donation.category,
            quantity: donation.quantity,
            unit: donation.unit,
            restaurant_user_id: user.id,
            restaurant_name: user.organization,
            region: user.region || donation.region,
            address: donation.address,
            pickup_latitude: donation.pickupLatitude,
            pickup_longitude: donation.pickupLongitude,
            pickup: donation.pickup,
            expires_at: donation.expiry,
            notes: donation.notes,
            status: "review",
            emoji: donation.emoji,
            tone: donation.tone,
            photo_path: donation.photo_path || null,
          })
          .select("public_id")
          .single();
        if (error) throw error;
        donation.public_id = insertedDonation.public_id;
        const refreshed = await loadRemoteData();
        if (!refreshed && !db.donations.some((d) => d.id === donation.id))
          db.donations.unshift(donation);
      }
      log(
        "أُرسل تبرع جديد للمراجعة: " + f.get("title").trim(),
        user.organization,
      );
      form.reset();
      byId("donation-dialog").close();
      page = "overview";
      render();
      toast("تم إرسال تبرعك بنجاح، وطلبك الآن تحت المراجعة.");
    } catch (error) {
      if (uploadedPhotoPath && supabaseClient) {
        await supabaseClient.storage.from("donation-images").remove([uploadedPhotoPath]);
      }
      toast(error.message || authMessage(error));
    } finally {
      form.dataset.submitting = "false";
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = submitLabel;
      }
    }
  });
  byId("donation-form")
    .querySelectorAll("[data-geolocate]")
    .forEach((button) =>
      button.addEventListener("click", () =>
        captureCurrentLocation(
          byId("donation-form"),
          button.dataset.latField,
          button.dataset.lngField,
        ),
      ),
    );
  const donationImageInput = byId("donation-form").elements.image;
  donationImageInput.addEventListener("change", () => {
    const preview = byId("donation-image-preview");
    const file = donationImageInput.files && donationImageInput.files[0];
    if (!file) {
      preview.src = "";
      preview.classList.add("hidden");
      return;
    }
    preview.src = URL.createObjectURL(file);
    preview.classList.remove("hidden");
  });
  bindQenaLocationSelects(byId("donation-form"));
  document.addEventListener("click", (e) => {
    if (e.target.matches("[data-close]")) {
      const dialog = e.target.closest("dialog");
      if (dialog) dialog.close();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape")
      document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  });
  async function boot() {
    await Promise.all([
      sortingModuleReady,
      binarySearchModuleReady,
      shortestPathModuleReady,
    ]);
    user = null;
    welcome();
  }
  boot();
})();
