(() => {
  const CAT_COLORS = {
    '班級經營': '#7FC8D6',
    '教學工具': '#9FD8B8',
    '互動創作': '#B9A8F0',
    '互動遊戲': '#F2C46D',
    '生活工具': '#F6B38A',
  };

  const THUMBS = window.PROJECT_THUMBS || {};

  const LIVE_PROJECTS = [
    {
      id: 'class-morning-helper',
      flagship: true,
      title: '班級早修小幫手',
      en: 'Classroom Morning Assistant',
      cat: '班級經營',
      summary: '專為 75 吋觸控大螢幕設計的早修控制台',
      desc: '專為國小教室大型觸控螢幕打造，整合學生晨間簽到打卡、大字注音聯絡簿、計時器與多班級雲端同步，讓早修流程一目了然。',
      audience: '國小導師・班級教室大螢幕',
      highlights: ['75 吋觸控最佳化', '大字注音聯絡簿', '簽到打卡', '多班級同步'],
      url: 'https://arthur0213-tech.github.io/class-morning-helper/',
      repo: 'https://github.com/arthur0213-tech/class-morning-helper',
      status: '上線中',
    },
    {
      id: 'grade-system-firebase',
      flagship: true,
      title: '學生成績查詢系統',
      en: 'Student Grade & Analytics Portal',
      cat: '班級經營',
      summary: '合規隱私保護的雲端成績查詢與組距分析',
      desc: '家長以座號與身分證末四碼查詢個人成績與班級組距直方圖，不公開名次與平均；內建放假前不公布保護排程與教師後台管理中心。',
      audience: '國中小導師・家長查詢專區',
      highlights: ['Firebase 雲端同步', '組距直方圖', '放假前保護排程', '教師後台管理'],
      url: 'https://grade-system-103.web.app',
      repo: 'https://github.com/arthur0213-tech/grade-system-firebase',
      status: '上線中',
    },
    {
      id: 'moe-stroke-worksheet-generator',
      flagship: true,
      title: '標準筆順生字簿與白板卡',
      en: 'MOE Stroke Order Worksheet Studio',
      cat: '教學工具',
      summary: '教育部標準筆順姓名練習簿與護貝大字卡',
      desc: '串接臺灣教育部標準筆順與擴充字庫，輸入學生姓名或課文生字，一鍵產生附筆順拆解的 A4 練習簿與可護貝重複書寫的大字白板卡。',
      audience: '低年級教師・家長自學列印',
      highlights: ['教育部標準筆順', '姓名練習簿', '護貝白板卡', 'A4 一鍵列印'],
      url: 'https://arthur0213-tech.github.io/moe-stroke-worksheet-generator/',
      repo: 'https://github.com/arthur0213-tech/moe-stroke-worksheet-generator',
      status: '上線中',
    },
    {
      id: 'bopomofo-generator',
      flagship: false,
      title: 'ㄅㄆㄇ注音田字格練習卷',
      en: 'Bopomofo Practice Sheet Generator',
      cat: '教學工具',
      summary: '國小一年級注音田字格練習卷產生器',
      desc: '為剛學注音的一年級孩子設計，自由搭配聲母、韻母與結合韻，快速排版成清晰的田字格注音描紅與書寫練習卷，支援直接列印。',
      audience: '國小一年級・注音啟蒙教學',
      highlights: ['田字格描紅', '自訂注音組合', '清楚字距排版', '直接列印'],
      url: 'https://arthur0213-tech.github.io/bopomofo-generator/',
      repo: 'https://github.com/arthur0213-tech/bopomofo-generator',
      status: '上線中',
    },
    {
      id: 'grade1-reading-worksheet',
      flagship: false,
      title: '一年級「一頁四本」閱讀學習單',
      en: 'Grade 1 Reading Log Worksheet',
      cat: '教學工具',
      summary: '全版直式注音、低書寫門檻省紙閱讀單',
      desc: '專為低年級設計的閱讀紀錄學習單，一張 A4 紙可紀錄四本書，附全版標準直式注音、圖畫分享框與同學簽名欄，降低書寫壓力。',
      audience: '國小一年級・班級共讀推廣',
      highlights: ['一頁四本省紙', '標準直式注音', '低書寫門檻', '同學分享簽名'],
      url: 'https://arthur0213-tech.github.io/grade1-reading-worksheet/',
      repo: 'https://github.com/arthur0213-tech/grade1-reading-worksheet',
      status: '上線中',
    },
    {
      id: '103',
      flagship: false,
      title: '腦筋急轉彎 3D 記憶球生成器',
      en: 'Inside Out Memory Orb Studio v2.0',
      cat: '互動創作',
      summary: '批次生成立體發光記憶球的班級創意工具',
      desc: '將班級活動照片與情緒色調結合，批次打造《腦筋急轉彎》風格的 3D 發光記憶球，適合用於班級回憶牆、結業影片或情緒教育活動。',
      audience: '班級活動佈置・情緒教育',
      highlights: ['3D 立體光影', '情緒色彩主題', '批次匯出', '班級回憶牆'],
      url: 'https://arthur0213-tech.github.io/103/',
      repo: 'https://github.com/arthur0213-tech/103',
      status: '上線中',
    },
    {
      id: 'tw-stock-portfolio',
      flagship: false,
      title: '跨券商股票與借券資產管理',
      en: 'Portfolio & Stock Lending Tracker',
      cat: '生活工具',
      summary: '整合多家券商持股與借券收益追蹤系統',
      desc: '一站式統整跨券商台股持股、成本損益與借券出借收益，以直覺化圖表掌握資產配置與現金流變化。',
      audience: '個人理財・多券商投資人',
      highlights: ['跨券商整合', '借券收益追蹤', '資產配置圖表', '純前端隱私'],
      url: 'https://arthur0213-tech.github.io/tw-stock-portfolio/',
      repo: 'https://github.com/arthur0213-tech/tw-stock-portfolio',
      status: '上線中',
    },
  ];

  const UPCOMING_PROJECTS = [
    {
      id: 'zhuyin-monster-3d',
      initial: '注',
      title: '注音小怪物 3D 大冒險',
      en: 'Bopomofo Monster 3D Adventure',
      cat: '互動遊戲',
      summary: '探索五個 3D 世界，用注音解開星光機關',
      desc: '使用 Three.js 打造的低年級注音 3D 冒險遊戲。孩子操控小藍怪物在五個奇幻世界中自由探索、拼讀注音機關、收集星光寶物，全程自動存檔且不怕答錯。',
      audience: '國小一年級・課堂與居家自學',
      highlights: ['Three.js 3D 場景', '五大冒險世界', '語音提示', '自動存檔'],
      status: '開發中',
    },
    {
      id: 'math-g1-review',
      initial: '數',
      title: '國小數學一上全冊互動複習',
      en: 'Grade 1 Math Interactive Review Deck',
      cat: '教學工具',
      summary: '拖動滑桿就會動的 108 課綱視覺化簡報',
      desc: '一頁一重點的國小一年級上學期數學全冊複習框架，左欄講觀念、右欄放動態 SVG 教具，內建雷射筆、5 色畫筆與投影自動縮放，上課講解超順手。',
      audience: '國小一年級・數學段考複習',
      highlights: ['動態 SVG 教具', '雷射筆與畫筆', '投影自動縮放', '純前端零建置'],
      status: '開發中',
    },
    {
      id: 'strike-zone-app',
      initial: '球',
      title: '電子好球帶訓練系統',
      en: 'Electronic Strike Zone Trainer',
      cat: '互動創作',
      summary: '國小棒球隊投球進壘點與好壞球紀錄工具',
      desc: '為國小少棒隊設計的電子好球帶與投球訓練輔助介面，協助教練與小球員視覺化檢視每一球的進壘位置與好壞球比例。',
      audience: '國小棒球隊・日常投球訓練',
      highlights: ['九宮格好球帶', '落點視覺化', '訓練紀錄', '行動裝置友善'],
      status: '開發中',
    },
  ];

  function getColor(cat) {
    return CAT_COLORS[cat] || '#FFE7A8';
  }

  function makePlaceholderBg(cat) {
    const c = getColor(cat);
    return `radial-gradient(circle at 30% 25%, rgba(255,255,255,.35), ${c} 55%, rgba(40,34,84,.92) 100%)`;
  }

  const flagshipGrid = document.getElementById('flagship-grid');
  LIVE_PROJECTS.filter((p) => p.flagship).forEach((p) => {
    const article = document.createElement('article');
    article.className = 'card-flag glass lift';
    article.innerHTML = `
      <div class="thumb-wrap">
        <img class="thumb" src="${THUMBS[p.id] || ''}" alt="${p.title} 預覽圖" loading="lazy">
      </div>
      <div class="card-flag-body">
        <span class="cat-tag"><span class="dot" style="background:${getColor(p.cat)}"></span>${p.cat}</span>
        <h3 class="serif">${p.title}</h3>
        <p class="muted">${p.desc}</p>
        <div class="card-flag-actions">
          <a class="btn" href="${p.url}" target="_blank" rel="noopener noreferrer">開啟作品 →</a>
          <button class="btn-ghost btn-detail" type="button" data-open-live="${p.id}">查看介紹</button>
        </div>
      </div>
    `;
    flagshipGrid.appendChild(article);
  });

  flagshipGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-live]');
    if (!btn) return;
    const item = LIVE_PROJECTS.find((p) => p.id === btn.dataset.openLive);
    if (item) openModal(item, true);
  });

  function setupFilterableSection({ projects, chipsEl, gridEl, isLive }) {
    const categories = ['全部', ...Array.from(new Set(projects.map((p) => p.cat)))];
    let activeCat = '全部';

    function renderChips() {
      chipsEl.innerHTML = '';
      categories.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.textContent = cat;
        btn.setAttribute('aria-pressed', String(cat === activeCat));
        btn.addEventListener('click', () => {
          activeCat = cat;
          renderChips();
          renderCards();
        });
        chipsEl.appendChild(btn);
      });
    }

    function renderCards() {
      gridEl.innerHTML = '';
      const filtered = activeCat === '全部' ? projects : projects.filter((p) => p.cat === activeCat);
      filtered.forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'card glass lift';
        const topMedia = isLive
          ? `<img class="thumb" src="${THUMBS[p.id] || ''}" alt="${p.title} 預覽圖" loading="lazy">`
          : `<span class="ph" style="background:${makePlaceholderBg(p.cat)}">${p.initial}</span>`;
        btn.innerHTML = `
          ${topMedia}
          <span class="body">
            <span class="cat-tag"><span class="dot" style="background:${getColor(p.cat)}"></span>${p.cat}</span>
            <span class="title">${p.title}</span>
            <span class="summary">${p.summary}</span>
          </span>
        `;
        btn.addEventListener('click', () => openModal(p, isLive));
        gridEl.appendChild(btn);
      });
    }

    renderChips();
    renderCards();
  }

  setupFilterableSection({
    projects: LIVE_PROJECTS,
    chipsEl: document.getElementById('live-chips'),
    gridEl: document.getElementById('live-grid'),
    isLive: true,
  });

  setupFilterableSection({
    projects: UPCOMING_PROJECTS,
    chipsEl: document.getElementById('upcoming-chips'),
    gridEl: document.getElementById('upcoming-grid'),
    isLive: false,
  });

  const modal = document.getElementById('modal');
  const dMedia = document.getElementById('d-media');
  const dClose = document.getElementById('d-close');
  const dDot = document.getElementById('d-dot');
  const dCat = document.getElementById('d-cat');
  const dStatus = document.getElementById('d-status');
  const dTitle = document.getElementById('d-title');
  const dEn = document.getElementById('d-en');
  const dDesc = document.getElementById('d-desc');
  const dHighlights = document.getElementById('d-highlights');
  const dInfo = document.getElementById('d-info');
  const dActions = document.getElementById('d-actions');
  let lastFocused = null;

  function openModal(item, isLive) {
    lastFocused = document.activeElement;

    Array.from(dMedia.children).forEach((child) => {
      if (child !== dClose) child.remove();
    });

    if (isLive && THUMBS[item.id]) {
      const img = document.createElement('img');
      img.className = 'thumb';
      img.src = THUMBS[item.id];
      img.alt = `${item.title} 預覽圖`;
      dMedia.insertBefore(img, dClose);
    } else {
      const banner = document.createElement('div');
      banner.className = 'ph-banner';
      banner.style.background = makePlaceholderBg(item.cat);
      banner.textContent = item.initial || item.title.slice(0, 1);
      dMedia.insertBefore(banner, dClose);
    }

    dDot.style.background = getColor(item.cat);
    dCat.textContent = item.cat;
    dStatus.textContent = item.status;
    dStatus.className = isLive ? 'status-pill live' : 'status-pill';
    dTitle.textContent = item.title;
    dEn.textContent = item.en;
    dDesc.textContent = item.desc;

    dHighlights.innerHTML = (item.highlights || [])
      .map((h) => `<span class="d-tag">${h}</span>`)
      .join('');

    dInfo.textContent = `適用對象：${item.audience}`;

    if (isLive) {
      dActions.innerHTML = `
        <a class="btn" href="${item.url}" target="_blank" rel="noopener noreferrer">開啟作品 →</a>
        <a class="btn-ghost" href="${item.repo}" target="_blank" rel="noopener noreferrer">GitHub 原始碼</a>
      `;
    } else {
      dActions.innerHTML = `
        <a class="btn-ghost" href="https://github.com/arthur0213-tech" target="_blank" rel="noopener noreferrer">追蹤 GitHub 最新動態</a>
      `;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    dClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  dClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target && e.target.dataset.close === 'true') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();
