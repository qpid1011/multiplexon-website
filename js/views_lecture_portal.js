/**
 * MultiplexON Lab — Courses & Student Exam Verification Portal (#class)
 * Connects undergraduate EE courses (EE209 Logic Circuit) with Email OTP 2FA
 * backed by campus 3090_Server (https://grades.multiplexon.com) and 3-Stage Natural Lab Showcase.
 * Zero inline style.color / style.opacity mutations (strictly classList-driven).
 */

const PORTAL_API_BASE = 'https://grades.multiplexon.com';
const SESSION_KEY = 'multiplexon_grade_portal_jwt';
const EXAM_KEY = 'multiplexon_grade_portal_exam';

function esc(val) {
  return String(val ?? '').normalize('NFC')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function tr(lang, ko, en) {
  return lang === 'en' ? en : ko;
}

function renderResearchBridgeCards(lang) {
  const items = [
    {
      href: '#research/security-applications',
      img: './assets/images/research/subtopic_puf_1.jpg',
      tag: tr(lang, '논리회로 × 하드웨어 보안', 'Logic Design × Hardware Security'),
      title: tr(lang, '4차원 물리적 복제방지(PUF) 칩', '4D Physical Unclonable Function (PUF)'),
      desc: tr(
        lang,
        '수업에서 배운 이진 인코딩·진리표 조합논리가 나노광학 난수와 만나 위조 불가능한 보안 키가 됩니다.',
        'Binary encoding and combinational logic meet optical randomness to form unforgeable hardware keys.'
      ),
    },
    {
      href: '#research',
      img: './assets/images/research/subtopic_dna_storage_1.png',
      tag: tr(lang, '패리티·해밍코드 × 바이오메모리', 'Hamming ECC × Molecular Memory'),
      title: tr(lang, '차세대 DNA 디지털 데이터 저장', 'DNA Digital Data Storage & ECC'),
      desc: tr(
        lang,
        '0과 1의 디지털 비트스트림과 오류정정(ECC) 논리를 A·T·G·C 합성 DNA 서열에 기록하고 복원합니다.',
        'Digital bitstreams and error-correcting codes encoded directly into synthetic DNA molecules.'
      ),
    },
    {
      href: '#research/bio-applications',
      img: './assets/images/research/subtopic_lensless_imaging_1.png',
      tag: tr(lang, '디지털 시스템 × 초박형 센서', 'Digital Systems × Smart Bio-Chips'),
      title: tr(lang, '렌즈리스 이미징 & 신속 바이오진단', 'Lensless Imaging & Rapid Diagnostics'),
      desc: tr(
        lang,
        '초소형 CMOS 디지털 신호처리와 미세유체 칩을 결합해 항생제 감수성(AST)을 초고속 판독합니다.',
        'Ultra-thin computational CMOS imaging paired with microfluidic chips for rapid diagnostics.'
      ),
    },
  ];

  return `
    <div class="lp-bridge-list">
      ${items.map((it) => `
        <a href="${esc(it.href)}" class="lp-bridge-item">
          <img src="${esc(it.img)}" alt="${esc(it.title)}" class="lp-bridge-thumb" loading="lazy">
          <div class="lp-bridge-body">
            <div class="lp-bridge-tag">${esc(it.tag)}</div>
            <div class="lp-bridge-title">${esc(it.title)}</div>
            <div class="lp-bridge-desc">${esc(it.desc)}</div>
          </div>
        </a>
      `).join('')}
    </div>`;
}

function renderRecruitingFooterBanner(lang) {
  return `
    <div class="lp-card">
      <div class="lp-badge-row">
        <span class="lp-badge-new">OPEN</span>
        <span class="lp-badge-pill">${tr(lang, 'SCI 학술지 68편+ · 표지논문 6편 · 한·미 특허 30건', '68+ SCI Journals · 6 Covers · 30 US/KR Patents')}</span>
      </div>
      <h3 class="card-title">${tr(
        lang,
        '🔬 강의실의 기초 전공이 세계 최초의 시스템 연구가 되는 곳 — 학부연구생 & 커피챗 안내',
        '🔬 From Classroom Fundamentals to First-in-World Hardware & Bio-Nano Systems'
      )}</h3>
      <p class="card-text">${tr(
        lang,
        'MultiplexON 연구실(전자정보대학관 403호)은 전자공학 학부생이 직접 광학·반도체·바이오 융합 하드웨어를 설계하고 제1저자 논문 및 미국 특허 출원까지 경험할 수 있는 학부연구생(인턴십)·캡스톤 트랙을 상시 운영합니다. 부담 없는 15분 커피챗으로 연구실을 구경해 보세요.',
        'MultiplexON Lab welcomes motivated Kyung Hee EE undergraduates for hands-on research internships, capstone projects, and casual 15-minute coffee chats with Prof. Wook Park.'
      )}</p>
      <div class="lp-btn-row">
        <a href="#join" class="btn btn-primary">${tr(lang, '학부연구생 트랙 & 연구실 혜택 보기 →', 'Explore Undergraduate Research Track →')}</a>
        <a href="#join/chat" class="btn btn-recruit">${tr(lang, '박욱 교수님께 가벼운 커피챗 신청', 'Book a 15-min Coffee Chat')}</a>
        <a href="#publications/patents" class="lp-btn-secondary">${tr(lang, '미국·한국 특허 30건 둘러보기', 'View 30 US & KR Patents')}</a>
      </div>
    </div>`;
}

export function renderLecturePortal(data = {}) {
  const lang = data?.lang === 'en' ? 'en' : 'ko';
  const cls = data?.meta?.classes || {};
  const courseGroups = Array.isArray(cls.courses) ? cls.courses : [];

  const coursesHtml = courseGroups.map((group) => {
    const items = (Array.isArray(group?.items) ? group.items : []).map((it) => {
      const label = typeof it === 'string'
        ? it
        : [it?.code, (it?.title?.[lang] ?? it?.title?.ko ?? it?.name ?? ''), it?.semester].filter(Boolean).join(' · ');
      return label ? `<li class="course-item">${esc(label)}</li>` : '';
    }).join('');
    const catTitle = group?.category?.[lang] ?? group?.category?.ko ?? tr(lang, '담당 강의', 'Courses');
    return `
      <article class="bento-cell span-6 course-group">
        <h2 class="card-title">${esc(catTitle)}</h2>
        ${items ? `<ul class="course-list">${items}</ul>` : ''}
      </article>`;
  }).join('');

  return `
    <section class="container page-section lp-wrap" aria-labelledby="lp-main-heading">
      <div class="lp-hero-banner">
        <div class="lp-badge-row">
          <span class="lp-badge-new">NEW</span>
          <span class="lp-badge-pill">${tr(lang, '경희대학교 전자공학과 · 담당교수 박욱', 'Dept. of Electronic Engineering, KHU · Prof. Wook Park')}</span>
          <span class="lp-badge-pill">${tr(lang, '학내 3090 보안서버 직결 (국외 클라우드 유출 0%)', 'On-Campus Encrypted Server · Email 2FA')}</span>
        </div>
        <h1 id="lp-main-heading" class="page-title">${tr(
          lang,
          '강의 및 시험 답안지 · 성적 본인확인 포털',
          'Courses & Exam Answer Sheet Verification Portal'
        )}</h1>
        <p class="page-subtitle">${tr(
          lang,
          '인포21(Info21)에 등록된 본인 이메일로 6자리 일회용 인증암호를 받아 스캔 답안지 크롭, 문항별 채점 근거, 출결 점수를 확인하고 온라인 재검토(이의신청)를 제출할 수 있습니다.',
          'Verify your scanned exam answer crops, item-by-item rubric feedback, and attendance records via a one-time 6-digit password sent to your Info21 email.'
        )}</p>
      </div>

      <!-- 로그인 & 2단계 연구 하이라이트 영역 -->
      <div id="lp-auth-section" class="lp-auth-grid">
        <div class="lp-card">
          <h2 class="card-title" id="lp-auth-heading">${tr(lang, '🔐 수강생 본인 인증 (학번 + 보안 접속코드)', '🔐 Student Verification (Student ID + Security Code)')}</h2>
          <div class="lp-form-group">
            <label class="lp-label" for="lp-exam-select">${tr(lang, '확인 대상 시험', 'Select Exam')}</label>
            <select id="lp-exam-select" class="lp-select">
              <option value="final">${tr(lang, '2026-2학기 논리회로 (EE209-02) — 기말고사 & 출결', '2026 Fall Logic Circuit (EE209-02) — Final Exam & Attendance')}</option>
              <option value="midterm">${tr(lang, '2026-2학기 논리회로 (EE209-02) — 중간고사', '2026 Fall Logic Circuit (EE209-02) — Midterm Exam')}</option>
            </select>
          </div>
          <div class="lp-form-group">
            <label class="lp-label" for="lp-sid-input">${tr(lang, '학번 (10자리 숫자)', 'Student ID (10 digits)')}</label>
            <input id="lp-sid-input" type="text" inputmode="numeric" maxlength="12" placeholder="202510XXXX" class="lp-input" autocomplete="username">
          </div>
          <div id="lp-otp-send-row" class="lp-btn-row lp-hidden">
            <button type="button" id="lp-btn-send-otp" class="lp-btn-primary">
              ${tr(lang, '✉️ 내 이메일로 6자리 암호 받기', '✉️ Send 6-Digit Code to My Email')}
            </button>
          </div>

          <div id="lp-otp-step" class="lp-form-group" style="margin-top:16px;">
            <label class="lp-label" id="lp-code-label" for="lp-code-input">${tr(lang, '개별 안내된 8자리 보안 접속코드', '8-Character Personal Security Code')}</label>
            <input id="lp-code-input" type="text" maxlength="12" placeholder="예: 8D2FB5D0" class="lp-input" autocomplete="one-time-code">
            <div class="lp-btn-row">
              <button type="button" id="lp-btn-verify" class="lp-btn-primary">
                ${tr(lang, '🔓 인증 후 내 답안지 & 점수 열람', '🔓 Verify & View My Answer Sheet')}
              </button>
            </div>
          </div>

          <div id="lp-auth-msg" class="lp-alert lp-alert-info lp-hidden" role="status"></div>
        </div>

        <!-- 골든타임 15초: 수업 <-> 연구 연결 스토리 카드 -->
        <div class="lp-card">
          <div class="lp-badge-row">
            <span class="lp-badge-pill">${tr(lang, '인증메일 도착 대기 15초 브리핑', 'While Waiting for Your Email Code')}</span>
          </div>
          <h2 class="card-title">${tr(
            lang,
            '💡 여러분이 배운 『논리회로』가 MultiplexON 연구실에서 확장되는 법',
            '💡 How Logic Design Powers Next-Gen Systems in MultiplexON Lab'
          )}</h2>
          <p class="card-text">${tr(
            lang,
            '부울 대수, 오류정정 부호, 순차 논리는 교과서에서 끝나지 않고 차세대 물리 보안 칩·DNA 분자 메모리·초박형 바이오 이미징 시스템의 핵심 엔진이 됩니다.',
            'Boolean algebra, error-correcting codes, and sequential logic directly drive physical security chips, DNA storage, and computational bio-imaging in our lab.'
          )}</p>
          ${renderResearchBridgeCards(lang)}
        </div>
      </div>

      <!-- 로그인 성공 후 학생 성적 & 답안지 대시보드 -->
      <div id="lp-dashboard-section" class="lp-hidden">
        <div class="lp-card">
          <div class="lp-btn-row" style="justify-content:space-between;align-items:center;margin-bottom:14px;">
            <div>
              <span class="lp-badge-pill" id="lp-stu-badge"></span>
              <h2 class="card-title" id="lp-stu-heading" style="margin-top:6px;"></h2>
            </div>
            <div class="lp-btn-row">
              <button type="button" id="lp-btn-refresh" class="lp-btn-secondary">${tr(lang, '🔄 새로고침', '🔄 Refresh')}</button>
              <button type="button" id="lp-btn-logout" class="lp-btn-secondary">${tr(lang, '로그아웃', 'Sign Out')}</button>
            </div>
          </div>

          <div id="lp-notice-box" class="lp-alert lp-alert-info lp-hidden" style="margin-bottom:16px;"></div>
          <div id="lp-id-hold-box" class="lp-alert lp-alert-err lp-hidden" style="margin-bottom:16px;"></div>
          <div id="lp-kpi-container" class="lp-kpi-grid"></div>

          <details style="margin-top:18px;" class="lp-q-card">
            <summary style="cursor:pointer;font-weight:800;">${tr(lang, '📄 내 전체 답안지 스캔본 (채점 마킹 오버레이) 펼쳐보기', '📄 View Full Scanned Answer Pages')}</summary>
            <div id="lp-full-pages" class="bento-grid" style="margin-top:12px;"></div>
          </details>

          <div id="lp-appeals-history" class="lp-hidden" style="margin-top:18px;"></div>

          <div style="margin-top:22px;">
            <div class="lp-btn-row" style="justify-content:space-between;align-items:center;margin-bottom:12px;">
              <h3 class="card-title" style="margin:0;">${tr(lang, '📝 문항별 내 손글씨 답안 & 채점 상세 근거', '📝 Item-by-Item Handwritten Crops & Rubric Feedback')}</h3>
              <div class="lp-btn-row">
                <button type="button" id="lp-btn-general-appeal" class="lp-btn-secondary lp-hidden">🙋 ${tr(lang, '출결·과제·기타 점수 문의', 'Attendance / Assignment Inquiry')}</button>
                <button type="button" data-qfilter="ALL" class="lp-btn-secondary lp-qfilter-btn">${tr(lang, '전체 문항', 'All Items')}</button>
                <button type="button" data-qfilter="DEDUCTED" class="lp-btn-secondary lp-qfilter-btn">${tr(lang, '감점·오답만 보기', 'Deducted Only')}</button>
              </div>
            </div>
            <div id="lp-questions-container"></div>
          </div>
        </div>
      </div>

      <!-- 하단: 학부연구생 & 커피챗 연결 배너 + 개설 강의 목록 -->
      ${renderRecruitingFooterBanner(lang)}
      ${coursesHtml ? `<div class="bento-grid course-grid">${coursesHtml}</div>` : ''}
    </section>`;
}

export function bindLecturePortalEvents(rootEl, ctx) {
  const lang = ctx?.state?.lang === 'en' ? 'en' : 'ko';
  const authSec = rootEl.querySelector('#lp-auth-section');
  const dashSec = rootEl.querySelector('#lp-dashboard-section');
  const msgBox = rootEl.querySelector('#lp-auth-msg');
  const examSel = rootEl.querySelector('#lp-exam-select');
  const sidInp = rootEl.querySelector('#lp-sid-input');
  const codeInp = rootEl.querySelector('#lp-code-input');
  const btnSend = rootEl.querySelector('#lp-btn-send-otp');
  const btnVerify = rootEl.querySelector('#lp-btn-verify');
  const btnLogout = rootEl.querySelector('#lp-btn-logout');
  const btnRefresh = rootEl.querySelector('#lp-btn-refresh');

  let portalPayload = null;
  let qFilter = 'ALL';

  const savedExam = sessionStorage.getItem(EXAM_KEY);
  if (savedExam && examSel) examSel.value = savedExam;

  function showMsg(text, isErr = false) {
    if (!msgBox) return;
    msgBox.textContent = text;
    msgBox.classList.remove('lp-hidden', 'lp-alert-info', 'lp-alert-err');
    msgBox.classList.add(isErr ? 'lp-alert-err' : 'lp-alert-info');
  }

  function renderStudentData() {
    if (!portalPayload) return;
    const st = portalPayload.student || {};
    const sum = portalPayload.exam_summary || {};
    const meta = portalPayload.portal_meta || {};

    authSec?.classList.add('lp-hidden');
    dashSec?.classList.remove('lp-hidden');

    const badgeEl = rootEl.querySelector('#lp-stu-badge');
    const headEl = rootEl.querySelector('#lp-stu-heading');
    if (badgeEl) badgeEl.textContent = `${portalPayload.exam_type === 'midterm' ? 'Midterm' : 'Final'} · Snapshot v${meta.snapshot_ver || 1}`;
    if (headEl) headEl.textContent = `${st.name || ''} (${st.student_id || ''}) · ${st.department || ''}`;

    const noticeEl = rootEl.querySelector('#lp-notice-box');
    if (noticeEl) {
      if (meta.notice_banner) {
        noticeEl.textContent = `📢 ${meta.notice_banner}`;
        noticeEl.classList.remove('lp-hidden');
      } else {
        noticeEl.classList.add('lp-hidden');
      }
    }

    const holdBoxEl = rootEl.querySelector('#lp-id-hold-box');
    if (holdBoxEl) {
      if (sum.id_hold) {
        const instTxt = sum.id_hold_instruction || '신분증 지참 후 12월 15일 오전 12시까지 555-2호 조교에게 신분증 확인';
        holdBoxEl.innerHTML = `
          <div style="font-weight:900;font-size:14px;margin-bottom:6px;">
            🚨 ${tr(lang, '신분증 본인 확인 미완료 — 해당 시험 0.0점 임시 처리 (답안지 열람 잠금)', 'ID Verification Pending — Exam Temporarily Set to 0.0 pt (Answer Sheet Locked)')}
          </div>
          <div style="line-height:1.55;">
            ${tr(
              lang,
              '시험 당일 신분증 본인 확인이 완료되지 않아 현재 해당 시험 성적이 <strong>0.0점</strong>으로 반영되어 있으며 스캔 답안지 및 문항별 채점 내역이 잠겨 있습니다.',
              'Because your student/photo ID was not verified on exam day, this exam score is currently recorded as <strong>0.0 pt</strong> and your scanned answer sheet is locked.'
            )}
          </div>
          <div style="margin-top:8px;font-weight:900;">
            ▶ ${tr(lang, '본인 확인 절차 및 기한', 'Verification Procedure & Deadline')}: ${esc(instTxt)}
          </div>
          <div style="margin-top:4px;font-size:12px;">
            ${tr(lang, '* 기한 내 본인 확인 완료 시 실제 채점 점수와 답안지 열람이 즉시 복원되며, 미확인 시 0점으로 최종 확정됩니다.', '* Once verified before the deadline, your actual graded score and answer sheet will be restored.')}
          </div>`;
        holdBoxEl.classList.remove('lp-hidden');
      } else {
        holdBoxEl.innerHTML = '';
        holdBoxEl.classList.add('lp-hidden');
      }
    }

    const kpiEl = rootEl.querySelector('#lp-kpi-container');
    if (kpiEl) {
      kpiEl.innerHTML = `
        <div class="lp-kpi-box">
          <div class="lp-bridge-desc">${tr(lang, '시험 총점', 'Exam Total')}</div>
          <div class="lp-kpi-val">${esc(sum.total_score ?? 0)} / ${esc(sum.max_score ?? 120)}</div>
        </div>
        <div class="lp-kpi-box">
          <div class="lp-bridge-desc">${tr(lang, '객관식 / 주관식', 'MCQ / Subjective')}</div>
          <div class="lp-kpi-val">${esc(sum.mcq_score ?? 0)} + ${esc(sum.sa_score ?? 0)}</div>
        </div>
        <div class="lp-kpi-box">
          <div class="lp-bridge-desc">${tr(lang, '인포21 출석 (10점)', 'Attendance (10pt)')}</div>
          <div class="lp-kpi-val">${esc(st.attendance_score ?? 10)} <span style="font-size:12px;">(${tr(lang, '지각', 'L')}${esc(st.attendance_late ?? 0)}/${tr(lang, '결석', 'A')}${esc(st.attendance_absent ?? 0)})</span></div>
        </div>
        <div class="lp-kpi-box">
          <div class="lp-bridge-desc">${tr(lang, '과제 점수 (100점)', 'Assignments (100pt)')}</div>
          <div class="lp-kpi-val">${esc(st.assignment_score ?? '-')}</div>
        </div>`;
    }

    const pagesEl = rootEl.querySelector('#lp-full-pages');
    if (pagesEl) {
      if (sum.id_hold) {
        pagesEl.innerHTML = `<p class="card-text" style="font-weight:700;">🔒 ${tr(lang, '신분증 본인 확인 완료 후 본인 스캔 답안지 이미지가 공개됩니다.', 'Your scanned answer pages will be unlocked after ID verification.')}</p>`;
      } else {
        const imgs = [sum.marked_page1_data_uri, sum.marked_page2_data_uri].filter(Boolean);
        pagesEl.innerHTML = imgs.length
          ? imgs.map((uri, i) => `<div class="bento-cell span-6"><img src="${esc(uri)}" alt="Page ${i + 1}" style="width:100%;border-radius:12px;"></div>`).join('')
          : `<p class="card-text">${tr(lang, '전체 마킹 페이지 이미지가 아직 업로드되지 않았습니다.', 'Full marked page images are not yet uploaded.')}</p>`;
      }
    }

    const apEl = rootEl.querySelector('#lp-appeals-history');
    const appeals = Array.isArray(portalPayload.appeals) ? portalPayload.appeals : [];
    if (apEl) {
      if (appeals.length > 0) {
        apEl.classList.remove('lp-hidden');
        apEl.innerHTML = `
          <h3 class="card-title">${tr(lang, '📬 내 재검토 요청(이의신청) 처리 현황', '📬 My Re-grade Appeal Status')}</h3>
          ${appeals.map((a) => `
            <div class="lp-q-card ${a.status === 'APPROVED' ? 'lp-q-correct' : (a.status === 'REJECTED' ? 'lp-q-wrong' : 'lp-q-partial')}">
              <div style="font-weight:800;">[${esc(a.question_id)}] ${esc(a.status)} · <span style="font-weight:500;font-size:12px;">${esc(a.created_at)}</span></div>
              <div class="card-text" style="margin-top:4px;">${tr(lang, '요청 사유', 'Reason')}: ${esc(a.student_comment)}</div>
              ${a.prof_reply ? `<div class="lp-alert lp-alert-info" style="margin-top:8px;"><strong>${tr(lang, '담당교수 답변', 'Professor Reply')}:</strong> ${esc(a.prof_reply)} (${esc(a.old_score)} → ${esc(a.new_score)})</div>` : ''}
            </div>`).join('')}`;
      } else {
        apEl.classList.add('lp-hidden');
      }
    }

    const genBtn = rootEl.querySelector('#lp-btn-general-appeal');
    if (genBtn) {
      if (meta.lifecycle_state === 'REVIEW_OPEN' && !sum.id_hold) {
        genBtn.classList.remove('lp-hidden');
      } else {
        genBtn.classList.add('lp-hidden');
      }
    }
    renderQuestionsList(meta.lifecycle_state === 'REVIEW_OPEN');
  }

  function renderQuestionsList(canAppeal) {
    const qBox = rootEl.querySelector('#lp-questions-container');
    if (!qBox || !portalPayload) return;
    if (portalPayload.exam_summary && portalPayload.exam_summary.id_hold) {
      qBox.innerHTML = `<div class="lp-alert lp-alert-err">🔒 ${tr(
        lang,
        '신분증 본인 확인이 완료되어야 문항별 채점 결과 및 손글씨 답안 크롭을 열람하실 수 있습니다.',
        'Item-by-item scores and handwritten answer crops are locked until ID verification is completed.'
      )}</div>`;
      return;
    }
    const list = (portalPayload.questions || []).filter((q) => (qFilter === 'DEDUCTED' ? q.status !== 'CORRECT' : true));
    qBox.innerHTML = list.map((q) => {
      const cls = q.status === 'CORRECT' ? 'lp-q-correct' : (q.status === 'PARTIAL' ? 'lp-q-partial' : 'lp-q-wrong');
      return `
        <div class="lp-q-card ${cls}">
          <div class="lp-btn-row" style="justify-content:space-between;align-items:center;margin-top:0;">
            <strong>[${esc(q.question_id)}] ${esc(q.question_title || '')}</strong>
            <strong>${esc(q.earned_score ?? 0)} / ${esc(q.points_correct ?? 0)}${tr(lang, '점', ' pt')}</strong>
          </div>
          ${q.crop_data_uri ? `<div class="lp-crop-frame"><img src="${esc(q.crop_data_uri)}" alt="${esc(q.question_id)}" class="lp-crop-img"></div>` : ''}
          <div class="lp-bridge-desc">
            <strong>${tr(lang, '판독 답안', 'Recognized Answer')}:</strong> <code>${esc(q.student_answer || '(공란)')}</code> ·
            <strong>${tr(lang, '모범 정답', 'Answer Key')}:</strong> <code>${esc(q.correct_answer || '')}</code>
            ${q.ai_feedback ? `<div style="margin-top:4px;"><strong>${tr(lang, '채점 근거', 'Feedback')}:</strong> ${esc(q.ai_feedback)}</div>` : ''}
          </div>
          ${canAppeal ? `
            <div class="lp-btn-row" style="justify-content:flex-end;">
              <button type="button" class="lp-btn-secondary lp-appeal-btn" data-qid="${esc(q.question_id)}">
                🙋 ${tr(lang, '이 문항 재검토(이의신청) 요청', 'Request Re-grade Review')}
              </button>
            </div>` : ''}
        </div>`;
    }).join('');

    qBox.querySelectorAll('.lp-appeal-btn').forEach((b) => {
      b.addEventListener('click', async () => {
        const qid = b.getAttribute('data-qid');
        const reason = window.prompt(tr(
          lang,
          `[${qid} 문항 객관적 채점 오류 재검토 요청]\n손글씨 판독 착오 또는 부분점수 루브릭 소명 사유를 구체적으로 입력해 주세요:\n(※ 재수강 목적의 임의 감점 요청 등은 학칙상 반영 불가합니다)`,
          `[${qid} Re-grade Request] Describe the objective OCR or rubric discrepancy:`
        ));
        if (!reason || reason.trim().length < 3) return;
        const tok = sessionStorage.getItem(SESSION_KEY) || '';
        const resp = await fetch(`${PORTAL_API_BASE}/api/student/appeal`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tok}` },
          body: JSON.stringify({ question_id: qid, student_comment: reason.trim() }),
        });
        const rj = await resp.json().catch(() => ({}));
        window.alert(rj.message || rj.detail || '처리되었습니다.');
        if (resp.ok) fetchMyData();
      });
    });
  }

  async function fetchMyData() {
    const tok = sessionStorage.getItem(SESSION_KEY);
    if (!tok) return;
    try {
      const resp = await fetch(`${PORTAL_API_BASE}/api/student/me`, {
        headers: { Authorization: `Bearer ${tok}` },
      });
      const rj = await resp.json();
      if (!resp.ok || !rj.ok) {
        sessionStorage.removeItem(SESSION_KEY);
        authSec?.classList.remove('lp-hidden');
        dashSec?.classList.add('lp-hidden');
        if (rj.detail) showMsg(rj.detail, true);
        return;
      }
      portalPayload = rj.data;
      renderStudentData();
    } catch (_) {
      showMsg(tr(lang, '교내 성적 서버(grades.multiplexon.com) 연결을 확인 중입니다.', 'Connecting to campus grade server...'), true);
    }
  }

  btnSend?.addEventListener('click', async () => {
    const sid = (sidInp?.value || '').trim();
    const exam = examSel?.value || 'final';
    if (!/^\d{8,10}$/.test(sid)) {
      showMsg(tr(lang, '학번 숫자 10자리를 정확히 입력해 주세요.', 'Please enter your 10-digit Student ID.'), true);
      return;
    }
    sessionStorage.setItem(EXAM_KEY, exam);
    btnSend.disabled = true;
    try {
      const resp = await fetch(`${PORTAL_API_BASE}/api/auth/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: sid, exam_type: exam }),
      });
      const rj = await resp.json().catch(() => ({}));
      if (resp.ok && rj.ok) {
        showMsg(rj.message || `인증암호가 ${rj.masked_email}로 발송되었습니다.`, false);
        codeInp?.focus();
      } else {
        showMsg(rj.detail || tr(lang, '인증암호 발송에 실패했습니다.', 'Failed to send code.'), true);
      }
    } catch (_) {
      showMsg(tr(lang, '서버 통신 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.', 'Network error contacting campus server.'), true);
    } finally {
      btnSend.disabled = false;
    }
  });

  btnVerify?.addEventListener('click', async () => {
    const sid = (sidInp?.value || '').trim();
    const code = (codeInp?.value || '').trim();
    const exam = examSel?.value || 'final';
    if (!sid || !code) {
      showMsg(tr(lang, '학번과 인증암호를 모두 입력해 주세요.', 'Enter both Student ID and verification code.'), true);
      return;
    }
    btnVerify.disabled = true;
    try {
      const resp = await fetch(`${PORTAL_API_BASE}/api/auth/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: sid, code, exam_type: exam }),
      });
      const rj = await resp.json().catch(() => ({}));
      if (resp.ok && rj.ok && rj.session_token) {
        sessionStorage.setItem(SESSION_KEY, rj.session_token);
        sessionStorage.setItem(EXAM_KEY, exam);
        await fetchMyData();
      } else {
        showMsg(rj.detail || tr(lang, '인증에 실패했습니다.', 'Verification failed.'), true);
      }
    } catch (_) {
      showMsg(tr(lang, '인증 서버 응답 오류가 발생했습니다.', 'Verification server error.'), true);
    } finally {
      btnVerify.disabled = false;
    }
  });

  btnLogout?.addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    portalPayload = null;
    dashSec?.classList.add('lp-hidden');
    authSec?.classList.remove('lp-hidden');
    if (codeInp) codeInp.value = '';
  });

  btnRefresh?.addEventListener('click', () => fetchMyData());

  rootEl.querySelector('#lp-btn-general-appeal')?.addEventListener('click', async () => {
    const reason = window.prompt(tr(
      lang,
      '[출결·과제·총점 등 기타 확인 요청]\n문의 사유를 구체적으로 입력해 주세요 (※ 증빙 서류 첨부가 필요한 공결 건은 이메일로 제출해 주세요):',
      '[Attendance / Assignment / General Score Inquiry] Please enter your inquiry details:'
    ));
    if (!reason || reason.trim().length < 3) return;
    const tok = sessionStorage.getItem(SESSION_KEY) || '';
    const resp = await fetch(`${PORTAL_API_BASE}/api/student/appeal`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tok}` },
      body: JSON.stringify({ question_id: 'GENERAL', student_comment: reason.trim() }),
    });
    const rj = await resp.json().catch(() => ({}));
    window.alert(rj.message || rj.detail || '처리되었습니다.');
    if (resp.ok) fetchMyData();
  });

  rootEl.querySelectorAll('.lp-qfilter-btn').forEach((b) => {
    b.addEventListener('click', () => {
      qFilter = b.getAttribute('data-qfilter') || 'ALL';
      renderQuestionsList(portalPayload?.portal_meta?.lifecycle_state === 'REVIEW_OPEN');
    });
  });

  if (sessionStorage.getItem(SESSION_KEY)) {
    fetchMyData();
  }

  fetch(`${PORTAL_API_BASE}/api/public/courses`)
    .then((r) => r.json())
    .then((d) => {
      if (d && d.smtp_ready) {
        rootEl.querySelector('#lp-otp-send-row')?.classList.remove('lp-hidden');
        const lbl = rootEl.querySelector('#lp-code-label');
        if (lbl) lbl.textContent = tr(lang, '이메일 수신 6자리 암호 (또는 8자리 보안코드)', '6-Digit Email Code (or 8-Char Backup Token)');
      }
    })
    .catch(() => {});
}
