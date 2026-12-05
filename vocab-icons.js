// Крупные (x3) детализированные анимированные Звезда и Хеллоуинская Тыква для шапки Карты Слов
(function () {
  // Крупная проработанная сияющая Звезда с дышащими лучиками, вспышкой и разноцветными пылинками сверху (1 сек)
  function softStarSvg(flashing) {
    const dustColors = ["#fde047", "#38bdf8", "#f472b6", "#a78bfa", "#34d399", "#fb923c", "#ffffff", "#67e8f9", "#f9a8d4", "#facc15"];
    const dust = flashing ? `<span class="star-dust-shower" aria-hidden="true">${
      dustColors.map((c, i) => `<i class="star-dust" style="left:${10 + i * 9}%;--dc:${c};animation-delay:${(i % 5) * 0.08}s"></i>`).join("")
    }</span>` : "";

    return `<span class="soft-star-wrap ${flashing ? "is-flashing" : ""}" id="starWidget" aria-hidden="true">
      ${dust}
      <span class="star-halo"></span>
      <svg class="soft-star-svg" viewBox="0 0 120 120" width="96" height="96">
        <defs>
          <filter id="stGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <linearGradient id="stRayV" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="currentColor" stop-opacity="0"/>
            <stop offset="28%" stop-color="currentColor" stop-opacity="0.75"/>
            <stop offset="50%" stop-color="#ffffff" stop-opacity="1"/>
            <stop offset="72%" stop-color="currentColor" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="stRayH" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="currentColor" stop-opacity="0"/>
            <stop offset="28%" stop-color="currentColor" stop-opacity="0.75"/>
            <stop offset="50%" stop-color="#ffffff" stop-opacity="1"/>
            <stop offset="72%" stop-color="currentColor" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="stCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="1"/>
            <stop offset="45%" stop-color="currentColor" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Мягкое внутреннее свечение -->
        <circle cx="60" cy="60" r="36" fill="url(#stCore)" opacity="0.55"/>
        <!-- Диагональные тонкие лучики -->
        <g class="star-rays-diag" filter="url(#stGlow)">
          <polygon points="60,24 64,56 96,60 64,64 60,96 56,64 24,60 56,56" fill="currentColor" opacity="0.5" transform="rotate(45 60 60)"/>
        </g>
        <!-- Главные 4 длинных луча с плавным растворением кончиков -->
        <g class="star-rays-main" filter="url(#stGlow)">
          <path d="M60 2 Q63 48 68 60 Q63 72 60 118 Q57 72 52 60 Q57 48 60 2 Z" fill="url(#stRayV)"/>
          <path d="M2 60 Q48 57 60 52 Q72 57 118 60 Q72 63 60 68 Q48 63 2 60 Z" fill="url(#stRayH)"/>
        </g>
        <!-- Внутренние грани кристалла -->
        <polygon points="60,36 67,53 84,60 67,67 60,84 53,67 36,60 53,53" fill="currentColor" opacity="0.85"/>
        <polygon points="60,44 64,56 76,60 64,64 60,76 56,64 44,60 56,56" fill="#ffffff" opacity="0.95"/>
        <circle cx="60" cy="60" r="5" fill="#ffffff"/>
      </svg>
    </span>`;
  }

  // Крупная проработанная Хеллоуинская Тыква (огонь в глазах и приоткрывающемся рту, курение с ветром, отдышка с упором в землю)
  function pumpkinSvg(pose, smoking, windX) {
    const p = smoking ? "smoke" : (pose || "sway");
    const wx = typeof windX === "number" ? windX : 28;
    let bodyY = 0;
    let limbs = "";

    if (p === "pant") {
      // Отдышка после курения: согнула колени, упёрлась руками в нижнюю границу (в землю, где ботинки)
      bodyY = 14;
      limbs = `
        <!-- Руки упираются прямо в нижнюю границу (землю) -->
        <path d="M36 68 L22 86 L24 108" stroke="#451a03" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M84 68 L98 86 L96 108" stroke="#451a03" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Ладошки на земле -->
        <ellipse cx="24" cy="109" rx="5.5" ry="2.6" fill="#7c2d12"/>
        <ellipse cx="96" cy="109" rx="5.5" ry="2.6" fill="#7c2d12"/>
        <!-- Согнутые колени -->
        <path d="M48 84 L38 96 L44 106" stroke="#451a03" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M72 84 L82 96 L76 106" stroke="#451a03" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Разные носки и ботинки на земле -->
        <line x1="41" y1="100" x2="44" y2="106" stroke="#38bdf8" stroke-width="5.2" stroke-dasharray="2.5 2"/>
        <ellipse cx="40" cy="109" rx="9" ry="4.5" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.3"/>
        <line x1="79" y1="100" x2="76" y2="106" stroke="#fde047" stroke-width="5.2"/>
        <ellipse cx="81" cy="109" rx="9" ry="4.3" fill="#e11d48" stroke="#881337" stroke-width="1.3"/>
      `;
    } else if (p === "sit") {
      // Сидит на попе, тонкие ноги в разных носках и обуви вытянуты вперёд
      bodyY = 22;
      limbs = `
        <path d="M34 74 Q22 86 24 104" stroke="#451a03" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M86 74 Q98 86 96 104" stroke="#451a03" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M48 92 L32 106" stroke="#451a03" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <path d="M72 92 L88 106" stroke="#451a03" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <line x1="38" y1="101" x2="32" y2="106" stroke="#38bdf8" stroke-width="5.2" stroke-dasharray="2.5 2"/>
        <ellipse cx="26" cy="108" rx="9.5" ry="4.8" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.3"/>
        <line x1="82" y1="101" x2="88" y2="106" stroke="#fde047" stroke-width="5.2"/>
        <circle cx="85" cy="103" r="1.4" fill="#e11d48"/>
        <ellipse cx="94" cy="108" rx="9.5" ry="4.6" fill="#e11d48" stroke="#881337" stroke-width="1.3"/>
      `;
    } else if (p === "smoke") {
      // Курит: левая рука на боку, правая держит сигарету у рта
      bodyY = 0;
      limbs = `
        <path d="M32 60 L16 70 L32 78" stroke="#451a03" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="pk-arm-smoke" d="M86 60 Q104 58 92 50" stroke="#451a03" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M50 82 L46 106" stroke="#451a03" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <path d="M70 82 L74 106" stroke="#451a03" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <line x1="47" y1="97" x2="46" y2="106" stroke="#38bdf8" stroke-width="5.2" stroke-dasharray="2.5 2"/>
        <ellipse cx="42" cy="109" rx="9" ry="4.5" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.3"/>
        <line x1="73" y1="97" x2="74" y2="106" stroke="#fde047" stroke-width="5.2"/>
        <ellipse cx="79" cy="109" rx="9" ry="4.4" fill="#e11d48" stroke="#881337" stroke-width="1.3"/>
      `;
    } else {
      // sway: стоит, уперев руки в боки
      bodyY = 0;
      limbs = `
        <path d="M32 60 L15 70 L32 78" stroke="#451a03" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M88 60 L105 70 L88 78" stroke="#451a03" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M50 82 L46 106" stroke="#451a03" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <path d="M70 82 L74 106" stroke="#451a03" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <line x1="47" y1="97" x2="46" y2="106" stroke="#38bdf8" stroke-width="5.2" stroke-dasharray="2.5 2"/>
        <ellipse cx="42" cy="109" rx="9" ry="4.5" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.3"/>
        <line x1="73" y1="97" x2="74" y2="106" stroke="#fde047" stroke-width="5.2"/>
        <ellipse cx="79" cy="109" rx="9" ry="4.4" fill="#e11d48" stroke="#881337" stroke-width="1.3"/>
      `;
    }

    const cigY = 66 + bodyY;
    const cigar = smoking ? `
      <g class="pk-cigar-group">
        <rect x="68" y="${cigY}" width="29" height="6.8" rx="3" transform="rotate(-11 68 ${cigY})" fill="#78350f" stroke="#451a03" stroke-width="1.2"/>
        <rect x="76" y="${cigY - 1.2}" width="5" height="6.8" transform="rotate(-11 68 ${cigY})" fill="#dc2626"/>
        <circle class="pk-ember" cx="96" cy="${cigY - 2}" r="3.8" fill="#f97316"/>
        <circle cx="96" cy="${cigY - 2}" r="1.8" fill="#fef08a"/>
      </g>` : "";

    const smoke = smoking ? `
      <span class="pk-smoke-cloud" style="--wind-x:${wx}px" aria-hidden="true">
        <i class="pk-puff p1"></i>
        <i class="pk-puff p2"></i>
        <i class="pk-puff p3"></i>
        <i class="pk-puff p4"></i>
        <i class="pk-puff p5"></i>
      </span>` : "";

    return `<span class="pk-wrap pose-${p} ${smoking ? "is-smoking" : ""}" id="pkWidget" aria-hidden="true">
      ${smoke}
      <svg class="pk-svg" viewBox="0 0 120 116" width="98" height="96">
        <defs>
          <radialGradient id="pkFire" cx="50%" cy="60%" r="60%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="35%" stop-color="#fef08a"/>
            <stop offset="70%" stop-color="#f97316"/>
            <stop offset="100%" stop-color="#dc2626"/>
          </radialGradient>
        </defs>
        ${limbs}
        <g class="pk-body-group" transform="translate(0, ${bodyY})">
          <!-- Закрученный зелёный хвостик -->
          <path d="M60 24 Q65 10 75 13 Q79 15 74 20" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/>
          <!-- Объёмные рёбра хеллоуинской тыквы -->
          <ellipse cx="60" cy="54" rx="30" ry="26" fill="#c2410c" stroke="#7c2d12" stroke-width="2"/>
          <ellipse cx="45" cy="54" rx="14" ry="25" fill="#ea580c" stroke="#9a3412" stroke-width="1.3"/>
          <ellipse cx="75" cy="54" rx="14" ry="25" fill="#ea580c" stroke="#9a3412" stroke-width="1.3"/>
          <ellipse cx="60" cy="54" rx="13" ry="26.5" fill="#f97316" stroke="#c2410c" stroke-width="1.3"/>
          <!-- Горящие огненные глаза -->
          <polygon class="pk-eye ${smoking ? "eye-flare" : ""}" points="41,49 52,41 53,53" fill="url(#pkFire)"/>
          <polygon class="pk-eye ${smoking ? "eye-flare" : ""}" points="79,49 68,41 67,53" fill="url(#pkFire)"/>
          <!-- Треугольный огненный носик -->
          <polygon points="60,53 56,59 64,59" fill="url(#pkFire)"/>
          <!-- Приоткрывающийся хеллоуинский рот, полный огня -->
          <path class="pk-mouth-fire" d="M40 64 Q46 74 52 67 L56 72 L60 67 L64 72 L68 67 Q74 74 80 64 Q70 78 60 77 Q50 78 40 64 Z" fill="url(#pkFire)" stroke="#7c2d12" stroke-width="1.2"/>
        </g>
        ${cigar}
      </svg>
    </span>`;
  }

  window.VocabIcons = { softStarSvg, pumpkinSvg };
})();
