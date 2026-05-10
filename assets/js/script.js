// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if(mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'var(--card-bg)';
            navLinks.style.padding = '20px';
            navLinks.style.borderBottom = '1px solid var(--border-color)';
            navLinks.style.boxShadow = 'var(--shadow-md)';
        });
    }

    // Initialize Copy Buttons
    initCopyButtons();
});

function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const textToCopy = this.getAttribute('data-clipboard');
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    const originalText = this.innerText;
                    this.innerText = 'Copied!';
                    this.classList.add('copied');
                    setTimeout(() => {
                        this.innerText = originalText;
                        this.classList.remove('copied');
                    }, 2000);
                });
            }
        });
    });
}

function updateOutputBox(containerId, results) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    results.forEach(text => {
        const resultBox = document.createElement('div');
        resultBox.className = 'result-box';
        
        const textSpan = document.createElement('span');
        textSpan.className = 'result-text';
        textSpan.innerText = text;
        
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.setAttribute('data-clipboard', text);
        copyBtn.innerText = 'Copy';
        
        // Add listener to new button
        copyBtn.addEventListener('click', function() {
            navigator.clipboard.writeText(text).then(() => {
                this.innerText = 'Copied!';
                this.classList.add('copied');
                setTimeout(() => {
                    this.innerText = 'Copy';
                    this.classList.remove('copied');
                }, 2000);
            });
        });
        
        resultBox.appendChild(textSpan);
        resultBox.appendChild(copyBtn);
        container.appendChild(resultBox);
    });
}

// 1. Instagram Bio Generator
window.generateBio = function() {
    const keyword = document.getElementById('bio-keyword')?.value || '';
    const vibe = document.getElementById('bio-vibe')?.value || 'cool';
    
    if(!keyword) {
        alert('Please enter a keyword');
        return;
    }
    
    const bios = [
        `✨ Creating my own sunshine with ${keyword}\n📍 Living in the moment\n🎯 Dream chaser`,
        `👑 Master of ${keyword}\n☕ Coffee & code\n🚀 Building the future`,
        `🌿 ${keyword} enthusiast\n✈️ Catching flights, not feelings\n💡 Always learning`,
        `✨ Making magic happen with ${keyword}\n🎨 Creator & Designer\n🌍 Worldwide`,
        `🔥 Obsessed with ${keyword}\n📈 Leveling up daily\n🎯 Join the journey`
    ];
    
    updateOutputBox('bio-results', bios);
};

// 2. Stylish Text Converter
window.convertText = function() {
    const text = document.getElementById('style-input')?.value || '';
    
    if(!text) {
        alert('Please enter some text');
        return;
    }
    
    const chars = text.split('');
    
    // Mapping for math bold italic
    const boldItalicMap = (char) => {
        const code = char.charCodeAt(0);
        if (code >= 65 && code <= 90) return String.fromCodePoint(code + 119787); // A-Z
        if (code >= 97 && code <= 122) return String.fromCodePoint(code + 119781); // a-z
        return char;
    };
    
    // Mapping for mathematical double-struck
    const doubleStruckMap = (char) => {
        const code = char.charCodeAt(0);
        if (code >= 65 && code <= 90) return String.fromCodePoint(code + 120059); // A-Z
        if (code >= 97 && code <= 122) return String.fromCodePoint(code + 120053); // a-z
        return char;
    };

    // Mapping for fullwidth
    const fullWidthMap = (char) => {
        const code = char.charCodeAt(0);
        if (code >= 33 && code <= 126) return String.fromCharCode(code + 65248);
        if (code === 32) return String.fromCharCode(12288);
        return char;
    };
    
    const results = [
        chars.map(boldItalicMap).join(''),
        chars.map(doubleStruckMap).join(''),
        chars.map(fullWidthMap).join(''),
        text.split('').reverse().join(''),
        chars.map(c => c.toUpperCase() + '✨').join('')
    ];
    
    updateOutputBox('style-results', results);
};

// 3. Username Generator
window.generateUsername = function() {
    const name = document.getElementById('username-input')?.value.replace(/\\s+/g, '') || '';
    
    if(!name) {
        alert('Please enter a base name');
        return;
    }
    
    const prefixes = ['The', 'Real', 'Official', 'Its', 'Daily'];
    const suffixes = ['Vibes', 'Hub', 'HQ', 'World', 'X'];
    
    const results = [
        `${prefixes[Math.floor(Math.random()*prefixes.length)]}${name}`,
        `${name}${suffixes[Math.floor(Math.random()*suffixes.length)]}`,
        `${name}_${Math.floor(Math.random() * 9999)}`,
        `xX_${name}_Xx`,
        `${name.toLowerCase()}.official`
    ];
    
    updateOutputBox('username-results', results);
};

// 4. TikTok Caption Generator
window.generateCaption = function() {
    const topic = document.getElementById('caption-topic')?.value || '';
    
    if(!topic) {
        alert('Please enter a topic');
        return;
    }
    
    const captions = [
        `Wait for the end... 😱 Exploring ${topic} today! #fyp #${topic.replace(/\\s+/g,'')} #viral`,
        `You won't believe this trick for ${topic}! 🤯 Drop a follow for part 2! #trending #${topic.replace(/\\s+/g,'')}`,
        `POV: You just discovered the best ${topic} hack 🎯 #pov #lifehack #${topic.replace(/\\s+/g,'')}`,
        `Storytime: How ${topic} changed my life ✨ #storytime #${topic.replace(/\\s+/g,'')}`,
        `The truth about ${topic} nobody talks about 🤫 #facts #${topic.replace(/\\s+/g,'')}`
    ];
    
    updateOutputBox('caption-results', captions);
};

// 5. Emoji Combiner Tool
window.combineEmojis = function() {
    const input = document.getElementById('emoji-input')?.value || '';
    
    if(!input) {
        alert('Please enter some text');
        return;
    }
    
    const words = input.split(' ');
    const results = [
        words.join(' ✨ '),
        words.join(' 💀 '),
        words.join(' 🥺👉👈 '),
        '✨ ' + words.join(' ') + ' ✨',
        '🔥 ' + words.join(' ') + ' 🔥'
    ];
    
    updateOutputBox('emoji-results', results);
};
