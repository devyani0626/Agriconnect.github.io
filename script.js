// Animate hero image on scroll
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-img');
    if(hero){
        const scrollPos = window.scrollY;
        hero.style.transform = `translateY(${scrollPos * 0.2}px) scale(1.05)`;
    }
});

// Card hover ripple effect
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = "scale(1.08)";
        card.style.boxShadow = "0 8px 25px #999";
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = "scale(1)";
        card.style.boxShadow = "0 0 10px #ccc";
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if(href.startsWith('#')){
            e.preventDefault();
            document.querySelector(href).scrollIntoView({behavior:'smooth'});
        }
    });
});

// Alert for PDF download
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        if(btn.textContent.includes('PDF')){
            alert('Your PDF is being downloaded!');
        }
    });
});

// Simple Chatbot popup (optional)
function initChatbot(){
    const chatBtn = document.createElement('button');
    chatBtn.textContent = "Chat with AgriBot";
    chatBtn.className = "btn";
    chatBtn.style.position = "fixed";
    chatBtn.style.bottom = "20px";
    chatBtn.style.right = "20px";
    chatBtn.style.zIndex = "1000";
    document.body.appendChild(chatBtn);

    chatBtn.addEventListener('click', () => {
        alert("Hello! I'm AgriBot. Ask me about crop advice, market prices, or loans!");
    });
}
window.onload = initChatbot;
