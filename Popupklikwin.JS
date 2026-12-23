
(function () {
    "use strict";

    const IMG = [
        "https://plcl.me/images/KwveR.jpg"
    ];

    function createPopup(config = {}) {

        const BTN1_URL = config.btn1 || "https://example.com/wa";
        const BTN2_URL = config.btn2 || "https://example.com/link";
        const BTN3_URL = config.btn3 || "https://example.com/bonus";
        const BTN4_URL = config.btn4 || "https://example.com/apk";

        const SLIDES = Array.isArray(config.slides) && config.slides.length
            ? config.slides
            : IMG;

        if (document.getElementById("popup_final")) return;

        /* CSS */
        if (!document.getElementById("popup_final_style")) {
            const style = document.createElement("style");
            style.id = "popup_final_style";

            style.textContent = `
                #popup_final {
                    position: fixed;
                    inset: 0;
                    z-index: 2147483647;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: rgba(0,0,0,.75);
                    backdrop-filter: blur(4px);
                    font-family: Arial, sans-serif;
                    padding: 15px;
                    box-sizing: border-box;
                }

                #popup_final .card {
                    width: 340px;
                    max-width: 100%;
                    max-height: 90vh;
                    overflow: auto;
                    background: #111;
                    border-radius: 16px;
                    box-shadow: 0 10px 40px rgba(0,0,0,.5);
                    animation: popupFinalShow .3s ease;
                }

                #popup_final .banner img {
                    display: block;
                    width: 100%;
                    height: auto;
                }

                #popup_final .buttons {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 8px;
                    padding: 12px;
                }

                #popup_final .btn {
                    display: block;
                    background: linear-gradient(135deg,#419c00,#245c00);
                    color: #fff;
                    text-align: center;
                    padding: 12px;
                    border-radius: 8px;
                    text-decoration: none;
                    font-size: 13px;
                    font-weight: bold;
                }

                #popup_final .closeX {
                    display: block;
                    width: 100%;
                    border: 0;
                    text-align: center;
                    padding: 12px;
                    cursor: pointer;
                    background: #d62828;
                    color: #fff;
                    font-weight: bold;
                }

                @keyframes popupFinalShow {
                    from {
                        opacity: 0;
                        transform: scale(.85);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
            `;

            document.head.appendChild(style);
        }

        /* HTML */
        const wrap = document.createElement("div");
        wrap.id = "popup_final";

        wrap.innerHTML = `
            <div class="card">
                <div class="banner">
                    <img src="${SLIDES[0]}" alt="Banner">
                </div>

                <div class="buttons">
                    <a class="btn" href="${BTN1_URL}" target="_blank" rel="noopener noreferrer">WA</a>
                    <a class="btn" href="${BTN2_URL}" target="_blank" rel="noopener noreferrer">LINK</a>
                    <a class="btn" href="${BTN3_URL}" target="_blank" rel="noopener noreferrer">BONUS</a>
                    <a class="btn" href="${BTN4_URL}" target="_blank" rel="noopener noreferrer">APK</a>
                </div>

                <button type="button" class="closeX">
                    TUTUP ✕
                </button>
            </div>
        `;

        document.body.appendChild(wrap);

        /* SLIDER */
        let index = 0;
        let sliderTimer = null;

        if (SLIDES.length > 1) {
            sliderTimer = setInterval(() => {
                index = (index + 1) % SLIDES.length;
                wrap.querySelector("img").src = SLIDES[index];
            }, 3000);
        }

        /* CLOSE */
        wrap.querySelector(".closeX").onclick = () => {
            clearInterval(sliderTimer);
            wrap.remove();
        };
    }

    /* GLOBAL ACCESS */
    window.PopupKW = {
        init: createPopup
    };

    /* AUTO LOAD */
    function startPopup() {
        setTimeout(() => {
            createPopup(window.popupConfig || {});
        }, 800);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startPopup, {
            once: true
        });
    } else {
        startPopup();
    }

})();
