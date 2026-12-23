(function () {
    "use strict";

    const IMAGE = "https://plcl.me/images/KwveR.jpg";
    const LIVECHAT = "https://linkshortener.live/livechatmaupoker";
    const TELEGRAM = "https://linkshortener.live/teleofficial-klikwin88";

    function showPopup() {

        if (document.getElementById("popup_final")) return;

        const style = document.createElement("style");

        style.textContent = `
            #popup_final {
                position: fixed !important;
                inset: 0 !important;
                z-index: 2147483647 !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                background: rgba(0,0,0,.8);
                padding: 12px;
                box-sizing: border-box;
                font-family: Arial, sans-serif;
            }

            #popup_final .pf-card {
                width: 490px;
                max-width: 100%;
                max-height: 95vh;
                overflow: auto;
                background: #04190d;
                border: 1px solid #169c48;
                border-radius: 16px;
                box-shadow: 0 0 25px rgba(0,200,80,.4);
                animation: pfShow .3s ease;
            }

            #popup_final .pf-image {
                display: block;
                width: 100%;
                height: auto;
            }

            #popup_final .pf-footer {
                padding: 12px 10px 15px;
                background: radial-gradient(
                    ellipse at center,
                    #103b22,
                    #04190d
                );
            }

            #popup_final .pf-row {
                display: flex;
                justify-content: center;
                gap: 10px;
            }

            #popup_final .pf-btn {
                display: flex !important;
                align-items: center;
                justify-content: center;
                box-sizing: border-box;
                width: 185px;
                max-width: 48%;
                min-height: 50px;
                padding: 10px 5px;
                margin: 0;

                background: linear-gradient(
                    180deg,
                    #2adf72 0%,
                    #078d3b 45%,
                    #002714 100%
                ) !important;

                border: 1.5px solid #9bfac0;
                border-radius: 18px;
                color: #fff !important;
                font-family: Arial, sans-serif;
                font-size: 15px;
                font-weight: 900;
                text-align: center;
                text-decoration: none !important;
                cursor: pointer;
                line-height: 1.2;

                box-shadow:
                    0 0 14px rgba(18,222,97,.65),
                    inset 0 1px 5px rgba(255,255,255,.4);

                text-shadow: 0 2px 3px rgba(0,0,0,.5);
                transition: .2s ease;
            }

            #popup_final .pf-btn:hover {
                filter: brightness(1.2);
            }

            #popup_final .pf-btn:active {
                transform: scale(.96);
            }

            #popup_final .pf-bottom {
                display: flex;
                justify-content: center;
                margin-top: 12px;
            }

            #popup_final .pf-ok {
                width: 150px;
                font-size: 19px;
            }

            @keyframes pfShow {
                from {
                    opacity: 0;
                    transform: scale(.85);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }

            @media (max-width: 480px) {
                #popup_final .pf-btn {
                    font-size: 13px;
                    min-height: 46px;
                    border-radius: 15px;
                }

                #popup_final .pf-ok {
                    width: 140px;
                    font-size: 18px;
                }
            }
        `;

        style.id = "popup_final_style";

        const oldStyle = document.getElementById("popup_final_style");

        if (oldStyle) oldStyle.remove();

        document.head.appendChild(style);

        const popup = document.createElement("div");

        popup.id = "popup_final";

        popup.innerHTML = `
            <div class="pf-card">

                <img
                    class="pf-image"
                    src="${IMAGE}"
                    alt="Banner Popup"
                >

                <div class="pf-footer">

                    <div class="pf-row">

                        <a class="pf-btn"
                           href="${LIVECHAT}"
                           target="_blank"
                           rel="noopener noreferrer">
                            Live Chat
                        </a>

                        <a class="pf-btn"
                           href="${TELEGRAM}"
                           target="_blank"
                           rel="noopener noreferrer">
                            Telegram Gacor
                        </a>

                    </div>

                    <div class="pf-bottom">

                        <button
                            type="button"
                            class="pf-btn pf-ok">
                            OK
                        </button>

                    </div>

                </div>

            </div>
        `;

        document.body.appendChild(popup);

        popup.querySelector(".pf-ok").onclick = function () {
            popup.remove();
        };

        console.log("[POPUP] Berhasil ditampilkan");

    }

    function init() {

        if (document.body && document.head) {
            showPopup();
        } else {
            setTimeout(init, 100);
        }

    }

    window.PopupKW = {
        init: init
    };

    setTimeout(init, 800);

    console.log("[POPUP] Script berhasil dimuat");

})();
