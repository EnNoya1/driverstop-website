"use strict";

const words = {
  title: "《师傅！停车！》",
  skip: "跳到主要内容",
  navigation: "主导航",
  language: "语言",
  menu: "菜单",
  gameplay: "玩法",
  experience: "体验",
  experienceIntro: "游戏内摆拍 · 到站时请清点乘客、同事和剩余车身。",
  rivalVideo: "敌对公交追撞",
  rivalVideoText: "野狗镇 · 隔壁公司的司机贴上来谈竞争。双方都掉了几块车皮。",
  trafficVideo: "车流失控",
  trafficVideoText: "蚂蚁镇 · 前车踩了脚刹车，后面整条街都跟着加戏。",
  driftVideo: "公交漂移",
  driftVideoText: "蟋蟀镇 · 手册规定整辆车都得过弯。横着过也算。",
  playVideo: "播放视频",
  downloadVideo: "下载 MP4",
  media: "截图",
  about: "关于",
  contact: "联系",
  development: "开发中",
  tagline: "四个人，一辆公交，没一个靠谱。",
  summary: "一款 1–4 人合作公交喜剧。一起经营公交线路，顺便把它搞砸。",
  watch: "看实机",
  platform: "Windows PC · Steam",
  gameplayClip: "蚂蚁镇 · 游戏内录制",
  footageTitle: "蚂蚁镇的\n平常一天。",
  footageText: "留神天上掉下来的车，阿黄会自己飞上来。夜里遇到末班车，给它让道也没用。",
  stopAlt: "火箭阿黄的公交车，每个座位上都坐着一只狗。",
  clipLabel: "蚂蚁镇 Boss 遭遇实录",
  playClip: "播放短片",
  pauseClip: "暂停短片",
  footageCaption: "火箭阿黄 · 稽查飞碟 · 幽灵巴士",
  drive: "驾驶",
  driveText: "握紧方向盘，跑完线路，靠站上下客。顺便想办法让一整辆公交穿过城里的车流。",
  driveAlt: "米白青绿的公交驶过蚂蚁镇的住宅区。",
  survive: "事件",
  surviveText: "卖票、处理投诉、照顾乘客。戴鱼缸的那位想回家，站在他后面的那位想吃饼干。",
  surviveAlt: "小虎鲸戴着鱼缸站在过道上，阿黄正在后面排队。",
  chaos: "混乱",
  chaosText: "隔壁公司来抢客了。这次他们带了满满一车阿黄，车门还开着。",
  chaosAlt: "两辆公交并排行驶，隔壁车的乘客全是狗。",
  galleryIntro: "蚂蚁镇 · 游戏内摆拍，点击放大。",
  photoDashboard: "驾驶位 · 下一站直行",
  photoTown: "检修黄，今天也照常出车",
  photoSurvive: "这两位怎么收票？",
  photoChaos: "雨夜的末班车",
  photoCoop: "隔壁全是熟面孔",
  photoStop: "日落之后还有一班",
  aboutTitle: "一家非常正常的\n公交公司。",
  aboutGame: "最多四人一起运营公交。照顾好乘客，保住车，顺便管管你的同事。祝你好运。",
  planned: "Windows PC · 计划登陆 Steam",
  studio: "两个人的独立游戏团队，专做一起玩就容易乱起来的游戏。",
  business: "商务联系",
  backTop: "返回顶部",
  bosses: "BOSS 图鉴",
  bossNav: "BOSS 图鉴",
  meet: "看 BOSS 图鉴",
  previous: "上一个 Boss",
  next: "下一个 Boss",
  pick: "选择 Boss",
  repaint: "换涂装",
  fleet: "原厂 · 米白青绿",
  brick: "砖红线",
  night: "夜班蓝",
  maintenance: "检修黄",
  archive: "出车实录",
  cricketVideo: "第一班车",
  cricketText: "蟋蟀镇 · 路线已经排好，时刻表也写好了。至于车上那几位，他们有自己的安排。",
  heroArt: "蚂蚁镇的公交满载出发，员工和火箭阿黄一起飞过镜头。游戏模型宣传渲染。",
  closeImage: "关闭大图",
};

