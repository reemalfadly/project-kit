{
const S = [
  ["الأساس", "عرّف مشروعك وسعّره", "تطلع منه بسعر محسوب، ووصف منتج، وبايو جاهز", [
    ["احسب سعري", "بدال ما تسعّر من راسك"], ["3 باقات لخدمتي", "لما عندك سعر واحد والعميل يبي خيار"], ["وصف منتج يبيع", "لما وصفك الحين قائمة مواصفات بس"],
    ["الأسئلة الشائعة لمنتجي", "عشان ما تجاوب نفس السؤال كل يوم"], ["بايو الحساب", "لما اللي يدخل حسابك ما يفهم شنو تقدّم"], ["اختبر اسم منتجي", "لما تكون محتار بين كم اسم"]]],
  ["المحتوى", "اظهر للناس", "تطلع منه بخطة أسبوع، وهوكات، وسكربت أول ريل", [
    ["خطة محتوى لأسبوع", "لما ما تدري شنو تنشر هالأسبوع"], ["10 هوكات لفكرة واحدة", "لما الفكرة حلوة والبداية ضعيفة"], ["سكربت ريل 20 ثانية", "كلام جاهز تقوله جدام الكاميرا"],
    ["انقد سكربتي ثم حسّنه", "لما تحس فيه شي غلط وما تدري وين"], ["كابشن بثلاث نسخ", "تختار بدال ما تكتب"], ["حوّل منشوراً إلى كاروسيل", "لما عندك نص طويل وتبي شرائح"], ["ستوريات يوم واحد", "حضور كل يوم بدون تفكير طويل"]]],
  ["العملاء", "حوّل السؤال إلى طلب", "تطلع منه بردود جاهزة على السعر والاعتراض والمتابعة", [
    ["رد على «كم السعر؟»", "للعميل اللي يسأل ويختفي"], ["رد على «غالي»", "لما يعترض على السعر"], ["متابعة عميل سأل ولم يشترِ", "تذكّره بدون ما تزعجه"],
    ["ردود على التعليقات", "ردود تفتح سالفة، مو بس شكراً"], ["أسئلة العملاء تصير أفكاراً", "كل سؤال يتكرر يصير منشور"], ["رد على عميل غاضب", "لما توصلك شكوى وتبي تهدّي الموقف"]]],
  ["البيع", "ارفع قيمة الطلب", "تطلع منه بعرض واضح، وأسباب مقنعة لسعرك", [
    ["عرض موسمي بلا خسارة", "تسوي عرض بدون ما تكسر سعرك"], ["ماذا أضيف لأرفع القيمة؟", "لما تبي ترفع سعرك بسبب مقنع"], ["قارن عرضي بعروض غيري", "تعرف وين واقف بالسوق"],
    ["عرض مكتوب لعميل شركة", "لما يطلب منك عميل كبير عرض رسمي"], ["شكر بعد الشراء وطلب رأي", "تاخذ آراء حقيقية من عملائك"]]],
  ["التنظيم", "ثبّت شغلك", "تطلع منه بيوم مرتّب، وأرقام تفهمها كل أسبوع", [
    ["خطة يومي", "لما المهام وايد وما تدري من وين تبدي"], ["ملاحظات الاجتماع تصير مهام", "لما تطلع من الاجتماع بملاحظات مبعثرة"], ["إجراء ثابت لمهمة متكررة", "تشرحها مرة، وغيرك يسويها كل مرة"],
    ["قائمة مراجعة قبل التسليم", "عشان الغلطات الصغيرة ما تتكرر"], ["لخّص ملفاً بما يخصني", "لما يوصلك ملف طويل وما عندك وقت"], ["تقرير أسبوعي من أرقامي", "لما عندك أرقام وما تدري شنو تقول لك"]]]
];
const $ = (id) => document.getElementById(id), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
let n = 0;
S.forEach((s) => s[3].forEach((it) => it.push(++n)));
$("panels").innerHTML = S.map((s) => `<article class="panel"><h3>${s[1]}</h3><p>${s[2]}</p><ul>${s[3].map((i) => `<li><i>${i[2]}</i><b>${i[0]}</b><span>${i[1]}</span></li>`).join("")}</ul></article>`).join("");

// صندوق من أوجه مسطّحة: العرض 22، العمق 13، والدرج 3.7
const W = 22, Dp = 13, L = 6, H = 3.7, G = .42, TOT = L + 5 * (H + G) + G, Y0 = -TOT / 2;
const f = (w, h, t, c, html = "", st = "") => `<div class="f ${c}" style="width:${w}em;height:${h}em;margin:${-h / 2}em 0 0 ${-w / 2}em;transform:${t};${st}">${html}</div>`;
const at = (x, y, z, r = "") => `translate3d(${x}em,${y}em,${z}em)${r}`;
function chest(el, tag, max) {
  const z = Dp / 2;
  let h = f(W * 1.9, Dp * 3.1, at(.6, TOT / 2 + .35, 1.5, " rotateX(90deg)"), "floor");
  h += f(Dp, TOT, at(-W / 2, 0, 0, " rotateY(-90deg)"), "side") + f(Dp, TOT, at(W / 2, 0, 0, " rotateY(90deg)"), "side");
  h += f(W, Dp, at(0, Y0, 0, " rotateX(90deg)"), "topf") + f(W, TOT - L, at(0, Y0 + L + (TOT - L) / 2, z - .12), "slot");
  h += f(W, L, at(0, Y0 + L / 2, z), "lidf") + f(W - 3, L - 1.7, at(0, Y0 + L / 2, z + .1), "plate", '<small>اسم المشروع</small><strong data-p></strong>');
  h += [-1, 1].map((s) => f(.7, .7, at(s * (W / 2 - 2.3), Y0 + L / 2, z + .2), "scr")).join("");
  for (let i = 0; i < 9; i++) h += f(10.5, 4.4, at(0, Y0 - 2.1, -.9 + i * .2), "grip" + (i === 8 ? " front" : ""));
  h += S.map((s, i) => {
    const y = Y0 + L + G + i * (H + G) + H / 2, its = s[3].slice(0, max), k = its.length;
    return `<div class="g dr">` + f(W - 2, Dp - 1, at(0, y + H / 2 - .2, -.4, " rotateX(90deg)"), "bot") +
      [-1, 1].map((q) => f(Dp - .6, H - .5, at(q * (W / 2 - .7), y, -.3, ` rotateY(${q * 90}deg)`), "wall")).join("") +
      its.map((it, j) => { const ch = H - .2 + (k - 1 - j) * .92 + 1.1; return f(W - 2.6, ch, at(0, y + H / 2 - .3 - ch / 2, z - 1 - (k - 1 - j) * .95), "cd", `<span><i>${it[2]}</i>${it[0]}</span>`); }).join("") +
      f(W - .7, H, at(0, y, z + .16), "fr", `<div class="hot"></div><b>${s[0]}</b><b class="ink">${s[0]}</b><u></u>`) + "</div>" +
      (i < 4 ? f(W - .7, H * 2.1, at(0, y + H / 2 + H * 1.05, z + .19), "shade") : "");
  }).join("");
  if (tag) h += f(13.5, 3.8, at(innerWidth < 980 ? 5.2 : 8.8, Y0 - 2.8, z + 1.3, " rotateY(-8deg) rotateZ(7deg)"), "tagc", "<b>هدية 2027</b>", "display:flex;flex-direction:column;justify-content:center;padding-top:0");
  el.innerHTML = `<div class="ch">${h}</div>`;
  const root = el.firstChild, dr = [...el.querySelectorAll(".dr")], sh = [...el.querySelectorAll(".shade")], was = [];
  const parts = dr.map((d) => ({ in: [...d.children].filter((c) => !c.classList.contains("fr")), hot: d.querySelector(".hot"), ink: d.querySelector(".ink") }));
  return {
    turn(rx, ry) { root.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; },
    set(i, p) {
      if (was[i] !== undefined && Math.abs(was[i] - p) < .002) return;
      const v = p > .01; if (was[i] === undefined || (was[i] > .01) !== v) parts[i].in.forEach((c) => { c.style.visibility = v ? "visible" : "hidden"; });
      was[i] = p; dr[i].style.transform = `translateZ(${p * 7.4}em)`;
      parts[i].hot.style.opacity = parts[i].ink.style.opacity = Math.min(1, p * 1.6);
      if (sh[i]) sh[i].style.opacity = p;
    }
  };
}
const ease = (x) => x * x * (3 - 2 * x), clamp = (x) => Math.min(1, Math.max(0, x));
const hero = chest($("c1"), true, 5), big = chest($("c2"), false, 7);
for (let i = 0; i < 5; i++) { hero.set(i, i === 2 ? 1 : 0); big.set(i, i ? 0 : 1); }
hero.turn(-17, 27); big.turn(-19, 25);

// صوت سحب الدرج: مع ضغطة الزائر بس، وإذا ما اشتغل تكمل الصفحة عادي
const snd = new Audio("media/drawer.mp3"); snd.preload = "auto"; snd.volume = .6;
function pull() { try { snd.currentTime = 0; const r = snd.play(); if (r) r.catch(() => {}); } catch (e) {} }
const press = (id, fn) => $(id).querySelectorAll(".fr").forEach((e, i) => e.addEventListener("click", () => { pull(); fn(i); }));

// الواجهة: الأدراج تنفتح وتتسكّر بهدوء، والصندوق يتبع المؤشر
let mx = 0, my = 0, cx = 0, cy = 0, seen = true, raf = 0, pick = -1, till = 0;
const now5 = [0, 0, 1, 0, 0];
const t0 = performance.now();
function beat(now) {
  raf = 0; if (!seen) return;
  const t = (now - t0) / 1000, step = 2.6, u = t / step + 2, i = Math.floor(u) % 5, q = u % 1, p = ease(clamp(q / .24)) * (1 - ease(clamp((q - .78) / .22)));
  if (pick >= 0 && now > till) pick = -1;
  // الدرج اللي ضغطه الزائر يفتح ويثبت 5 ثواني، وبعدها ترجع الحركة
  for (let k = 0; k < 5; k++) { const to = pick >= 0 ? +(k === pick) : k === i ? (t < step * .24 ? 1 : p) : 0; now5[k] = Math.abs(to - now5[k]) < .004 ? to : now5[k] + (to - now5[k]) * .2; hero.set(k, now5[k]); }
  cx += (mx - cx) * .06; cy += (my - cy) * .06;
  hero.turn(-17 - cy * 5, 27 + cx * 12 + Math.sin(t * .6) * 2.5);
  raf = requestAnimationFrame(beat);
}
press("c1", (i) => { pick = i; till = performance.now() + 5000; if (still) for (let k = 0; k < 5; k++) hero.set(k, +(k === i)); });
// بالماوس: مجرد ما تحط المؤشر على درج ينسحب ويصوّت، والدرج نفسه ما يعيد الصوت وهو مفتوح
$("c1").querySelectorAll(".fr").forEach((e, i) => e.addEventListener("pointerenter", (ev) => {
  if (ev.pointerType !== "mouse" || (pick === i && performance.now() < till)) return;
  pull(); pick = i; till = performance.now() + 5000; if (still) for (let k = 0; k < 5; k++) hero.set(k, +(k === i));
}));
if (!still) {
  const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(beat); });
  io.observe($("c1"));
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
}

