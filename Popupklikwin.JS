
(function () {
    "use strict";

    /* =========================
       PENGATURAN GAMBAR
    ========================= */

    const IMG = [
        "https://plcl.me/images/KwveR.jpg"
    ];

    function createPopup(config = {}) {

        /* =========================
           PENGATURAN LINK
        ========================= */

        const LIVECHAT_URL = config.btn1 ||
            "https://linkshortener.live/livechatmaupoker";

        const TELEGRAM_URL = config.btn2 ||
            "https://linkshortener.live/teleofficial-klikwin88";

        const SLIDES = Array.isArray(config.slides) && config.slides.length
            ? config.slides
            : IMG;

        /* MENCEGAH POPUP GANDA */
        if (document.getElementById("popup_final")) return;

        if (!document.body) {
            document.addEventListener("DOMContentLoaded", () => {
                createPopup(config);
            }, { once: true });
            return;
        }

        /* =========================
           CSS POPUP
        ========================= */

        if (!document.getElementById("popup_final_style")) {

            const style = document.createElement("style");
            style.id = "popup_final_style";

            style.textContent = `

                #popup_final {
                    position: fixed !important;
                    inset: 0 !important;
                    z-index: 2147483647 !important;
                    display: flex !important;
                    align-items: center !important;
                    justify-content: center !important;
                    background: rgba(0,0,0,.80);
                    backdrop-filter: blur(4px);
                    font-family: Arial, sans-serif;
                    padding: 12px;
                    box-sizing: border-box;
                }

                #popup_final .popup-card {
                    width: 490px;
                    max-width: 100%;
                    max-height: 94vh;
                    overflow: auto;
                    background: #04190d;
                    border: 1px solid #169c48;
                    border-radius: 16px;
                    box-shadow:
                        0 0 25px rgba(0,200,80,.35),
                        0 10px 40px rgba(0,0,0,.6);
                    animation: popupFinalShow .3s ease;
                }

                #popup_final .popup-banner {
                    width: 100%;
                    display: block;
                    overflow: hidden;
                }

                #popup_final .popup-banner img {
                    display: block;
                    width: 100%;
                    height: auto;
                    object-fit: contain;
                }

                #popup_final .popup-footer {
                    padding: 12px 15px 15px;
                    background: radial-gradient(
                        ellipse at center,
                        #103b22,
                        #04190d 80%
                    );
                }

                #popup_final .popup-buttons {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 10px;
                }

                #popup_final .popup-btn {
                    box-sizing: border-box;
                    display: flex;
                    align-items: center;
                    justify-content: center;

                    width: 185px;
                    max-width: 48%;
                    min-height: 52px;
                    padding: 10px 5px;

                    border: 1.5px solid #9bfac0;
                    border-radius: 18px;

                    background: linear-gradient(
                        180deg,
                        #2adf72 0%,
                        #078d3b 45%,
                        #002714 100%
                    );

                    color: #ffffff !important;
                    font-family: Arial, sans-serif;
                    font-size: 15px;
                    font-weight: 900;
                    line-height: 1.2;
                    text-align: center;
                    text-decoration: none !important;
                    cursor: pointer;

                    text-shadow:
                        0 2px 3px rgba(0,0,0,.5);

                    box-shadow:
                        0 0 14px rgba(18,222,97,.65),
                        inset 0 1px 5px rgba(255,255,255,.4);

                    transition: .2s ease;
                }

                #popup_final .popup-btn:hover {
                    filter: brightness(1.2);
                    box-shadow:
                        0 0 22px rgba(18,222,97,.9);
                }

                #popup_final .popup-btn:active {
                    transform: scale(.96);
                }

                #popup_final .popup-bottom {
                    display: flex;
                    justify-content: center;
                    margin-top: 11px;
                }

                #popup_final .popup-ok {
                    width: 150px;
                    font-size: 19px;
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

                /* TAMPILAN MOBILE */

                @media (max-width: 480px) {

                    #popup_final .popup-card {
                        max-width: 100%;
                    }

                    #popup_final .popup-btn {
                        font-size: 13px;
                        min-height: 48px;
                        border-radius: 15px;
                    }

                    #popup_final .popup-ok {
                        width: 140px;
                        font-size: 18px;
                    }

                    #popup_final .popup-footer {
                        padding: 12px 10px 15px;
                    }
                }

            `;

            document.head.appendChild(style);
        }

        /* =========================
           HTML POPUP
        ========================= */

        const wrap = document.createElement("div");
        wrap.id = "popup_final";

        wrap.innerHTML = `

            <div class="popup-card">

                <div class="popup-banner">
                    <img alt="Banner Popup">
                </div>

                <div class="popup-footer">

                    <div class="popup-buttons">

                        <a class="popup-btn popup-livechat"
                           target="_blank"
                           rel="noopener noreferrer">
                            Live Chat
                        </a>

                        <a class="popup-btn popup-telegram"
                           target="_blank"
                           rel="noopener noreferrer">
                            Telegram Gacor
                        </a>

                    </div>

                    <div class="popup-bottom">

                        <button
                            type="button"
                            class="popup-btn popup-ok">
                            OK
                        </button>

                    </div>

                </div>

            </div>

        `;

        /* PASANG GAMBAR DAN LINK */

        const banner = wrap.querySelector("img");

        banner.src = SLIDES[0];

        wrap.querySelector(".popup-livechat").href =
            LIVECHAT_URL;

        wrap.querySelector(".popup-telegram").href =
            TELEGRAM_URL;

        document.body.appendChild(wrap);

        /* =========================
           SLIDER GAMBAR
        ========================= */

        let index = 0;
        let sliderTimer = null;

        if (SLIDES.length > 1) {

            sliderTimer = setInterval(() => {

                index = (index + 1) % SLIDES.length;

                banner.src = SLIDES[index];

            }, 3000);

        }

        /* =========================
           TOMBOL OK / TUTUP
        ========================= */

        function closePopup() {

            if (sliderTimer !== null) {
                clearInterval(sliderTimer);
            }

            wrap.remove();
        }

        wrap.querySelector(".popup-ok")
            .addEventListener("click", closePopup);

    }

    /* =========================
       GLOBAL ACCESS
    ========================= */

    window.PopupKW = {
        init: createPopup
    };

    /* =========================
       AUTO POPUP
    ========================= */

    function startPopup() {

        setTimeout(() => {

            createPopup(window.popupConfig || {});

        }, 800);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            startPopup,
            { once: true }
        );

    } else {

        startPopup();

    }

})();