const textNodes = [...document.querySelectorAll("[data-t]")].map((node) => ({
  node,
  english: [...node.childNodes].map((part) => part.nodeName === "BR" ? "\n" : part.textContent).join("").trim(),
}));
const altNodes = [...document.querySelectorAll("[data-alt]")].map((node) => [node, node.alt]);
const labelNodes = [...document.querySelectorAll("[data-label]")].map((node) => [node, node.getAttribute("aria-label")]);
const languageButtons = document.querySelectorAll("[data-language]");
const wordmark = document.querySelector(".wordmark");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const pointer = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)");
const languageKey = "driverstop:language";
const description = document.querySelector('meta[name="description"]');
const englishDescription = description.content;
const englishTitle = document.title;
let language = "en";

function startingLanguage() {
  try {
    const saved = localStorage.getItem(languageKey);
    if (saved === "en" || saved === "zh") return saved;
  } catch {
    // Language selection still works if storage access is restricted.
  }
  return /^zh(?:-|$)/i.test(navigator.languages?.[0] || navigator.language) ? "zh" : "en";
}

function setLanguage(next) {
  language = next;
  const chinese = next === "zh";
  document.documentElement.lang = chinese ? "zh-CN" : "en";
  document.title = chinese ? `${words.title} — Wild Current Studio` : englishTitle;
  description.content = chinese ? `${words.tagline} ${words.summary}` : englishDescription;
  for (const {node, english} of textNodes) node.textContent = chinese ? words[node.dataset.t] : english;
  for (const [node, english] of altNodes) node.alt = chinese ? words[node.dataset.alt] : english;
  for (const [node, english] of labelNodes) node.setAttribute("aria-label", chinese ? words[node.dataset.label] : english);
  if (wordmark) {
    wordmark.src = `./assets/wordmark-${next}.webp`;
    wordmark.width = chinese ? 872 : 1035;
    wordmark.height = chinese ? 574 : 521;
  }
  for (const button of languageButtons) button.setAttribute("aria-pressed", String(button.dataset.language === next));
  document.dispatchEvent(new Event("site-language"));
}

setLanguage(startingLanguage());
for (const button of languageButtons) {
  button.addEventListener("click", () => {
    const next = button.dataset.language;
    setLanguage(next);
    try {
      localStorage.setItem(languageKey, next);
    } catch {
      // This selection still applies until reload.
    }
  });
}

const header = document.querySelector(".site-header");
const nav = document.querySelector(".site-nav");
const menu = document.querySelector(".menu-toggle");
let lastScroll = window.scrollY;
let scrollQueued = false;

function closeMenu() {
  nav.classList.remove("is-open");
  menu.setAttribute("aria-expanded", "false");
}

menu.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menu.setAttribute("aria-expanded", String(open));
  header.classList.remove("is-away");
});
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener("pointerdown", (event) => {
  if (!header.contains(event.target)) closeMenu();
});
window.addEventListener("scroll", () => {
  if (scrollQueued) return;
  scrollQueued = true;
  window.requestAnimationFrame(() => {
    scrollQueued = false;
    const position = Math.max(0, window.scrollY);
    const delta = position - lastScroll;
    if (position <= 16) header.classList.remove("is-away");
    if (Math.abs(delta) < 6) return;
    lastScroll = position;
    header.classList.toggle("is-away", position > header.offsetHeight && delta > 0 && !nav.classList.contains("is-open"));
  });
}, { passive: true });
window.matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);

const hero = document.querySelector(".hero");
const art = document.querySelector(".hero-art");
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;
let motionFrame = 0;

