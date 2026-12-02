const cards =document.querySelectorAll('.card');
const toast =document.getElementById('toast');
cards.forEach(card => {
    card.addEventListener('click',()=>{
const serviceName = card.querySelector('h3').textContent;
        
        const orderMessage = `السلام عليكم لمحة، حاب أطلب تصميم: ${serviceName} ✨`;

        navigator.clipboard.writeText(orderMessage).then(() => {
            showToast(`تم نسخ رسالة طلب "${serviceName}"! الصقها في إنستغرام`);
        });
    });
});
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

   
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

const previewsData = {
  bio: {
    badge: "نموذج: صفحة بايو",
    orderText: "مرحباً لمحة، حاب أطلب تصميم صفحة بايو (Bio Link) بهويتي الخاصة.",
    html: `
      <div style="background: linear-gradient(180deg, #e0f2fe, #ede9fe); padding: 14px; border-radius: 16px;">
        <div class="mock-avatar" style="background:#ffffff; color:#0284c7;">إ</div>
        <h4 class="mock-title">استوديو إطار للتصوير</h4>
        <p class="mock-sub">تصوير منتجات وهويات بصرية • جدة</p>
        <a href="#preview" onclick="return false;" class="mock-pill">📸 معرض الأعمال السابقة</a>
        <a href="#preview" onclick="return false;" class="mock-pill">📦 باقات تصوير المتاجر</a>
        <a href="#preview" onclick="return false;" class="mock-pill" style="background:#dcfce7;">💬 حجز موعد جلسة</a>
      </div>
    `
  },
  menu: {
    badge: "نموذج: منيو وقائمة أسعار",
    orderText: "مرحباً لمحة، حاب أطلب تصميم منيو رقمي / قائمة أسعار لمشروعي.",
    html: `
      <div style="background: linear-gradient(180deg, #dcfce7, #ffedd5); padding: 14px; border-radius: 16px;">
        <div class="mock-avatar" style="background:#ffffff; color:#15803d;">☕</div>
        <h4 class="mock-title">مقهى نسمة المختص</h4>
        <p class="mock-sub">قائمة المشروبات والحلويات</p>
        <div class="mock-row"><span>سبانش لاتيه بارد</span><span class="mock-price">18 ر.س</span></div>
        <div class="mock-row"><span>ماتشا كلاسيك</span><span class="mock-price">21 ر.س</span></div>
        <div class="mock-row"><span>كوكيز كلاسيك</span><span class="mock-price">14 ر.س</span></div>
      </div>
    `
  },
  invite: {
    badge: "نموذج: دعوة إلكترونية",
    orderText: "مرحباً لمحة، حاب أطلب تصميم بطاقة دعوة إلكترونية لمناسبتي.",
    html: `
      <div style="background: linear-gradient(180deg, #ffedd5, #fce7f3); padding: 14px; border-radius: 16px;">
        <div class="mock-avatar" style="background:#ffffff; color:#db2777;">🎓</div>
        <h4 class="mock-title">دعوة حفل تخرج</h4>
        <p class="mock-sub">يسعدنا حضوركم ومشاركتنا فرحة التخرج</p>
        <div class="mock-pill">📅 الخميس • ١٥ شوال</div>
        <div class="mock-pill">🕗 الساعة ٨:٣٠ مساءً</div>
        <a href="#preview" onclick="return false;" class="mock-pill" style="background:#e0f2fe;">📍 عرض الموقع على الخريطة</a>
      </div>
    `
  },
  policy: {
    badge: "نموذج: سياسات المتجر",
    orderText: "مرحباً لمحة، حاب أطلب تصميم صفحة سياسات وأسئلة شائعة لمتجري.",
    html: `
      <div style="background: linear-gradient(180deg, #fce7f3, #e0f2fe); padding: 14px; border-radius: 16px;">
        <div class="mock-avatar" style="background:#ffffff; color:#0369a1;">📋</div>
        <h4 class="mock-title">سياسات متجر سحابة</h4>
        <p class="mock-sub">كل ما يهمك قبل إتمام طلبك</p>
        <div class="mock-pill" style="text-align:right;">⏱️ <strong>مدة التنفيذ:</strong> ٢ إلى ٤ أيام عمل</div>
        <div class="mock-pill" style="text-align:right;">🚚 <strong>الشحن:</strong> توصيل لجميع مناطق المملكة</div>
        <div class="mock-pill" style="text-align:right;">🔄 <strong>الاستبدال:</strong> خلال ٣ أيام من الاستلام</div>
      </div>
    `
  },
  pricing: {
    badge: "نموذج: الأسعار والسياسات",
    orderText: "مرحباً لمحة، حاب أطلب تصميم صفحة أسعار وسياسات لمشروعي.",
    html: `
      <div style="background: linear-gradient(180deg, #ffedd5, #e0f2fe); padding: 14px; border-radius: 16px;">
        <div class="mock-avatar" style="background:#ffffff; color:#ea580c;">🏷️</div>
        <h4 class="mock-title">الباقات وسياسة الطلب</h4>
        <p class="mock-sub">كل التفاصيل بوضوح قبل إتمام طلبك</p>
        <div class="mock-row"><span>الباقة الأساسية</span><span class="mock-price">79 ر.س</span></div>
        <div class="mock-row"><span>الباقة المتكاملة + QR</span><span class="mock-price">129 ر.س</span></div>
        <div class="mock-pill" style="text-align:right; margin-top:8px;">⏱️ <strong>مدة التنفيذ:</strong> ٢ إلى ٣ أيام عمل</div>
        <div class="mock-pill" style="text-align:right;">💳 <strong>الدفع:</strong> تحويل بنكي لتأكيد الطلب</div>
      </div>
    `
  },
};

let currentOrderMessage = "";

function openPreview(type) {
  const data = previewsData[type] || previewsData.bio;
  document.getElementById("previewBadge").textContent = data.badge;
  document.getElementById("phoneScreen").innerHTML = data.html;
  currentOrderMessage = data.orderText;

  const btn = document.getElementById("copyOrderBtn");
  btn.textContent = "نسخ رسالة طلب هذا التصميم";
  btn.style.background = "linear-gradient(135deg, #7dd3fc, #c4b5fd)";

  document.getElementById("previewModal").classList.add("active");
}

function closePreview() {
  document.getElementById("previewModal").classList.remove("active");
}

function closePreviewOnOverlay(event) {
  if (event.target.id === "previewModal") {
    closePreview();
  }
}

function copyCurrentOrder() {
  const btn = document.getElementById("copyOrderBtn");
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(currentOrderMessage);
  } else {
    const tempInput = document.createElement("textarea");
    tempInput.value = currentOrderMessage;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  }
  btn.textContent = "✓ تم النسخ! الصقها في الخاص";
  btn.style.background = "#86efac";
}