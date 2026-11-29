(function(){
  var P = window.PROFILE || {};
  document.querySelectorAll("[data-link]").forEach(function(a){
    var u = P[a.dataset.link];
    if (u && /^https?:\/\//.test(u)) { a.href = u; a.hidden = false; }
  });
  document.getElementById("yr").textContent = new Date().getFullYear();

  var burger = document.querySelector(".burger"), menu = document.getElementById("menu");
  function closeMenu(){ menu.classList.remove("open"); burger.setAttribute("aria-expanded","false"); }
  burger.addEventListener("click", function(){
    var o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
  });
  menu.addEventListener("click", function(e){ if (e.target.tagName === "A") closeMenu(); });

  var links = menu.querySelectorAll("a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(en){
        if (en.isIntersecting) links.forEach(function(l){ l.classList.toggle("active", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, {rootMargin:"-45% 0px -50% 0px"});
    document.querySelectorAll("main section").forEach(function(s){ io.observe(s); });
  }

  // Ladder logic rung: START (NO) with MOTOR seal-in (NO), STOP (NC), MOTOR coil
  var st = {start:false, stop:false, motor:false};
  function $(id){ return document.getElementById(id); }
  function draw(){
    var run = (st.start || st.motor) && !st.stop;
    st.motor = run;
    $("s").classList.toggle("on", st.start);
    $("br").classList.toggle("on", st.motor);
    $("stp").classList.toggle("on", run);
    $("coil").classList.toggle("on", run);
    $("post").classList.toggle("on", run);
    $("mState").textContent = run ? "ON" : "OFF";
  }
  function pulse(k){ st[k] = true; draw(); setTimeout(function(){ st[k] = false; draw(); }, 350); }
  $("bStart").addEventListener("click", function(){ pulse("start"); });
  $("bStop").addEventListener("click", function(){ pulse("stop"); });
  draw();

  $("cf").addEventListener("submit", function(e){
    e.preventDefault();
    var f = e.target, body = "Name: " + f.n.value + "\nEmail: " + f.e.value + "\n\n" + f.m.value;
    window.location.href = "mailto:pramodkarande23@gmail.com?subject=" + encodeURIComponent("Portfolio enquiry from " + f.n.value) + "&body=" + encodeURIComponent(body);
    $("fnote").textContent = "Your email app should open with the message ready to send.";
  });
})();
