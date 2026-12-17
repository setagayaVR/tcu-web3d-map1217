/* 2026年度後期・時間割ウィンドウ
 * 元データ: 大学の学部・大学院授業時間割PDF、変更一覧PDF、学年暦PDF
 * このファイルは公開済みの授業予定を日本時間で絞り込むものです。
 * 教室の実利用状況やPDFの更新を自動取得する機能ではありません。
 */
(() => {
  "use strict";

  const WEEKDAYS = ["月", "火", "水", "木", "金", "土", "日"];
  const REGULAR = [["09:20", "11:00"], ["11:10", "12:50"], ["13:40", "15:20"], ["15:30", "17:10"], ["17:20", "19:00"]];
  const ATOMIC = [["08:50", "10:30"], ["10:40", "12:20"], ["13:10", "14:50"], ["15:05", "16:45"], ["17:00", "18:40"]];
  const COURSE_FILE = "data/timetable-2026.json";
  const selector = "[data-research-layer=\"timetable\"]";
  const semesterNames = {Q3: "後期前半", Q4: "後期後半", H2: "後期通し"};

  let courses = [];
  let loadPromise = null;
  let activeWin = null;
  let autoRefreshTimer = null;
  let activeBuilding = null;
  let activeSearch = "";

  function element(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = String(text);
    return n;
  }
  function jstNow() {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date()).filter(p => p.type !== "literal").map(p => [p.type, p.value]));
    return { date: `${parts.year}-${parts.month}-${parts.day}`, minute: Number(parts.hour)*60+Number(parts.minute), time: `${parts.hour}:${parts.minute}` };
  }
  function quarter(date) {
    if (date >= "2026-09-25" && date <= "2026-11-17") return "Q3";
    if (date >= "2026-11-23" && date <= "2027-01-25") return "Q4";
    return null;
  }
  function weekdayIndex(date) {
    return (new Date(`${date}T12:00:00Z`).getUTCDay()+6)%7;
  }
  function isTeachingDate(date) {
    if (!quarter(date)) return false;
    if (date >= "2026-12-26" && date <= "2027-01-07") return false;
    if (["2026-10-29", "2026-10-30", "2026-11-02", "2026-11-03", "2027-01-11"].includes(date)) return false;
    return weekdayIndex(date) < 6;
  }
  function termMatches(c, day, selection) {
    if (selection === "all") return true;
    if (selection === "Q3" || selection === "Q4" || selection === "H2") return c.t === selection;
    const q = quarter(day);
    return !!q && (c.t === q || c.t === "H2");
  }
  function toMinutes(t) { const [h,m] = t.split(":").map(Number);return 60*h+m; }
  function slot(c) {
    const period = (c.special ? ATOMIC : REGULAR)[c.p-1] || REGULAR[0];
    if (c.early && c.p === 1 && !c.special) return ["09:00", "10:40"];
    return period;
  }
  function courseRunning(c, clock) {
    const [start,end] = slot(c);
    return clock >= toMinutes(start) && clock < toMinutes(end);
  }
  function roomDescription(raw) {
    const room = String(raw || "").trim().toUpperCase().replace(/教室$/, "");
    const ma = /^([1-9])([B1-9])([A-Z])$/.exec(room);
    if (ma) return `${ma[1]}号館 ${ma[2] === "B" ? "地下1階" : ma[2]+"階"} ${ma[3]}教室 (${room})`;
    const mb = /^(1[012])([1-9])([A-Z])$/.exec(room);
    if (mb) return `${mb[1]}号館 ${mb[2]}階 ${mb[3]}教室 (${room})`;
    return raw || "教室未記載";
  }
  function searchText(c) {
    return `${c.n} ${c.r} ${c.teacher || ""} ${c.c} ${c.l} ${c.b}号館`;
  }
  function normalized(s) { return String(s || "").normalize("NFKC").toLocaleLowerCase().replace(/\s/g, ""); }
  function filterBase({building, date, term, level, query}) {
    const needle=normalized(query);
    return courses.filter(c =>
      // 「材料力学」の32A教室は第3QのみPBL教室に変更。
      // PBL教室の号館は資料から確定できないため3号館には表示しない。
      !(c.c === "sbz113201" && c.r === "32A" &&
        (term === "Q3" || (term !== "Q4" && quarter(date) === "Q3"))) &&
      (building === null || c.b === building) &&
      termMatches(c,date,term) &&
      (level === "all" || c.l === level) &&
      (!needle || normalized(searchText(c)).includes(needle))
    );
  }
  function compareCourse(a,b) { return a.d-b.d || a.p-b.p || a.r.localeCompare(b.r,"ja") || a.n.localeCompare(b.n,"ja"); }
  function displayRows(input) {
    const merged=new Map();
    for(const row of input){
      const key=[row.b,row.d,row.p,row.t,row.r,row.n,row.l].join("|");
      if(!merged.has(key)) merged.set(key,{...row});
      else {
        const prev=merged.get(key);
        if(row.teacher && !prev.teacher.includes(row.teacher))
          prev.teacher=[prev.teacher,row.teacher].filter(Boolean).join("／");
        prev.changed=prev.changed||row.changed;
      }
    }
    return [...merged.values()];
  }
  function countNow(building) {
    const now=jstNow();
    if (!isTeachingDate(now.date)) return 0;
    return displayRows(filterBase({building,date:now.date,term:"auto",level:"all",query:""})
      .filter(c=>c.d===weekdayIndex(now.date) && courseRunning(c,now.minute))).length;
  }
  async function loadData() {
    if (!loadPromise) loadPromise=fetch(COURSE_FILE,{cache:"no-cache"}).then(res=>{
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    }).then(payload=>{
      if (!Array.isArray(payload.courses)) throw new Error("授業データ形式が不正です");
      courses=payload.courses;
      return courses;
    });
    return loadPromise;
  }

  function setPressed(on) {
    document.querySelector(selector)?.setAttribute("aria-pressed",String(on));
  }
  function sidebarOpen() {
    return !layerPanel.hidden && currentLayer === "timetable";
  }
  function hideActiveTimeWindow() {
    if (activeWin?.isConnected) activeWin.remove();
    activeWin=null;
    if (autoRefreshTimer) {clearInterval(autoRefreshTimer);autoRefreshTimer=null;}
  }
  function sideButton(number) {
    const label=`${number}号館`;
    const button=element("button","layer-item timetable-side-item",label);
    button.type="button";
    const count=element("small","timetable-side-count");
    button.append(count);
    button.addEventListener("click",()=>openBuilding(number));
    button.dataset.building=String(number);
    button.querySelector("small").textContent= countNow(number) ? `授業中 ${countNow(number)}件` : "";
    return button;
  }
  function openSidebar() {
    layerPanel.hidden=false;
    currentLayer="timetable";
    layerPanelTitle.textContent="時間割｜号館を選択";
    layerItems.replaceChildren();
    setPressed(true);
    const searchBar=element("div","timetable-sidebar-search");
    const input=element("input", "timetable-side-search-input");
    input.type="search";input.placeholder="授業名・教室名で検索";input.setAttribute("aria-label","授業名・教室名で検索");
    const go=element("button","timetable-search-button","検索");go.type="button";
    const submit=()=>{if(input.value.trim())openSearch(input.value.trim());};
    go.addEventListener("click",submit);
    input.addEventListener("keydown",ev=>{if(ev.key==="Enter")submit();});
    searchBar.append(input,go);
    layerItems.append(searchBar);
    for(let n=1;n<=12;n++)layerItems.append(sideButton(n));
    const hint=element("p","timetable-side-hint","授業予定を表示します。教室の実際の使用状況ではありません。");
    layerItems.append(hint);
    layerPanel.classList.add("timetable-sidebar");
  }
  function closeSidebar() {
    layerPanel.classList.remove("timetable-sidebar");
    if(sidebarOpen())closeLayerPanel();
    setPressed(false);
  }
  function toggleSidebar() {
    if(sidebarOpen()){closeSidebar();hideActiveTimeWindow();return;}
    closeLayerPanel();
    viewerWindows.replaceChildren();
    window.TCUFloodInfo?.showOverview();
    hideActiveTimeWindow();
    openSidebar();
  }

  function field(label, control) {
    const wrap=element("label","tt-field");
    wrap.append(element("span","tt-field-label",label),control);
    return wrap;
  }
  function select(options, current) {
    const el=element("select","tt-select");
    for (const [value,text] of options) {
      const o=element("option",null,text);o.value=value;
      el.append(o);
    }
    el.value=current;
    return el;
  }
  function courseNode(c, now, day) {
    const [start,end]=slot(c);
    const card=element("article","tt-course");
    const primary=element("div","tt-course-title",c.n);
    const period=element("span","tt-period",`${WEEKDAYS[c.d]}${c.p}限 ${start}〜${end}`);
    const top=element("div","tt-course-top");top.append(primary,period);card.append(top);
    const place=element("div","tt-course-place",roomDescription(c.r));card.append(place);
    const details=element("div","tt-course-meta",`${c.l} ／ ${semesterNames[c.t]}${c.teacher ? ` ／ ${c.teacher}` : ""}`);
    card.append(details);
    const flags=element("div","tt-course-flags");
    if (day===now.date && isTeachingDate(now.date) && c.d===weekdayIndex(day) && courseRunning(c,now.minute)) {
      flags.append(element("span","tt-now-chip","授業時間中"));
    }
    if (c.changed) flags.append(element("span","tt-changed-chip","変更表を照合済み"));
    if (c.note) flags.append(element("span","tt-muted-chip",c.note));
    if (flags.childNodes.length)card.append(flags);
    card.title=`講義コード: ${c.c}／掲載PDF ${c.l==='学部'?'学部後期時間割':'院 後期時間割'} p.${c.src}`;
    return card;
  }
  function renderGroups(target, list, {groupByDay=false, max=160, now, day}) {
    const shown=list.slice().sort(compareCourse).slice(0,max);
    let previous=null;
    for(const c of shown){
      const mark=groupByDay?WEEKDAYS[c.d]:`${c.p}限`;
      if(mark!==previous){target.append(element("h4","tt-group-heading",groupByDay?`${mark}曜日`:`${mark}`));previous=mark;}
      target.append(courseNode(c,now,day));
    }
    if(list.length>max)target.append(element("p","tt-hint",`全${list.length}件のうち先頭${max}件を表示中。授業名や教室を入力すると絞り込めます。`));
  }
  function contentRender(body, state) {
    const today=jstNow(); const date=state.date;
    const currQ=quarter(date);
    const data=displayRows(filterBase({building:state.building,date,term:state.term,level:state.level,query:state.query}));
    const teaching=isTeachingDate(date);
    const dayIndex=weekdayIndex(date);
    const dayCourses=teaching ? data.filter(c=>c.d===dayIndex) : [];
    const currentCourses=(date===today.date&&teaching) ? dayCourses.filter(c=>courseRunning(c,today.minute)) : [];
    body.replaceChildren();
    const info=element("div","tt-context",`${date}（${WEEKDAYS[dayIndex]}） / ${state.term==='auto'?(currQ?semesterNames[currQ]:"授業期間外"):(state.term==='all'?"後期全体":semesterNames[state.term])}`);
    body.append(info);
    if(!teaching && state.mode!=="week")body.append(element("p","tt-warning","学年暦上、この日は通常授業日ではありません。通常の授業予定は表示しません。"));
    if(state.mode==="week"){
      body.append(element("h3","tt-section-heading","週間の授業予定"));
      if(data.length)renderGroups(body,data,{groupByDay:true,max:240,now:today,day:date});
      else body.append(element("p","tt-empty","該当する授業がありません。開講期・検索条件を確認してください。"));
    } else if(state.mode==="day"){
      body.append(element("h3","tt-section-heading","指定日の授業予定"));
      if(dayCourses.length)renderGroups(body,dayCourses,{max:230,now:today,day:date});
      else body.append(element("p","tt-empty","該当する授業予定がありません。"));
    } else {
      body.append(element("h3","tt-section-heading",`現在の授業 ${date===today.date?`（${today.time}）`:"（指定日）"}`));
      if(currentCourses.length)renderGroups(body,currentCourses,{max:150,now:today,day:date});
      else body.append(element("p","tt-empty",date!==today.date?"現在時刻の表示は今日の日付でのみ有効です。下に指定日の予定を表示します。":"この時刻に該当する授業予定はありません。"));
      body.append(element("h3","tt-section-heading","この日の授業予定"));
      if(dayCourses.length)renderGroups(body,dayCourses,{max:180,now:today,day:date});
      else body.append(element("p","tt-empty","この日の通常授業予定はありません。"));
    }
    body.append(element("p","tt-disclaimer","2026年度の公開授業時間表と変更一覧を反映した予定です。休講・臨時変更・リアルタイムの教室利用状況は自動取得していません。"));
  }

  function openWindow(building, opts={}) {
    hideActiveTimeWindow();
    activeBuilding=building;
    activeSearch=opts.query||"";
    const name=building===null?"授業検索":`${building}号館｜時間割`;
    const win=createWindow(name);
    activeWin=win;
    win.classList.add("timetable-window","facility-window");
    if(sidebarOpen())win.classList.add("timetable-with-sidebar");
    const main=element("div","tt-window-main");win.append(main);
    const state={building,date:jstNow().date,mode:opts.mode||(opts.query?"week":"now"),term:"auto",level:"all",query:activeSearch};
    const top=element("div","tt-toolbar");
    const date=element("input","tt-date");date.type="date";date.value=state.date;
    const mode=select([["now","現在＋今日"],["day","日別"],["week","週間"]],state.mode);
    const term=select([["auto","学年暦に合わせる"],["all","後期全体"],["Q3","後期前半"],["Q4","後期後半"],["H2","後期通し"]],state.term);
    const level=select([["all","学部・大学院"],["学部","学部のみ"],["大学院","大学院のみ"]],state.level);
    const query=element("input","tt-query");query.type="search";query.placeholder="授業名・教室・講義コードで検索";query.value=state.query;
    const reset=element("button","tt-today","今日に戻す");reset.type="button";
    top.append(field("日付",date),field("表示",mode),field("開講期",term),field("対象",level),field("検索",query),reset);
    main.append(top);
    const results=element("div","tt-results");main.append(results);
    const status=element("p","tt-hint","時間割データを読み込み中...");results.append(status);
    const render=async()=>{
      try{
        await loadData();
        if(!win.isConnected)return;
        contentRender(results,state);
      }catch(err){
        console.error("時間割データの読み込みに失敗:",err);
        if(win.isConnected){results.replaceChildren(element("p","tt-warning","時間割データを読み込めません。data/timetable-2026.json が配置されているか、Live Serverで開いているか確認してください。"));}
      }
    };
    date.addEventListener("change",()=>{state.date=date.value;render();});
    mode.addEventListener("change",()=>{state.mode=mode.value;render();});
    term.addEventListener("change",()=>{state.term=term.value;render();});
    level.addEventListener("change",()=>{state.level=level.value;render();});
    query.addEventListener("input",()=>{state.query=query.value;render();});
    reset.addEventListener("click",()=>{state.date=jstNow().date;date.value=state.date;mode.value=state.mode="now";term.value=state.term="auto";render();});
    render();
    autoRefreshTimer=setInterval(()=>{
      if(!win.isConnected){hideActiveTimeWindow();return;}
      if(state.date===jstNow().date&&state.mode==="now")render();
      if(sidebarOpen())for(const item of layerItems.querySelectorAll('.timetable-side-item')){
        const n=Number(item.dataset.building);const count=countNow(n);
        item.querySelector('small').textContent=count?`授業中 ${count}件`:'';
      }
    },60000);
    return win;
  }
  function openBuilding(buildingId) {
    const n=Number(String(buildingId).replace(/^building/,""));
    if (!Number.isInteger(n)||n<1||n>12)return;
    openWindow(n);
  }
  function openSearch(query) {
    openWindow(null,{query,mode:"week"});
  }
  function refreshSidebarCounts() {
    if(!sidebarOpen())return;
    for(const item of layerItems.querySelectorAll('.timetable-side-item')){
      const n=Number(item.dataset.building);const count=countNow(n);
      item.querySelector('small').textContent=count?`授業中 ${count}件`:'';
    }
  }
  window.TCUTimetable={toggleSidebar,openBuilding,openSearch,closeSidebar};
  setInterval(refreshSidebarCounts,60000);
  loadData().then(refreshSidebarCounts).catch(e=>console.warn("時間割データの事前読込:",e));
})();
