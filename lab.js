/* The evidence lab around the viewer of tour360.html: a bright cartoon room with one table per station.
   Simple shapes with a dark outline, no model files. window.LAB(scene, stations, radius, calm) is called by tour360.js. */
(function () {
  "use strict";
  var INK = 0x1c1e3a;

  window.LAB = function (scene, count, R, calm) {
    var T = AFRAME.THREE, root = new T.Group(), spin = [];
    var ramp = new T.DataTexture(new Uint8Array([165, 215, 255]), 3, 1, T.RedFormat);
    ramp.minFilter = ramp.magFilter = T.NearestFilter; ramp.needsUpdate = true;
    var cache = {}, line = new T.MeshBasicMaterial({ color: INK, side: T.BackSide });
    function mat(c) { return cache[c] || (cache[c] = new T.MeshToonMaterial({ color: c, gradientMap: ramp })); }
    function glow(c) { return new T.MeshBasicMaterial({ color: c }); }
    /* mesh with an inverted-hull outline */
    function add(parent, geo, m, x, y, z, edge) {
      var mesh = new T.Mesh(geo, typeof m === "number" ? mat(m) : m);
      mesh.position.set(x || 0, y || 0, z || 0);
      if (edge !== 0) {
        var g = geo.clone(), p = g.attributes.position, n = g.attributes.normal, e = edge || 0.012, seen = {}, i, key;
        for (i = 0; i < p.count; i++) { // shared corners move together, so boxes keep closed outlines
          key = [p.getX(i).toFixed(4), p.getY(i).toFixed(4), p.getZ(i).toFixed(4)].join();
          (seen[key] = seen[key] || new T.Vector3()).add(new T.Vector3(n.getX(i), n.getY(i), n.getZ(i)));
        }
        var orig = p.clone();
        for (i = 0; i < p.count; i++) {
          key = [orig.getX(i).toFixed(4), orig.getY(i).toFixed(4), orig.getZ(i).toFixed(4)].join();
          var v = seen[key].clone().normalize().multiplyScalar(e);
          p.setXYZ(i, orig.getX(i) + v.x, orig.getY(i) + v.y, orig.getZ(i) + v.z);
        }
        mesh.add(new T.Mesh(g, line));
      }
      parent.add(mesh);
      return mesh;
    }
    var box = function (w, h, d) { return new T.BoxGeometry(w, h, d); };
    var cyl = function (a, b, h, s) { return new T.CylinderGeometry(a, b, h, s || 24); };
    var ball = function (r) { return new T.SphereGeometry(r, 28, 20); };

    /* lights */
    root.add(new T.HemisphereLight(0xffffff, 0xdfe8ff, 0.62));
    var sun = new T.DirectionalLight(0xffffff, 0.5); sun.position.set(3, 8, 4); root.add(sun);

    /* floor, rug, walls, ceiling */
    var flat = function (geo, c, y) { var m = new T.Mesh(geo, glow(c)); m.rotation.x = -Math.PI / 2; m.position.y = y; root.add(m); return m; };
    flat(new T.CircleGeometry(9, 64), 0xdfe9fb, 0);
    flat(new T.RingGeometry(3.1, 3.3, 64), 0x1f5fd0, 0.01);
    flat(new T.CircleGeometry(3.1, 64), 0xc6d8f8, 0.01);
    flat(new T.CircleGeometry(1.3, 48), 0xf2f6ff, 0.02);
    function wall(r, h, y, c) { var m = new T.Mesh(new T.CylinderGeometry(r, r, h, 60, 1, true), new T.MeshBasicMaterial({ color: c, side: T.BackSide })); m.position.y = y; root.add(m); }
    wall(8.5, 5, 2.5, 0xf3f7ff); wall(8.45, 1.1, 0.55, 0x5f92e8); wall(8.42, 0.1, 1.15, 0x1f5fd0); wall(8.42, 0.22, 4.7, 0x1f5fd0);
    var top = new T.Mesh(new T.CircleGeometry(8.5, 60), glow(0xe6eefc)); top.rotation.x = Math.PI / 2; top.position.y = 5; root.add(top);
    var lamp = new T.Mesh(new T.RingGeometry(2.2, 2.7, 60), glow(0xffffff)); lamp.rotation.x = Math.PI / 2; lamp.position.y = 4.98; root.add(lamp);

    function at(angle, r) {
      var g = new T.Group(); g.position.set(r * Math.sin(angle), 0, -r * Math.cos(angle)); g.rotation.y = -angle; root.add(g); return g;
    }

    /* what stands on each table */
    function rock(r) {
      var g = new T.IcosahedronGeometry(r, 1), p = g.attributes.position;
      for (var i = 0; i < p.count; i++) {
        var x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 0.84 + 0.3 * Math.abs(Math.sin(x * 31 + y * 17 + z * 23));
        p.setXYZ(i, x * k * 1.35, y * k * 0.85, z * k);
      }
      g.computeVertexNormals(); return g;
    }
    var props = [
      function (g) { // light: a lit lamp and a safety vest with a reflecting stripe
        add(g, cyl(0.13, 0.17, 0.05), 0x3d3bb3, -0.5, 0.03); add(g, cyl(0.02, 0.02, 0.3), 0x3d3bb3, -0.5, 0.2);
        add(g, ball(0.14), glow(0xffd84a), -0.5, 0.44);
        var halo = new T.Mesh(ball(0.23), new T.MeshBasicMaterial({ color: 0xffe68a, transparent: true, opacity: 0.35, depthWrite: false })); halo.position.set(-0.5, 0.44, 0); g.add(halo);
        add(g, box(0.4, 0.42, 0.1), 0xf28c28, 0.45, 0.22); add(g, box(0.42, 0.07, 0.12), 0xe9eef5, 0.45, 0.24, 0, 0.006);
        add(g, box(0.06, 0.4, 0.12), 0x1f5fd0, 0.45, 0.22, 0, 0.004);
      },
      function (g) { // rotation: a fan on its axis, and a ball that goes around another ball
        add(g, cyl(0.13, 0.16, 0.05), 0x1f5fd0, -0.5, 0.03); add(g, cyl(0.02, 0.02, 0.28), 0x1f5fd0, -0.5, 0.18);
        var fan = new T.Group(); fan.position.set(-0.5, 0.38, 0.06); g.add(fan);
        for (var i = 0; i < 3; i++) { var b = new T.Group(); b.rotation.z = i * 2.094; fan.add(b); add(b, box(0.09, 0.2, 0.015), [0xf28c28, 0x0b8ca3, 0x7a3fc2][i], 0, 0.12, 0, 0.008); }
        add(fan, ball(0.04), 0xffffff, 0, 0, 0.01, 0.006); spin.push([fan, "z", 3]);
        add(g, ball(0.12), 0xf2c230, 0.45, 0.22);
        var orbit = new T.Group(); orbit.position.set(0.45, 0.22, 0); g.add(orbit); add(orbit, ball(0.055), 0x1f5fd0, 0.28, 0, 0); spin.push([orbit, "y", 1.2]);
      },
      function (g) { // size: three balls, not in order
        add(g, ball(0.1), 0xf28c28, -0.55, 0.11); add(g, ball(0.21), 0xd9622b, 0.02, 0.22);
        var r = new T.Mesh(new T.TorusGeometry(0.212, 0.006, 6, 40), glow(INK)); r.position.set(0.02, 0.22, 0); g.add(r);
        add(g, ball(0.04), 0x1fa37a, 0.55, 0.05, 0, 0.008);
      },
      function (g) { // shape: a round ball and a broken rock
        add(g, ball(0.17), 0x3f7ff0, -0.42, 0.18); add(g, rock(0.19), 0x9a8f86, 0.4, 0.17);
      },
      function (g) { // key: a golden key and a toy bicycle
        var k = new T.Group(); k.position.set(-0.45, 0.26, 0); k.rotation.z = 0.5; g.add(k);
        add(k, new T.TorusGeometry(0.1, 0.03, 12, 28), 0xf2c230, 0, 0.13); add(k, box(0.05, 0.3, 0.05), 0xf2c230, 0, -0.1); add(k, box(0.1, 0.045, 0.05), 0xf2c230, 0.06, -0.21);
        [0.22, 0.62].forEach(function (x) { add(g, new T.TorusGeometry(0.13, 0.018, 10, 30), 0x1c1e3a, x, 0.15, 0, 0); });
        function bar(x1, y1, x2, y2) { var l = Math.hypot(x2 - x1, y2 - y1), b = add(g, cyl(0.014, 0.014, l, 10), 0xd8432f, (x1 + x2) / 2, (y1 + y2) / 2, 0, 0.005); b.rotation.z = Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2; }
        bar(0.22, 0.15, 0.33, 0.32); bar(0.33, 0.32, 0.55, 0.32); bar(0.55, 0.32, 0.62, 0.15); bar(0.22, 0.15, 0.42, 0.15); bar(0.42, 0.15, 0.55, 0.32); bar(0.42, 0.15, 0.32, 0.38); bar(0.55, 0.32, 0.54, 0.42);
        add(g, box(0.1, 0.025, 0.06), 0x1c1e3a, 0.32, 0.39, 0, 0); add(g, box(0.03, 0.03, 0.2), 0x1c1e3a, 0.54, 0.42, 0, 0);
      }
    ];
    var tops = [0xffd98a, 0xa9e3ea, 0xffc2a1, 0xcfb6f2, 0xb7e6c9];
    for (var k = 0; k < count; k++) {
      var t = at(-k * 2 * Math.PI / count, R);
      add(t, box(1.9, 0.09, 0.8), tops[k % 5], 0, 0.8, 0, 0.018);
      add(t, box(1.7, 0.16, 0.66), 0xffffff, 0, 0.67, 0, 0.014);
      [[-0.8, 0.28], [0.8, 0.28], [-0.8, -0.28], [0.8, -0.28]].forEach(function (p) { add(t, box(0.09, 0.6, 0.09), 0x1f5fd0, p[0], 0.3, p[1]); });
      var on = new T.Group(); on.position.y = 0.85; t.add(on); props[k % props.length](on);

      /* between two tables: a window to a blue sky, or a shelf of coloured flasks */
      var m = at(-(k + 0.5) * 2 * Math.PI / count, 8.1);
      if (k % 2 === 0) {
        add(m, box(2.5, 1.9, 0.1), 0x1f5fd0, 0, 2.6, 0, 0.02); add(m, box(2.2, 1.6, 0.06), glow(0x9fdcff), 0, 2.6, 0.05, 0);
        add(m, ball(0.2), glow(0xffd84a), 0.65, 3, 0.05, 0);
        [[-0.6, 2.35, 0.24], [-0.3, 2.45, 0.3], [0.02, 2.35, 0.22]].forEach(function (c) { var q = new T.Mesh(new T.CircleGeometry(c[2], 28), glow(0xffffff)); q.position.set(c[0], c[1], 0.1); m.add(q); });
        add(m, box(0.07, 1.6, 0.05), 0xffffff, 0, 2.6, 0.12, 0);
      } else {
        [1.7, 2.6].forEach(function (y, row) {
          add(m, box(2.4, 0.08, 0.4), 0x1f5fd0, 0, y, 0.1, 0.015);
          [-0.85, -0.3, 0.3, 0.85].forEach(function (x, i) {
            var c = [0xff8a5c, 0x2bb3c7, 0xf2c230, 0x8a5bd6][(i + row) % 4];
            if ((i + row) % 2) { add(m, cyl(0.05, 0.19, 0.32), c, x, y + 0.2, 0.1); add(m, cyl(0.05, 0.05, 0.16), 0xeaf2ff, x, y + 0.44, 0.1); }
            else { add(m, cyl(0.11, 0.11, 0.42), c, x, y + 0.25, 0.1); add(m, cyl(0.13, 0.13, 0.06), 0xeaf2ff, x, y + 0.49, 0.1); }
          });
        });
      }
    }

    var host = document.createElement("a-entity");
    if (!AFRAME.components["lab-spin"]) {
      AFRAME.registerComponent("lab-spin", { tick: function (now, dt) { if (!calm) spin.forEach(function (s) { s[0].rotation[s[1]] += s[2] * Math.min(dt, 50) / 1000; }); } });
    }
    host.setAttribute("lab-spin", "");
    host.setObject3D("lab", root);
    scene.appendChild(host);
  };
})();