function animateHero() {
  currentX += (targetX - currentX) * .16;
  currentY += (targetY - currentY) * .16;
  const settled = Math.abs(targetX - currentX) < .06 && Math.abs(targetY - currentY) < .06;
  art.style.setProperty("--mx", `${(settled ? targetX : currentX).toFixed(2)}px`);
  art.style.setProperty("--my", `${(settled ? targetY : currentY).toFixed(2)}px`);
  motionFrame = settled ? 0 : window.requestAnimationFrame(animateHero);
}

function resetHero() {
  targetX = 0;
  targetY = 0;
  if (!motionFrame) motionFrame = window.requestAnimationFrame(animateHero);
}

hero?.addEventListener("pointermove", (event) => {
  if (!pointer.matches || reduced.matches || event.pointerType === "touch") return;
  const bounds = hero.getBoundingClientRect();
  targetX = ((event.clientX - bounds.left) / bounds.width - .5) * 36;
  targetY = ((event.clientY - bounds.top) / bounds.height - .5) * 23;
  if (!motionFrame) motionFrame = window.requestAnimationFrame(animateHero);
}, { passive: true });
if (hero) {
  hero.addEventListener("pointerleave", resetHero);
  pointer.addEventListener("change", resetHero);
  reduced.addEventListener("change", resetHero);
}

if ("IntersectionObserver" in window) {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: .08 });
  document.documentElement.classList.add("motion-ready");
  for (const element of reveals) observer.observe(element);
}

const lightbox = document.querySelector(".lightbox");
const fullImage = lightbox?.querySelector("img");
const imageCaption = lightbox?.querySelector("figcaption");
const closeImage = lightbox?.querySelector("button");
let activePhoto = null;

for (const photo of document.querySelectorAll("[data-gallery]")) {
  photo.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || typeof lightbox.showModal !== "function") return;
    event.preventDefault();
    activePhoto = photo;
    const caption = photo.querySelector("span").textContent;
    fullImage.src = photo.href;
    fullImage.alt = caption;
    imageCaption.textContent = caption;
    lightbox.showModal();
    closeImage.focus();
  });
}
closeImage?.addEventListener("click", () => lightbox.close());
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox?.addEventListener("close", () => {
  fullImage.removeAttribute("src");
  activePhoto?.focus({ preventScroll: true });
  activePhoto = null;
});


