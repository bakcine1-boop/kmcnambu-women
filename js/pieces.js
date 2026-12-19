/* 스물세 조각: 지방 조각을 누르면 공개 기록을 보여 줌 */
(() => {
  const S18 = '크리스찬뉴스 2024. 4. 23. 제18회 선교대회';
  const D = {
    '대전서남': [['2027~2028 연합회장', '김홍신 장로(성산교회)가 이 지방 출신으로 연합회장을 맡았습니다.', '당당뉴스 2026. 11. 27.']],
    '대전서북': [['2024 제18회 선교대회', '개회예배 사회', S18]],
    '대전서': [['2024 제18회 선교대회', '개회기도', S18]],
    '대전동': [['2024 제18회 선교대회', '감리교회를 위한 특별기도', S18]],
    '대전중부': [['2024 제18회 선교대회', '주제강연 기도. 스물세 지방 지원금을 지방회를 대표해 받았습니다.', S18]],
    '대전북': [['2024 제18회 선교대회', '주제강연 사회', S18], ['2024 모범지방회', '선교대회 시상', S18]],
    '대전둔산': [['2024 제18회 선교대회', '시상식 사회', S18], ['2024 모범지방회', '선교대회 시상', S18]],
    '대전남': [['2024 제18회 선교대회', '세종남지방과 함께 결의문 낭독 선창', S18]],
    '대전중앙': [['2024 제18회 선교대회', '찬양콘서트 사회(기사 표기 ‘중앙지방회’)', S18]],
    '대전유성': [['2024 제18회 선교대회', '개회예배 성경봉독(기사 표기 ‘유성지방회’)', S18], ['2026. 2. 6. 지방 세미나', '유성교회에서 250여 명이 모였습니다.', 'CTS뉴스 2026. 2.']],
    '세종': [['2024 제18회 선교대회', '봉헌기도', S18], ['2024 모범지방회', '선교대회 시상', S18]],
    '세종남': [['2024 제18회 선교대회', '대전남지방과 함께 결의문 낭독 선창', S18], ['2025 제19회 선교대회', '세종 물댄동산교회에서 열렸습니다.', 'CTS뉴스 2025. 7.']],
    '공주서': [['2024 제18회 선교대회', '나라와 민족을 위한 특별기도', S18]],
    '논산': [['2024 제18회 선교대회', '여선교회를 위한 특별기도', S18]],
    '강경': [['2024 제18회 선교대회', '찬양콘서트 기도', S18]],
    '연무': [['2024 제18회 선교대회', '찬양콘서트 성경봉독', S18]],
    '금산': [['2024 제18회 선교대회', '주제강연 성경봉독', S18]]
  };
  const list = document.getElementById('piList'), name = document.getElementById('piName'), src = document.getElementById('piSrc');
  const pcs = [...document.querySelectorAll('.pc')];
  if (!list) return;
  pcs.forEach(p => { if (!D[p.dataset.k]) p.classList.add('empty'); p.setAttribute('aria-pressed', 'false'); });
  const show = k => {
    pcs.forEach(p => { const on = p.dataset.k === k; p.classList.toggle('on', on); p.setAttribute('aria-pressed', on); });
    name.textContent = k + '지방회';
    const rows = D[k];
    if (rows) {
      list.innerHTML = rows.map(r => `<li><b>${r[0]}</b>${r[1]}</li>`).join('');
      src.textContent = '출처: ' + [...new Set(rows.map(r => r[2]))].join(' · ');
    } else {
      list.innerHTML = '<li><b>이야기를 기다리는 조각</b>공개 기사와 방송에서 아직 이 지방 여선교회의 기록을 찾지 못했습니다. 연합회와 함께 이 조각부터 채웁니다.</li>';
      src.textContent = '';
    }
  };
  pcs.forEach(p => p.addEventListener('click', () => show(p.dataset.k)));
  show('대전서남');
})();

/* 조각 잇기: 일곱 조각을 일어난 차례대로 */
(() => {
  const seam = document.getElementById('seam'), box = document.getElementById('scraps');
  if (!seam || !box) return;
  const msg = document.getElementById('sewMsg'), re = document.getElementById('sewRe');
  const P = [
    ['1897', '정동교회 조이스회, 여선교회의 시작', '#7A2E4A'],
    ['1953', '대전중앙교회에서 ‘여선교회’ 이름을 다시 결의', '#B07A2A'],
    ['2020. 8.', '제16회 선교대회, 힐탑교회 ‘다시 뜨겁게 감사’', '#2F4A6B'],
    ['2020. 11.', '은퇴 여교역자 안식관 엘가온 개관', '#9C6B7A'],
    ['2024. 4.', '제18회 선교대회 ‘그대, 선교의 딸!’', '#5B6B45'],
    ['2026. 11.', '제27회 정기총회, 김홍신 회장 선출', '#7A2E4A'],
    ['2027. 10. 31.', '여선교회 창립 130주년', '#B07A2A']
  ];
  let next = 0;
  const hint = i => `아직이에요. 이 조각은 ${P[i][0]}의 일입니다. 더 오래된 조각이 남아 있어요.`;
  function deal() {
    seam.innerHTML = ''; box.innerHTML = ''; next = 0;
    msg.textContent = '가장 오래된 조각부터 골라 보세요.';
    const order = P.map((_, i) => i).sort(() => Math.random() - .5);
    order.forEach(i => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'scrap'; b.textContent = P[i][1];
      b.addEventListener('click', () => {
        if (i === next) {
          const li = document.createElement('li');
          li.style.background = P[i][2];
          li.innerHTML = `<b>${P[i][0]}</b><span>${P[i][1]}</span>`;
          seam.appendChild(li); b.remove(); next++;
          msg.textContent = next === P.length
            ? '일곱 조각이 한 줄로 이어졌습니다. 130년의 보자기가 이렇게 지어집니다.'
            : `${P[i][0]}, 맞았습니다. 다음 조각을 골라 보세요.`;
        } else {
          b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
          msg.textContent = hint(i);
        }
      });
      box.appendChild(b);
    });
  }
  re.addEventListener('click', deal);
  deal();
})();
