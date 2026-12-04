'use strict';

const BACKENDS = [
  { id: 'php', url: '/api/php/compute' },
  { id: 'rust', url: '/api/rust/compute' },
  { id: 'go', url: '/api/go/compute' },
  { id: 'fastapi', url: '/api/fastapi/compute' },
  { id: 'drogon', url: '/api/drogon/compute' },
];

const MESSAGES = {
  en: {
    language: 'Language', appearance: 'Appearance', system: 'System', light: 'Light', dark: 'Dark', palette: 'Color',
    ocean: 'Ocean', forest: 'Forest', sunset: 'Sunset', violet: 'Violet', mono: 'Monochrome',
    eyebrow: 'VERCEL CONTAINER SERVICES · STARTER TEMPLATE', title: 'One interface. Five backend runtimes.',
    intro: 'Run parallel requests against independent services, inspect their health, and extend each runtime behind a single same-origin API.',
    controlEyebrow: 'ORCHESTRATION', controlTitle: 'Parallel compute demo', controlText: 'The browser sends five small calculations concurrently. Each runtime computes the same deterministic checksum, and one failure does not hide the other results.',
    idle: 'Ready', running: 'Running', done: 'Completed', error: 'Completed with errors', run: 'Run all services', clear: 'Clear results',
    total: 'Total', successful: 'Successful', failed: 'Failed', notChecked: 'Not checked', waiting: 'Waiting for a request',
    phpDesc: 'Laravel 13 · FrankenPHP', rustDesc: 'Laravel Rust · Tokio / Axum', goDesc: 'Laravel Go · net/http', fastapiDesc: 'Python · ASGI', drogonDesc: 'C++20 · asynchronous HTTP',
    htmxPing: 'HTMX ping', enhancementEyebrow: 'EXTENSIONS', enhancementTitle: 'Progressive enhancement', details: 'Show architecture notes',
    architectureNote: 'HTMX handles a single-service HTML-enhancement example. Alpine.js CSP build powers this disclosure. Vanilla JavaScript orchestrates concurrent API calls. Other frameworks and UI kits are documented as opt-in alternatives, not loaded together.',
    rawResult: 'Raw HTMX response', notRun: 'Not run', footer: 'Independent services · Same-origin API · No database required for the demo',
    requestFailed: 'Request failed', timeout: 'Request timed out',
  },
  ja: {
    language: '言語', appearance: '表示', system: 'システム', light: 'ライト', dark: 'ダーク', palette: '配色',
    ocean: 'オーシャン', forest: 'フォレスト', sunset: 'サンセット', violet: 'バイオレット', mono: 'モノクロ',
    eyebrow: 'VERCEL コンテナサービス · スターターテンプレート', title: 'ひとつの画面。5種類のバックエンド。',
    intro: '独立したサービスへ並列リクエストを送り、稼働状況を確認できます。同一オリジンのAPI配下で各ランタイムを拡張できます。',
    controlEyebrow: 'オーケストレーション', controlTitle: 'バックエンド並列計算デモ', controlText: 'ブラウザーから5つの計算リクエストを同時に送信します。各ランタイムは同じチェックサムを計算し、1つが失敗しても他の結果は表示されます。',
    idle: '待機中', running: '実行中', done: '完了', error: '一部エラー', run: '全サービスを実行', clear: '結果を消去',
    total: '合計時間', successful: '成功', failed: '失敗', notChecked: '未確認', waiting: 'リクエスト待ち',
    phpDesc: 'Laravel 13 · FrankenPHP', rustDesc: 'Laravel Rust · Tokio / Axum', goDesc: 'Laravel Go · net/http', fastapiDesc: 'Python · ASGI', drogonDesc: 'C++20 · 非同期HTTP',
    htmxPing: 'HTMXで疎通確認', enhancementEyebrow: '拡張', enhancementTitle: 'プログレッシブエンハンスメント', details: 'アーキテクチャの説明を表示',
    architectureNote: 'HTMXは単一サービスへのHTML拡張例に使用します。Alpine.jsのCSPビルドはこの開閉UIを制御します。複数APIの並列実行は標準JavaScriptで行います。その他のフレームワークやUIキットは同時導入せず、選択式の拡張候補として文書化しています。',
    rawResult: 'HTMX応答', notRun: '未実行', footer: '独立サービス · 同一オリジンAPI · デモにデータベースは不要',
    requestFailed: 'リクエスト失敗', timeout: 'タイムアウト',
  },
  ne: {
    language: 'भाषा', appearance: 'रूप', system: 'प्रणाली', light: 'उज्यालो', dark: 'अँध्यारो', palette: 'रङ',
    ocean: 'समुद्र', forest: 'वन', sunset: 'सूर्यास्त', violet: 'बैजनी', mono: 'एकरङ्गी',
    eyebrow: 'VERCEL CONTAINER SERVICES · STARTER TEMPLATE', title: 'एउटै इन्टरफेस। पाँच ब्याकइन्ड।',
    intro: 'स्वतन्त्र सेवाहरूमा समानान्तर अनुरोध पठाउनुहोस्, तिनको अवस्था हेर्नुहोस् र एउटै origin API मार्फत विस्तार गर्नुहोस्।',
    controlEyebrow: 'समन्वय', controlTitle: 'समानान्तर गणना प्रदर्शन', controlText: 'ब्राउजरले पाँच साना गणना एकै समयमा पठाउँछ। प्रत्येक runtime ले एउटै checksum गणना गर्छ र एउटा असफल हुँदा पनि अरू परिणाम देखिन्छन्।',
    idle: 'तयार', running: 'चलिरहेको', done: 'पूरा भयो', error: 'त्रुटिसहित पूरा', run: 'सबै सेवा चलाउनुहोस्', clear: 'परिणाम हटाउनुहोस्',
    total: 'कुल समय', successful: 'सफल', failed: 'असफल', notChecked: 'जाँचिएको छैन', waiting: 'अनुरोध पर्खँदै',
    phpDesc: 'Laravel 13 · FrankenPHP', rustDesc: 'Laravel Rust · Tokio / Axum', goDesc: 'Laravel Go · net/http', fastapiDesc: 'Python · ASGI', drogonDesc: 'C++20 · असिंक्रोनस HTTP',
    htmxPing: 'HTMX पिङ', enhancementEyebrow: 'विस्तार', enhancementTitle: 'क्रमिक सुधार', details: 'आर्किटेक्चर टिप्पणी देखाउनुहोस्',
    architectureNote: 'HTMX एउटा सेवाको HTML उदाहरणका लागि हो। Alpine.js CSP build ले यो खण्ड खोल्छ। समानान्तर API अनुरोधहरू साधारण JavaScript ले चलाउँछ। अन्य फ्रेमवर्कहरू वैकल्पिक रूपमा दस्तावेजमा सूचीकृत छन्, सबै एकैचोटि लोड गरिँदैनन्।',
    rawResult: 'HTMX प्रतिक्रिया', notRun: 'चलाइएको छैन', footer: 'स्वतन्त्र सेवाहरू · एउटै origin API · डेमोका लागि डाटाबेस आवश्यक छैन',
    requestFailed: 'अनुरोध असफल', timeout: 'समय सीमा समाप्त',
  },
  vi: {
    language: 'Ngôn ngữ', appearance: 'Giao diện', system: 'Hệ thống', light: 'Sáng', dark: 'Tối', palette: 'Màu sắc',
    ocean: 'Đại dương', forest: 'Rừng', sunset: 'Hoàng hôn', violet: 'Tím', mono: 'Đơn sắc',
    eyebrow: 'VERCEL CONTAINER SERVICES · MẪU KHỞI ĐẦU', title: 'Một giao diện. Năm môi trường backend.',
    intro: 'Gửi yêu cầu song song đến các dịch vụ độc lập, kiểm tra trạng thái và mở rộng từng runtime qua API cùng origin.',
    controlEyebrow: 'ĐIỀU PHỐI', controlTitle: 'Demo tính toán song song', controlText: 'Trình duyệt gửi đồng thời năm phép tính nhỏ. Mỗi runtime tính cùng một checksum; lỗi ở một dịch vụ không làm mất kết quả của dịch vụ khác.',
    idle: 'Sẵn sàng', running: 'Đang chạy', done: 'Hoàn tất', error: 'Hoàn tất có lỗi', run: 'Chạy tất cả dịch vụ', clear: 'Xóa kết quả',
    total: 'Tổng thời gian', successful: 'Thành công', failed: 'Thất bại', notChecked: 'Chưa kiểm tra', waiting: 'Đang chờ yêu cầu',
    phpDesc: 'Laravel 13 · FrankenPHP', rustDesc: 'Laravel Rust · Tokio / Axum', goDesc: 'Laravel Go · net/http', fastapiDesc: 'Python · ASGI', drogonDesc: 'C++20 · HTTP bất đồng bộ',
    htmxPing: 'Ping bằng HTMX', enhancementEyebrow: 'MỞ RỘNG', enhancementTitle: 'Nâng cấp tăng dần', details: 'Hiện ghi chú kiến trúc',
    architectureNote: 'HTMX minh họa việc tăng cường HTML cho một dịch vụ. Bản CSP của Alpine.js điều khiển mục mở rộng này. JavaScript thuần điều phối các lệnh gọi API đồng thời. Các framework và bộ UI khác được ghi nhận như lựa chọn bổ sung, không tải cùng lúc.',
    rawResult: 'Phản hồi HTMX', notRun: 'Chưa chạy', footer: 'Dịch vụ độc lập · API cùng origin · Bản demo không cần cơ sở dữ liệu',
    requestFailed: 'Yêu cầu thất bại', timeout: 'Hết thời gian chờ',
  },
  zh: {
    language: '语言', appearance: '外观', system: '跟随系统', light: '浅色', dark: '深色', palette: '配色',
    ocean: '海洋', forest: '森林', sunset: '日落', violet: '紫色', mono: '单色',
    eyebrow: 'VERCEL 容器服务 · 入门模板', title: '一个界面。五种后端运行环境。',
    intro: '向独立服务并行发送请求，检查运行状态，并通过同源 API 扩展每个运行环境。',
    controlEyebrow: '编排', controlTitle: '并行计算演示', controlText: '浏览器同时发送五个小型计算请求。每种运行环境计算相同的校验和；某个服务失败不会影响其他结果。',
    idle: '就绪', running: '运行中', done: '已完成', error: '完成但存在错误', run: '运行全部服务', clear: '清除结果',
    total: '总耗时', successful: '成功', failed: '失败', notChecked: '未检查', waiting: '等待请求',
    phpDesc: 'Laravel 13 · FrankenPHP', rustDesc: 'Laravel Rust · Tokio / Axum', goDesc: 'Laravel Go · net/http', fastapiDesc: 'Python · ASGI', drogonDesc: 'C++20 · 异步 HTTP',
    htmxPing: 'HTMX 连通性测试', enhancementEyebrow: '扩展', enhancementTitle: '渐进增强', details: '显示架构说明',
    architectureNote: 'HTMX 用于演示单个服务的 HTML 增强。Alpine.js CSP 版本控制此折叠区域。原生 JavaScript 负责并发 API 请求。其他框架和 UI 工具仅作为可选方案记录，不会全部同时加载。',
    rawResult: 'HTMX 原始响应', notRun: '未运行', footer: '独立服务 · 同源 API · 演示无需数据库',
    requestFailed: '请求失败', timeout: '请求超时',
  },
  ko: {
    language: '언어', appearance: '화면 모드', system: '시스템', light: '라이트', dark: '다크', palette: '색상',
    ocean: '오션', forest: '포레스트', sunset: '선셋', violet: '바이올렛', mono: '모노크롬',
    eyebrow: 'VERCEL CONTAINER SERVICES · 스타터 템플릿', title: '하나의 인터페이스. 다섯 개의 백엔드 런타임.',
    intro: '독립 서비스에 병렬 요청을 보내고 상태를 확인하며 동일 출처 API 뒤에서 각 런타임을 확장합니다.',
    controlEyebrow: '오케스트레이션', controlTitle: '병렬 계산 데모', controlText: '브라우저가 다섯 개의 간단한 계산을 동시에 요청합니다. 각 런타임은 같은 체크섬을 계산하며 한 서비스가 실패해도 나머지 결과는 표시됩니다.',
    idle: '준비', running: '실행 중', done: '완료', error: '오류와 함께 완료', run: '모든 서비스 실행', clear: '결과 지우기',
    total: '총 시간', successful: '성공', failed: '실패', notChecked: '검사 안 함', waiting: '요청 대기 중',
    phpDesc: 'Laravel 13 · FrankenPHP', rustDesc: 'Laravel Rust · Tokio / Axum', goDesc: 'Laravel Go · net/http', fastapiDesc: 'Python · ASGI', drogonDesc: 'C++20 · 비동기 HTTP',
    htmxPing: 'HTMX 핑', enhancementEyebrow: '확장', enhancementTitle: '점진적 향상', details: '아키텍처 설명 표시',
    architectureNote: 'HTMX는 단일 서비스 HTML 향상 예제에 사용됩니다. Alpine.js CSP 빌드가 이 펼침 영역을 제어합니다. 기본 JavaScript가 동시 API 호출을 조정합니다. 다른 프레임워크와 UI 키트는 함께 로드하지 않고 선택 가능한 대안으로 문서화했습니다.',
    rawResult: 'HTMX 원시 응답', notRun: '실행 안 됨', footer: '독립 서비스 · 동일 출처 API · 데모에는 데이터베이스가 필요하지 않습니다',
    requestFailed: '요청 실패', timeout: '요청 시간 초과',
  },
};

