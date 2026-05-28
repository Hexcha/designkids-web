document.addEventListener("DOMContentLoaded", function() {
    // =========================================
    // 1. EKRAN GEÇİŞLERİ & KİLİT KONTROLÜ
    // =========================================
    let kediAcik = localStorage.getItem("kediAcik") === "true";

    function ekranDegistir(hedefEkranId) {
        document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
        const hedef = document.getElementById(hedefEkranId);
        if (hedef) {
            hedef.style.display = 'block';
            if (hedefEkranId === 'gameScreen') baslatOyun();
            if (hedefEkranId === 'photoScreen') varsayilanCanvasCiz();
            if (hedefEkranId === 'infoScreen') bilgiAviniDoldur();
            if (hedefEkranId === 'pixelCatScreen') pixelKediyiCiz();
        }
    }

    document.getElementById('btnOyunModu')?.addEventListener('click', () => ekranDegistir('gameScreen'));
    document.getElementById('btnFotoModu')?.addEventListener('click', () => ekranDegistir('photoScreen'));
    document.getElementById('btnBilgiAvi')?.addEventListener('click', () => ekranDegistir('infoScreen'));

    document.querySelectorAll('.geri-don-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const target = e.target.getAttribute('data-target');
            if(target) ekranDegistir(target);
        });
    });

    // =========================================
    // 2. PIXEL KEDİ BOYAMA MANTIĞI
    // =========================================
    const kediMap = [
        [1,0,0,0,0,0,0,0,0,1],
        [1,1,0,0,0,0,0,0,1,1],
        [1,3,1,1,1,1,1,1,3,1],
        [1,2,2,2,2,2,2,2,2,1],
        [1,2,1,2,2,2,2,1,2,1], 
        [1,2,2,2,3,3,2,2,2,1], 
        [0,1,2,2,2,2,2,2,1,0],
        [0,0,1,1,1,1,1,1,0,0]
    ];
    
    const renkSozlugu = {
        1: "#7C3AED", 
        2: "#FFFFFF", 
        3: "#FF4E91"  
    };

    let aktifPixelRenk = null;
    let toplamBoyanacak = 0;
    let suAnBoyanan = 0;
    let kediCizildiMi = false;

    function pixelKediyiCiz() {
        if(kediCizildiMi) return; 
        
        const grid = document.getElementById("pixelGrid");
        grid.innerHTML = ""; 
        toplamBoyanacak = 0; suAnBoyanan = 0;

        const birNumaraliButon = document.querySelector(".palette-btn[data-color='1']");
        if(birNumaraliButon) birNumaraliButon.style.backgroundColor = renkSozlugu[1];

        kediMap.forEach(row => {
            row.forEach(renkKodu => {
                const cell = document.createElement("div");
                cell.className = "pixel-cell";
                
                if(renkKodu === 0) {
                    cell.classList.add("empty");
                } else {
                    cell.textContent = renkKodu;
                    cell.dataset.hedefRenk = renkKodu;
                    toplamBoyanacak++;
                    
                    cell.addEventListener("click", function() {
                        if(this.classList.contains("painted") || !aktifPixelRenk) return;
                        
                        if(aktifPixelRenk == this.dataset.hedefRenk) {
                            this.style.backgroundColor = renkSozlugu[renkKodu];
                            this.classList.add("painted");
                            suAnBoyanan++;
                            
                            if(suAnBoyanan === toplamBoyanacak) {
                                setTimeout(() => {
                                    try { new Audio('kedi.mp3').play(); } catch(e){}
                                    if (typeof confetti === "function") confetti({ particleCount: 300, spread: 120 });
                                    alert("HARİKA! Kediyi tamamladın! 🎉");
                                }, 300);
                            }
                        } else {
                            this.style.backgroundColor = "#ffcccc";
                            setTimeout(() => this.style.backgroundColor = "#e5e7eb", 300);
                        }
                    });
                }
                grid.appendChild(cell);
            });
        });

        document.querySelectorAll(".palette-btn").forEach(btn => {
            btn.addEventListener("click", function() {
                document.querySelectorAll(".palette-btn").forEach(b => b.classList.remove("active"));
                this.classList.add("active");
                aktifPixelRenk = this.dataset.color;
            });
        });

        kediCizildiMi = true;
    }

    // =========================================
    // 3. BİLGİ AVI TABLOSU 
    // =========================================
    const basicColors = [
        { name: "Siyah (Black)", hex: "#000000", rgb: "(0,0,0)" },
        { name: "Beyaz (White)", hex: "#FFFFFF", rgb: "(255,255,255)" },
        { name: "Kırmızı (Red)", hex: "#FF0000", rgb: "(255,0,0)" },
        { name: "Parlak Yeşil (Lime)", hex: "#00FF00", rgb: "(0,255,0)" },
        { name: "Mavi (Blue)", hex: "#0000FF", rgb: "(0,0,255)" },
        { name: "Sarı (Yellow)", hex: "#FFFF00", rgb: "(255,255,0)" },
        { name: "Camgöbeği (Cyan)", hex: "#00FFFF", rgb: "(0,255,255)" },
        { name: "Pembe / Macenta", hex: "#FF00FF", rgb: "(255,0,255)" },
        { name: "Gri (Gray)", hex: "#808080", rgb: "(128,128,128)" },
        { name: "Mor (Purple)", hex: "#800080", rgb: "(128,0,128)" },
        { name: "Turuncu (Orange)", hex: "#FFA500", rgb: "(255,165,0)" },
        { name: "Turkuaz (Turquoise)", hex: "#40E0D0", rgb: "(64,224,208)" }
    ];

    function bilgiAviniDoldur() {
        const container = document.getElementById('infoGrid');
        if(!container || container.innerHTML.includes("<table")) return; 
        
        let tableHTML = `<table class="color-table"><thead><tr><th>Renk</th><th>İsim</th><th>HEX</th><th>RGB</th></tr></thead><tbody>`;
        basicColors.forEach(c => {
            tableHTML += `<tr><td><div class="table-color-box" style="background-color: ${c.hex};"></div></td><td class="t-name">${c.name}</td><td><span class="t-code">${c.hex}</span></td><td><span class="t-code">${c.rgb}</span></td></tr>`;
        });
        container.innerHTML = tableHTML + `</tbody></table>`;
    }

    // =========================================
    // 4. RENK OYUNU & MARKET MANTIĞI
    // =========================================
    var rgbHedef = document.getElementById("rgbHedef");
    var hexHedef = document.getElementById("hexHedef");
    var tekrardene = document.querySelector(".tekrardene");
    var baslikbar = document.querySelector("#baslikbar");
    var kutuContainer = document.querySelector("#kutu-container");
    
    var toplamPuan = 0; 
    var toplamPuan = parseInt(localStorage.getItem("kayitliPuan")) || 0; 
    var denemeSayisi = 0; var aktifMod = "easy";
    var puanTablosuHard = [100, 80, 50, 30, 20, 10]; 
    var puanTablosuEasy = [50, 30, 10];              

    function puanGuncelle() { 
       
        document.getElementById("toplamPuanGosterge").textContent = toplamPuan; 
        
        localStorage.setItem("kayitliPuan", toplamPuan);
    }

    
    puanGuncelle();
    function baslatOyun() { if (!window.location.hash) window.location.hash = "easy"; checkHash(); }

    document.querySelector("#easy")?.addEventListener("click", function() { aktifMod = "easy"; window.location.hash = "easy"; checkHash(); });
    document.querySelector("#hard")?.addEventListener("click", function() { aktifMod = "hard"; window.location.hash = "hard"; checkHash(); });
    document.getElementById("yeniRenkBtn")?.addEventListener("click", () => checkHash());

    function kutulariOlustur(kutuSayisi) {
        if(!kutuContainer) return;
        kutuContainer.innerHTML = ""; denemeSayisi = 0; 
        tekrardene.textContent = "";
        baslikbar.style.backgroundColor = "var(--teal)";

        var kutular = [];
        for (var i = 0; i < kutuSayisi; i++) {
            var R = parseInt(Math.random() * 256), G = parseInt(Math.random() * 256), B = parseInt(Math.random() * 256);
            var kutu = document.createElement("div"); kutu.classList.add("kutu");
            kutu.style.backgroundColor = `rgb(${R}, ${G}, ${B})`;
            kutular.push(kutu);
            
            kutu.addEventListener("click", function() {
                if (tekrardene.textContent.includes("KAZANDIN")) return;
                var tiklananRenk = this.style.backgroundColor.replace(/\s+/g, '');
                var hedefRenk = rgbHedef.textContent.toLowerCase().replace(/\s+/g, '');

                if (tiklananRenk === hedefRenk) {
                    baslikbar.style.backgroundColor = tiklananRenk;
                    var kazanilan = (aktifMod === "hard") ? (puanTablosuHard[denemeSayisi] || 10) : (puanTablosuEasy[denemeSayisi] || 10);
                    toplamPuan += kazanilan; puanGuncelle();
                    tekrardene.innerHTML = `KAZANDIN! <span style='color:var(--teal)'>+${kazanilan}</span>`;
                    kutular.forEach(k => { k.style.backgroundColor = tiklananRenk; k.style.visibility = "visible"; });
                } else {
                    this.style.visibility = "hidden"; denemeSayisi++;
                    tekrardene.textContent = "TEKRAR DENE";
                    tekrardene.style.color = "var(--pink)";
                }
            });
            kutuContainer.appendChild(kutu);
        }
        
        var x = parseInt(Math.random() * kutuSayisi);
        var secilenRenk = kutular[x].style.backgroundColor;
        var rgbDegerleri = secilenRenk.match(/\d+/g);
        if(rgbDegerleri && rgbDegerleri.length === 3) {
            var hex = "#" + (1 << 24 | parseInt(rgbDegerleri[0]) << 16 | parseInt(rgbDegerleri[1]) << 8 | parseInt(rgbDegerleri[2])).toString(16).slice(1).toUpperCase();
            if(rgbHedef) rgbHedef.textContent = secilenRenk;
            if(hexHedef) hexHedef.textContent = hex;
        }
    }

    function checkHash() {
        if (window.location.hash === "#easy") { 
            document.querySelector("#easy").classList.add("active"); document.querySelector("#hard").classList.remove("active");
            aktifMod = "easy"; kutulariOlustur(3); 
        } else { 
            document.querySelector("#hard").classList.add("active"); document.querySelector("#easy").classList.remove("active");
            aktifMod = "hard"; kutulariOlustur(6); 
        }
    }

    // =========================================
    // 5. MARKET VE KEDİ KİLİDİ KONTROLÜ
    // =========================================
    var cuzdan = document.getElementById("puanCuzdani"), marketModal = document.getElementById("marketModal");
    var btnPixelKedi = document.getElementById("btnPixelKediAl");

    cuzdan?.addEventListener("click", () => {
        document.getElementById("marketPuan").textContent = toplamPuan;
        
        if(kediAcik && btnPixelKedi) {
            btnPixelKedi.textContent = "🎨 Pixel Kediyi Boya (AÇIK)";
            btnPixelKedi.setAttribute("data-fiyat", "0");
            btnPixelKedi.style.backgroundColor = "var(--purple)";
        }

        document.querySelectorAll(".odul-btn").forEach(btn => {
            var f = parseInt(btn.getAttribute("data-fiyat"));
            btn.disabled = (toplamPuan < f && f > 0); 
        });
        marketModal.style.display = "flex";
    });

    document.getElementById("marketKapat")?.addEventListener("click", () => marketModal.style.display = "none");
    
    document.querySelectorAll(".odul-btn").forEach(btn => {
        btn.addEventListener("click", function() {
            var odulTipi = this.getAttribute("data-odul");
            var f = parseInt(this.getAttribute("data-fiyat"));
            
            if (toplamPuan >= f || (odulTipi === "pixelkedi" && kediAcik)) {
                toplamPuan -= f; 
                puanGuncelle(); 
                marketModal.style.display = "none";
                
                if(odulTipi === "pixelkedi") {
                    kediAcik = true;
                    localStorage.setItem("kediAcik", "true"); 
                    ekranDegistir('pixelCatScreen');
                } else {
                    oynatAnimasyon(odulTipi);
                }
            }
        });
    });

    function oynatAnimasyon(tip) {
        try {
            if (tip === "konfeti") { new Audio('audios/konfeti.mp3').play(); if (typeof confetti === "function") confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } }); } 
            else if (tip === "araba") { new Audio('audios/araba.mp3').play(); let a = document.createElement("div"); a.className="anim-araba"; a.textContent="🏎️"; document.body.appendChild(a); setTimeout(()=>a.remove(),3000); } 
            else if (tip === "roket") { new Audio('audios/roket.mp3').play(); let r = document.createElement("div"); r.className="anim-roket"; r.textContent="🚀"; document.body.appendChild(r); setTimeout(()=>r.remove(),2000); } 
            else if (tip === "kedi") { new Audio('audios/kedi.mp3').play(); let k = document.createElement("div"); k.className="anim-kedi"; k.innerHTML="🐱"; document.body.appendChild(k); setTimeout(()=>k.remove(),2000); }
        } catch (e) {}
    }

    // =========================================
    // 6. FOTOĞRAF DEDEKTİFİ MANTIĞI
    // =========================================
    const canvas = document.getElementById('photoCanvas');
    let ctx = canvas ? canvas.getContext('2d', { willReadFrequently: true }) : null;

    function varsayilanCanvasCiz() {
        if (!canvas || !ctx) return;
        const img = new Image(); img.src = 'images/orman.jpg'; 
        img.onload = () => {
            const scale = (img.width > 800) ? 800 / img.width : 1;
            canvas.width = img.width * scale; canvas.height = img.height * scale;
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.onerror = () => {
            canvas.width = 600; canvas.height = 400;
            ctx.fillStyle = "var(--yellow)"; ctx.fillRect(0, 0, 600, 400);
            ctx.fillStyle = "var(--text)"; ctx.font = "bold 20px Nunito"; ctx.textAlign = "center";
            ctx.fillText("orman.jpg bulunamadı!", 300, 200);
        };
    }

    document.getElementById('imageUpload')?.addEventListener('change', e => {
        if(!e.target.files[0]) return;
        const reader = new FileReader();
        reader.onload = ev => {
            const img = new Image();
            img.onload = () => {
                const scale = (img.width > 800) ? 800 / img.width : 1;
                canvas.width = img.width * scale; canvas.height = img.height * scale;
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(e.target.files[0]);
    });

    canvas?.addEventListener('mousedown', e => {
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (canvas.width / rect.width);
        const y = (e.clientY - rect.top) * (canvas.height / rect.height);
        if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return;

        const p = ctx.getImageData(x, y, 1, 1).data;
        const hex = "#" + (1 << 24 | p[0] << 16 | p[1] << 8 | p[2]).toString(16).slice(1).toUpperCase();
        const rgbStr = `rgb(${p[0]}, ${p[1]}, ${p[2]})`;
        
        document.getElementById('colorPreviewBox').style.backgroundColor = rgbStr;
        document.getElementById('hexDisplay').textContent = hex;
        document.getElementById('rgbDisplay').textContent = rgbStr;
    });

    // =======================================================
    // YENİ EKLENEN KISIM: URL KONTROLÜ (EN SONA ALINDI!)
    // =======================================================
    const urlParams = new URLSearchParams(window.location.search);
    const modIsteği = urlParams.get('mode');

    if (modIsteği === 'game') {
        ekranDegistir('gameScreen');
    } else if (modIsteği === 'photo') {
        ekranDegistir('photoScreen');
    } else if (modIsteği === 'info') {
        ekranDegistir('infoScreen');
    } else {
        ekranDegistir('homeScreen'); // Direkt girilirse ana menüyü aç
    }
});