const bosses = [
  { id: "rocket_dog", name: ["Rocket Mr. Yellow", "火箭阿黄"],
    tag: ["Pets on board", "违规携带宠物"],
    note: ["Every seat is taken by a dog. The doors open. One of them has a rocket strapped to his back.", "整车坐满了阿黄。车门刚开，第一只就飞过来了。"] },
  { id: "ghost_bus", name: ["Ghost Bus", "幽灵巴士"],
    tag: ["Last run · Rain", "雨夜末班车"],
    note: ["It passes straight through your bus. Count the passengers again. You’ve picked up a few.", "它能从你的车里穿过去。等你回头清点人数，会发现多了几位乘客。"] },
  { id: "mother", name: ["Mother Orca", "虎鲸妈妈"],
    tag: ["School pickup", "家长接送"],
    note: ["Her calf is on board. She’s here to pick him up. Please stand clear of the roof.", "小虎鲸在你车上。妈妈来接他了。请勿在车顶等候。"] },
  { id: "grandma_rematch", name: ["Turbo Granny", "涡轮老太太"],
    tag: ["A return customer", "乘客回访"],
    note: ["You threw her off the bus last shift. She’s back with a turbocharged wheelchair and a basket of eggs.", "上趟把她丢下了车。这趟她给轮椅加了涡轮，还带了一篮鸡蛋。"] },
  { id: "ufo2", name: ["Interplanetary Fare Inspector", "星际票务稽查飞碟"],
    tag: ["Fare review", "票价复核"],
    note: ["A car just landed in your lane. That’s the fare inspector. If you’ve lost the roof, count your passengers.", "查票的来了。它刚把一辆轿车扔在你面前，车顶没了还会吸走乘客。"] },
  { id: "trike2", name: ["The Fisherman", "钓鱼佬"],
    tag: ["Catch of the day", "沿线垂钓"],
    note: ["First he reels in a piece of your bus. A few casts later, there’s a coworker in the back of his trike.", "第一竿钓走车上的零件。第二竿收线时，看看同事还在不在。"] },
  { id: "fog_factory", name: ["Snow’s Mobile Fog Works", "白雪制雾厂"],
    tag: ["Mobile workforce", "流动作业"],
    note: ["The boss throws apples from the roof. The crew are coming over to your bus. They’ve brought their own tools.", "厂长在车顶扔苹果，工人正准备跳上你的车。他们自带工具。"] },
  { id: "scooter_crew", name: ["Neon Scooter Crew", "鬼火仔"],
    tag: ["Two over capacity", "超员两人"],
    note: ["Three riders. One scooter. When the front wheel comes up, duck. Here come the cigarette packs.", "一辆电瓶车，三个人。前轮离地的时候，当心迎面飞来的烟盒。"] },
  { id: "neon_sedan", name: ["Four-Wheel Menace", "鬼火野马"],
    tag: ["Unsafe lane change", "强行并线"],
    note: ["The underglow has cycled through seven colors. The turn signal hasn’t blinked once. Here it comes.", "底盘灯换了七种颜色，转向灯一次没亮。它要并线了。"] },
  { id: "rival", name: ["Rival Bus", "敌对公交车"],
    tag: ["Direct competition", "同业竞争"],
    note: ["The other company wants your route. More specifically, it wants the exact lane you’re in.", "隔壁公司坚持和你走同一条线路。具体到同一条车道。"] },
];
const lineup = document.querySelector(".lineup");
const panel = document.querySelector(".case-file");
const portrait = panel.querySelector("img");
let selected = 0;
const toNumber = i => String(i + 1).padStart(2, "0");
const buttons = bosses.map(({id}, index) => {
  const button = document.createElement("button");
  button.type = "button";
  const image = new Image();
  image.src = "./assets/" + id + "-icon.webp";
  image.alt = "";
  image.loading = "lazy";
  button.append(image);
  button.addEventListener("click", () => selectBoss(index));
  lineup.append(button);
  return button;
});
function renderBio() {
  const lang = language === "zh" ? 1 : 0;
  const boss = bosses[selected];
  panel.querySelector(".case-tag").textContent = boss.tag[lang];
  panel.querySelector("h3").textContent = boss.name[lang];
  panel.querySelector(".case-note").textContent = boss.note[lang];
  buttons.forEach((button, i) => {
    button.title = bosses[i].name[lang];
    button.setAttribute("aria-label", button.title);
    button.setAttribute("aria-pressed", String(i === selected));
  });
}
function selectBoss(index) {
  selected = (index + bosses.length) % bosses.length;
  const {id} = bosses[selected];
  panel.dataset.case = id;
  portrait.src = "./assets/" + id + ".webp";
  document.querySelector(".counter b").textContent = toNumber(selected);
  renderBio();
  if (!reduced.matches) {
    portrait.animate([{ transform: "translateX(7%) rotate(4deg)" }, { transform: "none" }], {duration: 270, easing: "ease-out"});
  }
}
renderBio();
document.addEventListener("site-language", renderBio);
for (const button of document.querySelectorAll("[data-step]")) {
  button.addEventListener("click", () => selectBoss(selected + Number(button.dataset.step)));
}
document.querySelector(".bosses").addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const step = event.key === "ArrowLeft" ? -1 : 1;
  selectBoss(event.key === "Home" ? 0 : event.key === "End" ? bosses.length - 1 : selected + step);
  if (lineup.contains(event.target)) buttons[selected].focus({preventScroll:true});
});
let touchX;
panel.addEventListener("pointerdown", event => {
  if (event.pointerType !== "touch" || !event.isPrimary) return;
  touchX = event.clientX;
  panel.setPointerCapture(event.pointerId);
});
panel.addEventListener("pointerup", event => {
  if (event.pointerType !== "touch" || !event.isPrimary) return;
  const delta = event.clientX - touchX;
  if (Math.abs(delta) > 44) selectBoss(selected + (delta < 0 ? 1 : -1));
});
const paints = document.querySelectorAll("[data-paint]");
const coach = document.querySelector(".coach");
for (const choice of paints) {
  choice.addEventListener("click", () => {
    if (choice.getAttribute("aria-pressed") === "true") return;
    coach.src = "./assets/livery-" + choice.dataset.paint + ".webp";
    for (const option of paints) option.setAttribute("aria-pressed", String(option === choice));
  });
}

