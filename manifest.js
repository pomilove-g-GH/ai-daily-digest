/* =============================================================
   AI Daily Digest — 콘텐츠 인덱스(manifest)
   -------------------------------------------------------------
   이 파일은 매일 아침 자동화가 갱신합니다.
   새 날짜를 추가할 때: days 배열 맨 앞에 날짜 객체를 추가하고,
   pages/<날짜>/<주제id>.html 파일을 생성하면 됩니다.
   topics 배열은 고정(주제 추가 시에만 수정).
   file:// 로컬 접속에서도 동작하도록 .json 이 아닌 .js 로 둡니다.
   ============================================================= */
window.DIGEST_MANIFEST = {
  site: {
    title: "AI Daily Digest",
    subtitle: "매일 아침 AI 브리핑",
    owner: "김작가"
  },

  /* 주제 정의 — id 는 파일명과 사이드바 키로 사용 */
  topics: [
    {
      id: "ai-naver-news",
      label: "AI 네이버 뉴스",
      source: "naver",
      sourceLabel: "N",
      accent: "blue"
    },
    {
      id: "ai-current-affairs",
      label: "AI 시사 교양 유튜브",
      source: "youtube",
      sourceLabel: "▶",
      accent: "purple"
    },
    {
      id: "ai-productivity",
      label: "AI 업무 활용 유튜브",
      source: "youtube",
      sourceLabel: "▶",
      accent: "green"
    }
  ],

  /* 날짜별 항목 — 최신순(맨 앞이 가장 최근) */
  days: [
    {
      date: "2027-01-02",
      label: "1월 2일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2027-01-02/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2027-01-02/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2027-01-02/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2027-01-01",
      label: "1월 1일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2027-01-01/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2027-01-01/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2027-01-01/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-31",
      label: "12월 31일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-31/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-12-31/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-31/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-30",
      label: "12월 30일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-30/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-12-30/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-30/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-29",
      label: "12월 29일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-29/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-12-29/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-29/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-28",
      label: "12월 28일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news", file: "pages/2026-12-28/ai-naver-news.html", count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-12-28/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity", file: "pages/2026-12-28/ai-productivity.html", count: 5 }
      ]
    },
    {
      date: "2026-12-27",
      label: "12월 27일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-27/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-12-27/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-27/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-26",
      label: "12월 26일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-26/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-12-26/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-26/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-25",
      label: "12월 25일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-25/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-12-25/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-25/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-24",
      label: "12월 24일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-24/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-12-24/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-24/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-23",
      label: "12월 23일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-23/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-12-23/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-23/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-22",
      label: "12월 22일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-22/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-12-22/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-22/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-21",
      label: "12월 21일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-21/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-12-21/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-21/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-20",
      label: "12월 20일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-20/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-12-20/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-20/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-19",
      label: "12월 19일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-19/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-12-19/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-19/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-18",
      label: "12월 18일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-18/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-12-18/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-18/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-17",
      label: "12월 17일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-17/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-12-17/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-17/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-16",
      label: "12월 16일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-16/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-12-16/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-16/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-14",
      label: "12월 14일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-14/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-12-14/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-14/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-13",
      label: "12월 13일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-13/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-12-13/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-13/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-12",
      label: "12월 12일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-12/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-12-12/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-12/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-11",
      label: "12월 11일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-11/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-12-11/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-11/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-10",
      label: "12월 10일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-10/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-12-10/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-10/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-09",
      label: "12월 9일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-09/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-12-09/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-09/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-08",
      label: "12월 8일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-08/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-12-08/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-08/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-07",
      label: "12월 7일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-07/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-12-07/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-07/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-06",
      label: "12월 6일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-06/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-12-06/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-06/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-05",
      label: "12월 5일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-05/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-12-05/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-05/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-04",
      label: "12월 4일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-04/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-12-04/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-04/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-03",
      label: "12월 3일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-03/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-12-03/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-03/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-12-01",
      label: "12월 1일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-12-01/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-12-01/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-12-01/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-30",
      label: "11월 30일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-30/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-30/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-30/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-29",
      label: "11월 29일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-29/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-29/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-29/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-28",
      label: "11월 28일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-28/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-28/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-28/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-26",
      label: "11월 26일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-26/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-26/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-26/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-25",
      label: "11월 25일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-25/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-25/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-25/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-24",
      label: "11월 24일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-24/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-24/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-24/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-23",
      label: "11월 23일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-23/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-23/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-23/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-22",
      label: "11월 22일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-22/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-22/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-22/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-21",
      label: "11월 21일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-21/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-21/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-21/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-20",
      label: "11월 20일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-20/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-20/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-20/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-19",
      label: "11월 19일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-19/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-19/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-19/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-18",
      label: "11월 18일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-18/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-18/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-18/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-17",
      label: "11월 17일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-17/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-17/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-17/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-16",
      label: "11월 16일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-16/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-16/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-16/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-15",
      label: "11월 15일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-15/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-15/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-15/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-14",
      label: "11월 14일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-14/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-11-14/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-14/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-13",
      label: "11월 13일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-13/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-13/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-13/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-12",
      label: "11월 12일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-12/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-12/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-12/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-11",
      label: "11월 11일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-11/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-11/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-11/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-10",
      label: "11월 10일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-10/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-11-10/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-10/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-09",
      label: "11월 9일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-09/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-11-09/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-09/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-08",
      label: "11월 8일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-08/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-08/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-08/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-07",
      label: "11월 7일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-07/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-07/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-07/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-06",
      label: "11월 6일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-06/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-06/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-06/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-05",
      label: "11월 5일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-05/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-11-05/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-05/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-04",
      label: "11월 4일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-04/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-04/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-04/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-03",
      label: "11월 3일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-03/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-03/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-03/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-02",
      label: "11월 2일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-02/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-11-02/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-02/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-11-01",
      label: "11월 1일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-11-01/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-11-01/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-11-01/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-31",
      label: "10월 31일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-31/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-10-31/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-31/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-30",
      label: "10월 30일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-30/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-30/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-30/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-29",
      label: "10월 29일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-29/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-10-29/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-29/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-28",
      label: "10월 28일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-28/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-10-28/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-28/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-27",
      label: "10월 27일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-27/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-27/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-27/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-26",
      label: "10월 26일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-26/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-26/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-26/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-25",
      label: "10월 25일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-25/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-25/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-25/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-24",
      label: "10월 24일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-24/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-10-24/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-24/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-23",
      label: "10월 23일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-23/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-23/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-23/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-22",
      label: "10월 22일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-22/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-10-22/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-22/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-21",
      label: "10월 21일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-21/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-10-21/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-21/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-20",
      label: "10월 20일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-20/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-10-20/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-20/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-19",
      label: "10월 19일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-19/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-19/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-19/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-18",
      label: "10월 18일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-18/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-10-18/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-18/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-17",
      label: "10월 17일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-17/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-10-17/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-17/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-16",
      label: "10월 16일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-16/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-10-16/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-16/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-15",
      label: "10월 15일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-15/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-15/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-15/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-14",
      label: "10월 14일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-14/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-14/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-14/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-13",
      label: "10월 13일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-13/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-13/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-13/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-12",
      label: "10월 12일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-12/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-12/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-12/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-11",
      label: "10월 11일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-11/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-10-11/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-11/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-10",
      label: "10월 10일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-10/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-10/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-10/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-09",
      label: "10월 9일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-09/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-09/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-09/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-08",
      label: "10월 8일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-08/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-08/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-08/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-07",
      label: "10월 7일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-07/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-10-07/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-07/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-06",
      label: "10월 6일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-06/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-06/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-06/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-05",
      label: "10월 5일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-05/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-05/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-05/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-04",
      label: "10월 4일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-04/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-10-04/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-04/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-03",
      label: "10월 3일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-03/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-10-03/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-03/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-02",
      label: "10월 2일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-02/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-10-02/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-02/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-10-01",
      label: "10월 1일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-10-01/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-10-01/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-10-01/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-30",
      label: "9월 30일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-30/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-09-30/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-30/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-29",
      label: "9월 29일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-29/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-09-29/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-29/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-28",
      label: "9월 28일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-28/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-09-28/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-28/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-27",
      label: "9월 27일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-27/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-27/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-27/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-26",
      label: "9월 26일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-26/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-09-26/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-26/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-25",
      label: "9월 25일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-25/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-09-25/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-25/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-24",
      label: "9월 24일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-24/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-24/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-24/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-23",
      label: "9월 23일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-23/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-09-23/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-23/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-22",
      label: "9월 22일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-22/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-22/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-22/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-21",
      label: "9월 21일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-21/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-09-21/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-21/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-20",
      label: "9월 20일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-20/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-20/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-20/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-19",
      label: "9월 19일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-19/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-09-19/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-19/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-18",
      label: "9월 18일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-18/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-09-18/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-18/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-17",
      label: "9월 17일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-17/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-17/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-17/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-16",
      label: "9월 16일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-16/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-09-16/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-16/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-15",
      label: "9월 15일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-15/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-09-15/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-15/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-14",
      label: "9월 14일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-14/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-14/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-14/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-13",
      label: "9월 13일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-13/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-09-13/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-13/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-12",
      label: "9월 12일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-12/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-09-12/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-12/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-11",
      label: "9월 11일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-11/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-09-11/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-11/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-10",
      label: "9월 10일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-10/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-10/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-10/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-09",
      label: "9월 9일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-09/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-09/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-09/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-08",
      label: "9월 8일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-08/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-09-08/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-08/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-07",
      label: "9월 7일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-07/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-07/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-07/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-06",
      label: "9월 6일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-06/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-06/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-06/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-05",
      label: "9월 5일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-05/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-09-05/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-05/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-04",
      label: "9월 4일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-04/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-09-04/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-04/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-03",
      label: "9월 3일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-03/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-09-03/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-03/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-02",
      label: "9월 2일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-02/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-02/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-02/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-09-01",
      label: "9월 1일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-09-01/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-09-01/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-09-01/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-31",
      label: "8월 31일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-31/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-08-31/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-31/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-30",
      label: "8월 30일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-30/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-08-30/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-30/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-29",
      label: "8월 29일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-29/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-29/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-29/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-28",
      label: "8월 28일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-28/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-28/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-28/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-27",
      label: "8월 27일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-27/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-27/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-27/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-26",
      label: "8월 26일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-26/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-26/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-26/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-25",
      label: "8월 25일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-25/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-25/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-25/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-24",
      label: "8월 24일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-24/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-24/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-24/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-23",
      label: "8월 23일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-23/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-08-23/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-23/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-22",
      label: "8월 22일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-22/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-08-22/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-22/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-21",
      label: "8월 21일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-21/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-08-21/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-21/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-20",
      label: "8월 20일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-20/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-08-20/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-20/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-19",
      label: "8월 19일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-19/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-08-19/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-19/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-18",
      label: "8월 18일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-18/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-18/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-18/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-17",
      label: "8월 17일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-17/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-08-17/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-17/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-16",
      label: "8월 16일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-16/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-16/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-16/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-15",
      label: "8월 15일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-15/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-08-15/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-15/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-14",
      label: "8월 14일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-14/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-08-14/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-14/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-13",
      label: "8월 13일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-13/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-08-13/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-13/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-12",
      label: "8월 12일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-12/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-12/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-12/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-11",
      label: "8월 11일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-11/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-11/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-11/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-10",
      label: "8월 10일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-10/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-10/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-10/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-09",
      label: "8월 9일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-09/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-08-09/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-09/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-08",
      label: "8월 8일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-08/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-08/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-08/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-07",
      label: "8월 7일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-07/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-07/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-07/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-06",
      label: "8월 6일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-06/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-06/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-06/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-05",
      label: "8월 5일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-05/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-08-05/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-05/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-04",
      label: "8월 4일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-04/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-08-04/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-04/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-03",
      label: "8월 3일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-03/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-08-03/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-03/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-02",
      label: "8월 2일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-02/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-08-02/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-02/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-08-01",
      label: "8월 1일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-08-01/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-08-01/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-08-01/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-31",
      label: "7월 31일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-31/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-31/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-31/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-30",
      label: "7월 30일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-30/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-30/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-30/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-29",
      label: "7월 29일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-29/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-29/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-29/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-28",
      label: "7월 28일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-28/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-28/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-28/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-27",
      label: "7월 27일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-27/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-07-27/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-27/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-26",
      label: "7월 26일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-26/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-07-26/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-26/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-25",
      label: "7월 25일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-25/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-25/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-25/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-24",
      label: "7월 24일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-24/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-24/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-24/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-23",
      label: "7월 23일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-23/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-23/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-23/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-22",
      label: "7월 22일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-22/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-22/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-22/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-21",
      label: "7월 21일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-21/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-21/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-21/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-20",
      label: "7월 20일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-20/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-20/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-20/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-19",
      label: "7월 19일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-19/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-07-19/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-19/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-18",
      label: "7월 18일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-18/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-18/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-18/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-17",
      label: "7월 17일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-17/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-17/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-17/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-16",
      label: "7월 16일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-16/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-16/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-16/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-15",
      label: "7월 15일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-15/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-07-15/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-15/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-14",
      label: "7월 14일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-14/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-14/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-14/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-13",
      label: "7월 13일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-13/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-13/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-13/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-12",
      label: "7월 12일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-12/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-12/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-12/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-11",
      label: "7월 11일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-11/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-11/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-11/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-10",
      label: "7월 10일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-10/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-10/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-10/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-09",
      label: "7월 9일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-09/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-09/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-09/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-08",
      label: "7월 8일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-08/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-08/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-08/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-07",
      label: "7월 7일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-07/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-07/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-07/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-06",
      label: "7월 6일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-06/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-06/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-06/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-05",
      label: "7월 5일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-05/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-05/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-05/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-04",
      label: "7월 4일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-04/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-04/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-04/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-03",
      label: "7월 3일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-03/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-07-03/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-03/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-02",
      label: "7월 2일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-02/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-02/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-02/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-07-01",
      label: "7월 1일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-07-01/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-07-01/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-07-01/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-30",
      label: "6월 30일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-30/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-06-30/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-30/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-29",
      label: "6월 29일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-29/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-29/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-29/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-28",
      label: "6월 28일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-28/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-06-28/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-28/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-27",
      label: "6월 27일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-27/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-06-27/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-27/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-26",
      label: "6월 26일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-26/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-06-26/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-26/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-25",
      label: "6월 25일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-25/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-06-25/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-25/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-24",
      label: "6월 24일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-24/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-06-24/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-24/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-23",
      label: "6월 23일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-23/ai-naver-news.html",      count: 8 },
        { topic: "ai-current-affairs", file: "pages/2026-06-23/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-23/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-21",
      label: "6월 21일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-21/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-21/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-21/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-20",
      label: "6월 20일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-20/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-20/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-20/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-19",
      label: "6월 19일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-19/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-06-19/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-19/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-18",
      label: "6월 18일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-18/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-06-18/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-18/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-17",
      label: "6월 17일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-17/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-06-17/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-17/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-16",
      label: "6월 16일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-16/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-06-16/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-16/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-15",
      label: "6월 15일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-15/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-06-15/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-15/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-14",
      label: "6월 14일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-14/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-06-14/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-14/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-13",
      label: "6월 13일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-13/ai-naver-news.html",      count: 5 },
        { topic: "ai-current-affairs", file: "pages/2026-06-13/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-13/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-12",
      label: "6월 12일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-12/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-12/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-12/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-11",
      label: "6월 11일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-11/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-11/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-11/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-10",
      label: "6월 10일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-10/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-10/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-10/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-08",
      label: "6월 8일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-08/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-08/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-08/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-07",
      label: "6월 7일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-07/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-07/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-07/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-06",
      label: "6월 6일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-06/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-06/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-06/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-05",
      label: "6월 5일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-05/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-05/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-05/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-04",
      label: "6월 4일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-04/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-04/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-04/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-03",
      label: "6월 3일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-03/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-06-03/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-03/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-02",
      label: "6월 2일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-02/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-06-02/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-02/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-06-01",
      label: "6월 1일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-06-01/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-06-01/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-06-01/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-31",
      label: "5월 31일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-31/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-31/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-31/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-30",
      label: "5월 30일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-30/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-30/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-30/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-29",
      label: "5월 29일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-29/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-29/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-29/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-28",
      label: "5월 28일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-28/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-28/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-28/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-27",
      label: "5월 27일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-27/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-27/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-27/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-26",
      label: "5월 26일",
      weekday: "화",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-26/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-26/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-26/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-25",
      label: "5월 25일",
      weekday: "월",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-25/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-25/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-25/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-24",
      label: "5월 24일",
      weekday: "일",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-24/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-24/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-24/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-23",
      label: "5월 23일",
      weekday: "토",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-23/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-23/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-23/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-22",
      label: "5월 22일",
      weekday: "금",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-22/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-22/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-22/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-21",
      label: "5월 21일",
      weekday: "목",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-21/ai-naver-news.html",      count: 7 },
        { topic: "ai-current-affairs", file: "pages/2026-05-21/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-21/ai-productivity.html",    count: 5 }
      ]
    },
    {
      date: "2026-05-20",
      label: "5월 20일",
      weekday: "수",
      entries: [
        { topic: "ai-naver-news",      file: "pages/2026-05-20/ai-naver-news.html",      count: 6 },
        { topic: "ai-current-affairs", file: "pages/2026-05-20/ai-current-affairs.html", count: 5 },
        { topic: "ai-productivity",    file: "pages/2026-05-20/ai-productivity.html",    count: 5 }
      ]
    }
  ]
};
