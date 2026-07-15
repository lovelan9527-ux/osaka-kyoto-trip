"use client";

import { useEffect, useMemo, useState } from "react";

type Stop = { time: string; title: string; type: string; note: string; map: string; official?: string; status?: string };
type Day = { id: string; date: string; weekday: string; title: string; mood: string; stops: Stop[] };

const days: Day[] = [
  { id: "day1", date: "9/10", weekday: "四", title: "抵達大阪・城市初見", mood: "心齋橋 → 道頓堀 → 千日前", stops: [
    { time: "12:00", title: "抵達關西機場", type: "交通", note: "入境、領行李後前往民宿；航班與接送方式待補。", map: "https://www.google.com/maps/search/?api=1&query=Kansai+International+Airport" },
    { time: "15:30", title: "心齋橋商圈", type: "購物", note: "3COINS+plus、Daiso 雜貨採買，先把旅行必需品補齊。", map: "https://www.google.com/maps/search/?api=1&query=Shinsaibashi+Osaka" },
    { time: "17:30", title: "道頓堀拍照打卡", type: "景點", note: "固力果跑跑人與河畔霓虹，是大阪第一張全家合照。", map: "https://www.google.com/maps/search/?api=1&query=Dotonbori+Glico+Sign" },
    { time: "18:30", title: "Okonomiyaki Dan 大阪燒", type: "美食", note: "千日前晚餐；建議先確認 7 人座位與當日營業狀況。", map: "https://www.google.com/maps/search/?api=1&query=Okonomiyaki+Dan+Osaka" },
    { time: "20:00", title: "唐吉訶德採買", type: "購物", note: "藥妝、零食與日用品一次補齊。", map: "https://www.google.com/maps/search/?api=1&query=Don+Quijote+Dotonbori" },
  ]},
  { id: "day2", date: "9/11", weekday: "五", title: "早市與古城的一天", mood: "木津市場 → 大阪城 → HARUKAS", stops: [
    { time: "08:30", title: "木津市場", type: "美食", note: "海鮮丼、生魚片與水果早午餐；出發前再確認攤商營業日。", map: "https://www.google.com/maps/search/?api=1&query=Kizu+Wholesale+Market+Osaka" },
    { time: "10:30", title: "難波八阪神社", type: "景點", note: "巨大獅子頭前祈求好運，適合安排短暫參拜。", map: "https://www.google.com/maps/search/?api=1&query=Namba+Yasaka+Shrine" },
    { time: "12:00", title: "大阪城公園・天守閣", type: "景點", note: "目前官方時間 9:00–18:00；17:30 最後入館。", map: "https://www.google.com/maps/search/?api=1&query=Osaka+Castle", official: "https://www.osakacastle.net/guide/", status: "官方確認：9:00–18:00" },
    { time: "15:00", title: "新世界・通天閣", type: "美食", note: "昭和下町散步與串炸小吃，預留腳力休息。", map: "https://www.google.com/maps/search/?api=1&query=Shinsekai+Tsutenkaku" },
    { time: "17:30", title: "阿倍野 HARUKAS 300", type: "景點", note: "目前官方營業 9:00–22:00；登高看大阪夜景。", map: "https://www.google.com/maps/search/?api=1&query=Harukas+300", official: "https://www.abenoharukas-300.jp/observatory/information.html", status: "官方確認：9:00–22:00" },
    { time: "20:30", title: "民宿下廚晚餐", type: "美食", note: "超市採買和牛、海鮮與蔬果，享受在地生活。", map: "https://www.google.com/maps/search/?api=1&query=Haginochaya+Osaka+supermarket" },
  ]},
  { id: "day3", date: "9/12", weekday: "六", title: "深海療癒與梅田夜景", mood: "海遊館 → 茶屋町 → 空中庭園", stops: [
    { time: "10:00", title: "海遊館", type: "景點", note: "建議提前購買指定日期／時段票；官方時間依日期變動。", map: "https://www.google.com/maps/search/?api=1&query=Osaka+Aquarium+Kaiyukan", official: "https://www.kaiyukan.com/info/hours/", status: "官方確認：日期票價與營業時間待更新" },
    { time: "12:30", title: "天保山 Market Place", type: "美食", note: "商場午餐，也可視體力加搭天保山大摩天輪。", map: "https://www.google.com/maps/search/?api=1&query=Tempozan+Marketplace" },
    { time: "14:30", title: "梅田／茶屋町", type: "購物", note: "前往 Mizuno Osaka Chayamachi，幫孩子挑棒球裝備。", map: "https://www.google.com/maps/search/?api=1&query=Mizuno+Osaka+Chayamachi" },
    { time: "17:30", title: "肉のあさつ 梅田お初天神店", type: "美食", note: "黃金高湯鍋與江戶前壽司；已預留充裕用餐時間。", map: "https://www.google.com/maps/search/?api=1&query=肉のあさつ+梅田お初天神店", official: "https://nikunoasatsu.owst.jp/" },
    { time: "19:30", title: "梅田藍天大廈 空中庭園", type: "景點", note: "星空步道與梅田夜景；依現場人流彈性調整。", map: "https://www.google.com/maps/search/?api=1&query=Umeda+Sky+Building+Kuchu+Teien+Observatory" },
  ]},
  { id: "day4", date: "9/13", weekday: "日", title: "關西秘境一日遊", mood: "勝尾寺 → 美山 → 嵐山", stops: [
    { time: "08:00", title: "集合出發", type: "交通", note: "Trip.com 併團導覽，30 人座大型巴士；集合資訊待補。", map: "https://www.google.com/maps/search/?api=1&query=Osaka+Nipponbashi+Station" },
    { time: "09:00", title: "勝尾寺", type: "景點", note: "達摩不倒翁與勝運祈福，約停留至 10:15。", map: "https://www.google.com/maps/search/?api=1&query=Katsuoji+Temple" },
    { time: "11:00", title: "美山茅草屋之里", type: "景點", note: "傳統茅草屋與鄉間風光，約停留至 13:00。", map: "https://www.google.com/maps/search/?api=1&query=Miyama+Kayabuki+no+Sato" },
    { time: "14:30", title: "嵐山・渡月橋", type: "景點", note: "渡月橋、竹林與抹茶甜點，約停留至 16:00。", map: "https://www.google.com/maps/search/?api=1&query=Togetsukyo+Bridge+Arashiyama" },
    { time: "19:10", title: "日本橋站 2 號出口解散", type: "交通", note: "回到市區後步行前往晚餐。", map: "https://www.google.com/maps/search/?api=1&query=Nippombashi+Station+Exit+2" },
    { time: "19:30", title: "板前燒肉一牛 道頓堀難波店", type: "美食", note: "用和牛燒肉為充實的一天收尾。", map: "https://www.google.com/maps/search/?api=1&query=板前焼肉一牛+道頓堀難波店" },
  ]},
  { id: "day5", date: "9/14", weekday: "一", title: "USJ 全日冒險", mood: "超級任天堂世界 × 哈利波特", stops: [
    { time: "全日", title: "Universal Studios Japan", type: "景點", note: "已預約 7 人專屬地陪；記得攜帶日幣 ¥25,000 支付尾款。票價與入園資訊出發前再確認。", map: "https://www.google.com/maps/search/?api=1&query=Universal+Studios+Japan", official: "https://www.usj.co.jp/web/ja/jp/", status: "官方確認：2026/9/1 起票價依需求調整" },
  ]},
  { id: "day6", date: "9/15", weekday: "二", title: "悠閒返程日", mood: "整理戰利品 → 關西機場", stops: [
    { time: "09:30", title: "早餐、整理行李", type: "住宿", note: "確認護照、充電器與戰利品，完成退房準備。", map: "https://www.google.com/maps/search/?api=1&query=Hanazonocho+Station+Osaka" },
    { time: "11:00", title: "INNN 機場接送", type: "交通", note: "專車由民宿接送至關西機場；預約編號與司機聯絡方式待補。", map: "https://www.google.com/maps/search/?api=1&query=Kansai+International+Airport" },
    { time: "14:30", title: "抵達關西機場", type: "交通", note: "辦理報到、免稅店最後採買，帶著滿滿回憶回家。", map: "https://www.google.com/maps/search/?api=1&query=Kansai+International+Airport" },
  ]},
];