const footage = document.querySelector("[data-clip]");
const video = footage?.querySelector("video");
const clipButton = footage?.querySelector("button");
const canPlay = video?.canPlayType("video/mp4") && Boolean(footage.dataset.clip);
const reelVideos = [...document.querySelectorAll(".reel-panel video")];
let clipVisible = false;
let wantsClip = null;

function clipLabel() {
  clipButton.textContent = video.paused
    ? (language === "zh" ? words.playClip : "Play clip")
    : (language === "zh" ? words.pauseClip : "Pause clip");
}

function syncVideo() {
  const autoplay = pointer.matches && !reduced.matches && !navigator.connection?.saveData;
  if (document.hidden || !clipVisible || !(wantsClip ?? autoplay) || reelVideos.some((reel) => !reel.paused && !reel.ended)) {
    video.pause();
    return;
  }
  if (!video.getAttribute("src")) video.src = footage.dataset.clip;
  video.play().catch(clipLabel);
}

if (canPlay) {
  clipButton.hidden = false;
  clipButton.addEventListener("click", () => {
    wantsClip = video.paused;
    syncVideo();
  });
  video.addEventListener("playing", () => {
    footage.classList.add("has-video");
    clipLabel();
  });
  video.addEventListener("pause", clipLabel);
  video.addEventListener("error", () => {
    footage.classList.remove("has-video");
    clipButton.hidden = true;
    wantsClip = false;
  });
  document.addEventListener("visibilitychange", syncVideo);
  document.addEventListener("site-language", clipLabel);
  pointer.addEventListener("change", syncVideo);
  reduced.addEventListener("change", syncVideo);
  if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(([entry]) => {
      clipVisible = entry.intersectionRatio >= .24;
      syncVideo();
    }, { threshold: [0, .24] });
    videoObserver.observe(footage);
  } else {
    clipVisible = true;
  }
}

if (reelVideos.length) {
  const reelObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    for (const {isIntersecting, target} of entries) {
      if (!isIntersecting && !target.paused && target !== document.fullscreenElement && target !== document.pictureInPictureElement) target.pause();
    }
  }) : null;
  for (const reel of reelVideos) {
    const startButton = reel.parentElement.querySelector(".reel-play");
    if (reel.canPlayType("video/mp4")) {
      reel.controls = false;
      startButton.hidden = false;
      const showControls = () => {
        reel.controls = true;
        if (document.activeElement === startButton) reel.focus();
        startButton.hidden = true;
      };
      startButton.addEventListener("click", () => reel.play().catch(showControls));
      reel.addEventListener("playing", showControls, { once: true });
    }
    reel.addEventListener("play", () => {
      video?.pause();
      for (const other of reelVideos) if (other !== reel && !other.paused) other.pause();
    });
    if (canPlay) {
      reel.addEventListener("pause", syncVideo);
      reel.addEventListener("ended", syncVideo);
    }
    reelObserver?.observe(reel);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) for (const reel of reelVideos) reel.pause();
  });
}