const $ = (selector) => document.querySelector(selector);
const SUPPORTED_LANGUAGES = new Set(['en', 'ja', 'ne', 'vi', 'zh', 'ko']);
const safeStorage = {
  get(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Private browsing may disable storage. */ }
  },
};
const savedLanguage = safeStorage.get('dc-language', 'en');
let currentLanguage = SUPPORTED_LANGUAGES.has(savedLanguage) ? savedLanguage : 'en';

function translate(language) {
  const dictionary = MESSAGES[language] || MESSAGES.en;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });
  currentLanguage = language;
  safeStorage.set('dc-language', language);
}

function setMode(mode) {
  document.documentElement.dataset.mode = mode;
  safeStorage.set('dc-mode', mode);
}

function setPalette(palette) {
  document.documentElement.dataset.palette = palette;
  safeStorage.set('dc-palette', palette);
}

function setCardResult(id, status, payload) {
  const card = document.querySelector(`[data-service="${id}"]`);
  const statusElement = card?.querySelector('.card-status');
  const output = $(`#result-${id}`);
  if (statusElement) {
    statusElement.className = `card-status ${status}`;
    statusElement.textContent = status === 'ok' ? 'OK' : status === 'failed' ? 'ERROR' : MESSAGES[currentLanguage].notChecked;
  }
  if (output) output.textContent = typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2);
}