const checklist = [
  { group: "出發前", items: ["確認航班與入境交通", "購買海遊館指定日期票", "確認 USJ 門票與入園時間", "確認 Day 4 集合地點與導遊訊息", "確認 Day 6 機場接送" ] },
  { group: "每日隨身", items: ["護照與手機充電", "ICOCA／交通卡", "好走的鞋", "防曬與水壺", "雨具" ] },
  { group: "票券／預約", items: ["USJ 地陪尾款 ¥25,000", "Day 4 Trip.com 訂單", "餐廳 7 人訂位", "HARUKAS 300 入場資訊" ] },
  { group: "返程", items: ["確認退房", "整理伴手禮與免稅品", "確認護照與登機資料", "抵達機場後完成報到" ] },
];

export default function Home() {
  const [active, setActive] = useState("day1");
  const [checked, setChecked] = useState<string[]>([]);
  const [tab, setTab] = useState("today");
  const current = days.find((d) => d.id === active) ?? days[0];
  useEffect(() => { const saved = localStorage.getItem("osaka-trip-checklist"); if (saved) setChecked(JSON.parse(saved)); }, []);
  const toggle = (item: string) => setChecked((prev) => { const next = prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]; localStorage.setItem("osaka-trip-checklist", JSON.stringify(next)); return next; });
  const progress = useMemo(() => Math.round((checked.length / checklist.reduce((a, g) => a + g.items.length, 0)) * 100), [checked]);
  return <main>
    <header className="hero">
      <div className="hero-inner">
        <div className="stamp">OSAKA · KYOTO / 2026</div>
        <p className="eyebrow">家庭旅行手帳 · 6 天 5 夜</p>
        <h1>大阪・京都<br /><em>家族歡樂之旅</em></h1>
        <p className="lead">自然景緻、在地美食與遊樂園的完美回憶</p>
        <div className="hero-meta"><span>09.10 <b>→</b> 09.15</span><span>6 位大人 · 1 位小孩</span><span>住宿：花園町站附近</span></div>
      </div>
      <div className="hero-sun" aria-hidden="true">旅</div>
    </header>

    <div className="shell">
      <section className="notice-grid" aria-label="旅行提醒">
        <article className="notice urgent"><span className="notice-icon">✦</span><div><small>優先確認</small><strong>USJ 門票與地陪尾款</strong><p>票價依需求調整；入園日攜帶 ¥25,000。</p></div></article>
        <article className="notice"><span className="notice-icon">雨</span><div><small>旅途提醒</small><strong>9 月仍可能炎熱或下雨</strong><p>好走的鞋、防曬、水壺與雨具都放進隨身包。</p></div></article>
      </section>

      <nav className="day-nav" aria-label="每日行程">
        {days.map((day, i) => <button key={day.id} className={active === day.id ? "active" : ""} onClick={() => { setActive(day.id); setTab("today"); }}><span>DAY {i + 1}</span><b>{day.date}</b><small>{day.weekday}</small></button>)}
      </nav>

      <div className="mobile-tabs" role="tablist"><button className={tab === "today" ? "active" : ""} onClick={() => setTab("today")}>今天</button><button className={tab === "all" ? "active" : ""} onClick={() => setTab("all")}>全部行程</button><button className={tab === "list" ? "active" : ""} onClick={() => setTab("list")}>清單</button><button className={tab === "info" ? "active" : ""} onClick={() => setTab("info")}>重要資訊</button></div>

      {(tab === "today" || tab === "all") && <section className="itinerary"><div className="section-heading"><div><p className="eyebrow">{current.date} · 星期{current.weekday}</p><h2>{current.title}</h2><p>{current.mood}</p></div><div className="day-number">{days.findIndex((d) => d.id === current.id) + 1}<small>/ 6</small></div></div><div className="timeline">{current.stops.map((stop) => <article className="stop" key={stop.time + stop.title}><div className="time">{stop.time}</div><div className="dot" /><div className="stop-card"><div className="stop-top"><span className="type">{stop.type}</span>{stop.status && <span className="verified">✓ {stop.status}</span>}</div><h3>{stop.title}</h3><p>{stop.note}</p><div className="actions"><a href={stop.map} target="_blank" rel="noreferrer">⌖ 開啟地圖</a>{stop.official && <a href={stop.official} target="_blank" rel="noreferrer">↗ 官方資訊</a>}</div></div></article>)}</div></section>}

      {tab === "all" && <section className="all-days"><h2>六天總覽</h2><div className="overview-grid">{days.map((day, i) => <button key={day.id} onClick={() => { setActive(day.id); setTab("today"); }}><span>0{i + 1}</span><div><b>{day.date}（{day.weekday}）</b><strong>{day.title}</strong><small>{day.stops.length} 個行程</small></div></button>)}</div></section>}
      {tab === "list" && <section className="checklist"><div className="section-heading compact"><div><p className="eyebrow">TRAVEL CHECKLIST</p><h2>出發準備清單</h2><p>勾選狀態只保存在這台裝置</p></div><div className="progress"><b>{progress}%</b><span><i style={{ width: `${progress}%` }} /></span></div></div>{checklist.map((group) => <div className="check-group" key={group.group}><h3>{group.group}</h3>{group.items.map((item) => <label key={item} className={checked.includes(item) ? "done" : ""}><input type="checkbox" checked={checked.includes(item)} onChange={() => toggle(item)} /><span>{item}</span></label>)}</div>)}</section>}
      {tab === "info" && <section className="info-panel"><p className="eyebrow">TRAVEL NOTES</p><h2>重要資訊</h2><div className="info-cards"><article><span>🏠</span><div><h3>住宿</h3><p>民宿已預訂，位於花園町站附近。完整地址請由家人私下保存。</p></div></article><article><span>🚌</span><div><h3>Day 4 一日遊</h3><p>中文導遊併團行程，返回日本橋站 2 號出口解散。</p></div></article><article><span>🎢</span><div><h3>Day 5 USJ</h3><p>7 人專屬地陪已預約，入園當日準備日幣尾款。</p></div></article><article><span>✈</span><div><h3>Day 6 接送</h3><p>INNN 專車由民宿直達關西機場，預約編號待補。</p></div></article></div><div className="pending">待補資料：航班編號、孩童年齡、Day 1 入境交通、Day 4 集合點、Day 6 接送聯絡方式。</div></section>}
    </div>
    <footer><span>旅のしおり</span><p>把每一站，留成家人的故事。</p><small>資料整理自家庭旅行行程 PDF · 出發前請以官方公告為準</small></footer>
  </main>;
}
