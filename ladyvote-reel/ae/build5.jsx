// One Rose x LadyVote - Opening reel v5 (After Effects 2026, run with AfterFX.exe -s "$.evalFile(...)")
// Same order as v4, but:
//  - nothing sits dead centre: each shot has its own layout (left/right, upper/lower third)
//  - every shot moves differently, and consecutive shots answer each other from opposite sides
//  - camera punches on every landing, zoom-through / zoom-out / whip transitions between shots
// Shots alternate between two cameras (CAM_A / CAM_B) so one can zoom out of a shot while the
// other zooms into the next. The poster (hook + final assembly) has its own camera (CAM_P).
(function () {
    var root = new Folder("D:/one rose/LadyVote-Reel");
    var log = new File(root.fsName + "/build5-log.txt");
    log.open("w");
    function L(s) { log.writeln(s); }

    try {
        app.beginSuppressDialogs();
        try { app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES); } catch (e0) {}
        app.newProject();
        var DUR = 24.5, C = [540, 960];
        var comp = app.project.items.addComp("OneRose_LadyVote_v5", 1080, 1920, 1, DUR, 30);
        comp.motionBlur = true; comp.shutterAngle = 180; comp.shutterPhase = -90;

        // poster kept inside safe margins (as v4)
        var SAFE = 0.78, DC = [546, 952.5], TC = [540, 910];
        function safe(p) { return [TC[0] + (p[0] - DC[0]) * SAFE, TC[1] + (p[1] - DC[1]) * SAFE]; }
        // text in the centre shots stays between these x limits (room for the slow camera pushes)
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
        // centre-shot copies: [layer, source image, camera]
        var soloDefs = [
            ["rollon_s", "04_rollon", "B"], ["gel_s", "05_gel", "B"], ["sunscreen_s", "06_sunscreen", "B"],
            ["logo_s", "12_logo", "A"], ["label_s", "13_label", "A"],
            ["opening_s", "01_opening", "B"], ["date_s", "03_date", "B"],
            ["prod1_s", "18_prod1", "A"], ["prod2_s", "19_prod2", "A"],
            ["offer1_s", "15a_offer1", "A"], ["offer2_s", "15b_offer2", "A"],
            ["cta_s", "16_cta", "B"]
        ];
        // typed text: [rtl?, duration, blink before?, blink after (s)], start time, letter-gap cuts source
        // (the first line of the products and offer shots arrives whole with the camera zoom; the second line types)
        var typed = {
            "label_s": [false, 0.75, true, 0.75], "prod2_s": [true, 0.85, true, 0.75],
            "offer2_s": [true, 0.65, true, 0.75], "17_address": [true, 0.90, false, 0.75]
        };
        var typeAt = { "label_s": 2.80, "prod2_s": 7.05, "offer2_s": 13.05, "17_address": 20.95 };
        var ribbonAng = { "02_ribbon_back": 180, "07_ribbon_front": 90 };

        var fold = app.project.items.addFolder("layers"), items = {};
        function imp(path) {
            if (items[path]) return items[path];
            var it = app.project.importFile(new ImportOptions(new File(path))); it.parentFolder = fold;
            items[path] = it; return it;
        }
        var marks = [];
        // mode 'out': fast start (this key's outgoing side linear); 'in': fast arrival (this key's incoming side linear)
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
        var R_CAMP = rig("CAM_P"), R_CAMA = rig("CAM_A"), R_CAMB = rig("CAM_B");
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

        // ---------- content layers: every effect is added before any property object is kept ----------
        var Ly = {};
        function mk(name, src, parent, poster) {
            var it, ly, rest, R, w, h;
            if (meta[src] || !full[src]) {
                it = imp(root.fsName + "/hi/" + src + ".png"); ly = comp.layers.add(it);
                R = 100 / 3; w = it.width; h = it.height;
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
            if (typed[name]) {
                var s0 = fxs.addProperty("ADBE Slider Control"); s0.name = "type";
                var tw = fxs.addProperty("ADBE Linear Wipe");
                tw.property(2).setValue(typed[name][0] ? 90 : 270); tw.property(3).setValue(0);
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
        for (var j = 0; j < soloDefs.length; j++) mk(soloDefs[j][0], soloDefs[j][1], camOf[soloDefs[j][2]], false);

        for (var nn in Ly) {
            var X1 = Ly[nn], trn = X1.layer.property("Transform"), fxn = X1.layer.property("Effects");
            X1.pos = trn.property("Position"); X1.scl = trn.property("Scale"); X1.rot = trn.property("Rotation"); X1.op = trn.property("Opacity");
            X1.blur = fxn.property("ADBE Gaussian Blur 2").property(1);
            if (ribbonAng[nn] !== undefined || typed[nn]) X1.wipe = fxn.property("ADBE Linear Wipe").property(1);
            if (typed[nn]) X1.type = fxn.property("ADBE Slider Control").property(1);
            K(X1.blur, 0, 0);
        }
        function cam(r) { var t = r.property("Transform"); return { pos: t.property("Position"), scl: t.property("Scale"), rot: t.property("Rotation") }; }
        var CP = cam(R_CAMP), CA = cam(R_CAMA), CB = cam(R_CAMB), PB = cam(R_PBG), PF = cam(R_PFG), BR = cam(R_BG);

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
        // poster camera: slow push while the pieces fly out; the logo is left alone and becomes the first shot
        var HOOKS = 1.10;
        K(CP.scl, 0, sc(100)); K(CP.scl, 0.45, sc(103)); K(CP.scl, 1.50, sc(100 * HOOKS));
        K(CP.pos, 0, C); K(CP.pos, 1.50, C);
        var PL = Ly["12_logo"];
        K(PL.op, 0, 100); K(PL.op, 1.49, 100); K(PL.op, 1.50, 0);
        K(PL.pos, 0, PL.restS); K(PL.scl, 0, sc(PL.RS)); K(PL.rot, 0, 0);
        var logoHand = [C[0] + (PL.restS[0] - C[0]) * HOOKS, C[1] + (PL.restS[1] - C[1]) * HOOKS];

        // ================= 2) CENTRE SHOTS (each on its own camera) =================
        function opWin(X, tIn, tOut, fadeIn, fadeOut) {
            K(X.op, 0, 0); if (tIn > 0.02) K(X.op, tIn - 0.01, 0);
            K(X.op, tIn + (fadeIn || 0.01), 100); K(X.op, tOut - (fadeOut || 0.08), 100); K(X.op, tOut, 0);
        }
        function w1(X, S) { return X.w / 3 * S; }

        // --- S1 logo (1.5-2.5): the poster logo flies at the camera to the upper right and lands on the beat (2.0), CAM_A ---
        var Lg = Ly["logo_s"], SLg = 2.9, logoB = [XR - w1(Lg, SLg) / 2, 700];
        opWin(Lg, 1.50, 4.14, 0.01, 0.02);
        K(Lg.pos, 1.50, logoHand, "out"); K(Lg.pos, 2.00, logoB);
        K(Lg.scl, 1.50, sc(PL.RS * HOOKS), "out"); K(Lg.scl, 2.00, sc(Lg.R * SLg));
        // --- S2 label (2.2-4.1): cursor blinks, then it types on the lower left: a diagonal pair with the logo ---
        var Lb = Ly["label_s"], SLb = 1.35, lbPos = [XL + w1(Lb, SLb) / 2, 1010];
        opWin(Lb, 2.15, 4.14, 0.01, 0.02);
        K(Lb.pos, 2.15, lbPos); K(Lb.scl, 2.15, sc(Lb.R * SLb));
        // CAM_A: punch on the landing, slow push, then a whip pan: everything leaves to the left
        var WHIP = 1150;
        K(CA.scl, 1.50, sc(100)); K(CA.scl, 2.00, sc(100)); K(CA.scl, 2.08, sc(105)); K(CA.scl, 2.45, sc(100)); K(CA.scl, 3.98, sc(103)); K(CA.scl, 4.14, sc(103));
        K(CA.pos, 1.50, C); K(CA.pos, 3.98, C); K(CA.pos, 4.12, [C[0] - WHIP, C[1]], "in");
        K(CA.rot, 0, 0); K(CA.rot, 9.60, 0);

        // --- S3 Opening (4.1-5.5): the whip pan continues, it arrives from the right; left-aligned, upper middle, CAM_B ---
        var Op = Ly["opening_s"], SOp = 0.80, opPos = [XL + w1(Op, SOp) / 2, 760];
        opWin(Op, 4.12, 6.50, 0.01, 0.08);
        K(Op.pos, 4.12, opPos); K(Op.scl, 4.12, sc(Op.R * SOp * 1.06)); K(Op.scl, 4.50, sc(Op.R * SOp));
        K(Op.blur, 6.30, 0); K(Op.blur, 6.50, 30);
        // --- S4 date (5.5-6.5): answers from the other side: slides in from the left, right-aligned below ---
        var Dt = Ly["date_s"], SDt = 1.25, dtPos = [XR - w1(Dt, SDt) / 2, 1000];
        opWin(Dt, 5.50, 6.50, 0.01, 0.08);
        K(Dt.pos, 5.50, plus(dtPos, [-1300, 0]), "out"); K(Dt.pos, 5.78, dtPos);
        K(Dt.scl, 5.50, sc(Dt.R * SDt));
        K(Dt.blur, 6.30, 0); K(Dt.blur, 6.50, 30);
        // CAM_B: whip-in from the right, punch on each landing, then zoom through the date
        K(CB.pos, 4.12, [C[0] + WHIP, C[1]], "out"); K(CB.pos, 4.34, C); K(CB.pos, 6.30, C); K(CB.pos, 6.50, zoomPos(dtPos, 2.8), "in");
        K(CB.scl, 4.12, sc(100)); K(CB.scl, 4.34, sc(100)); K(CB.scl, 4.42, sc(106)); K(CB.scl, 4.90, sc(100));
        K(CB.scl, 5.78, sc(100)); K(CB.scl, 5.86, sc(105)); K(CB.scl, 6.25, sc(100)); K(CB.scl, 6.30, sc(100)); K(CB.scl, 6.50, sc(280), "in");

        // --- S5 products/day lines (6.5-9.5): typed, a right-aligned block low in the frame, CAM_A ---
        var P1 = Ly["prod1_s"], P2 = Ly["prod2_s"], SP = 0.90;
        var p1Pos = [XR - w1(P1, SP) / 2, 1150], p2Pos = [XR - w1(P2, SP) / 2, 1245];
        opWin(P1, 6.50, 9.55, 0.08, 0.10); opWin(P2, 6.50, 9.55, 0.01, 0.10);
        K(P1.blur, 6.50, 20); K(P1.blur, 6.80, 0);
        K(P1.pos, 6.50, p1Pos); K(P1.pos, 9.35, p1Pos); K(P1.pos, 9.55, plus(p1Pos, [1300, 0]), "in");
        K(P2.pos, 6.50, p2Pos); K(P2.pos, 9.35, p2Pos); K(P2.pos, 9.55, plus(p2Pos, [-1300, 0]), "in");
        K(P1.scl, 6.50, sc(P1.R * SP)); K(P2.scl, 6.50, sc(P2.R * SP));
        // CAM_A: comes in from small after the zoom-through, slow push
        K(CA.scl, 6.50, sc(60), "out"); K(CA.scl, 6.85, sc(100)); K(CA.scl, 9.35, sc(103)); K(CA.scl, 9.55, sc(103));
        K(CA.pos, 6.50, C); K(CA.pos, 9.35, C);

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
        K(CB.scl, 9.50, sc(100)); K(CB.scl, 9.80, sc(100)); K(CB.scl, 9.88, sc(105)); K(CB.scl, 10.30, sc(100));
        K(CB.scl, 10.80, sc(100)); K(CB.scl, 10.88, sc(105)); K(CB.scl, 11.30, sc(100));
        K(CB.scl, 11.82, sc(100)); K(CB.scl, 11.90, sc(106)); K(CB.scl, 12.25, sc(100)); K(CB.scl, 12.30, sc(100)); K(CB.scl, 12.50, sc(260), "in");

        // --- S7 offer (12.5-15.5): typed, a left-aligned block high in the frame (answers S5), spins in, CAM_A ---
        var O1 = Ly["offer1_s"], O2 = Ly["offer2_s"], SO1 = 1.05, SO2 = 0.90;
        var o1Pos = [XL + w1(O1, SO1) / 2, 700], o2Pos = [XL + w1(O2, SO2) / 2, 795];
        opWin(O1, 12.50, 15.50, 0.08, 0.10); opWin(O2, 12.50, 15.50, 0.01, 0.10);
        K(O1.blur, 12.50, 20); K(O1.blur, 12.85, 0);
        K(O1.pos, 12.50, o1Pos); K(O2.pos, 12.50, o2Pos);
        K(O1.scl, 12.50, sc(O1.R * SO1)); K(O2.scl, 12.50, sc(O2.R * SO2));
        K(O1.blur, 15.30, 0); K(O1.blur, 15.50, 25); K(O2.blur, 15.30, 0); K(O2.blur, 15.50, 25);
        K(CA.scl, 12.50, sc(70), "out"); K(CA.scl, 12.90, sc(100)); K(CA.scl, 15.30, sc(103)); K(CA.scl, 15.50, sc(50), "in");
        K(CA.rot, 12.50, -8, "out"); K(CA.rot, 12.95, 0);
        K(CA.pos, 12.50, C); K(CA.pos, 15.50, C);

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

        // ================= 3) ASSEMBLY on the drop (17.5): pieces fly in from alternating sides =================
        function enterP(n, t, off, dur, rot0, scl0, blur0) {
            var X = Ly[n];
            K(X.op, t, 0); K(X.op, t + 0.1, 100);
            K(X.pos, t, plus(X.restS, off), "out"); K(X.pos, t + dur, X.restS);
            K(X.scl, t, sc(X.RS * (scl0 || 1))); K(X.scl, t + dur, sc(X.RS));
            K(X.rot, t, rot0 || 0); K(X.rot, t + dur + 0.1, 0);
            K(X.blur, t, blur0 || 0); K(X.blur, t + dur * 0.8, 0);
        }
        enterP("12_logo", 17.50, [0, -260], 0.35, 0, 1.5, 20);
        enterP("13_label", 17.65, [320, 0], 0.30, 0, 1, 10);
        enterP("01_opening", 17.80, [-950, 0], 0.32, 0, 1, 0);
        enterP("03_date", 18.00, [700, 0], 0.30, 0, 1, 0);
        enterP("04_rollon", 18.25, [-800, 0], 0.38, -25, 1, 0);
        enterP("05_gel", 18.45, [0, 1100], 0.42, 8, 1, 0);
        enterP("06_sunscreen", 18.65, [800, 0], 0.38, 25, 1, 0);
        enterP("14_subtitle", 20.20, [-260, 0], 0.30, 0, 1, 8);
        enterP("15_offer", 20.40, [260, 0], 0.30, 0, 1, 8);
        var Cp = Ly["16_cta"];
        K(Cp.op, 20.60, 0); K(Cp.op, 20.72, 100);
        K(Cp.pos, 20.60, Cp.restS); K(Cp.rot, 20.60, 0); K(Cp.blur, 20.60, 0);
        K(Cp.scl, 20.60, sc(Cp.RS * 0.3)); K(Cp.scl, 20.85, sc(Cp.RS * 1.12)); K(Cp.scl, 21.05, sc(Cp.RS));
        var Ad = Ly["17_address"];
        K(Ad.op, 20.84, 0); K(Ad.op, 20.85, 100); K(Ad.pos, 20.85, Ad.restS); K(Ad.scl, 20.85, sc(Ad.RS)); K(Ad.rot, 20.85, 0);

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
        // poster camera on the drop: starts close on the title and pulls back while the pieces land, punches, slow push
        var titleF = [540, 430];
        K(CP.scl, 17.50, sc(122)); K(CP.scl, 19.20, sc(100));
        K(CP.scl, 19.50, sc(100)); K(CP.scl, 19.58, sc(103)); K(CP.scl, 20.00, sc(100));
        K(CP.scl, 20.60, sc(100)); K(CP.scl, 20.68, sc(103)); K(CP.scl, 21.10, sc(100));
        K(CP.scl, 21.30, sc(100)); K(CP.scl, 24.50, sc(103.5));
        K(CP.pos, 17.50, zoomPos(titleF, 1.22)); K(CP.pos, 19.20, C);

        // petals / background follow a softer version of the camera (parallax): Z = zoom bump, PX = pan
        var Z = [[0, 1], [0.45, 1.03], [1.50, 1.10], [2.00, 1], [6.30, 1], [6.50, 1.30, "in"], [6.85, 1], [12.30, 1], [12.50, 1.30, "in"], [12.85, 1],
            [15.30, 1], [15.50, 0.85, "in"], [15.80, 1], [17.30, 1], [17.50, 1.30, "in"], [19.20, 1], [21.30, 1], [24.50, 1.03]];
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
        var rigs = [CP, CA, CB, PB, PF, BR];
        for (var r = 0; r < rigs.length; r++) { ease(rigs[r].pos); ease(rigs[r].scl); ease(rigs[r].rot); }
        for (var m = 0; m < marks.length; m++) {
            var mk1 = marks[m], ki = mk1.p.nearestKeyIndex(mk1.t);
            try {
                if (mk1.m === "in") mk1.p.setInterpolationTypeAtKey(ki, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.BEZIER);
                else mk1.p.setInterpolationTypeAtKey(ki, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.LINEAR);
            } catch (eM) {}
        }

        // idle float for products after they land; CTA pulse at the end
        var idle = { "04_rollon": 19.00, "05_gel": 19.20, "06_sunscreen": 19.40, "rollon_s": 9.92, "gel_s": 10.92, "sunscreen_s": 11.95 };
        var ph = 0;
        for (var n5 in idle) {
            ph++;
            Ly[n5].pos.expression = "var t=Math.max(0,time-" + idle[n5] + "); value+[0, Math.sin(t*1.4+" + ph + ")*7*Math.min(1,t)]";
        }
        Cp.scl.expression = "var t=time-21.3; var k=t>0?1+0.035*Math.sin(t*5.5):1; [value[0]*k,value[1]*k]";

        // ---------- typewriter: wipe stepped at letter gaps (English/number words appear whole) + cursor ----------
        var CUTS = {
            "13_label": { x0: 0.0125, x1: 0.9875, cuts: [0.0637, 0.1149, 0.1661, 0.218, 0.2692, 0.3204, 0.3716, 0.4228, 0.474, 0.526, 0.5626, 0.6138, 0.6713, 0.7294, 0.782, 0.8339, 0.8851, 0.9363] },
            "17_address": { x0: 0.0181, x1: 0.9829, cuts: [0.9487, 0.904, 0.8973, 0.8536, 0.8222, 0.7928, 0.7595, 0.7272, 0.692, 0.6616, 0.6283, 0.596, 0.5646, 0.5323, 0.5, 0.4629, 0.4354, 0.4011, 0.3698, 0.3536, 0.308, 0.2605, 0.2424, 0.211, 0.1806, 0.1568, 0.1131, 0.0951, 0.0513] },
            "18_prod1": { x0: 0.0074, x1: 0.9926, cuts: [0.948, 0.9076, 0.8626, 0.8177, 0.7653, 0.7186, 0.7079, 0.6481, 0.6374, 0.5899] },
            "19_prod2": { x0: 0.0112, x1: 0.9894, cuts: [0.9445, 0.8867, 0.8165, 0.7681, 0.6873, 0.6218, 0.6077, 0.5381, 0.4737, 0.3422, 0.2802, 0.2183, 0.177, 0.1422, 0.0732] },
            "15a_offer1": { x0: 0.0129, x1: 0.9878, cuts: [0.922, 0.899, 0.8447, 0.8169, 0.7329, 0.6766, 0.5749, 0.5247, 0.4732, 0.4197, 0.3722, 0.3139, 0.2271, 0.162, 0.1031] },
            "15b_offer2": { x0: 0.0077, x1: 0.9927, cuts: [0.6669, 0.6174, 0.4982, 0.3728, 0.3241, 0.2828, 0.2341, 0.1148, 0.0751, 0.0357] }
        };
        for (var tn in typed) {
            var T = typed[tn], X6 = Ly[tn], t6 = typeAt[tn], D = T[1], sv = X6.type;
            if (tvOf[tn] !== undefined) { K(sv, 0, 100); K(sv, tvOf[tn] + 0.18, 100); K(sv, tvOf[tn] + 0.2, 0); }
            else { K(sv, 0, 0); }
            K(sv, t6, 0); K(sv, t6 + D, 100);
            for (var kk = 1; kk <= sv.numKeys; kk++) { sv.setInterpolationTypeAtKey(kk, KeyframeInterpolationType.LINEAR); }
            var CU = CUTS[X6.src], cArr = "[" + CU.cuts.join(",") + "]";
            var stepJs = "var c=" + cArr + "; var N=c.length+1; var i=Math.ceil(s/100*N-1e-4);";
            X6.wipe.expression = "var s=effect('type')(1); " + stepJs +
                (T[0] ? "i<=0?100:(i>=N?0:c[i-1]*100)" : "i<=0?100:(i>=N?0:(1-c[i-1])*100)");
            var ch = X6.h - 36, cw = Math.max(9, Math.round(ch * 0.07));
            var cur = comp.layers.addSolid([0.722, 0.196, 0.31], "cursor_" + tn, cw, ch, 1);
            cur.motionBlur = false;
            var ct = cur.property("Transform");
            ct.property("Position").expression =
                "var L=thisComp.layer('" + tn + "'); var s=L.effect('type')(1); " + stepJs +
                "var w=" + X6.w + ", h=" + X6.h + "; var x0=" + CU.x0 + ", x1=" + CU.x1 + ";" +
                (T[0] ? "var f=i<=0?x1:(i>=N?x0:c[i-1]); var x=f*w-10;" : "var f=i<=0?x0:(i>=N?x1:c[i-1]); var x=f*w+10;") +
                "L.toComp([x,h/2]);";
            ct.property("Scale").expression = "var L=thisComp.layer('" + tn + "'); var s=L.transform.scale; " +
                "var k=L.hasParent?L.parent.transform.scale[0]/100:1; [s[0]*k,s[1]*k]";
            ct.property("Rotation").expression = "var L=thisComp.layer('" + tn + "'); L.transform.rotation+(L.hasParent?L.parent.transform.rotation:0)";
            ct.property("Opacity").expression =
                "var L=thisComp.layer('" + tn + "'); var t0=" + t6 + ", t1=" + (t6 + D) + "; var o=0;" +
                "if(time>=t0-0.04&&time<=t1){o=100;}" +
                "else if(time>t1&&time<t1+" + T[3] + "){o=(Math.floor((time-t1)*4)%2==0)?0:100;}" +
                (T[2] ? "else if(time>=t0-0.6&&time<t0-0.04){o=(Math.floor((t0-time)*4)%2==0)?100:0;}" : "") +
                "o*L.transform.opacity/100;";
        }

        // foreground petals on top of everything
        for (var fp = 0; fp < frontPetals.length; fp++) floater(frontPetals[fp], "float_front_" + (fp + 1), R_PFG);

        // ---------- audio: music + sfx (the mp4 gets the same mix, pre-mixed) ----------
        var af = app.project.items.addFolder("audio"), cache = {};
        var mf = new File(root.fsName + "/music/onerose_ladyvote_music.wav");
        if (mf.exists) {
            var mi = app.project.importFile(new ImportOptions(mf)); mi.parentFolder = af;
            var ml = comp.layers.add(mi); ml.startTime = 0; ml.moveToEnd();
        } else { L("missing music"); }
        var aud = new File(root.fsName + "/sfx/cues5.txt");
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
        } else { L("missing cues5.txt"); }

        var aep = new File(root.fsName + "/OneRose_LadyVote_v5.aep");
        app.project.save(aep);
        L("saved " + aep.fsName);
        app.endSuppressDialogs(false);
    } catch (err) {
        L("ERROR line " + err.line + ": " + err.toString());
    }
    log.close();
})();
