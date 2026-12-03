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
        region: "مدينة نصر، القاهرة",
        address: "شارع عباس العقاد، مدينة نصر",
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
        region: "مصر الجديدة، القاهرة",
        address: "شارع بغداد، مصر الجديدة",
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
        region: "العباسية، القاهرة",
        address: "ميدان العباسية",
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
        region: "مدينة نصر، القاهرة",
        address: "شارع عباس العقاد، مدينة نصر",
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
        region: "شبرا، القاهرة",
        address: "شارع شبرا",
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
        region: "المعادي، القاهرة",
        address: "شارع ٩، المعادي",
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
        region: "مدينة نصر، القاهرة",
        verified: true,
        requests: 0,
      },
      {
        id: "charity-food",
        name: "بنك الطعام المصري",
        region: "المعادي، القاهرة",
        verified: true,
        requests: 0,
      },
      {
        id: "charity-kheir",
        name: "جمعية مصر الخير",
        region: "العباسية، القاهرة",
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
        status: "waiting",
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
        const parsed = JSON.parse(localStorage.getItem(KEY));
        if (parsed && parsed.donations && parsed.requests && parsed.charities)
          return parsed;
      } catch (_) {}
      return JSON.parse(JSON.stringify(seed));
    },
    write() {
      try {
        localStorage.setItem(KEY, JSON.stringify(db));
      } catch (_) {
        toast("تعذر حفظ البيانات في هذا المتصفح.");
      }
    },
  };
  let db = storage.read();
  let user = null;
  let page = "overview";
  let category = "الكل";
  let ordering = "expiry";
  let searchText = "";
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
  function welcome() {
    byId("welcome").classList.remove("hidden");
    byId("dashboard").classList.add("hidden");
    byId("welcome").innerHTML =
      '<div class="welcome-copy"><span class="kicker"><i>✳</i> خيرك يوصل أبعد</span><h1>الطعام الفائض<br><em>فرصة لعمل خير.</em></h1><p>مكان واحد يجمع المطاعم والجمعيات — من أول تبرع، إلى لحظة وصول الوجبة.</p><div class="welcome-proof"><span class="proof-icon">♡</span><span><b>كل تبرع يحدث فرقًا</b><small>اختر مساحتك وابدأ المشاركة</small></span><span class="proof-arrow">←</span></div></div><div class="role-area"><div class="role-intro"><span>أهلًا بك في زاد</span><h2>كيف ستشارك اليوم؟</h2><p>اختر نوع حسابك لفتح المساحة المناسبة لك.</p></div><div class="role-grid"><button class="role-card" data-role="restaurant"><span class="role-icon restaurant-icon">♨</span><span class="role-text"><b>أنا مطعم</b><small>أشارك الطعام الفائض بسهولة</small></span><span class="role-arrow">←</span></button><button class="role-card" data-role="charity"><span class="role-icon charity-icon">♡</span><span class="role-text"><b>أنا جمعية</b><small>أجد تبرعات قريبة وأطلبها</small></span><span class="role-arrow">←</span></button><button class="role-card admin-role" data-role="admin"><span class="role-icon admin-icon">▦</span><span class="role-text"><b>إدارة المنصة</b><small>أراجع الطلبات وأتابع الأثر</small></span><span class="role-arrow">←</span></button></div><div class="demo-caption"><span>✦</span> دخول تجريبي مباشر — بدون كلمة مرور</div></div>';
    byId("welcome")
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
      demo: true,
    };
    localStorage.setItem(KEY + ":session", JSON.stringify(user));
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
      '<div class="welcome-copy"><span class="kicker"><i>✳</i> خيرك يوصل أبعد</span><h1>الطعام الفائض<br><em>فرصة لعمل خير.</em></h1><p>سجّل الدخول لربط التبرعات والطلبات بحسابك وقاعدة البيانات.</p><div class="welcome-proof"><span class="proof-icon">♡</span><span><b>بياناتك تبقى في حسابك</b><small>صلاحيات منفصلة لكل دور</small></span><span class="proof-arrow">←</span></div></div>' +
      '<div class="role-area"><button class="auth-back" type="button" data-back>← العودة لاختيار الدور</button><div class="auth-role"><span class="role-icon ' +
      (authRole === "restaurant"
        ? "restaurant-icon"
        : authRole === "charity"
          ? "charity-icon"
          : "admin-icon") +
      '">' +
      role.icon +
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
        ? '<label>اسم المطعم أو الجمعية<input name="organization" required maxlength="100" placeholder="الاسم الذي سيظهر للمستخدمين"></label><label>المنطقة<input name="region" maxlength="100" placeholder="القاهرة، مصر"></label>'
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
    byId("auth-form").addEventListener("submit", submitAuth);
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
    return error.message || "تعذر إكمال العملية. حاول مرة أخرى.";
  }
  async function activateProfile(profile) {
    user = {
      id: profile.id,
      role: profile.role,
      name: profile.name,
      organization: profile.organization_name,
      region: profile.region,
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
        .select("id,role,organization_name,region,verified")
        .eq("role", "charity");
      if (!error)
        db.charities = profiles.map((p) => ({
          id: p.id,
          name: p.organization_name,
          region: p.region,
          verified: p.verified,
          requests: db.requests.filter((r) => r.charityId === p.id).length,
        }));
    } else if (user.role === "charity") {
      db.charities = [
        {
          id: user.id,
          name: user.organization,
          region: user.region,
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
  function navLink(item) {
    return (
      '<button class="nav-link ' +
      (page === item[0] ? "active" : "") +
      '" data-page="' +
      item[0] +
      '"><span class="nav-icon">' +
      item[1] +
      "</span>" +
      item[2] +
      "</button>"
    );
  }
  function shell(body) {
    const r = ROLE[user.role];
    return (
      '<aside class="sidebar"><div class="sidebar-brand"><span class="brand-mark">ز</span><span><b>زاد</b><small>لإنقاذ الطعام</small></span></div><div class="profile-mini"><span class="profile-avatar">' +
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
        ? '<div class="demo-box"><b>✦ وضع تجريبي</b><p>البيانات محفوظة محليًا على هذا الجهاز فقط.</p><button class="reset-demo" data-reset>إعادة بيانات التجربة</button></div>'
        : '<div class="demo-box live-box"><b>● قاعدة البيانات متصلة</b><p>المعروض مرتبط بحسابك على Supabase.</p></div>') +
      '<button class="switch-role" data-exit>↩ تغيير الدور / خروج</button></aside><section class="dashboard-main"><header class="dash-top"><div class="crumb">زاد <span>/</span> <b>' +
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
          : '<button class="btn btn-primary btn-sm" data-request="' +
            safe(d.id) +
            '">طلب الاستلام</button>'
        : '<button class="btn btn-quiet btn-sm" data-details="' +
          safe(d.id) +
          '">التفاصيل ←</button>'
      : "";
    return (
      '<article class="food-card"><div class="food-cover ' +
      safe(d.tone) +
      '"><span class="food-tag">' +
      safe(d.category) +
      '</span><span class="food-emoji">' +
      safe(d.emoji) +
      '</span></div><div class="food-content">' +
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
  function browse() {
    const query = searchText.trim();
    const normalizedQuery = westernDigits(query);
    const validNumber = /^\d+$/.test(normalizedQuery);
    const searchNumber = query && validNumber ? Number(normalizedQuery) : null;
    const list = db.donations
      .filter(
        (d) =>
          d.status === "available" &&
          (category === "الكل" || d.category === category) &&
          (!query || (validNumber && publicDonationNumber(d) === searchNumber)),
      )
      .sort((a, b) =>
        ordering === "quantity"
          ? b.quantity - a.quantity
          : new Date(a.expiry) - new Date(b.expiry),
      );
    return (
      heading(
        "اختَر ما يناسب احتياجك",
        "التبرعات المتاحة",
        "ابحث عن التبرع باستخدام رقمه التسلسلي الظاهر على البطاقة.",
      ) +
      '<div class="toolbar"><label class="search-box"><input id="donation-search" type="search" inputmode="numeric" pattern="[0-9٠-٩۰-۹]*" value="' +
      safe(searchText) +
      '" placeholder="اكتب رقم التبرع" aria-label="البحث برقم التبرع"></label><select id="order-by" class="select-small" aria-label="ترتيب النتائج"><option value="expiry" ' +
      (ordering === "expiry" ? "selected" : "") +
      '>الأقرب انتهاءً (وقت أقل)</option><option value="quantity" ' +
      (ordering === "quantity" ? "selected" : "") +
      '>العدد الأكبر</option></select></div><small class="sort-hint">اكتب الرقم التسلسلي الظاهر على بطاقة التبرع للعثور عليه. البحث يطابق الرقم كاملًا، وتُقبل الأرقام العربية والإنجليزية.</small><div class="filter-row">' +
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
      '<p class="stat-foot">ترتيب وفلترة تجريبيان داخل المتصفح — نقطة جاهزة للربط بخوارزمية C++ عبر WebAssembly.</p>'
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
              '">تحديث الاستلام</button>';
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
        ["confirmed", "pickup", "delivered"].includes(r.status),
    );
    const rows = mine
      .map((r) => {
        const d = getDonation(r.donationId) || {};
        const stages = ["confirmed", "pickup", "delivered"];
        const ix = stages.indexOf(r.status);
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
          "</div></article>"
        );
      })
      .join("");
    const form =
      '<form class="toolbar" id="track-form"><label class="search-box"><input id="track-code" placeholder="ابحث برقم التبرع أو الطلب" aria-label="رقم التبرع أو الطلب"></label><button class="btn btn-quiet">بحث</button></form><div id="track-result"></div>';
    return (
      heading(
        "رحلة التبرع",
        "تتبع الاستلام",
        "تابع حالة الطلب من قبول المطعم إلى تسليم الطعام.",
      ) +
      form +
      '<div class="notice route-preparation"><strong>تجهيز خوارزمية أقصر مسار</strong><p>ستكون نقطة الانطلاق عنوان المطعم، والوجهة موقع الجمعية. يلزم حفظ إحداثيات latitude و longitude لكل موقع قبل ربط الخوارزمية. هذا القسم يعرض التتبع الحالي ولا يحسب مسارًا بعد.</p></div><div class="section-title"><div><h2>عمليات الاستلام</h2><p>الطلبات المؤكدة من المطاعم</p></div></div><div class="tracking-list">' +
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
    bindDashboard();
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
              "ستُستعاد البيانات التجريبية الأصلية على هذا الجهاز. هل تريد المتابعة؟",
            )
          ) {
            db = JSON.parse(JSON.stringify(seed));
            storage.write();
            localStorage.removeItem(KEY + ":session");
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
    const form = byId("track-form");
    if (form)
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        trackSearch(byId("track-code").value);
      });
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
      '<div class="details-inner"><div class="modal-head"><span class="kicker">تفاصيل التبرع</span><button type="button" class="close-button" data-close>×</button></div><div class="food-cover ' +
      safe(d.tone) +
      '"><span class="food-emoji">' +
      safe(d.emoji) +
      "</span></div><h2>" +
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
    const submitButton =
      e.submitter || form.querySelector('button[type="submit"]');
    const submitLabel = submitButton ? submitButton.innerHTML : "";
    form.dataset.submitting = "true";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "جارٍ إرسال التبرع…";
    }
    try {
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
            pickup: donation.pickup,
            expires_at: donation.expiry,
            notes: donation.notes,
            status: "review",
            emoji: donation.emoji,
            tone: donation.tone,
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
      toast(authMessage(error));
    } finally {
      form.dataset.submitting = "false";
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = submitLabel;
      }
    }
  });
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
  function boot() {
    user = null;
    welcome();
  }
  boot();
})();
