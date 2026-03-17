/**
 * MAULABS AI ENGINE - PROFESSIONAL EDITION (SECURE VERCEL VERSION)
 * Client-Side Logic: Handles UI and communication with /api/chat
 */

async function callAIBot(userInput) {
    const messageArea = document.getElementById('chat-messages');
    const tanyaLower = userInput.toLowerCase().trim();
    
    // 1. INDIKATOR LOADING (iOS Style)
    const loadingId = "loading-" + Date.now();
    const loadingDiv = document.createElement('div');
    loadingDiv.id = loadingId;
    loadingDiv.className = "flex flex-col items-start gap-1 new-message shrink-0 mb-4";
    loadingDiv.innerHTML = `
        <div class="px-5 py-3 bg-white dark:bg-slate-800 rounded-[1.5rem] rounded-tl-none shadow-sm border border-gray-100 dark:border-slate-700/50 flex gap-1">
            <span class="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
            <span class="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></span>
            <span class="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.5s]"></span>
        </div>
    `;
    messageArea.appendChild(loadingDiv);
    messageArea.scrollTo({ top: messageArea.scrollHeight, behavior: 'smooth' });

    let jawabanLocal = "";

    // 2. PROFESSIONAL HARDCODED LOGIC (Hemat API Quota)
    if (/(jasa|layanan|produk|solusi|servis)/i.test(tanyaLower)) {
        jawabanLocal = "Terima kasih atas ketertarikan Anda. Maulabs menyediakan solusi digital komprehensif:\n\n1. **Web Development:** Pengembangan sistem informasi, e-commerce, dan landing page.\n2. **UI/UX Design:** Perancangan antarmuka pengguna yang modern dan fungsional.\n3. **Sistem Integrasi:** Perancangan database dan arsitektur sistem.\n\nLayanan mana yang ingin Anda diskusikan lebih lanjut?";
    }
    else if (/(kontak|wa|whatsapp|hubungi|email)/i.test(tanyaLower)) {
        jawabanLocal = "Anda dapat menghubungi tim profesional kami melalui saluran berikut:\n\n📧 **Email:** hello@maulabs.com\n📱 **WhatsApp:** https://wa.me/628XXXXXXXXXX\n\nKami siap melayani kebutuhan bisnis Anda pada jam operasional.";
    }

    // 3. PROFESSIONAL GENERATIVE LOGIC (Direct to Vercel API)
    if (jawabanLocal === "") {
        const systemPrompt = `Anda adalah Maulabs AI, asisten virtual profesional dari Maulabs.
        Gunakan bahasa Indonesia yang formal, sopan, dan berwibawa (Gaya Bisnis).
        Tugas Anda adalah memfasilitasi calon klien yang membutuhkan jasa Web Development dan UI/UX Design.
        Founder: Ruhiyat Putra Maulana (Fullstack Developer).
        Jangan gunakan kata gaul. Fokus pada nilai bisnis dan kualitas.`;

        try {
            // MENGHUBUNGI ENDPOINT INTERNAL (Safe & Private)
            const response = await fetch('/api/chat', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: systemPrompt + "\n\nClient Question: " + userInput }] }],
                    generationConfig: { 
                        temperature: 0.7, 
                        maxOutputTokens: 2048, 
                        topP: 0.95 
                    }
                })
            });

            const data = await response.json();
            
            if (data.candidates && data.candidates[0].content) {
                jawabanLocal = data.candidates[0].content.parts[0].text;
            } else {
                jawabanLocal = "Mohon maaf, terjadi kendala teknis pada sistem kami. Silakan ulangi beberapa saat lagi atau hubungi kami via WhatsApp.";
            }
        } catch (error) {
            console.error("AI Error:", error);
            jawabanLocal = "Maaf, koneksi ke server kami terputus. Silakan hubungi admin Maulabs melalui kontak yang tersedia.";
        }
    }

    // 4. FINAL RENDER
    if (document.getElementById(loadingId)) document.getElementById(loadingId).remove();
    displayAIResponse(jawabanLocal);
}

/**
 * Merender pesan AI ke dalam jendela chat
 */
function displayAIResponse(text) {
    const messageArea = document.getElementById('chat-messages');
    messageArea.classList.remove('justify-end'); 

    const div = document.createElement('div');
    div.className = "flex flex-col items-start gap-1 new-message shrink-0 mb-4";
    div.innerHTML = `
        <div class="px-5 py-3 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-[1.5rem] rounded-tl-none shadow-sm border border-gray-100 dark:border-slate-700/50 max-w-[90%] text-[15px] leading-relaxed">
            ${text.replace(/\n/g, '<br>')}
        </div>
        <span class="text-[9px] font-bold text-slate-400 uppercase ml-2 tracking-widest italic">🛡️ Maulabs AI Official</span>
    `;
    
    messageArea.appendChild(div);
    messageArea.scrollTo({ top: messageArea.scrollHeight, behavior: 'smooth' });
}