// الأدراج مع التمرير
const panels = [...document.querySelectorAll(".panel")], wide = matchMedia("(min-width:980px)"), cur = [1, 0, 0, 0, 0];
let run2 = 0;
function aim() {
  const line = wide.matches ? innerHeight * .5 : innerHeight * .62;
  let a = 0; panels.forEach((p, i) => { if (p.getBoundingClientRect().top < line) a = i; });
  return a;
}
function glide() {
  run2 = 0; const a = aim(); let move = false;
  for (let i = 0; i < 5; i++) { const to = i === a ? 1 : 0, d = to - cur[i]; cur[i] = still || Math.abs(d) < .004 ? to : cur[i] + d * .14; if (cur[i] !== to) move = true; big.set(i, cur[i]); }
  panels.forEach((p, i) => p.classList.toggle("on", i === a));
  if (move) run2 = requestAnimationFrame(glide);
}
const tick = () => {
  if (!run2) run2 = requestAnimationFrame(glide);
  const r = document.querySelector(".hero .go").getBoundingClientRect(), l = document.querySelector(".last").getBoundingClientRect();
  const k = $("install").getBoundingClientRect(), here = k.top < innerHeight * .8 && k.bottom > innerHeight * .4;
  $("float").classList.toggle("on", r.bottom < 0 && l.top > innerHeight && !here);
};
addEventListener("scroll", tick, { passive: true }); addEventListener("resize", tick); tick();

