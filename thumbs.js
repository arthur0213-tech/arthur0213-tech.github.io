(() => {
  const svgUri = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());

  window.PROJECT_THUMBS = {
    'class-morning-helper': svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 450">
        <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E3A5F"/><stop offset="100%" stop-color="#132540"/></linearGradient></defs>
        <rect width="720" height="450" fill="url(#g1)"/>
        <rect x="28" y="24" width="664" height="58" rx="14" fill="rgba(255,255,255,0.1)"/>
        <circle cx="62" cy="53" r="14" fill="#FFE7A8"/>
        <rect x="90" y="42" width="180" height="12" rx="6" fill="#F6F2FB" opacity="0.9"/>
        <rect x="90" y="60" width="110" height="8" rx="4" fill="#7FC8D6" opacity="0.7"/>
        <rect x="550" y="38" width="120" height="30" rx="15" fill="#7FC8D6" opacity="0.28"/>
        <text x="610" y="59" text-anchor="middle" fill="#FFE7A8" font-family="sans-serif" font-size="18" font-weight="700">08:00</text>
        <rect x="28" y="102" width="410" height="320" rx="18" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)"/>
        <text x="52" y="138" fill="#FFE7A8" font-family="sans-serif" font-size="20" font-weight="700">今日早修簽到・一年三班</text>
        <g fill="#7FC8D6" opacity="0.88">
          <rect x="52" y="160" width="66" height="52" rx="12"/><rect x="130" y="160" width="66" height="52" rx="12"/>
          <rect x="208" y="160" width="66" height="52" rx="12"/><rect x="286" y="160" width="66" height="52" rx="12"/>
          <rect x="364" y="160" width="52" height="52" rx="12" fill="rgba(255,255,255,0.15)"/>
          <rect x="52" y="226" width="66" height="52" rx="12"/><rect x="130" y="226" width="66" height="52" rx="12"/>
          <rect x="208" y="226" width="66" height="52" rx="12" fill="#9FD8B8"/><rect x="286" y="226" width="66" height="52" rx="12"/>
          <rect x="52" y="292" width="66" height="52" rx="12" fill="#9FD8B8"/><rect x="130" y="292" width="66" height="52" rx="12"/>
          <rect x="208" y="292" width="66" height="52" rx="12"/><rect x="286" y="292" width="66" height="52" rx="12" fill="#FFE7A8"/>
        </g>
        <rect x="456" y="102" width="236" height="320" rx="18" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)"/>
        <text x="480" y="138" fill="#F6F2FB" font-family="sans-serif" font-size="18" font-weight="700">大字注音聯絡簿</text>
        <rect x="480" y="160" width="188" height="44" rx="10" fill="rgba(255,231,168,0.18)"/>
        <rect x="480" y="218" width="188" height="44" rx="10" fill="rgba(255,255,255,0.1)"/>
        <rect x="480" y="276" width="188" height="44" rx="10" fill="rgba(255,255,255,0.1)"/>
        <rect x="480" y="344" width="188" height="52" rx="12" fill="#FFE7A8"/>
        <text x="574" y="376" text-anchor="middle" fill="#1E3A5F" font-family="sans-serif" font-size="16" font-weight="700">75 吋觸控控制台</text>
      </svg>
    `),

    'grade-system-firebase': svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 450">
        <defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#22204A"/><stop offset="100%" stop-color="#172A45"/></linearGradient></defs>
        <rect width="720" height="450" fill="url(#g2)"/>
        <rect x="42" y="34" width="636" height="382" rx="22" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)"/>
        <text x="76" y="84" fill="#F6F2FB" font-family="sans-serif" font-size="22" font-weight="700">學生成績查詢・班級組距分佈</text>
        <rect x="520" y="60" width="126" height="32" rx="16" fill="rgba(159,216,184,0.22)"/>
        <text x="583" y="81" text-anchor="middle" fill="#9FD8B8" font-family="sans-serif" font-size="13" font-weight="700">Firebase 同步</text>
        <line x1="76" y1="348" x2="644" y2="348" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
        <rect x="108" y="278" width="76" height="70" rx="10" fill="#6366F1" opacity="0.72"/>
        <rect x="214" y="226" width="76" height="122" rx="10" fill="#6366F1" opacity="0.82"/>
        <rect x="320" y="168" width="76" height="180" rx="10" fill="#6366F1" opacity="0.9"/>
        <rect x="426" y="130" width="76" height="218" rx="10" fill="#FFE7A8"/>
        <rect x="532" y="210" width="76" height="138" rx="10" fill="#7FC8D6" opacity="0.85"/>
        <text x="464" y="116" text-anchor="middle" fill="#FFE7A8" font-family="sans-serif" font-size="14" font-weight="700">所在級距</text>
        <g fill="#DCD5EB" font-family="sans-serif" font-size="13" text-anchor="middle">
          <text x="146" y="374">60↓</text><text x="252" y="374">60-69</text><text x="358" y="374">70-79</text><text x="464" y="374">80-89</text><text x="570" y="374">90-100</text>
        </g>
      </svg>
    `),

    'moe-stroke-worksheet-generator': svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 450">
        <defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1E3F3B"/><stop offset="100%" stop-color="#182C3A"/></linearGradient></defs>
        <rect width="720" height="450" fill="url(#g3)"/>
        <rect x="52" y="34" width="616" height="382" rx="20" fill="#FBF8F1"/>
        <text x="86" y="80" fill="#223532" font-family="serif" font-size="22" font-weight="700">教育部標準筆順・生字練習簿</text>
        <rect x="520" y="54" width="116" height="32" rx="16" fill="#2E7D6B"/>
        <text x="578" y="75" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="13" font-weight="700">A4 一鍵列印</text>
        <g transform="translate(86, 114)">
          <rect width="128" height="128" fill="#FFFFFF" stroke="#2E7D6B" stroke-width="3"/>
          <line x1="64" y1="0" x2="64" y2="128" stroke="#9FD8B8" stroke-dasharray="5 5"/>
          <line x1="0" y1="64" x2="128" y2="64" stroke="#9FD8B8" stroke-dasharray="5 5"/>
          <text x="64" y="92" text-anchor="middle" fill="#1E3F3B" font-family="serif" font-size="82" font-weight="700">永</text>
        </g>
        <g transform="translate(240, 114)">
          <rect width="128" height="128" fill="#FFFFFF" stroke="#2E7D6B" stroke-width="2.5"/>
          <line x1="64" y1="0" x2="64" y2="128" stroke="#9FD8B8" stroke-dasharray="5 5"/>
          <line x1="0" y1="64" x2="128" y2="64" stroke="#9FD8B8" stroke-dasharray="5 5"/>
          <text x="64" y="92" text-anchor="middle" fill="#2E7D6B" opacity="0.35" font-family="serif" font-size="82" font-weight="700">永</text>
        </g>
        <g transform="translate(394, 114)">
          <rect width="128" height="128" fill="#FFFFFF" stroke="#2E7D6B" stroke-width="2.5"/>
          <line x1="64" y1="0" x2="64" y2="128" stroke="#9FD8B8" stroke-dasharray="5 5"/>
          <line x1="0" y1="64" x2="128" y2="64" stroke="#9FD8B8" stroke-dasharray="5 5"/>
          <text x="64" y="92" text-anchor="middle" fill="#2E7D6B" opacity="0.2" font-family="serif" font-size="82" font-weight="700">永</text>
        </g>
        <g transform="translate(86, 264)">
          <rect width="548" height="118" rx="14" fill="#EEF7F3" stroke="#9FD8B8" stroke-width="2"/>
          <text x="26" y="42" fill="#223532" font-family="sans-serif" font-size="16" font-weight="700">筆順分解步驟（護貝白板卡模式）</text>
          <g fill="#2E7D6B" font-family="serif" font-size="38" font-weight="700">
            <text x="44" y="94">丶</text><text x="148" y="94">フ</text><text x="252" y="94">亅</text><text x="356" y="94">水</text><text x="460" y="94">永</text>
          </g>
        </g>
      </svg>
    `),

    'bopomofo-generator': svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 450">
        <defs><linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#254238"/><stop offset="100%" stop-color="#1A2C3B"/></linearGradient></defs>
        <rect width="720" height="450" fill="url(#g4)"/>
        <rect x="52" y="34" width="616" height="382" rx="20" fill="#FFFDF8"/>
        <text x="86" y="82" fill="#2A2350" font-family="sans-serif" font-size="22" font-weight="700">國小一年級・ㄅㄆㄇ注音田字格練習卷</text>
        <g transform="translate(86, 118)">
          <g stroke="#5FA88E" stroke-width="2.5" fill="#FFFFFF">
            <rect x="0" y="0" width="120" height="120" rx="8"/><rect x="142" y="0" width="120" height="120" rx="8"/>
            <rect x="284" y="0" width="120" height="120" rx="8"/><rect x="426" y="0" width="120" height="120" rx="8"/>
            <rect x="0" y="144" width="120" height="120" rx="8"/><rect x="142" y="144" width="120" height="120" rx="8"/>
            <rect x="284" y="144" width="120" height="120" rx="8"/><rect x="426" y="144" width="120" height="120" rx="8"/>
          </g>
          <g fill="#2A2350" font-family="sans-serif" font-size="64" font-weight="700" text-anchor="middle">
            <text x="60" y="82">ㄅ</text><text x="202" y="82">ㄆ</text><text x="344" y="82">ㄇ</text><text x="486" y="82">ㄈ</text>
            <text x="60" y="226" opacity="0.28">ㄅ</text><text x="202" y="226" opacity="0.28">ㄆ</text><text x="344" y="226" opacity="0.28">ㄇ</text><text x="486" y="226" opacity="0.28">ㄈ</text>
          </g>
        </g>
      </svg>
    `),

    'grade1-reading-worksheet': svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 450">
        <defs><linearGradient id="g5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#283A4E"/><stop offset="100%" stop-color="#1E2845"/></linearGradient></defs>
        <rect width="720" height="450" fill="url(#g5)"/>
        <rect x="52" y="28" width="616" height="394" rx="18" fill="#FFFDF9"/>
        <text x="80" y="68" fill="#2A2350" font-family="sans-serif" font-size="20" font-weight="700">一年級「一頁四本」班級閱讀紀錄單</text>
        <g transform="translate(80, 88)" stroke="#9FD8B8" stroke-width="2.5" fill="#F4FBF8">
          <rect x="0" y="0" width="268" height="148" rx="14"/>
          <rect x="292" y="0" width="268" height="148" rx="14"/>
          <rect x="0" y="168" width="268" height="148" rx="14"/>
          <rect x="292" y="168" width="268" height="148" rx="14"/>
        </g>
        <g fill="#2E6F5E" font-family="sans-serif" font-size="15" font-weight="700">
          <text x="102" y="122">第 1 本・書名與插畫</text><text x="394" y="122">第 2 本・書名與插畫</text>
          <text x="102" y="290">第 3 本・書名與插畫</text><text x="394" y="290">第 4 本・書名與插畫</text>
        </g>
        <g fill="#F2C46D" font-size="22">
          <text x="102" y="216">★★★★★</text><text x="394" y="216">★★★★★</text>
          <text x="102" y="384">★★★★★</text><text x="394" y="384">★★★★★</text>
        </g>
      </svg>
    `),

    '103': svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 450">
        <defs>
          <linearGradient id="g6" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#161436"/><stop offset="100%" stop-color="#271C52"/></linearGradient>
          <radialGradient id="orb1" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FFF9C4"/><stop offset="50%" stop-color="#F5C542"/><stop offset="100%" stop-color="#9A6B00"/></radialGradient>
          <radialGradient id="orb2" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#E0F7FA"/><stop offset="50%" stop-color="#4FC3F7"/><stop offset="100%" stop-color="#1565C0"/></radialGradient>
          <radialGradient id="orb3" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#F3E5F5"/><stop offset="50%" stop-color="#BA68C8"/><stop offset="100%" stop-color="#4A148C"/></radialGradient>
          <radialGradient id="orb4" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#E8F5E9"/><stop offset="50%" stop-color="#66BB6A"/><stop offset="100%" stop-color="#1B5E20"/></radialGradient>
        </defs>
        <rect width="720" height="450" fill="url(#g6)"/>
        <circle cx="170" cy="235" r="78" fill="url(#orb1)"/>
        <circle cx="325" cy="195" r="92" fill="url(#orb2)"/>
        <circle cx="485" cy="245" r="82" fill="url(#orb3)"/>
        <circle cx="595" cy="175" r="56" fill="url(#orb4)"/>
        <text x="360" y="388" text-anchor="middle" fill="#FFE7A8" font-family="serif" font-size="22" font-weight="700">Inside Out 3D Memory Orb Studio</text>
      </svg>
    `),

    'mandarin-1a-classroom': svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 450">
        <defs><linearGradient id="g8" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3B2448"/><stop offset="100%" stop-color="#1E1B3A"/></linearGradient></defs>
        <rect width="720" height="450" fill="url(#g8)"/>
        <rect x="36" y="30" width="648" height="390" rx="22" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)"/>
        <rect x="64" y="56" width="150" height="32" rx="16" fill="rgba(243,166,192,0.24)"/>
        <text x="139" y="77" text-anchor="middle" fill="#F3A6C0" font-family="sans-serif" font-size="14" font-weight="700">一上國語・教師端</text>
        <text x="64" y="132" fill="#F6F2FB" font-family="serif" font-size="28" font-weight="700">一年級國語互動教室</text>
        <g transform="translate(64, 162)">
          <rect x="0" y="0" width="176" height="196" rx="16" fill="rgba(255,255,255,0.1)" stroke="rgba(255,231,168,0.35)"/>
          <text x="88" y="108" text-anchor="middle" fill="#FFE7A8" font-family="serif" font-size="76" font-weight="700">國</text>
          <text x="88" y="160" text-anchor="middle" fill="#DCD5EB" font-family="sans-serif" font-size="15">課文與生字互動</text>
          <rect x="200" y="0" width="392" height="88" rx="14" fill="rgba(243,166,192,0.16)"/>
          <text x="224" y="38" fill="#FFE7A8" font-family="sans-serif" font-size="17" font-weight="700">ㄅ ㄆ ㄇ 拼讀與課堂即時作答</text>
          <rect x="224" y="54" width="240" height="10" rx="5" fill="#F6F2FB" opacity="0.45"/>
          <rect x="200" y="108" width="186" height="88" rx="14" fill="rgba(159,216,184,0.18)"/>
          <text x="293" y="158" text-anchor="middle" fill="#9FD8B8" font-family="sans-serif" font-size="18" font-weight="700">課堂派題</text>
          <rect x="406" y="108" width="186" height="88" rx="14" fill="#FFE7A8"/>
          <text x="499" y="158" text-anchor="middle" fill="#2A2350" font-family="sans-serif" font-size="18" font-weight="700">即時回饋</text>
        </g>
      </svg>
    `),

    'math-1a-classroom': svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 450">
        <defs><linearGradient id="g9" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1B3B48"/><stop offset="100%" stop-color="#191D3D"/></linearGradient></defs>
        <rect width="720" height="450" fill="url(#g9)"/>
        <rect x="36" y="30" width="648" height="390" rx="22" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)"/>
        <rect x="64" y="56" width="150" height="32" rx="16" fill="rgba(127,200,214,0.24)"/>
        <text x="139" y="77" text-anchor="middle" fill="#7FC8D6" font-family="sans-serif" font-size="14" font-weight="700">一上數學・教師端</text>
        <text x="64" y="132" fill="#F6F2FB" font-family="serif" font-size="28" font-weight="700">一年級數學互動教室</text>
        <g transform="translate(64, 162)">
          <rect x="0" y="0" width="176" height="196" rx="16" fill="rgba(255,255,255,0.1)" stroke="rgba(127,200,214,0.4)"/>
          <text x="88" y="108" text-anchor="middle" fill="#FFE7A8" font-family="serif" font-size="76" font-weight="700">數</text>
          <text x="88" y="160" text-anchor="middle" fill="#DCD5EB" font-family="sans-serif" font-size="15">數與量互動操作</text>
          <rect x="200" y="0" width="392" height="88" rx="14" fill="rgba(127,200,214,0.16)"/>
          <text x="224" y="52" fill="#FFE7A8" font-family="sans-serif" font-size="28" font-weight="700">3 + 5 = 8　　10 − 4 = 6</text>
          <rect x="200" y="108" width="186" height="88" rx="14" fill="rgba(159,216,184,0.18)"/>
          <text x="293" y="158" text-anchor="middle" fill="#9FD8B8" font-family="sans-serif" font-size="18" font-weight="700">動態教具</text>
          <rect x="406" y="108" width="186" height="88" rx="14" fill="#FFE7A8"/>
          <text x="499" y="158" text-anchor="middle" fill="#2A2350" font-family="sans-serif" font-size="18" font-weight="700">課堂互動</text>
        </g>
      </svg>
    `),
  };
})();
