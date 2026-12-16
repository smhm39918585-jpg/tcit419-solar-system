/* Room colours: every path of the agency has its own accent. Loaded after data.js and before common.js. */
(function () {
  "use strict";
  var ROOMS = {
    path1: { accent: "#0B8CA3", accent2: "#F28C28" },
    path2: { accent: "#1F5FD0", accent2: "#F28C28" },
    path3: { accent: "#7A3FC2", accent2: "#F28C28" },
    goal: { accent: "#F28C28", accent_ink: "#1B1F3B", accent2: "#3D3BB3" }
  };
  var q = new URLSearchParams(location.search), key = null;
  if (document.body.getAttribute("data-mode") === "assessment") key = (q.get("id") || "goal").toLowerCase();
  else if (document.body.classList.contains("tour")) key = "path" + (q.get("path") || "2");
  var pal = window.SITE && window.SITE.identity && window.SITE.identity.palette, room = ROOMS[key];
  if (pal && room) Object.keys(room).forEach(function (k) { pal[k] = room[k]; });
})();