press("c2", (i) => scrollTo({ top: panels[i].getBoundingClientRect().top + scrollY - innerHeight * (wide.matches ? .04 : .48), behavior: still ? "auto" : "smooth" }));

// الفيديو: ضغطة تشغّل وضغطة توقّف، بدون شريط يغطي الكلام المكتوب. والزر الثابت ينزل وقت التشغيل
const vids = [...document.querySelectorAll(".vid")];
vids.forEach((vid) => {
  const v = vid.querySelector("video"), pb = document.createElement("button");
  pb.type = "button"; pb.innerHTML = '<span><svg viewBox="0 0 32 32" fill="#14213D" aria-hidden="true"><path d="M5 3.500v25L28 16z"/></svg></span>';
  v.controls = false; vid.append(pb);
  const look = () => { const on = !v.paused && !v.ended; vid.classList.toggle("run", on); pb.setAttribute("aria-label", on ? "وقّف الفيديو" : "شغّل الفيديو"); $("float").classList.toggle("off", !!document.querySelector(".vid.run")); };
  pb.addEventListener("click", () => {
    if (v.paused || v.ended) { vids.forEach((o) => { if (o !== vid) o.querySelector("video").pause(); }); const r = v.play(); if (r) r.catch(look); } else v.pause();
  });
  ["play", "pause", "ended"].forEach((n) => v.addEventListener(n, look)); look();
  v.addEventListener("error", () => { v.controls = true; pb.remove(); });
});

// الاسم يدخل بكل مكان، وينحفظ لصفحة العدّة نفسها
const names = [...document.querySelectorAll("[data-p]")], inp = $("p");
function name() {
  const v = inp.value.trim();
  names.forEach((e) => {
    e.textContent = v || "مشروعك";
    if (e.tagName === "STRONG") e.style.fontSize = Math.min(2, 24 / Math.max(12, e.textContent.length)) + "em";
  });
}
try { inp.value = localStorage.getItem("kit.plugin.p") || ""; } catch (e) {}
inp.addEventListener("input", () => { name(); try { localStorage.setItem("kit.plugin.p", inp.value); } catch (e) {} });
inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); inp.blur(); } });
name();

// نسخ الأوامر
document.querySelectorAll(".cmd button").forEach((b) => b.addEventListener("click", async () => {
  const code = b.parentNode.querySelector("code"), text = code.textContent;
  try { await navigator.clipboard.writeText(text); }
  catch (e) { const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand("copy"); s.removeAllRanges(); }
  b.textContent = "انتسخ"; setTimeout(() => { b.textContent = "انسخ"; }, 1800);
}));
}
