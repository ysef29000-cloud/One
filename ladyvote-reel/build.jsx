// One Rose x LadyVote — Opening reel (camera fly-through that resolves into the poster)
// Run: AfterFX.exe -r build.jsx   (expects ./layers next to this file)
(function () {
    try { app.preferences.savePrefAsLong("Main Pref Section", "Pref_SCRIPTING_FILE_NETWORK_SECURITY", 1); } catch (e) {}
    var root = new File($.fileName).parent;
    var log = new File(root.fsName + "/build-log.txt");
    log.open("w");
    function L(s) { log.writeln(s); }

    try {
        app.beginSuppressDialogs();
        app.newProject();
        var W = 1080, H = 1920, FPS = 30, DUR = 14;
        var comp = app.project.items.addComp("OneRose_LadyVote_Opening", W, H, 1, DUR, FPS);
        try { comp.renderer = "ADBE Advanced 3d"; } catch (e) { L("renderer: " + e); }
        comp.motionBlur = true;
        comp.shutterAngle = 180;

        var Z0 = 1600; // camera zoom = distance at which a layer shows 1:1
        var cx = W / 2, cy = H / 2;

        // name: [depth, kind]
        var spec = [
            ["00_background.jpg", 2200, "bg"],
            ["01_opening.png", 650, "title"],
            ["02_ribbon_back.png", 260, "ribbon"],
            ["03_date.png", 180, "title"],
            ["04_rollon.png", 70, "product"],
            ["05_gel.png", 0, "product"],
            ["06_sunscreen.png", 40, "product"],
            ["07_ribbon_front.png", -90, "ribbon"],
            ["08_petal1.png", -260, "petal"],
            ["09_petal2.png", -420, "petal"],
            ["10_petal3.png", -360, "petal"],
            ["11_petal4.png", -200, "petal"],
            ["12_logo.png", 0, "text"],
            ["13_label.png", 0, "text"],
            ["14_subtitle.png", 0, "text"],
            ["15_offer.png", 0, "text"],
            ["16_cta.png", 0, "text"],
            ["17_address.png", 0, "text"]
        ];

        var layers = {};
        var folder = app.project.items.addFolder("layers");
        // add bottom-first so the last added sits on top
        for (var i = 0; i < spec.length; i++) {
            var f = new File(root.fsName + "/layers/" + spec[i][0]);
            if (!f.exists) { L("missing " + f.fsName); continue; }
            var item = app.project.importFile(new ImportOptions(f));
            item.parentFolder = folder;
            var ly = comp.layers.add(item);
            ly.moveToBeginning();
            ly.threeDLayer = true;
            ly.motionBlur = true;
            var d = spec[i][1];
            var s = 100 * (Z0 + d) / Z0;
            ly.property("Transform").property("Anchor Point").setValue([cx, cy, 0]);
            ly.property("Transform").property("Position").setValue([cx, cy, d]);
            ly.property("Transform").property("Scale").setValue([s, s, 100]);
            ly.name = spec[i][0].replace(/\.(png|jpg)$/, "");
            layers[ly.name] = { layer: ly, depth: d, kind: spec[i][2], idx: i };
            if (spec[i][2] === "bg") { ly.motionBlur = false; }
        }

        // gentle floating on products, drifting petals
        for (var k in layers) {
            var o = layers[k], p = o.layer.property("Transform");
            if (o.kind === "product") {
                p.property("Position").expression =
                    "value + [0, Math.sin(time*1.1 + " + o.idx + ")*9, 0]";
                p.property("Z Rotation").expression = "value + Math.sin(time*0.8 + " + o.idx + ")*1.2";
            } else if (o.kind === "petal") {
                p.property("Position").expression =
                    "var t=time-12;" +
                    "value + [Math.sin(time*0.7+" + o.idx + ")*35, t*18 + Math.cos(time*0.9+" + o.idx + ")*20, 0]";
                p.property("Z Rotation").expression = "value + Math.sin(time*0.6+" + o.idx + ")*40";
                p.property("Y Rotation").expression = "value + Math.sin(time*0.9+" + o.idx + ")*35";
            }
        }

        // text reveal at the end (rise + fade)
        function reveal(name, t0, pop) {
            var o = layers[name]; if (!o) return;
            var p = o.layer.property("Transform");
            var op = p.property("Opacity"), pos = p.property("Position");
            op.setValueAtTime(t0, 0); op.setValueAtTime(t0 + 0.5, 100);
            pos.setValueAtTime(t0, [cx, cy + 45, 0]); pos.setValueAtTime(t0 + 0.6, [cx, cy, 0]);
            if (pop) {
                var sc = p.property("Scale");
                sc.setValueAtTime(t0, [85, 85, 100]); sc.setValueAtTime(t0 + 0.35, [106, 106, 100]); sc.setValueAtTime(t0 + 0.6, [100, 100, 100]);
            }
            var ease = new KeyframeEase(0, 75);
            for (var j = 1; j <= pos.numKeys; j++) {
                pos.setTemporalEaseAtKey(j, [ease], [ease]);
            }
        }
        reveal("12_logo", 9.7); reveal("13_label", 9.9);
        reveal("14_subtitle", 10.3); reveal("15_offer", 10.6);
        reveal("16_cta", 10.9, true); reveal("17_address", 11.2);

        // camera
        var cam = comp.layers.addCamera("Camera", [cx, cy]);
        cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
        var co = cam.property("Camera Options");
        co.property("Zoom").setValue(Z0);
        co.property("Depth of Field").setValue(1);
        co.property("Aperture").setValue(90);
        co.property("Blur Level").setValue(100);
        var cpos = cam.property("Transform").property("Position");
        var crY = cam.property("Transform").property("Y Rotation");
        var crX = cam.property("Transform").property("X Rotation");
        var crZ = cam.property("Transform").property("Z Rotation");
        var cfd = co.property("Focus Distance");

        // shot: [time, screenX, screenY, depth, magnification, rotY, rotX, rotZ]
        var shots = [
            [0.0, 470, 1330, -90, 3.4, -10, 4, -6],   // ribbon text close-up
            [2.2, 860, 940, 40, 2.5, 9, -2, 3],        // sunscreen
            [4.4, 575, 880, 0, 2.3, -7, 2, -2],        // gel label
            [6.4, 560, 600, 0, 2.6, 4, 6, 2],          // gel pump, ribbon top
            [8.0, 250, 1020, 70, 2.4, 10, -3, -3],     // roll-on
            [9.6, 540, 960, 0, 1.0, 0, 0, 0],          // home: the poster
            [DUR, 540, 960, 0, 1.0, 0, 0, 0]
        ];
        for (var s2 = 0; s2 < shots.length; s2++) {
            var sh = shots[s2];
            var d2 = sh[3], m = sh[4];
            var wx = cx + (sh[1] - cx) * (Z0 + d2) / Z0;
            var wy = cy + (sh[2] - cy) * (Z0 + d2) / Z0;
            var D = (Z0 + d2) / m;
            cpos.setValueAtTime(sh[0], [wx, wy, d2 - D]);
            crY.setValueAtTime(sh[0], sh[5]);
            crX.setValueAtTime(sh[0], sh[6]);
            crZ.setValueAtTime(sh[0], sh[7]);
            cfd.setValueAtTime(sh[0], D);
        }
        // rack focus at the very start
        cfd.setValueAtTime(0, 120);
        cfd.setValueAtTime(0.9, (Z0 - 90) / 3.4);
        // final home: everything sharp-ish
        co.property("Aperture").setValueAtTime(9.0, 90);
        co.property("Aperture").setValueAtTime(9.8, 0);

        var props = [cpos, crY, crX, crZ, cfd];
        for (var q = 0; q < props.length; q++) {
            var pr = props[q];
            for (var n = 1; n <= pr.numKeys; n++) {
                var e = new KeyframeEase(0, 80);
                var dims = (pr === cpos) ? 1 : 1;
                try { pr.setTemporalEaseAtKey(n, [e], [e]); } catch (er) {
                    try { pr.setTemporalEaseAtKey(n, [e, e, e], [e, e, e]); } catch (er2) {}
                }
                if (pr === cpos) { try { pr.setSpatialTangentsAtKey(n, [0, 0, 0], [0, 0, 0]); pr.setSpatialAutoBezierAtKey(n, true); } catch (er3) {} }
            }
        }

        // save project
        var aep = new File(root.fsName + "/OneRose_LadyVote_Opening.aep");
        app.project.save(aep);
        L("saved " + aep.fsName);

        // render queue
        var rq = app.project.renderQueue.items.add(comp);
        var om = rq.outputModule(1);
        var tpls = om.templates, pick = null;
        L("templates: " + tpls.join(" | "));
        for (var t = 0; t < tpls.length; t++) { if (/H\.264/i.test(tpls[t]) && /Match Render/i.test(tpls[t])) { pick = tpls[t]; break; } }
        if (!pick) for (var t2 = 0; t2 < tpls.length; t2++) { if (/H\.264/i.test(tpls[t2])) { pick = tpls[t2]; break; } }
        if (pick) { om.applyTemplate(pick); L("template " + pick); }
        om.file = new File(root.fsName + "/OneRose-LadyVote-Opening.mp4");
        app.project.save(aep);
        L("rendering...");
        app.project.renderQueue.render();
        L("render done");
        app.project.save(aep);
        app.endSuppressDialogs(false);
    } catch (err) {
        L("ERROR line " + err.line + ": " + err.toString());
    }
    log.close();
})();
