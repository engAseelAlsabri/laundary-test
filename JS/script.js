// document.addEventListener('DOMContentLoaded', () => {
    
//     // Elements
//     const header = document.querySelector('.header');
//     const mobileToggle = document.getElementById('mobile-toggle');
//     const navLinks = document.getElementById('navbar'); // Actually the nav element containing the ul
//     const navLinksList = document.querySelector('.nav-links'); // The ul itself
//     const contactForm = document.getElementById('contactForm');
    
//     // Mobile Menu Toggle
//     if (mobileToggle) {
//         mobileToggle.addEventListener('click', () => {
//             navLinksList.classList.toggle('active');
            
//             // Change icon based on state
//             const icon = mobileToggle.querySelector('i');
//             if (navLinksList.classList.contains('active')) {
//                 icon.classList.remove('fa-bars');
//                 icon.classList.add('fa-times');
//             } else {
//                 icon.classList.remove('fa-times');
//                 icon.classList.add('fa-bars');
//             }
//         });
//     }

//     // Close Mobile Menu on Link Click
//     document.querySelectorAll('.nav-links a').forEach(link => {
//         link.addEventListener('click', () => {
//             navLinksList.classList.remove('active');
//             const icon = mobileToggle.querySelector('i');
//             icon.classList.remove('fa-times');
//             icon.classList.add('fa-bars');
//         });
//     });

//     // Sticky Header Scroll Effect
//     window.addEventListener('scroll', () => {
//         if (window.scrollY > 50) {
//             header.classList.add('scrolled');
//         } else {
//             header.classList.remove('scrolled');
//         }
//     });

//     // Form Validation & Submission
//     if (contactForm) {
//         contactForm.addEventListener('submit', (e) => {
//             e.preventDefault();
            
//             // Basic Validation
//             const name = document.getElementById('name').value.trim();
//             const phone = document.getElementById('phone').value.trim();
//             const message = document.getElementById('message').value.trim();
            
//             if (name === '' || phone === '' || message === '') {
//                 alert('الرجاء ملء جميع الحقول المطلوبة');
//                 return;
//             }
            
//             // Validate Phone (Simple check for digits)
//             const phoneRegex = /^[0-9]+$/;
//             if (!phoneRegex.test(phone) || phone.length < 10) {
//                 alert('الرجاء إدخال رقم هاتف صحيح');
//                 return;
//             }
            
//             // Simulate Success
//             alert(`شكراً لك يا ${name}! تم استلام رسالتك وسنتواصل معك قريباً.`);
//             contactForm.reset();
//         });
//     }

//     // Smooth Scroll Offset (Optional fallback if CSS scroll-padding isn't enough/used)
//     // Adding scroll padding dynamically to html or body requires CSS really.
//     // But we can add a smooth scroll polyfill or logic here if needed.
//     // Modern browsers handle 'scroll-behavior: smooth' well.
// });


// function initHeader() {
//   const mobileToggle = document.getElementById("mobile-toggle");
//   const navLinksList = document.querySelector(".nav-links");

//   if (!mobileToggle || !navLinksList) return;

//   mobileToggle.addEventListener("click", () => {
//     navLinksList.classList.toggle("active");

//     const icon = mobileToggle.querySelector("i");
//     icon.classList.toggle("fa-bars");
//     icon.classList.toggle("fa-times");
//   });
// }




// function initHeader() {
//   const mobileToggle = document.getElementById("mobile-toggle");
//   const navLinks = document.querySelector(".nav-links");
//   const overlay = document.getElementById("menu-overlay");

//   if (!mobileToggle || !navLinks || !overlay) return;

//   // فتح المنيو
//   mobileToggle.addEventListener("click", () => {
//     navLinks.classList.add("active");
//     overlay.classList.add("active");

//     const icon = mobileToggle.querySelector("i");
//     icon.classList.remove("fa-bars");
//     icon.classList.add("fa-times");
//   });

//   // دالة إغلاق
//   function closeMenu() {
//     navLinks.classList.remove("active");
//     overlay.classList.remove("active");

//     const icon = mobileToggle.querySelector("i");
//     icon.classList.remove("fa-times");
//     icon.classList.add("fa-bars");
//   }

//   // إغلاق بالضغط على overlay
//   overlay.addEventListener("click", closeMenu);

//   // إغلاق بالضغط على أي لينك
//   navLinks.querySelectorAll("a").forEach(link => {
//     link.addEventListener("click", closeMenu);
//   });
// }


function initHeader() {
  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinks = document.querySelector(".nav-links");
  const overlay = document.getElementById("menu-overlay");

  if (!mobileToggle || !navLinks || !overlay) return;

  mobileToggle.addEventListener("click", () => {
    navLinks.classList.add("active");
    overlay.classList.add("active");
  });

  function closeMenu() {
    navLinks.classList.remove("active");
    overlay.classList.remove("active");
  }

  // 👈 مهم جدًا: بس لما تضغط خارج المينو
  overlay.addEventListener("click", closeMenu);

  // 👈 سيب اللينك يتنقل الأول ثم اقفل
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      setTimeout(closeMenu, 100);
    });
  });
}

