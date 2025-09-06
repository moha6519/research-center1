// ──────────────────────────────────────────────────────────────────────
// 🧠 وظائف الموقع: كتابة بحث - تحليل بيانات - حفظ رسائل الاتصال
// ──────────────────────────────────────────────────────────────────────

// ✍️ حفظ البحث العلمي
function saveResearch() {
    const researchText = document.getElementById('researchInput').value;
    if (!researchText.trim()) {
        alert('يرجى كتابة محتوى البحث أولًا!');
        return;
    }

    const savedDiv = document.getElementById('savedResearch');
    const now = new Date().toLocaleString('ar-EG');
    savedDiv.innerHTML = `
        <h3>✅ تم حفظ البحث بتاريخ: ${now}</h3>
        <div style="background:white; padding:15px; border-radius:8px; margin-top:10px; text-align:right;">
            <strong>محتوى البحث:</strong>
            <p>${researchText}</p>
        </div>
    `;
}

// 📊 تحليل البيانات الإحصائية
function analyzeData() {
    const dataInput = document.getElementById('dataInput').value;
    if (!dataInput.trim()) {
        alert('يرجى إدخال بيانات رقمية مفصولة بفواصل!');
        return;
    }

    const data = dataInput.split(',').map(x => parseFloat(x.trim())).filter(x => !isNaN(x));
    
    if (data.length === 0) {
        alert('لم يتم إدخال أي بيانات صالحة!');
        return;
    }

    const sum = data.reduce((a, b) => a + b, 0);
    const mean = sum / data.length;
    const sorted = [...data].sort((a, b) => a - b);
    const median = sorted.length % 2 === 0 
        ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2 
        : sorted[Math.floor(sorted.length / 2)];
    
    const variance = data.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / data.length;
    const stdDev = Math.sqrt(variance);

    const resultDiv = document.getElementById('analysisResult');
    resultDiv.innerHTML = `
        <h3>📈 نتائج التحليل الإحصائي:</h3>
        <p><strong>عدد القيم:</strong> ${data.length}</p>
        <p><strong>المتوسط الحسابي:</strong> ${mean.toFixed(2)}</p>
        <p><strong>الوسيط:</strong> ${median.toFixed(2)}</p>
        <p><strong>الانحراف المعياري:</strong> ${stdDev.toFixed(2)}</p>
        <p><strong>أصغر قيمة:</strong> ${Math.min(...data)}</p>
        <p><strong>أكبر قيمة:</strong> ${Math.max(...data)}</p>
    `;
}

// 📬 حفظ رسائل الاتصال في localStorage
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;

    if (!name || !email || !message) {
        alert('يرجى ملء جميع الحقول!');
        return;
    }

    // إنشاء كائن للرسالة
    const newMessage = {
        name,
        email,
        message,
        timestamp: new Date().toLocaleString('ar-EG')
    };

    // جلب الرسائل القديمة من localStorage
    let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];

    // إضافة الرسالة الجديدة
    messages.push(newMessage);

    // حفظها مجددًا
    localStorage.setItem('contactMessages', JSON.stringify(messages));

    // عرض الرسالة في الصفحة
    const displayArea = document.createElement('div');
    displayArea.innerHTML = `
        <h3>📬 الرسالة المرسلة:</h3>
        <div style="background:#e8f4fc; padding:15px; border-radius:8px; margin-top:15px; text-align:right;">
            <p><strong>الاسم:</strong> ${name}</p>
            <p><strong>البريد:</strong> ${email}</p>
            <p><strong>المحتوى:</strong> ${message}</p>
            <p><em>⏰ تم الإرسال في: ${newMessage.timestamp}</em></p>
        </div>
    `;
    this.parentNode.appendChild(displayArea);

    alert('✅ تم حفظ رسالتك محليًا!');

    // إعادة تعيين النموذج
    this.reset();

    // عرض كل الرسائل المحفوظة
    showAllMessages();
});

// 👁️ عرض جميع الرسائل المحفوظة
function showAllMessages() {
    const messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    const container = document.getElementById('contact');
    
    // إزالة العرض القديم إن وُجد
    const oldList = document.getElementById('messagesList');
    if (oldList) oldList.remove();

    if (messages.length === 0) return;

    const listDiv = document.createElement('div');
    listDiv.id = 'messagesList';
    listDiv.innerHTML = `
        <h3>📜 جميع الرسائل المحفوظة (${messages.length}) 
            <button onclick="clearAllMessages()" style="float:left; background:#e74c3c; color:white; border:none; padding:5px 10px; border-radius:5px; cursor:pointer;">
                🗑️ مسح الكل
            </button>
        </h3>
    `;

    messages.forEach((msg, index) => {
        listDiv.innerHTML += `
            <div style="background:#f9f9f9; padding:10px; margin:10px 0; border-right:3px solid #3498db; border-radius:5px; text-align:right;">
                <p><strong>${index + 1}. ${msg.name}</strong> - ${msg.timestamp}</p>
                <p><strong>البريد:</strong> ${msg.email}</p>
                <p><strong>الرسالة:</strong> ${msg.message}</p>
            </div>
        `;
    });

    container.appendChild(listDiv);
}

// 🗑️ مسح جميع الرسائل
function clearAllMessages() {
    if (confirm('⚠️ هل أنت متأكد أنك تريد مسح جميع الرسائل؟')) {
        localStorage.removeItem('contactMessages');
        document.getElementById('messagesList').remove();
        alert('✅ تم مسح جميع الرسائل!');
    }
}

// 🚀 عند تحميل الصفحة، اعرض الرسائل المحفوظة
document.addEventListener('DOMContentLoaded', showAllMessages);
// ────────────────────────────────────────────
// 🫧 إنشاء فقاعات متحركة ديناميكيًا
// ────────────────────────────────────────────

function createBubbles() {
    const body = document.body;
    const bubbleCount = 30; // عدد الفقاعات

    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');

        // حجم عشوائي بين 10px و 60px
        const size = Math.random() * 50 + 10;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;

        // موقع أفقي عشوائي
        bubble.style.left = `${Math.random() * 100}%`;

        // تأخير عشوائي لجعل الحركة طبيعية
        const duration = Math.random() * 20 + 10; // بين 10 و 30 ثانية
        bubble.style.animationDuration = `${duration}s`;

        // تأخير بداية الحركة
        const delay = Math.random() * 10;
        bubble.style.animationDelay = `${delay}s`;

        // إضافة الفقاعة للصفحة
        body.appendChild(bubble);
    }
}

// تشغيل إنشاء الفقاعات بعد تحميل الصفحة
document.addEventListener('DOMContentLoaded', createBubbles);