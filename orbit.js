
document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.getElementById("orbit");
  if (!wrapper) return;

  const ring = wrapper.querySelector(".orbit-ring");
  const items = Array.from(ring.querySelectorAll(".orbit-item"));
  const centerImg = document.getElementById("orbitCenterImg");
  const card = wrapper.querySelector(".orbit-center-card");
  const social = wrapper.querySelector(".orbit-social");

  if (!items.length) return;

  const count = items.length;
  const stepDeg = 360 / count;

  // حساب نصف قطر المسار بناءً على حجم الحلقة نفسها
  function calcRadius() {
    const ringRect = ring.getBoundingClientRect();
    return ringRect.width / 2; // مركز الصور يمر تقريبًا من منتصف الخط
  }

  let radius = calcRadius();
  window.addEventListener("resize", () => {
    radius = calcRadius();
    placeItems();
  });

  // توزيع الصور على محيط الدائرة (مرّة واحدة)
  function placeItems() {
    items.forEach((item, i) => {
      const angleDeg = -90 + i * stepDeg; // البداية من الأعلى
      const rad = angleDeg * (Math.PI / 180);
      const x = radius * Math.cos(rad);
      const y = radius * Math.sin(rad);
      item.style.transform =
        `translate(-50%, -50%) translate(${x}px, ${y}px)`;
    });
  }

  placeItems();

  let currentIndex = 0;
  let currentRotation = 0;

  function animateCard() {
    card.classList.remove("card-animate");
    // إعادة تشغيل الأنيميشن بدون فليكر
    void card.offsetWidth;
    card.classList.add("card-animate");
  }

  // تحديث العنصر النشط + الكارد
  function setActive(index) {
    items.forEach((item, i) => {
      item.classList.toggle("active", i === index);
    });

    const src = items[index].dataset.img;
    if (src) centerImg.src = src;

    // السوشيال تظهر فقط مع أول صورة
    if (index === 0) {
      social.classList.remove("hidden");
    } else {
      social.classList.add("hidden");
    }

    animateCard();
  }

  setActive(currentIndex);

  // خطوة دوران واحدة – مستمرة وسلسة
  function rotateStep() {
    currentRotation -= stepDeg;  // تدوير الحلقة
    ring.style.transform = `rotate(${currentRotation}deg)`;

    currentIndex = (currentIndex + 1) % count;
    setActive(currentIndex);
  }

  // دوران تلقائي – تقدر تزود/تنقص الزمن لو حبيت
  let interval = setInterval(rotateStep, 2600);

  // عند الضغط على صورة: نجعلها هي اللي فوق
  items.forEach((item, index) => {
    item.addEventListener("click", () => {
      // لو تحب الدوران يستمر بعد الضغط، احذف السطرين التاليين
      clearInterval(interval);
      interval = null;

      const diff = (index - currentIndex + count) % count;
      currentRotation -= diff * stepDeg;
      ring.style.transform = `rotate(${currentRotation}deg)`;

      currentIndex = index;
      setActive(currentIndex);
    });
  });
});

