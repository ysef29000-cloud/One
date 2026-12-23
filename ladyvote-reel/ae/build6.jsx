// One Rose x LadyVote - Opening reel v6 (After Effects 2026, run with AfterFX.exe -s "$.evalFile(...)")
// Same order and shots as v5, plus:
//  - no still moments: under each shot camera (CAM_A / CAM_B) a DRIFT rig keeps pushing in and turning slowly,
//    and the final poster keeps zooming
//  - the logo flies to the centre and the camera keeps zooming on it
//  - text is built from letters (English) or words (Arabic) that gather with motion: letters converge,
//    scatter-gather or slide in from alternating sides; words zoom, rise, drop or pop in. No typewriter.
// The letter/word images are hi/pieces/*.png, cut at the empty columns of the hi/ line images (same height,
// so each piece placed at its centre offset rebuilds the line exactly).
(function () {
    var root = new Folder("D:/one rose/LadyVote-Reel");
    var log = new File(root.fsName + "/build6-log.txt");
    log.open("w");
    function L(s) { log.writeln(s); }

    try {
        app.beginSuppressDialogs();
        try { app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES); } catch (e0) {}
        app.newProject();
        var DUR = 24.5, C = [540, 960];
        var comp = app.project.items.addComp("OneRose_LadyVote_v6", 1080, 1920, 1, DUR, 30);
        comp.motionBlur = true; comp.shutterAngle = 180; comp.shutterPhase = -90;

        // poster kept inside safe margins (as v4)
        var SAFE = 0.78, DC = [546, 952.5], TC = [540, 910];
        function safe(p) { return [TC[0] + (p[0] - DC[0]) * SAFE, TC[1] + (p[1] - DC[1]) * SAFE]; }
        // text in the shots stays between these x limits
        var XL = 165, XR = 915;

        var meta = {
            "01_opening": [106.33, 265.33, 984.33, 489.33], "03_date": [100.33, 479.33, 542.0, 611.33],
            "12_logo": [473.0, 72.0, 608.0, 176.0], "13_label": [295.0, 219.67, 776.67, 249.33],
            "14_subtitle": [214.33, 1546.33, 867.0, 1612.0], "15_offer": [98.0, 1617.67, 979.0, 1674.67],
            "16_cta": [241.0, 1678.0, 839.0, 1778.0], "17_address": [364.33, 1795.33, 715.0, 1832.67],
            "04_rollon": [118.33, 792.33, 424.67, 1372.67], "05_gel": [358.0, 538.33, 710.67, 1536.67],
            "06_sunscreen": [654.0, 696.0, 994.0, 1486.67]
        };
        var full = {
            "02_ribbon_back": [365, 404, 944, 1136], "07_ribbon_front": [294, 1129, 943, 1659],
            "08_petal1": [278, 602, 362, 694], "09_petal2": [844, 596, 930, 693],
            "10_petal3": [151, 1366, 259, 1441], "11_petal4": [859, 1326, 966, 1400]
        };
        var posterOrder = ["01_opening", "02_ribbon_back", "03_date", "04_rollon", "05_gel", "06_sunscreen",
            "07_ribbon_front", "08_petal1", "09_petal2", "10_petal3", "11_petal4", "12_logo", "13_label",
            "14_subtitle", "15_offer", "16_cta", "17_address"];
        // whole images used alone in the shots: [layer, source image, camera]
        var soloDefs = [
            ["rollon_s", "04_rollon", "B"], ["gel_s", "05_gel", "B"], ["sunscreen_s", "06_sunscreen", "B"],
            ["logo_s", "12_logo_hd", "A"], ["cta_s", "16_cta", "B"]
        ];
        // letters / words: w,h = whole line image (3x px); p = pieces left to right: file, centre offset from the line centre, width
        var PIECES = {"13_label":{"w":1445,"h":89,"p":[{"f":"13_label_0.png","cx":-678.5,"w":88},{"f":"13_label_1.png","cx":-592.0,"w":85},{"f":"13_label_2.png","cx":-498.0,"w":103},{"f":"13_label_3.png","cx":-391.5,"w":110},{"f":"13_label_4.png","cx":-292.5,"w":88},{"f":"13_label_5.png","cx":-211.0,"w":75},{"f":"13_label_6.png","cx":-121.5,"w":104},{"f":"13_label_7.png","cx":-11.0,"w":117},{"f":"13_label_8.png","cx":98.0,"w":101},{"f":"13_label_9.png","cx":190.0,"w":83},{"f":"13_label_10.png","cx":273.5,"w":84},{"f":"13_label_11.png","cx":355.0,"w":79},{"f":"13_label_12.png","cx":435.5,"w":82},{"f":"13_label_13.png","cx":520.0,"w":87},{"f":"13_label_14.png","cx":604.5,"w":82},{"f":"13_label_15.png","cx":684.0,"w":77}]},"01_opening":{"w":2634,"h":672,"p":[{"f":"01_opening_0.png","cx":-1064.0,"w":506},{"f":"01_opening_1.png","cx":-609.5,"w":403},{"f":"01_opening_2.png","cx":-244.0,"w":328},{"f":"01_opening_3.png","cx":125.0,"w":410},{"f":"01_opening_4.png","cx":433.0,"w":206},{"f":"01_opening_5.png","cx":735.0,"w":398},{"f":"01_opening_6.png","cx":1125.5,"w":383}]},"03_date":{"w":1325,"h":396,"p":[{"f":"03_date_0.png","cx":-532.5,"w":260},{"f":"03_date_1.png","cx":-254.0,"w":297},{"f":"03_date_2.png","cx":17.5,"w":246},{"f":"03_date_3.png","cx":270.5,"w":260},{"f":"03_date_4.png","cx":531.5,"w":262}]},"18_prod1":{"w":2424,"h":210,"p":[{"f":"18_prod1_0.png","cx":-839.0,"w":746},{"f":"18_prod1_1.png","cx":-122.0,"w":688},{"f":"18_prod1_2.png","cx":431.5,"w":419},{"f":"18_prod1_3.png","cx":926.5,"w":571}]},"19_prod2":{"w":1695,"h":211,"p":[{"f":"19_prod2_0.png","cx":-557.0,"w":581},{"f":"19_prod2_1.png","cx":-155.5,"w":222},{"f":"19_prod2_2.png","cx":244.0,"w":577},{"f":"19_prod2_3.png","cx":690.0,"w":315}]},"15a_offer1":{"w":1475,"h":221,"p":[{"f":"15a_offer1_0.png","cx":-507.0,"w":461},{"f":"15a_offer1_1.png","cx":-122.0,"w":309},{"f":"15a_offer1_2.png","cx":188.5,"w":312},{"f":"15a_offer1_3.png","cx":541.0,"w":393}]},"15b_offer2":{"w":2465,"h":209,"p":[{"f":"15b_offer2_0.png","cx":-1090.0,"w":285},{"f":"15b_offer2_1.png","cx":-801.0,"w":293},{"f":"15b_offer2_2.png","cx":-484.5,"w":340},{"f":"15b_offer2_3.png","cx":-157.5,"w":314},{"f":"15b_offer2_4.png","cx":142.5,"w":286},{"f":"15b_offer2_5.png","cx":348.0,"w":125},{"f":"15b_offer2_6.png","cx":821.5,"w":822}]},"14_subtitle":{"w":1958,"h":197,"p":[{"f":"14_subtitle_0.png","cx":-789.5,"w":379},{"f":"14_subtitle_1.png","cx":-249.5,"w":701},{"f":"14_subtitle_2.png","cx":418.5,"w":635},{"f":"14_subtitle_3.png","cx":857.5,"w":243}]},"15_offer":{"w":2643,"h":171,"p":[{"f":"15_offer_0.png","cx":-1225.5,"w":192},{"f":"15_offer_1.png","cx":-1034.0,"w":191},{"f":"15_offer_2.png","cx":-827.0,"w":223},{"f":"15_offer_3.png","cx":-613.0,"w":205},{"f":"15_offer_4.png","cx":-376.0,"w":269},{"f":"15_offer_5.png","cx":29.5,"w":542},{"f":"15_offer_6.png","cx":324.0,"w":47},{"f":"15_offer_7.png","cx":499.5,"w":304},{"f":"15_offer_8.png","cx":752.5,"w":202},{"f":"15_offer_9.png","cx":956.0,"w":205},{"f":"15_offer_10.png","cx":1190.0,"w":263}]},"17_address":{"w":1052,"h":112,"p":[{"f":"17_address_0.png","cx":-414.5,"w":223},{"f":"17_address_1.png","cx":-134.0,"w":338},{"f":"17_address_2.png","cx":52.0,"w":34},{"f":"17_address_3.png","cx":216.0,"w":294},{"f":"17_address_4.png","cx":444.5,"w":163}]}};
        var ribbonAng = { "02_ribbon_back": 180, "07_ribbon_front": 90 };
        // larger copies of hi/ images (same framing): source width of the hi/ version, so the scale matches
        var hdOf = { "12_logo_hd": 405 };

        var fold = app.project.items.addFolder("layers"), pfold = app.project.items.addFolder("pieces"), items = {};
        function imp(path, f) {
            if (items[path]) return items[path];
            var it = app.project.importFile(new ImportOptions(new File(path))); it.parentFolder = f || fold;
            items[path] = it; return it;
        }
        var marks = [];
        // mode 'out': fast start (this key's outgoing side linear); 'in': fast arrival (incoming side linear);
        // 'lin': both sides linear (constant-speed drifts)
        function K(prop, t, v, mode) { prop.setValueAtTime(t, v); if (mode) marks.push({ p: prop, t: t, m: mode }); }
        function sc(x) { return [x, x]; }
        function plus(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
        function zoomPos(F, s) { return [C[0] + (F[0] - C[0]) * (1 - s), C[1] + (F[1] - C[1]) * (1 - s)]; }
        function ease(prop) {
            if (prop.numKeys < 1) return;
            var e = new KeyframeEase(0, 80);
            var spatial = (prop.propertyValueType === PropertyValueType.TwoD_SPATIAL || prop.propertyValueType === PropertyValueType.ThreeD_SPATIAL);
            for (var k = 1; k <= prop.numKeys; k++) {
                var dims = 1;
                if (!spatial) { try { var v = prop.keyValue(k); if (v instanceof Array) dims = v.length; } catch (x) {} }
                var tries = [dims, 1, 2, 3];
                for (var q = 0; q < tries.length; q++) {
                    var arr = []; for (var z = 0; z < tries[q]; z++) arr.push(e);
                    try { prop.setTemporalEaseAtKey(k, arr, arr); break; } catch (x2) {}
                }
                if (spatial) {
                    try { prop.setSpatialAutoBezierAtKey(k, false); } catch (x3) {}
                    try { prop.setSpatialContinuousAtKey(k, false); } catch (x4) {}
                    try { prop.setSpatialTangentsAtKey(k, [0, 0, 0], [0, 0, 0]); } catch (x5) {
                        try { prop.setSpatialTangentsAtKey(k, [0, 0], [0, 0]); } catch (x6) {}
                    }
                }
            }
        }

        // ---------- rigs (nulls whose space equals comp space at rest) ----------
        function rig(name) {
            var n = comp.layers.addNull(DUR); n.name = name;
            var t = n.property("Transform");
            t.property("Anchor Point").setValue(C); t.property("Position").setValue(C);
            return n;
        }
        // DRIFT_A / DRIFT_B carry the slow continuous push-ins; the cameras on top of them do whips, punches and zoom-throughs
        var R_DRA = rig("DRIFT_A"), R_DRB = rig("DRIFT_B");
        var R_CAMP = rig("CAM_P"), R_CAMA = rig("CAM_A"), R_CAMB = rig("CAM_B");
        R_CAMA.parent = R_DRA; R_CAMB.parent = R_DRB;
        var R_PBG = rig("PETALS_BACK"), R_PFG = rig("PETALS_FRONT"), R_BG = rig("BG_RIG");
        var camOf = { "A": R_CAMA, "B": R_CAMB };

        // ---------- background ----------
        var bg = comp.layers.add(imp(root.fsName + "/layers/00_background.jpg"));
        bg.name = "00_background"; bg.motionBlur = false; bg.parent = R_BG;

        // ---------- floating petals (whole video) ----------
        var pet1 = imp(root.fsName + "/hi/petal1.png"), pet2 = imp(root.fsName + "/hi/petal2.png");
        // [source, x0, y0, scale, blur, opacity, fall px/s, sway, phase, spin deg/s, rot0]
        var backPetals = [
            [pet1, 140, 300, 70, 2, 75, 55, 25, 0.0, 22, 10], [pet2, 930, 700, 60, 2, 70, 45, 30, 1.3, -18, -30],
            [pet1, 520, 1500, 55, 3, 65, 50, 20, 2.1, 15, 40], [pet2, 300, 1100, 65, 2, 70, 60, 28, 3.7, -25, 0],
            [pet1, 820, 200, 110, 0, 95, 80, 45, 0.7, 30, -20], [pet2, 200, 1700, 120, 0, 95, 75, 40, 2.9, -35, 25],
            [pet1, 980, 1300, 100, 0, 95, 85, 50, 4.4, 28, 60], [pet2, 60, 900, 105, 0, 95, 70, 35, 5.1, -22, -45]
        ];
        var frontPetals = [
            [pet1, 1060, 500, 220, 12, 70, 130, 30, 1.9, 20, 15], [pet2, 20, 1250, 210, 14, 65, 120, 30, 3.3, -18, -10]
        ];
        function floater(p, name, parent) {
            var ly = comp.layers.add(p[0]); ly.name = name; ly.motionBlur = false;
            if (p[4] > 0) {
                var b = ly.property("Effects").addProperty("ADBE Gaussian Blur 2");
                try { b.property(3).setValue(0); } catch (e) {}
                b.property(1).setValue(p[4]);
            }
            ly.parent = parent;
            var tr = ly.property("Transform");
            tr.property("Position").expression = "var t=time; var H=2320; var y=((" + p[2] + "+" + p[6] + "*t)%H+H)%H-200;" +
                "var x=" + p[1] + "+" + p[7] + "*Math.sin(t*0.8+" + p[8] + ")+16*Math.sin(t*1.9+" + (p[8] * 2) + "); [x,y]";
            tr.property("Rotation").expression = p[10] + "+" + p[9] + "*time+14*Math.sin(time*1.1+" + p[8] + ")";
            tr.property("Scale").expression = "var k=0.55+0.45*Math.abs(Math.cos(time*0.9+" + p[8] + ")); [" + p[3] + "*k," + p[3] + "]";
            tr.property("Opacity").setValue(p[5]);
            return ly;
        }
        for (var bp = 0; bp < backPetals.length; bp++) floater(backPetals[bp], "float_back_" + (bp + 1), R_PBG);

        // ---------- whole-image layers: every effect is added before any property object is kept ----------
        var Ly = {};
        function mk(name, src, parent, poster) {
            var it, ly, rest, R, w, h;
            if (meta[src] || !full[src]) {
                it = imp(root.fsName + "/hi/" + src + ".png"); ly = comp.layers.add(it);
                R = 100 / 3; w = it.width; h = it.height;
                if (hdOf[src]) R = 100 / 3 * hdOf[src] / w;
                ly.property("Transform").property("Anchor Point").setValue([w / 2, h / 2]);
                rest = meta[src] ? [(meta[src][0] + meta[src][2]) / 2, (meta[src][1] + meta[src][3]) / 2] : C;
            } else {
                ly = comp.layers.add(imp(root.fsName + "/layers/" + src + ".png"));
                var bb = full[src]; rest = [(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2]; R = 100; w = 1080; h = 1920;
                ly.property("Transform").property("Anchor Point").setValue(rest);
            }
            ly.name = name; ly.motionBlur = true;
            var fxs = ly.property("Effects");
            var bfx = fxs.addProperty("ADBE Gaussian Blur 2");
            try { bfx.property(3).setValue(0); } catch (eR) {}
            if (ribbonAng[name] !== undefined) {
                var rw = fxs.addProperty("ADBE Linear Wipe");
                rw.property(2).setValue(ribbonAng[name]); rw.property(3).setValue(120);
            }
            ly.parent = parent;
            var X = { layer: ly, src: src, R: R, w: w, h: h, rest: rest, poster: poster };
            X.restS = poster ? safe(rest) : rest;
            X.RS = poster ? R * SAFE : R;
            ly.property("Transform").property("Position").setValue(X.restS);
            ly.property("Transform").property("Scale").setValue([X.RS, X.RS]);
            Ly[name] = X;
        }
        for (var i = 0; i < posterOrder.length; i++) mk(posterOrder[i], posterOrder[i], R_CAMP, true);

        // ---------- letter / word pieces (made and stacked first; property objects are taken afterwards) ----------
        var PC = {};
        function mkPieces(tag, src, parent, centre, R, above) {
            var P = PIECES[src], arr = [];
            for (var k = 0; k < P.p.length; k++) {
                var q = P.p[k], ly = comp.layers.add(imp(root.fsName + "/hi/pieces/" + q.f, pfold));
                ly.name = tag + "_" + k; ly.motionBlur = true;
                var bfx = ly.property("Effects").addProperty("ADBE Gaussian Blur 2");
                try { bfx.property(3).setValue(0); } catch (eB) {}
                ly.property("Transform").property("Anchor Point").setValue([q.w / 2, P.h / 2]);
                if (above) ly.moveBefore(above);
                ly.parent = parent;
                var rest = [centre[0] + q.cx * R / 100, centre[1]];
                ly.property("Transform").property("Position").setValue(rest);
                ly.property("Transform").property("Scale").setValue([R, R]);
                arr.push({ layer: ly, w: q.w, h: P.h, R: R, rest: rest });
            }
            PC[tag] = arr; return arr;
        }
        // the poster's text lines are rebuilt from pieces in the final assembly (the whole lines only fly out in the hook);
        // each set sits in its line's place in the stack
        var posterPieces = [["13_label", "pl_label"], ["01_opening", "pl_open"], ["03_date", "pl_date"],
            ["14_subtitle", "pl_sub"], ["15_offer", "pl_offer"], ["17_address", "pl_addr"]];
        for (var pp = 0; pp < posterPieces.length; pp++) {
            var XP = Ly[posterPieces[pp][0]];
            mkPieces(posterPieces[pp][1], posterPieces[pp][0], R_CAMP, XP.restS, XP.RS, XP.layer);
        }
        for (var j = 0; j < soloDefs.length; j++) mk(soloDefs[j][0], soloDefs[j][1], camOf[soloDefs[j][2]], false);

        // shot layouts (line centre, scale) - off centre, as v5; the logo shot is centred
        function lineW(src, S) { return PIECES[src].w / 3 * S; }
        var R3 = 100 / 3;
        var lbS = 1.20, lbC = [540, 1075];
        var opS = 0.76, opC = [XL + lineW("01_opening", opS) / 2, 760];
        var dtS = 1.15, dtC = [XR - lineW("03_date", dtS) / 2, 1000];
        var pS = 0.85, p1C = [XR - lineW("18_prod1", pS) / 2, 1150], p2C = [XR - lineW("19_prod2", pS) / 2, 1245];
        var o1S = 1.05, o2S = 0.82, o1C = [XL + lineW("15a_offer1", o1S) / 2, 700], o2C = [XL + lineW("15b_offer2", o2S) / 2, 795];
        mkPieces("s_label", "13_label", R_CAMA, lbC, R3 * lbS);
        mkPieces("s_open", "01_opening", R_CAMB, opC, R3 * opS);
        mkPieces("s_date", "03_date", R_CAMB, dtC, R3 * dtS);
        mkPieces("s_prod1", "18_prod1", R_CAMA, p1C, R3 * pS);
        mkPieces("s_prod2", "19_prod2", R_CAMA, p2C, R3 * pS);
        mkPieces("s_offer1", "15a_offer1", R_CAMA, o1C, R3 * o1S);
        mkPieces("s_offer2", "15b_offer2", R_CAMA, o2C, R3 * o2S);

        // ---------- property objects ----------
        function refs(X) {
            var tr = X.layer.property("Transform");
            X.pos = tr.property("Position"); X.scl = tr.property("Scale"); X.rot = tr.property("Rotation"); X.op = tr.property("Opacity");
            X.blur = X.layer.property("Effects").property("ADBE Gaussian Blur 2").property(1);
            K(X.blur, 0, 0);
        }
        for (var nn in Ly) {
            refs(Ly[nn]);
            if (ribbonAng[nn] !== undefined) Ly[nn].wipe = Ly[nn].layer.property("Effects").property("ADBE Linear Wipe").property(1);
        }
        for (var tg in PC) for (var q2 = 0; q2 < PC[tg].length; q2++) refs(PC[tg][q2]);
        function cam(r) { var t = r.property("Transform"); return { pos: t.property("Position"), scl: t.property("Scale"), rot: t.property("Rotation") }; }
        var CP = cam(R_CAMP), CA = cam(R_CAMA), CB = cam(R_CAMB), DA = cam(R_DRA), DB = cam(R_DRB);
        var PB = cam(R_PBG), PF = cam(R_PFG), BR = cam(R_BG);

        // ---------- piece animations (X.rest = landing point in the camera's space, X.R = landing scale %) ----------
        // order = piece indices in reading order (pieces are numbered left to right)
        var SCAT = [[-420, -520, -70], [180, 640, 55], [-260, 700, -40], [380, -600, 65], [-120, -720, -85], [460, 520, 45], [620, -380, -60]];
        function showFrom(X, t, d) { K(X.op, 0, 0); if (t > 0.02) K(X.op, t - 0.01, 0); K(X.op, t + d, 100); }
        function offAt(arr, t) { for (var i = 0; i < arr.length; i++) { K(arr[i].op, t - 0.02, 100); K(arr[i].op, t, 0); } }
        function blurOut(arr, t0, t1, b) { for (var i = 0; i < arr.length; i++) { K(arr[i].blur, t0, 0); K(arr[i].blur, t1, b); } }
        function trim(arr, a, b) { for (var i = 0; i < arr.length; i++) { arr[i].layer.inPoint = a; arr[i].layer.outPoint = b; } }
        // letters converge from wide spacing, the middle ones first
        function gatherTrack(arr, centre, t0, stagger, dur, spread) {
            var mid = (arr.length - 1) / 2;
            for (var k = 0; k < arr.length; k++) {
                var X = arr[k], ts = t0 + stagger * Math.abs(k - mid);
                showFrom(X, ts, 0.15);
                K(X.pos, ts, [centre[0] + (X.rest[0] - centre[0]) * spread, X.rest[1]], "out"); K(X.pos, ts + dur, X.rest);
                K(X.scl, ts, sc(X.R)); K(X.rot, 0, 0);
                K(X.blur, ts, 12); K(X.blur, ts + dur * 0.8, 0);
            }
        }
        // letters fly in from scattered points, big and turned, and gather into the word
        function gatherScatter(arr, t0, stagger, dur, kpos, s0) {
            for (var k = 0; k < arr.length; k++) {
                var X = arr[k], ts = t0 + stagger * k, o = SCAT[k % SCAT.length];
                showFrom(X, ts, 0.10);
                K(X.pos, ts, plus(X.rest, [o[0] * kpos, o[1] * kpos]), "out"); K(X.pos, ts + dur, X.rest);
                K(X.scl, ts, sc(X.R * s0), "out"); K(X.scl, ts + dur, sc(X.R));
                K(X.rot, 0, 0); K(X.rot, ts, o[2], "out"); K(X.rot, ts + dur, 0);
                K(X.blur, ts, 22); K(X.blur, ts + dur * 0.75, 0);
            }
        }
        // pieces slide in from alternating sides (down / up) with a small overshoot
        function slideAlt(arr, t0, stagger, dur, dist) {
            for (var k = 0; k < arr.length; k++) {
                var X = arr[k], ts = t0 + stagger * k, sg = (k % 2) ? 1 : -1;
                showFrom(X, ts, 0.08);
                K(X.pos, ts, plus(X.rest, [0, sg * dist]), "out");
                K(X.pos, ts + dur * 0.7, plus(X.rest, [0, -sg * dist * 0.06])); K(X.pos, ts + dur, X.rest);
                K(X.scl, ts, sc(X.R)); K(X.rot, 0, 0);
                K(X.blur, ts, 10); K(X.blur, ts + dur * 0.6, 0);
            }
        }
        // words come out of the camera: big and blurred, shrinking into place with a small overshoot
        function zoomWords(arr, order, t0, stagger, dur, s0) {
            for (var j = 0; j < order.length; j++) {
                var X = arr[order[j]], ts = t0 + stagger * j;
                showFrom(X, ts, 0.06);
                K(X.pos, ts, X.rest); K(X.rot, 0, 0);
                K(X.scl, ts, sc(X.R * s0), "out"); K(X.scl, ts + dur * 0.75, sc(X.R * 0.95)); K(X.scl, ts + dur, sc(X.R));
                K(X.blur, ts, 18); K(X.blur, ts + dur * 0.7, 0);
            }
        }
        // words rise into place
        function riseWords(arr, order, t0, stagger, dur, dy) {
            for (var j = 0; j < order.length; j++) {
                var X = arr[order[j]], ts = t0 + stagger * j;
                showFrom(X, ts, 0.12);
                K(X.pos, ts, plus(X.rest, [0, dy]), "out"); K(X.pos, ts + dur, X.rest);
                K(X.scl, ts, sc(X.R)); K(X.rot, 0, 0);
                K(X.blur, ts, 8); K(X.blur, ts + dur * 0.7, 0);
            }
        }
        // words drop from above, tilted, and settle
        function dropWords(arr, order, t0, stagger, dur, dy, ang) {
            for (var j = 0; j < order.length; j++) {
                var X = arr[order[j]], ts = t0 + stagger * j, sg = (j % 2) ? 1 : -1;
                showFrom(X, ts, 0.10);
                K(X.pos, ts, plus(X.rest, [0, -dy]), "out"); K(X.pos, ts + dur * 0.7, plus(X.rest, [0, dy * 0.07])); K(X.pos, ts + dur, X.rest);
                K(X.scl, ts, sc(X.R));
                K(X.rot, 0, 0); K(X.rot, ts, sg * ang, "out"); K(X.rot, ts + dur * 0.7, -sg * ang * 0.15); K(X.rot, ts + dur, 0);
                K(X.blur, ts, 12); K(X.blur, ts + dur * 0.6, 0);
            }
        }
        // words pop: grow from nothing past their size and settle
        function popWords(arr, order, t0, stagger, dur) {
            for (var j = 0; j < order.length; j++) {
                var X = arr[order[j]], ts = t0 + stagger * j;
                showFrom(X, ts, 0.06);
                K(X.pos, ts, X.rest); K(X.rot, 0, 0);
                K(X.scl, ts, sc(0), "out"); K(X.scl, ts + dur * 0.55, sc(X.R * 1.18)); K(X.scl, ts + dur * 0.8, sc(X.R * 0.96)); K(X.scl, ts + dur, sc(X.R));
            }
        }
        // while a line holds it keeps sliding slowly (lines of one shot slide in opposite directions) / letters spread
        function holdDrift(arr, t, d) { for (var i = 0; i < arr.length; i++) { arr[i].hold = plus(arr[i].rest, d); K(arr[i].pos, t, arr[i].hold); } }
        function holdSpread(arr, centre, t, k) {
            for (var i = 0; i < arr.length; i++) { var X = arr[i]; X.hold = [centre[0] + (X.rest[0] - centre[0]) * k, X.rest[1]]; K(X.pos, t, X.hold); }
        }
        // exits: words leave one after another to one side / everything flies apart
        function exitSlide(arr, order, t0, stagger, dur, dx) {
            for (var j = 0; j < order.length; j++) {
                var X = arr[order[j]], ts = t0 + stagger * j, h = X.hold || X.rest;
                K(X.pos, ts, h); K(X.pos, ts + dur, plus(h, [dx, 0]), "in");
                K(X.blur, ts, 0); K(X.blur, ts + dur, 16);
                K(X.op, ts + dur - 0.02, 100); K(X.op, ts + dur, 0);
            }
        }
        function explode(arr, centre, t0, dur, kk) {
            for (var i = 0; i < arr.length; i++) {
                var X = arr[i], o = SCAT[(i * 3) % SCAT.length], h = X.hold || X.rest;
                var tgt = plus(h, [(h[0] - centre[0]) * kk + o[0] * 0.45, (h[1] - centre[1]) * kk + o[1] * 0.45]);
                K(X.pos, t0, h); K(X.pos, t0 + dur, tgt, "in");
                K(X.rot, t0, 0); K(X.rot, t0 + dur, o[2] * 0.5, "in");
                K(X.blur, t0, 0); K(X.blur, t0 + dur, 25);
                K(X.op, t0 + dur - 0.05, 100); K(X.op, t0 + dur, 0);
            }
        }
        // slow continuous push-in about F (scale s) with a slight turn (r degrees)
        function drift(D, t, F, s, r, mode) { K(D.scl, t, sc(100 * s), mode); K(D.pos, t, zoomPos(F, s), mode); K(D.rot, t, r, mode); }

        // ================= 1) HOOK: full poster, then every piece flies out to its side; the logo stays =================
        var vanishOrder = ["17_address", "16_cta", "15_offer", "14_subtitle", "11_petal4", "10_petal3", "09_petal2", "08_petal1",
            "07_ribbon_front", "06_sunscreen", "05_gel", "04_rollon", "02_ribbon_back", "03_date", "01_opening", "13_label"];
        var tvOf = {}, alt = 1;
        for (var v = 0; v < vanishOrder.length; v++) {
            var nv = vanishOrder[v], Xv = Ly[nv], tv = 0.45 + 0.045 * v, dx = Xv.restS[0] - 540, dir;
            if (Math.abs(dx) > 40) dir = dx > 0 ? 1 : -1; else { dir = alt; alt = -alt; }
            tvOf[nv] = tv;
            K(Xv.op, 0, 100); K(Xv.op, tv + 0.08, 100); K(Xv.op, tv + 0.18, 0);
            K(Xv.pos, 0, Xv.restS); K(Xv.pos, tv, Xv.restS); K(Xv.pos, tv + 0.18, plus(Xv.restS, [dir * 750, 0]), "in");
            K(Xv.scl, 0, sc(Xv.RS)); K(Xv.scl, tv, sc(Xv.RS)); K(Xv.scl, tv + 0.18, sc(Xv.RS * 1.12));
            K(Xv.rot, 0, 0); K(Xv.rot, tv, 0); K(Xv.rot, tv + 0.18, dir * 6);
        }
        var HOOKS = 1.10;
        K(CP.scl, 0, sc(100)); K(CP.scl, 0.45, sc(103)); K(CP.scl, 1.50, sc(100 * HOOKS));
        K(CP.pos, 0, C); K(CP.pos, 1.50, C);
        var PL = Ly["12_logo"];
        K(PL.op, 0, 100); K(PL.op, 1.49, 100); K(PL.op, 1.50, 0);
        K(PL.pos, 0, PL.restS); K(PL.scl, 0, sc(PL.RS)); K(PL.rot, 0, 0);
        var logoHand = [C[0] + (PL.restS[0] - C[0]) * HOOKS, C[1] + (PL.restS[1] - C[1]) * HOOKS];

        // ================= 2) SHOTS (each on its own camera, each camera on a drift rig) =================
        function opWin(X, tIn, tOut, fadeIn, fadeOut) {
            K(X.op, 0, 0); if (tIn > 0.02) K(X.op, tIn - 0.01, 0);
            K(X.op, tIn + (fadeIn || 0.01), 100); K(X.op, tOut - (fadeOut || 0.08), 100); K(X.op, tOut, 0);
        }
        var WHIP = 1150;
        drift(DA, 0, C, 1, 0); drift(DB, 0, C, 1, 0);

        // --- S1 logo (1.5-4.1): the poster logo flies down to the centre growing 3.5x and lands on the beat (2.0);
        //     from there the camera never stops pushing in on it, CAM_A ---
        var Lg = Ly["logo_s"], SLg = 3.4, logoC = [540, 830], hdK = Lg.R / (100 / 3);
        opWin(Lg, 1.50, 4.14, 0.01, 0.02);
        K(Lg.pos, 1.50, logoHand, "out"); K(Lg.pos, 2.00, logoC);
        K(Lg.scl, 1.50, sc(PL.RS * HOOKS * hdK), "out"); K(Lg.scl, 2.00, sc(Lg.R * SLg)); K(Lg.scl, 4.14, sc(Lg.R * SLg * 1.05));
        // --- S2 label: the letters converge under the logo, middle letters first ---
        gatherTrack(PC["s_label"], lbC, 2.42, 0.026, 0.55, 2.3);
        holdSpread(PC["s_label"], lbC, 4.14, 1.05);
        offAt(PC["s_label"], 4.14); trim(PC["s_label"], 2.35, 4.2);
        // CAM_A: punch on the landing, then a whip pan to the left; DRIFT_A pushes in 25% and turns 2 degrees meanwhile
        K(CA.scl, 1.50, sc(100)); K(CA.scl, 2.00, sc(100)); K(CA.scl, 2.08, sc(105)); K(CA.scl, 2.45, sc(100)); K(CA.scl, 4.14, sc(100));
        K(CA.pos, 1.50, C); K(CA.pos, 3.98, C); K(CA.pos, 4.12, [C[0] - WHIP, C[1]], "in");
        K(CA.rot, 0, 0); K(CA.rot, 9.60, 0);
        var F1 = [540, 900];
        drift(DA, 2.00, F1, 1, 0, "out"); drift(DA, 4.14, F1, 1.25, 2.0, "in");

        // --- S3 Opening (4.1-5.5): the whip continues, the letters fly in from all sides and gather; left-aligned, CAM_B ---
        gatherScatter(PC["s_open"], 4.16, 0.055, 0.45, 1.0, 2.4);
        holdDrift(PC["s_open"], 6.50, [12, 0]);
        blurOut(PC["s_open"], 6.30, 6.50, 30); offAt(PC["s_open"], 6.50); trim(PC["s_open"], 4.1, 6.55);
        // --- S4 date (5.5-6.5): digits slide in from alternating sides (down / up), right-aligned below ---
        slideAlt(PC["s_date"], 5.45, 0.06, 0.36, 260);
        holdDrift(PC["s_date"], 6.50, [-12, 0]);
        blurOut(PC["s_date"], 6.30, 6.50, 30); offAt(PC["s_date"], 6.50); trim(PC["s_date"], 5.4, 6.55);
        // CAM_B: whip-in from the right, punch when each word is complete, then zoom through the date
        K(CB.pos, 4.12, [C[0] + WHIP, C[1]], "out"); K(CB.pos, 4.34, C); K(CB.pos, 6.30, C); K(CB.pos, 6.50, zoomPos(dtC, 2.8), "in");
        K(CB.scl, 4.12, sc(100)); K(CB.scl, 4.94, sc(100)); K(CB.scl, 5.01, sc(104)); K(CB.scl, 5.35, sc(100));
        K(CB.scl, 6.00, sc(100)); K(CB.scl, 6.07, sc(103)); K(CB.scl, 6.27, sc(100)); K(CB.scl, 6.30, sc(100)); K(CB.scl, 6.50, sc(280), "in");
        var F3 = [540, 880];
        drift(DB, 4.34, F3, 1, 0, "out"); drift(DB, 6.50, F3, 1.06, -1.2, "in");

        // --- S5 products/day lines (6.5-9.5): words come out of the camera one by one, then the day line rises;
        //     right-aligned block low in the frame, CAM_A ---
        zoomWords(PC["s_prod1"], [3, 2, 0, 1], 6.55, 0.13, 0.32, 3.0);
        riseWords(PC["s_prod2"], [3, 2, 1, 0], 7.35, 0.11, 0.34, 70);
        holdDrift(PC["s_prod1"], 9.33, [-16, 0]); holdDrift(PC["s_prod2"], 9.33, [16, 0]);
        exitSlide(PC["s_prod1"], [3, 2, 1, 0], 9.33, 0.025, 0.20, 1300);
        exitSlide(PC["s_prod2"], [0, 1, 2, 3], 9.33, 0.025, 0.20, -1300);
        trim(PC["s_prod1"], 6.5, 9.7); trim(PC["s_prod2"], 7.3, 9.7);
        K(CA.scl, 6.50, sc(60), "out"); K(CA.scl, 6.85, sc(100)); K(CA.scl, 9.60, sc(100));
        K(CA.pos, 6.50, C); K(CA.pos, 9.60, C);
        var F5 = [XR, (p1C[1] + p2C[1]) / 2];
        drift(DA, 6.50, F5, 0.94, 1.0, "out"); drift(DA, 9.60, F5, 1.07, -1.4, "in");

        // --- S6 products (9.5-12.5): roll-on from the left, gel answers from the right, sunscreen rises in front, CAM_B ---
        var Ro = Ly["rollon_s"], Ge = Ly["gel_s"], Su = Ly["sunscreen_s"];
        var roPos = [330, 1000], gePos = [755, 960], suPos = [545, 1085];
        opWin(Ro, 9.50, 12.50, 0.01, 0.08); opWin(Ge, 10.50, 12.50, 0.01, 0.08); opWin(Su, 11.50, 12.50, 0.01, 0.08);
        K(Ro.pos, 9.50, [-700, 1040], "out"); K(Ro.pos, 9.80, roPos); K(Ro.scl, 9.50, sc(Ro.R * 1.30));
        K(Ro.rot, 9.50, -40); K(Ro.rot, 9.92, -8);
        K(Ge.pos, 10.50, [1700, 900], "out"); K(Ge.pos, 10.80, gePos); K(Ge.scl, 10.50, sc(Ge.R * 0.92));
        K(Ge.rot, 10.50, 40); K(Ge.rot, 10.92, 7);
        K(Su.pos, 11.50, [545, 2500], "out"); K(Su.pos, 11.82, suPos); K(Su.scl, 11.50, sc(Su.R * 0.98));
        K(Su.rot, 11.50, 10); K(Su.rot, 11.95, -3);
        K(Ro.blur, 12.30, 0); K(Ro.blur, 12.50, 30); K(Ge.blur, 12.30, 0); K(Ge.blur, 12.50, 30); K(Su.blur, 12.30, 0); K(Su.blur, 12.50, 30);
        K(CB.pos, 9.50, C); K(CB.pos, 12.30, C); K(CB.pos, 12.50, zoomPos(suPos, 2.6), "in");
        K(CB.scl, 9.50, sc(100)); K(CB.scl, 9.80, sc(100)); K(CB.scl, 9.88, sc(104)); K(CB.scl, 10.30, sc(100));
        K(CB.scl, 10.80, sc(100)); K(CB.scl, 10.88, sc(104)); K(CB.scl, 11.30, sc(100));
        K(CB.scl, 11.82, sc(100)); K(CB.scl, 11.90, sc(104)); K(CB.scl, 12.25, sc(100)); K(CB.scl, 12.30, sc(100)); K(CB.scl, 12.50, sc(260), "in");
        var F6 = [540, 1010];
        drift(DB, 9.50, F6, 1, 0, "out"); drift(DB, 12.50, F6, 1.03, -1.0, "in");

        // --- S7 offer (12.5-15.5): the gift words drop in tilted, the price words pop; left-aligned block high in
        //     the frame (answers S5), the camera spins in; at the end the words fly apart, CAM_A ---
        dropWords(PC["s_offer1"], [3, 2, 1, 0], 12.55, 0.10, 0.38, 150, 14);
        popWords(PC["s_offer2"], [6, 5, 4, 3, 2, 1, 0], 13.10, 0.07, 0.34);
        holdDrift(PC["s_offer1"], 15.30, [16, 0]); holdDrift(PC["s_offer2"], 15.30, [-16, 0]);
        var F7 = [XL, (o1C[1] + o2C[1]) / 2];
        explode(PC["s_offer1"].concat(PC["s_offer2"]), F7, 15.30, 0.20, 0.9);
        trim(PC["s_offer1"], 12.5, 15.55); trim(PC["s_offer2"], 13.05, 15.55);
        K(CA.scl, 12.50, sc(70), "out"); K(CA.scl, 12.90, sc(100)); K(CA.scl, 15.30, sc(100)); K(CA.scl, 15.50, sc(50), "in");
        K(CA.rot, 12.50, -8, "out"); K(CA.rot, 12.95, 0);
        K(CA.pos, 12.50, C); K(CA.pos, 15.50, C);
        drift(DA, 12.50, F7, 0.94, -1.0, "out"); drift(DA, 15.50, F7, 1.07, 1.4, "in");

        // --- S8 CTA (15.5-17.3): slams in on the lower third with a camera shake, pulses on the beat, CAM_B ---
        var Ct = Ly["cta_s"], SCt = 1.20, ctPos = [540, 1180];
        opWin(Ct, 15.50, 17.50, 0.08, 0.08);
        K(Ct.pos, 15.50, ctPos);
        K(Ct.scl, 15.50, sc(Ct.R * SCt * 2.4), "out"); K(Ct.scl, 15.75, sc(Ct.R * SCt * 0.96)); K(Ct.scl, 15.90, sc(Ct.R * SCt));
        K(Ct.blur, 15.50, 26); K(Ct.blur, 15.70, 0); K(Ct.blur, 17.30, 0); K(Ct.blur, 17.50, 30);
        // pulse peaks on the beats (16.0, 16.5, 17.0); starts and ends at rest, so no jump
        Ct.scl.expression = "var k=(time>15.75&&time<17.25)?1+0.03*(1+Math.cos(4*Math.PI*(time-16)))/2:1; [value[0]*k,value[1]*k]";
        K(CB.pos, 15.50, C); K(CB.pos, 15.75, C); K(CB.pos, 15.80, [C[0] - 12, C[1] + 8]); K(CB.pos, 15.85, [C[0] + 9, C[1] - 6]);
        K(CB.pos, 15.90, [C[0] - 5, C[1] + 4]); K(CB.pos, 15.96, [C[0] + 2, C[1] - 2]); K(CB.pos, 16.05, C);
        K(CB.pos, 17.30, C); K(CB.pos, 17.50, zoomPos(ctPos, 2.6), "in");
        K(CB.scl, 15.50, sc(100)); K(CB.scl, 17.30, sc(100)); K(CB.scl, 17.50, sc(260), "in");
        drift(DB, 15.50, ctPos, 1, 0, "out"); drift(DB, 17.50, ctPos, 1.09, 1.2, "in");

        // ================= 3) ASSEMBLY on the drop (17.5): pieces fly in from alternating sides, text gathers =================
        function enterP(n, t, off, dur, rot0, scl0, blur0) {
            var X = Ly[n];
            K(X.op, t, 0); K(X.op, t + 0.1, 100);
            K(X.pos, t, plus(X.restS, off), "out"); K(X.pos, t + dur, X.restS);
            K(X.scl, t, sc(X.RS * (scl0 || 1))); K(X.scl, t + dur, sc(X.RS));
            K(X.rot, t, rot0 || 0); K(X.rot, t + dur + 0.1, 0);
            K(X.blur, t, blur0 || 0); K(X.blur, t + dur * 0.8, 0);
        }
        enterP("12_logo", 17.50, [0, -260], 0.35, 0, 1.5, 20);
        gatherTrack(PC["pl_label"], Ly["13_label"].restS, 17.62, 0.018, 0.42, 2.0);
        gatherScatter(PC["pl_open"], 17.78, 0.045, 0.42, 0.7, 2.2);
        slideAlt(PC["pl_date"], 18.00, 0.045, 0.34, 150);
        enterP("04_rollon", 18.25, [-800, 0], 0.38, -25, 1, 0);
        enterP("05_gel", 18.45, [0, 1100], 0.42, 8, 1, 0);
        enterP("06_sunscreen", 18.65, [800, 0], 0.38, 25, 1, 0);
        riseWords(PC["pl_sub"], [3, 1, 2, 0], 20.15, 0.07, 0.32, 45);
        popWords(PC["pl_offer"], [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0], 20.33, 0.026, 0.30);
        var Cp = Ly["16_cta"];
        K(Cp.op, 20.60, 0); K(Cp.op, 20.72, 100);
        K(Cp.pos, 20.60, Cp.restS); K(Cp.rot, 20.60, 0); K(Cp.blur, 20.60, 0);
        K(Cp.scl, 20.60, sc(Cp.RS * 0.3)); K(Cp.scl, 20.85, sc(Cp.RS * 1.12)); K(Cp.scl, 21.05, sc(Cp.RS));
        riseWords(PC["pl_addr"], [4, 3, 2, 1, 0], 20.88, 0.07, 0.30, 30);
        var plTags = ["pl_label", "pl_open", "pl_date", "pl_sub", "pl_offer", "pl_addr"];
        for (var pt = 0; pt < plTags.length; pt++) trim(PC[plTags[pt]], 17.5, DUR);

        // ribbons wipe on again
        function ribbon(n, t0, dur) {
            var X = Ly[n], tv4 = tvOf[n], c = X.wipe;
            K(c, 0, 0); K(c, tv4 + 0.18, 0); K(c, tv4 + 0.2, 100); K(c, t0, 100); K(c, t0 + dur, 0);
            K(X.op, t0 - 0.02, 0); K(X.op, t0, 100);
            K(X.pos, t0 - 0.02, X.restS); K(X.scl, t0 - 0.02, sc(X.RS)); K(X.rot, t0 - 0.02, 0);
        }
        ribbon("02_ribbon_back", 19.10, 0.7);
        ribbon("07_ribbon_front", 19.50, 0.7);
        // placed petals pop back in
        var petals = ["08_petal1", "09_petal2", "10_petal3", "11_petal4"];
        for (var p = 0; p < petals.length; p++) {
            var Xp = Ly[petals[p]], tp = 19.80 + p * 0.1;
            K(Xp.op, tp, 0); K(Xp.op, tp + 0.15, 100);
            K(Xp.pos, tp, Xp.restS);
            K(Xp.scl, tp, [0, 0]); K(Xp.scl, tp + 0.35, sc(Xp.RS * 1.2)); K(Xp.scl, tp + 0.55, sc(Xp.RS));
            K(Xp.rot, tp, p % 2 ? 120 : -120); K(Xp.rot, tp + 0.55, 0);
            Xp.pos.expression = "var t=Math.max(0,time-" + (tp + 0.6) + "); value+[Math.sin(t*0.9+" + p + ")*14*Math.min(1,t), Math.cos(t*0.7+" + p + ")*12*Math.min(1,t)]";
        }
        // poster camera on the drop: starts close on the title and pulls back while the pieces land, punches;
        // then it keeps pushing in (8%) and turning slightly to the end, so the final poster is never still
        var titleF = [540, 430], FF = [540, 940];
        K(CP.scl, 17.50, sc(122)); K(CP.scl, 19.20, sc(100));
        K(CP.scl, 19.50, sc(100)); K(CP.scl, 19.58, sc(103)); K(CP.scl, 20.00, sc(100));
        K(CP.scl, 20.60, sc(100)); K(CP.scl, 20.68, sc(103)); K(CP.scl, 21.10, sc(100));
        K(CP.scl, 21.30, sc(100)); K(CP.scl, 24.50, sc(108), "in");
        K(CP.pos, 17.50, zoomPos(titleF, 1.22)); K(CP.pos, 19.20, C); K(CP.pos, 21.30, C); K(CP.pos, 24.50, zoomPos(FF, 1.08), "in");
        K(CP.rot, 0, 0); K(CP.rot, 21.30, 0); K(CP.rot, 24.50, -1.2, "in");

        // petals / background follow a softer version of the camera (parallax): Z = zoom bump, PX = pan
        var Z = [[0, 1], [0.45, 1.03], [1.50, 1.10], [2.00, 1], [6.30, 1], [6.50, 1.30, "in"], [6.85, 1], [12.30, 1], [12.50, 1.30, "in"], [12.85, 1],
            [15.30, 1], [15.50, 0.85, "in"], [15.80, 1], [17.30, 1], [17.50, 1.30, "in"], [19.20, 1], [21.30, 1], [24.50, 1.06, "in"]];
        var PX = [[0, 0], [3.98, 0], [4.12, -300, "in"], [5.20, 0]];
        function follow(R, zf, pf) {
            for (var a = 0; a < Z.length; a++) K(R.scl, Z[a][0], sc(100 * (1 + (Z[a][1] - 1) * zf)), Z[a][2]);
            for (var b = 0; b < PX.length; b++) K(R.pos, PX[b][0], [C[0] + PX[b][1] * pf, C[1]], PX[b][2]);
        }
        follow(PB, 0.5, 0.35); follow(PF, 1.4, 0.9); follow(BR, 0.25, 0.15);
        K(bg.property("Transform").property("Scale"), 0, [112, 112]);
        K(bg.property("Transform").property("Scale"), DUR, [104, 104]);

        // ---------- easing ----------
        for (var n4 in Ly) { ease(Ly[n4].pos); ease(Ly[n4].scl); ease(Ly[n4].rot); ease(Ly[n4].blur); }
        for (var tg2 in PC) for (var q3 = 0; q3 < PC[tg2].length; q3++) {
            var Xq = PC[tg2][q3]; ease(Xq.pos); ease(Xq.scl); ease(Xq.rot); ease(Xq.blur);
        }
        var rigs = [CP, CA, CB, DA, DB, PB, PF, BR];
        for (var r = 0; r < rigs.length; r++) { ease(rigs[r].pos); ease(rigs[r].scl); ease(rigs[r].rot); }
        for (var m = 0; m < marks.length; m++) {
            var mk1 = marks[m], ki = mk1.p.nearestKeyIndex(mk1.t);
            try {
                if (mk1.m === "in") mk1.p.setInterpolationTypeAtKey(ki, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.BEZIER);
                else if (mk1.m === "out") mk1.p.setInterpolationTypeAtKey(ki, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.LINEAR);
                else mk1.p.setInterpolationTypeAtKey(ki, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            } catch (eM) { L("mark failed at " + mk1.t + ": " + eM.toString()); }
        }

        // idle float for products after they land; they breathe a little on the final poster; CTA pulse at the end
        var idle = { "04_rollon": 19.00, "05_gel": 19.20, "06_sunscreen": 19.40, "rollon_s": 9.92, "gel_s": 10.92, "sunscreen_s": 11.95 };
        var ph = 0;
        for (var n5 in idle) {
            ph++;
            Ly[n5].pos.expression = "var t=Math.max(0,time-" + idle[n5] + "); value+[0, Math.sin(t*1.4+" + ph + ")*7*Math.min(1,t)]";
        }
        var breathe = ["04_rollon", "05_gel", "06_sunscreen"];
        for (var b2 = 0; b2 < breathe.length; b2++) {
            Ly[breathe[b2]].scl.expression = "var t=Math.max(0,time-21.3); var k=1+0.02*Math.sin(t*2.4+" + (b2 * 2) + ")*Math.min(1,t/0.6); [value[0]*k,value[1]*k]";
        }
        Cp.scl.expression = "var t=time-21.3; var k=t>0?1+0.035*Math.sin(t*5.5):1; [value[0]*k,value[1]*k]";

        // foreground petals on top of everything
        for (var fp = 0; fp < frontPetals.length; fp++) floater(frontPetals[fp], "float_front_" + (fp + 1), R_PFG);

        // ---------- audio: music + sfx (the mp4 gets the same mix, pre-mixed) ----------
        var af = app.project.items.addFolder("audio"), cache = {};
        var mf = new File(root.fsName + "/music/onerose_ladyvote_music.wav");
        if (mf.exists) {
            var mi = app.project.importFile(new ImportOptions(mf)); mi.parentFolder = af;
            var ml = comp.layers.add(mi); ml.startTime = 0; ml.moveToEnd();
        } else { L("missing music"); }
        var aud = new File(root.fsName + "/sfx/cues6.txt");
        if (aud.exists) {
            aud.open("r");
            while (!aud.eof) {
                var line = aud.readln(); if (!line) continue;
                var parts = line.split(" "), f = new File(root.fsName + "/sfx/" + parts[0]);
                if (!f.exists) { L("missing " + parts[0]); continue; }
                if (!cache[parts[0]]) { cache[parts[0]] = app.project.importFile(new ImportOptions(f)); cache[parts[0]].parentFolder = af; }
                var al = comp.layers.add(cache[parts[0]]); al.startTime = parseFloat(parts[1]); al.moveToEnd();
                var g = parts.length > 2 ? parseFloat(parts[2]) : 1, gdb = 20 * Math.log(0.5 * g / 0.9) / Math.LN10;
                al.property("Audio").property("Audio Levels").setValue([gdb, gdb]);
            }
            aud.close();
        } else { L("missing cues6.txt"); }

        var aep = new File(root.fsName + "/OneRose_LadyVote_v6.aep");
        app.project.save(aep);
        L("saved " + aep.fsName);
        app.endSuppressDialogs(false);
    } catch (err) {
        L("ERROR line " + err.line + ": " + err.toString());
    }
    log.close();
})();
