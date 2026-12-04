// 送信後の頁（/contact-sent）：Worker が付けた受付番号（#no=20261204-K7Q3）を、最初の段落の下に出す（2026-12-04）。
// 番号は # の後ろにあるのでサーバーやアクセス解析には送られない。形が違う・無いときは何も出さない。
(function () {
  var m = /^#no=(\d{8}-[A-HJ-NP-Z2-9]{4})$/.exec(location.hash);
  var lead = document.querySelector(".page-head .lead");
  if (!m || !lead) return;
  var p = document.createElement("p");
  p.className = "fine receipt-no";
  p.appendChild(document.createTextNode("受付番号："));
  var s = document.createElement("span");
  s.className = "mono";
  s.textContent = m[1];
  p.appendChild(s);
  p.appendChild(document.createTextNode("（お問い合わせの際にお知らせください）"));
  lead.parentNode.insertBefore(p, lead.nextSibling);
})();