// Anonymous foreground time milestones for this homepage only.
(() => {
  const { hostname, pathname } = window.location;
  if (hostname !== "ennoya1.github.io" ||
      !["/driverstop-website/", "/driverstop-website/index.html"].includes(pathname) ||
      [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack]
        .some(value => value === "1" || value === "yes")) return;

  const script = document.createElement("script");
  script.src = "https://cloud.umami.is/script.js";
  Object.assign(script.dataset, {
    websiteId: "82fc38ea-f7a7-45ea-a3b9-4d94c88698ea", domains: hostname,
    excludeSearch: "true", excludeHash: "true", doNotTrack: "true",
  });
  document.head.append(script);

  const milestones = [10, 30, 60];
  let next = 0;
  let elapsed = 0;
  let since = null;
  let timer;
  let suspended = false;

  function record(total) {
    while (next < milestones.length && total >= milestones[next] * 1000) {
      const name = "homepage_visible_" + milestones[next++] + "s";
      try {
        const analytics = window.umami;
        if (analytics && typeof analytics.track === "function") {
          Promise.resolve(analytics.track(name)).catch(() => {});
        }
      } catch {
        // Analytics must not interfere with the homepage.
      }
    }
  }

  function update() {
    window.clearTimeout(timer);
    const now = performance.now();
    if (suspended || document.visibilityState !== "visible") {
      if (since !== null) {
        elapsed += now - since;
        since = null;
        record(elapsed);
      }
      return;
    }
    if (since === null) since = now;
    const total = elapsed + now - since;
    record(total);
    if (next < milestones.length) {
      timer = window.setTimeout(update, Math.ceil(milestones[next] * 1000 - total));
    }
  }

  // Record one noticeable downward scroll per page load, without coordinates.
  const scrollStart = window.scrollY;
  let scrollRecorded = false;
  function recordScroll(event) {
    if (scrollRecorded || suspended || !event.isTrusted ||
        document.visibilityState !== "visible" ||
        window.scrollY - scrollStart < window.innerHeight / 2) return;

    try {
      const analytics = window.umami;
      if (!analytics || typeof analytics.track !== "function") return;
      scrollRecorded = true;
      window.removeEventListener("scroll", recordScroll);
      Promise.resolve(analytics.track("homepage_scroll_half_screen")).catch(() => {});
    } catch {
      // Analytics must not interfere with the homepage.
    }
  }
  window.addEventListener("scroll", recordScroll, { passive: true });

  document.addEventListener("visibilitychange", update);
  window.addEventListener("pagehide", () => {
    suspended = true;
    update();
  });
  window.addEventListener("pageshow", () => {
    suspended = false;
    update();
  });
  update();
})();

// Anonymous interactions with the three manually played gameplay reels only.
(() => {
  const { hostname, pathname } = window.location;
  if (hostname !== "ennoya1.github.io" ||
      !["/driverstop-website/", "/driverstop-website/index.html"].includes(pathname) ||
      [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack]
        .some(value => value === "1" || value === "yes")) return;

  function record(name) {
    try {
      const analytics = window.umami;
      if (analytics && typeof analytics.track === "function") {
        Promise.resolve(analytics.track(name)).catch(() => {});
      }
    } catch {
      // Analytics must not interfere with playback or downloads.
    }
  }

  for (const [id, key] of [
    ["rival-bus", "rival_bus"], ["traffic", "traffic"], ["bus-drift", "bus_drift"],
  ]) {
    const panel = document.getElementById(id);
    if (!panel) continue;
    const reel = panel.querySelector("video");
    if (reel && !reel.autoplay) {
      let started = false;
      reel.addEventListener("playing", (event) => {
        if (!event.isTrusted || started || reel.paused) return;
        started = true;
        record("gameplay_play_" + key);
      });
      const reset = () => { started = false; };
      reel.addEventListener("pause", reset);
      reel.addEventListener("ended", reset);
      reel.addEventListener("emptied", reset);
    }
    panel.querySelector("a.reel-download[download]")?.addEventListener("click", (event) => {
      if (event.isTrusted) record("gameplay_download_click_" + key);
    });
  }
})();
