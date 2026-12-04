
/* ========================================
   GRADIENT 1.0
   Funcionamento principal
   Identidade visual DEVLAB
======================================== */

(() => {
    "use strict";

    /* Elementos principais */

    const root = document.documentElement;

    const themeButton = document.querySelector("#theme-toggle");

    const colorOne = document.querySelector("#color-one");
    const colorTwo = document.querySelector("#color-two");

    const colorOneHex = document.querySelector("#color-one-hex");
    const colorTwoHex = document.querySelector("#color-two-hex");

    const firstColorDot = document.querySelector("#first-color-dot");
    const secondColorDot = document.querySelector("#second-color-dot");

    const firstColorValue = document.querySelector("#first-color-value");
    const secondColorValue = document.querySelector("#second-color-value");

    const directionSelect = document.querySelector("#direction");
    const angleInput = document.querySelector("#angle");
    const angleValue = document.querySelector("#angle-value");

    const preview = document.querySelector("#gradient-preview");
    const cssCode = document.querySelector("#css-code");

    const copyButton = document.querySelector("#copy-button");
    const copyFeedback = document.querySelector("#copy-feedback");

    const themeColorMeta = document.querySelector(
        'meta[name="theme-color"]'
    );

    /* Direções predefinidas */

    const directionAngles = {
        "90": 90,
        "270": 270,
        "0": 0,
        "180": 180,
        "135": 135
    };

    /* ========================================
       Tema
    ======================================== */

    function updateTheme() {
        const isLight = root.dataset.theme === "light";

        themeButton.setAttribute(
            "aria-pressed",
            String(isLight)
        );

        themeButton.setAttribute(
            "aria-label",
            isLight ? "Ativar tema escuro" : "Ativar tema claro"
        );

        if (themeColorMeta) {
            themeColorMeta.content = isLight
                ? "#f5f7f8"
                : "#0b1014";
        }
    }

    function toggleTheme() {
        root.dataset.theme =
            root.dataset.theme === "dark" ? "light" : "dark";

        updateTheme();
    }

    /* ========================================
       Geração do CSS
    ======================================== */

    function getGradientCSS() {
        const firstColor = colorOne.value;
        const secondColor = colorTwo.value;
        const angle = angleInput.value;

        return `background: linear-gradient(${angle}deg, ${firstColor}, ${secondColor});`;
    }

    /* ========================================
       Atualização do gradiente
    ======================================== */

    function updateGradient() {
        const firstColor = colorOne.value.toUpperCase();
        const secondColor = colorTwo.value.toUpperCase();
        const angle = Number(angleInput.value);

        const gradient =
            `linear-gradient(${angle}deg, ${firstColor}, ${secondColor})`;

        preview.style.background = gradient;

        colorOneHex.textContent = firstColor;
        colorTwoHex.textContent = secondColor;

        firstColorDot.style.backgroundColor = firstColor;
        secondColorDot.style.backgroundColor = secondColor;

        firstColorValue.textContent = firstColor;
        secondColorValue.textContent = secondColor;

        angleValue.textContent = `${angle}°`;

        cssCode.textContent = `background: ${gradient};`;

        copyFeedback.textContent = "";
    }

    /* ========================================
       Atualização da direção
    ======================================== */

    function updateDirection() {
        const selectedDirection = directionSelect.value;

        if (selectedDirection !== "custom") {
            angleInput.value = directionAngles[selectedDirection];
        }

        updateGradient();
    }

    /* ========================================
       Atualização do ângulo
    ======================================== */

    function updateAngle() {
        const angle = Number(angleInput.value);

        const matchingDirection = Object.keys(directionAngles).find(
            key => directionAngles[key] === angle
        );

        directionSelect.value = matchingDirection || "custom";

        updateGradient();
    }

    /* ========================================
       Cópia alternativa
    ======================================== */

    function fallbackCopy(text) {
        const temporaryInput = document.createElement("textarea");

        temporaryInput.value = text;
        temporaryInput.setAttribute("readonly", "");

        temporaryInput.style.position = "fixed";
        temporaryInput.style.left = "-9999px";
        temporaryInput.style.top = "0";

        document.body.appendChild(temporaryInput);

        temporaryInput.select();

        temporaryInput.setSelectionRange(
            0,
            temporaryInput.value.length
        );

        let copied = false;

        try {
            copied = document.execCommand("copy");
        } catch {
            copied = false;
        }

        temporaryInput.remove();

        return copied;
    }

    /* ========================================
       Copiar CSS
    ======================================== */

    async function copyCSS() {
        const css = getGradientCSS();

        copyFeedback.textContent = "";

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(css);

                copyFeedback.textContent =
                    "CSS copiado com sucesso!";

                return;
            }

            if (fallbackCopy(css)) {
                copyFeedback.textContent =
                    "CSS copiado com sucesso!";

                return;
            }

            copyFeedback.textContent =
                "Não foi possível copiar. Selecione e copie o código manualmente.";

        } catch {
            if (fallbackCopy(css)) {
                copyFeedback.textContent =
                    "CSS copiado com sucesso!";
            } else {
                copyFeedback.textContent =
                    "Não foi possível copiar. Selecione e copie o código manualmente.";
            }
        }
    }

    /* ========================================
       Eventos
    ======================================== */

    colorOne.addEventListener("input", updateGradient);
    colorTwo.addEventListener("input", updateGradient);

    directionSelect.addEventListener(
        "change",
        updateDirection
    );

    angleInput.addEventListener(
        "input",
        updateAngle
    );

    themeButton.addEventListener(
        "click",
        toggleTheme
    );

    copyButton.addEventListener(
        "click",
        copyCSS
    );

    /* ========================================
       Inicialização
    ======================================== */

    updateTheme();
    updateGradient();

})();
