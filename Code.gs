/**
 * 벼르기 ↔ 구글 스프레드시트 연동 (Apps Script)
 * 1) 기록할 스프레드시트에서 [확장 프로그램] → [Apps Script]를 연다
 * 2) 이 코드를 Code.gs에 붙여 넣고, 아래 TOKEN을 원하는 값으로 바꾼다
 * 3) [배포] → [새 배포] → 유형 '웹 앱' / 실행 계정 '나' / 액세스 권한 '모든 사용자' → 배포
 * 4) 나온 웹 앱 URL(/exec)과 TOKEN을 웹앱의 '시트 연동' 탭에 넣는다
 */
const TOKEN = 'sungdong-2026';   // ← 반드시 바꾸세요. 웹앱 설정의 토큰과 같아야 합니다
const SHEET = '응답';
const HEAD = ['시각', 'ts', 'ID', '구분', '범위', '문항', '내 답', '정답/채점내역', '결과', '키워드 일치', '키워드 수', '소요(초)', '논술 점수', '메모'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.token !== TOKEN) return json_({ ok: false, error: 'token' });
    const sh = sheet_();
    const rows = (d.rows || []).map(r => [
      new Date(r.ts), r.ts, r.id, r.sec, r.cat, r.q, r.my, r.answer, r.grade,
      r.kwHit, r.kwTotal, r.seconds, r.score || '', r.note || ''
    ]);
    if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEAD.length).setValues(rows);
    return json_({ ok: true, n: rows.length });
  } catch (err) { return json_({ ok: false, error: String(err) }); }
}

function doGet(e) {
  const p = e.parameter || {};
  if (p.token !== TOKEN) return json_({ ok: false, error: 'token' });
  const sh = sheet_();
  if (p.action === 'ping') return json_({ ok: true, sheet: SHEET, rows: sh.getLastRow() - 1 });
  if (p.action === 'rows') {
    const v = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, HEAD.length).getValues() : [];
    const rows = v.map(r => ({ ts: Number(r[1]), id: r[2], sec: r[3], cat: r[4], q: r[5], my: r[6], answer: r[7], grade: r[8], kwHit: r[9], kwTotal: r[10], seconds: r[11], score: r[12], note: r[13] }));
    return json_({ ok: true, rows });
  }
  return json_({ ok: false, error: 'action' });
}

/** 선택: '요약' 탭에 범위별 풀이 수와 정답 수를 만든다 (편집기에서 makeSummary 실행. 다시 실행하면 갱신) */
function makeSummary() {
  const v = sheet_().getDataRange().getValues().slice(1);
  const m = {};
  v.forEach(r => { if (r[8] === '논술') return; const c = r[4]; m[c] = m[c] || [0, 0, 0]; m[c][0]++; if (r[8] === 'O') m[c][1]++; if (r[8] === 'X') m[c][2]++; });
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const s = ss.getSheetByName('요약') || ss.insertSheet('요약');
  s.clear();
  const out = [['범위', '풀이 수', '맞음', '틀림', '정답률']].concat(Object.keys(m).sort().map(k => [k, m[k][0], m[k][1], m[k][2], m[k][0] ? m[k][1] / m[k][0] : 0]));
  s.getRange(1, 1, out.length, 5).setValues(out);
  s.getRange(2, 5, Math.max(out.length - 1, 1), 1).setNumberFormat('0%');
}
