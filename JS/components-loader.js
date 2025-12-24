// // Function Load
// async function loadComponent(targetId, filePath) {
//   const target = document.getElementById(targetId);
//   if (!target) return;

//   try {
//     const res = await fetch(filePath);
//     const html = await res.text();
//     target.innerHTML = html;
//   } catch (err) {
//     console.error("Error loading component:", filePath, err);
//   }
// }

// document.addEventListener("DOMContentLoaded", () => {
//   // Header Load
//   loadComponent("header-root", "componenets/header/header.html");

//   // Home Load
//   loadComponent("home-root", "components/home/home.html").then(() => {
//     if (typeof initOrbit === "function") {
//       initOrbit();
//     }
//   });

//   // Happy Customer Load
//   loadComponent("happy-root", "componenets/happy-customer/happy-customer.html");

//   // About Load
//   loadComponent("about-root", "componenets/about/about.html");

//   // Footer Load
//   loadComponent("footer-root", "components/footer/footer.html");

//   // Our-Values
//   loadComponent("our-values", "componenets/our-values/our-values.html");

//   // Services
//   loadComponent("services", "componenets/services/services.html");

//   // Call
//   loadComponent("call", "componenets/call/call.html");

//   // Our-Customers
//   loadComponent("our-customers", "componenets/our-customers/our-customers.html");

// });




// async function loadComponent(targetId, filePath) {
//   const target = document.getElementById(targetId);
//   if (!target) return;

//   const res = await fetch(filePath);
//   const html = await res.text();
//   target.innerHTML = html;
// }

// document.addEventListener("DOMContentLoaded", async () => {

//   // ⬅️ استنى الهيدر يخلص تحميل
//   await loadComponent("header-root", "componenets/header/header.html");

//   // ⬅️ بعد ما الهيدر يظهر في الصفحة
//   initHeader();

//   // باقي الصفحات
//   loadComponent("happy-root", "componenets/happy-customer/happy-customer.html");
//   loadComponent("about-root", "componenets/about/about.html");
//   loadComponent("our-values", "componenets/our-values/our-values.html");
//   loadComponent("services", "componenets/services/services.html");
//   loadComponent("call", "componenets/call/call.html");
//   loadComponent("our-customers", "componenets/our-customers/our-customers.html");
// });


// ===== Load Component Function =====
async function loadComponent(targetId, filePath) {
  const target = document.getElementById(targetId);
  if (!target) return;

  try {
    const res = await fetch(filePath);
    const html = await res.text();
    target.innerHTML = html;
  } catch (err) {
    console.error("Error loading:", filePath, err);
  }
}

// ===== Load All Components =====
document.addEventListener("DOMContentLoaded", async () => {

  // ⬅️ حمّل الهيدر أولاً
  await loadComponent("header-root", "componenets/header/header.html");

  // ⬅️ شغّل جافاسكربت الهيدر بعد ما يظهر
  if (typeof initHeader === "function") {
    initHeader();
  }

  // باقي المكونات
  loadComponent("happy-root", "componenets/happy-customer/happy-customer.html");
  loadComponent("about-root", "componenets/about/about.html");
  loadComponent("our-values", "componenets/our-values/our-values.html");
  loadComponent("services", "componenets/services/services.html");
  loadComponent("call", "componenets/call/call.html");
  loadComponent("our-customers", "componenets/our-customers/our-customers.html");
});