function clearResults() {
  BACKENDS.forEach(({ id }) => {
    setCardResult(id, 'pending', MESSAGES[currentLanguage].waiting);
  });
  $('#total-time').textContent = '—';
  $('#success-count').textContent = '—';
  $('#failure-count').textContent = '—';
  $('#run-state').className = 'state idle';
  $('#run-state').textContent = MESSAGES[currentLanguage].idle;
  $('#htmx-result').textContent = MESSAGES[currentLanguage].notRun;
}

async function fetchTask(backend) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(backend.url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      credentials: 'same-origin',
      cache: 'no-store',
      signal: controller.signal,
    });
    const body = await response.json().catch(() => ({ message: 'The service returned a non-JSON response.' }));
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${JSON.stringify(body)}`);
    return { id: backend.id, body };
  } catch (error) {
    const message = error.name === 'AbortError' ? MESSAGES[currentLanguage].timeout : error.message || MESSAGES[currentLanguage].requestFailed;
    throw new Error(message);
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function runAll() {
  const runButton = $('#run-button');
  const state = $('#run-state');
  runButton.disabled = true;
  state.className = 'state running';
  state.textContent = MESSAGES[currentLanguage].running;
  BACKENDS.forEach(({ id }) => setCardResult(id, 'pending', MESSAGES[currentLanguage].running));
  const startedAt = performance.now();

  const results = await Promise.allSettled(BACKENDS.map(fetchTask));
  let success = 0;
  let failure = 0;
  results.forEach((result, index) => {
    const id = BACKENDS[index].id;
    if (result.status === 'fulfilled') {
      success += 1;
      setCardResult(id, 'ok', result.value.body);
    } else {
      failure += 1;
      setCardResult(id, 'failed', { error: result.reason.message });
    }
  });

  $('#total-time').textContent = `${Math.round(performance.now() - startedAt)} ms`;
  $('#success-count').textContent = String(success);
  $('#failure-count').textContent = String(failure);
  state.className = failure === 0 ? 'state done' : 'state error';
  state.textContent = failure === 0 ? MESSAGES[currentLanguage].done : MESSAGES[currentLanguage].error;
  runButton.disabled = false;
}

window.addEventListener('DOMContentLoaded', () => {
  $('#language-select').value = currentLanguage;
  $('#language-select').addEventListener('change', (event) => translate(event.target.value));
  $('#mode-select').value = safeStorage.get('dc-mode', 'system');
  $('#mode-select').addEventListener('change', (event) => setMode(event.target.value));
  $('#palette-select').value = safeStorage.get('dc-palette', 'ocean');
  $('#palette-select').addEventListener('change', (event) => setPalette(event.target.value));
  $('#run-button').addEventListener('click', runAll);
  $('#clear-button').addEventListener('click', clearResults);
  translate(currentLanguage);
  setMode($('#mode-select').value);
  setPalette($('#palette-select').value);
  clearResults();
});
