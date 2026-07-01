// --- كود تغيير الفيديوهات ---
const video = document.querySelector('.hero-vid video'); 
const nextButton = document.querySelector('.next-btn');
const movieList = ['hero-1.mp4', 'hero-2.mp4', 'hero-3.mp4', 'hero-4.mp4'];
let index = 0;

nextButton.addEventListener('click', function() {
    index = (index + 1) % movieList.length;
    video.src = movieList[index];
    video.load();
    video.play();
});

// --- كود محرك البحث (Gemini) ---
async function handleSearch() {
    const inputElement = document.getElementById('main-search-input');
    const query = inputElement.value;
    const resultsDiv = document.getElementById('search-results');
    
    // ضع مفتاحك هنا بين علامتي التنصيص
    const API_KEY = "AQ.Ab8RN6JOvqJGnMH-kkki58ue0WjiK2SHuQReYN4X2BAgJxrhCw"; 

    if (!query.trim()) return;

    // رسالة أثناء الانتظار
    resultsDiv.innerHTML = `<div class="thinking-loader"><span></span><span></span><span></span></div>`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
    contents: [{
        parts: [{
            text: "You are a smart and creative assistant. Answer in English only, regardless of the language of the question. The question is: " + query
        }]
    }]
})
        });

        const data = await response.json();
        
        if (data.candidates && data.candidates[0].content.parts[0].text) {
            const reply = data.candidates[0].content.parts[0].text;
            // استخدام مكتبة marked لعرض الرد بشكل جميل
            resultsDiv.innerHTML = `<div class="ai-reply">${marked.parse(reply)}</div>`;
        } else {
            resultsDiv.innerHTML = "sorry, I couldn't find an answer to your question.";
        }
    } catch (error) {
        console.error(error);
        resultsDiv.innerHTML = "An error occurred while connecting. Please check your API key and permissions.";
    }
}

// تشغيل البحث عند الضغط على زر Enter
document.getElementById('main-search-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        handleSearch();
    }
});




function simpleChat() {
    const input = document.getElementById('user-input');
    const history = document.getElementById('chat-history');
    const text = input.value;
    
    if (!text) return;

    // إضافة سؤال المستخدم
    history.innerHTML += `<div class="user-msg">${text}</div>`;
    
    // محرك الإجابات (يمكنك إضافة أي سؤال وإجابة هنا)
    let reply = "عذراً، لا أفهم هذا السؤال حالياً. اسألني عن 'من أنت؟' أو 'الموقع بيعمل إيه؟'";
    
    if (text.includes("من أنت")) reply = "أنا مساعدك الذكي الخاص بموقع زين، مصمم لمساعدتك!";
    if (text.includes("الموقع")) reply = "هذا الموقع هو معرض أعمالي المطور بأحدث تقنيات الـ AI.";

    // إضافة رد البوت
    setTimeout(() => {
        history.innerHTML += `<div class="bot-msg">${reply}</div>`;
        history.scrollTop = history.scrollHeight;
    }, 500);

    input.value = "";
}

