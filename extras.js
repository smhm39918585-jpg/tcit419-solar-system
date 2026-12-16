/* Assessment extras: the stamp reminder after every path, and the detective certificate after the goal (5 of 6 or more).
   The name is typed by the pupil, stays on the screen, and is never stored or sent. */
(function () {
  "use strict";
  var U = window.UI, result = document.getElementById("result");
  if (!U || !result) return;
  var id = (U.param("id") || "goal").toLowerCase(), PASS = 5, PATH_PASS = 4;
  var after = document.getElementById("r-path");

  var stamp = U.el("p", "stamp-note");
  stamp.hidden = true;
  after.parentNode.insertBefore(stamp, after.nextSibling);

  var offer = U.el("section", "card cert-offer");
  offer.hidden = true;
  offer.innerHTML =
    '<h2>شهادة المحقق الفضائي</h2>' +
    '<p>حللت القضية! اكتب اسمك لتظهر شهادتك.</p>' +
    '<label for="cert-name">اسم المحقق</label>' +
    '<input id="cert-name" type="text" maxlength="40" autocomplete="off" placeholder="اكتب اسمك هنا">' +
    '<p class="cert-privacy">يبقى اسمك على هذه الشاشة فقط، ولا يُحفظ ولا يُرسل.</p>' +
    '<div class="cert" id="cert">' +
      '<div class="cert-in">' +
        '<p class="cert-agency">وكالة التحقيقات الفضائية</p>' +
        '<h3>شهادة محقق فضائي</h3>' +
        '<p>تشهد الوكالة أن المحقق</p>' +
        '<p class="cert-name" id="cert-show">………………………</p>' +
        '<p>ميّز النجم والكوكب والقمر والكويكب بالدليل،<br>وأجاب عن <b id="cert-score"></b>.</p>' +
        '<div class="cert-foot"><span class="cert-sign"><b>المحقق سُهيل</b>مدرب المحققين</span>' +
        '<span class="cert-seal" aria-hidden="true">حُلّت<br>القضية</span></div>' +
      '</div>' +
    '</div>' +
    '<button class="btn block" id="cert-print" type="button">اطبع الشهادة أو احفظها PDF</button>';
  stamp.parentNode.insertBefore(offer, stamp.nextSibling);

  var name = document.getElementById("cert-name"), show = document.getElementById("cert-show");
  name.addEventListener("input", function () { show.textContent = name.value.trim() || "………………………"; });
  document.getElementById("cert-print").addEventListener("click", function () {
    if (!name.value.trim()) { name.focus(); U.toast("اكتب اسمك أولاً."); return; }
    window.print();
  });

  function refresh() {
    if (result.hidden) { offer.hidden = true; stamp.hidden = true; return; }
    var m = /^(\d+).*?(\d+)$/.exec(document.getElementById("r-ring").getAttribute("aria-label") || "");
    if (!m) return;
    var right = +m[1], total = +m[2];
    if (id === "goal") {
      offer.hidden = right < PASS;
      document.getElementById("cert-score").textContent = U.ar(right) + " أسئلة من " + U.ar(total);
      stamp.hidden = right >= PASS;
      stamp.textContent = "تحتاج إلى ٥ إجابات صحيحة لتحصل على شهادة المحقق. راجع مفتاح التصنيف، ثم أعد التقييم.";
    } else {
      stamp.hidden = false;
      stamp.textContent = right >= PATH_PASS
        ? "أتقنت المسار! ارجع إلى الكتاب واضغط «اختم ملفي»، ثم انتقل إلى طاولة التحقيق."
        : "تحتاج إلى ٤ إجابات صحيحة لتختم ملفك. ارجع إلى نشاط المسار، ثم أعد التقييم.";
    }
  }
  new MutationObserver(refresh).observe(document.getElementById("r-ring"), { attributes: true, attributeFilter: ["aria-label"] });
  new MutationObserver(refresh).observe(result, { attributes: true, attributeFilter: ["hidden"] });
})();
