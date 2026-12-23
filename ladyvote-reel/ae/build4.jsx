// One Rose x LadyVote - Opening reel v4 (After Effects 2026, run with AfterFX.exe -s "$.evalFile(...)")
// 0.0-1.4  hook: full poster, then each element vanishes fast one by one
// 1.5-17.3 each element alone in the centre (text typed), then it leaves
// 17.5-    everything assembles one by one into the poster (poster kept inside safe margins)
// Rose petals float through the whole video.
(function () {
    var root = new Folder("D:/one rose/LadyVote-Reel");
    var log = new File(root.fsName + "/build4-log.txt");
    log.open("w");
    function L(s) { log.writeln(s); }

    try {
        app.beginSuppressDialogs();
        try { app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES); } catch (e0) {}
        app.newProject();
        var DUR = 24.5;
        var comp = app.project.items.addComp("OneRose_LadyVote_v4", 1080, 1920, 1, DUR, 30);
        comp.motionBlur = true; comp.shutterAngle = 180; comp.shutterPhase = -90;
        var C = [540, 960];

        // poster is scaled into a safe area (empty margins on every edge)
        // 0.78 about the design centre -> ~195 px empty at the sides, ~225 top, ~320 bottom (clear of the Reels caption)
        var SAFE = 0.78, DC = [546, 952.5], TC = [540, 910];
        function safe(p) { return [TC[0] + (p[0] - DC[0]) * SAFE, TC[1] + (p[1] - DC[1]) * SAFE]; }

        // hi-res crops (3x): bbox in 1080x1920 poster space
        var meta = {
            "01_opening": [106.33, 265.33, 984.33, 489.33], "03_date": [100.33, 479.33, 542.0, 611.33],
            "12_logo": [473.0, 72.0, 608.0, 176.0], "13_label": [295.0, 219.67, 776.67, 249.33],
            "14_subtitle": [214.33, 1546.33, 867.0, 1612.0], "15_offer": [98.0, 1617.67, 979.0, 1674.67],
            "16_cta": [241.0, 1678.0, 839.0, 1778.0], "17_address": [364.33, 1795.33, 715.0, 1832.67],
            "04_rollon": [118.33, 792.33, 424.67, 1372.67], "05_gel": [358.0, 538.33, 710.67, 1536.67],
            "06_sunscreen": [654.0, 696.0, 994.0, 1486.67]
        };
        // text lines used only in the centre shots (rendered at display size, 3x): centre
        var soloOnly = { "18_prod1": [540, 905], "19_prod2": [540, 1005], "15a_offer1": [540, 900], "15b_offer2": [540, 995] };
        // full-frame 1x layers: bbox of visible pixels
        var full = {
            "02_ribbon_back": [365, 404, 944, 1136], "07_ribbon_front": [294, 1129, 943, 1659],
            "08_petal1": [278, 602, 362, 694], "09_petal2": [844, 596, 930, 693],
            "10_petal3": [151, 1366, 259, 1441], "11_petal4": [859, 1326, 966, 1400]
        };
        var order = ["01_opening", "02_ribbon_back", "03_date", "04_rollon", "05_gel", "06_sunscreen",
            "07_ribbon_front", "08_petal1", "09_petal2", "10_petal3", "11_petal4", "12_logo", "13_label",
            "14_subtitle", "15_offer", "15a_offer1", "15b_offer2", "16_cta", "17_address", "18_prod1", "19_prod2"];

        var fold = app.project.items.addFolder("layers");
        function imp(path) { var it = app.project.importFile(new ImportOptions(new File(path))); it.parentFolder = fold; return it; }
        function K(prop, t, v) { prop.setValueAtTime(t, v); }
        function sc(x) { return [x, x]; }
        function plus(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
        function ease(prop) {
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
                    // straight paths between keys: no auto-bezier loops while an element holds still
                    try { prop.setSpatialAutoBezierAtKey(k, false); } catch (x3) {}
                    try { prop.setSpatialContinuousAtKey(k, false); } catch (x4) {}
                    try { prop.setSpatialTangentsAtKey(k, [0, 0, 0], [0, 0, 0]); } catch (x5) {
                        try { prop.setSpatialTangentsAtKey(k, [0, 0], [0, 0]); } catch (x6) {}
                    }
                }
            }
        }
        function addBlur(ly, val) {
            var fx = ly.property("Effects").addProperty("ADBE Gaussian Blur 2");
            // Repeat Edge Pixels off: the blur may spread past the PNG box instead of being clipped to it
            try { fx.property(3).setValue(0); } catch (e) {}
            if (val !== undefined) fx.property(1).setValue(val);
            return fx.property(1);
        }

        // ---------- background ----------
        var bg = comp.layers.add(imp(root.fsName + "/layers/00_background.jpg"));
        bg.name = "00_background"; bg.motionBlur = false;
        K(bg.property("Transform").property("Scale"), 0, [110, 110]);
        K(bg.property("Transform").property("Scale"), DUR, [100, 100]);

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
            // big out-of-focus petals half outside the frame edges, so they never sit on the text
            [pet1, 1060, 500, 220, 12, 70, 130, 30, 1.9, 20, 15], [pet2, 20, 1250, 210, 14, 65, 120, 30, 3.3, -18, -10]
        ];
        function floater(p, name) {
            var ly = comp.layers.add(p[0]); ly.name = name; ly.motionBlur = false;
            var tr = ly.property("Transform");
            tr.property("Position").expression = "var t=time; var H=2320; var y=((" + p[2] + "+" + p[6] + "*t)%H+H)%H-200;" +
                "var x=" + p[1] + "+" + p[7] + "*Math.sin(t*0.8+" + p[8] + ")+16*Math.sin(t*1.9+" + (p[8] * 2) + "); [x,y]";
            tr.property("Rotation").expression = p[10] + "+" + p[9] + "*time+14*Math.sin(time*1.1+" + p[8] + ")";
            tr.property("Scale").expression = "var k=0.55+0.45*Math.abs(Math.cos(time*0.9+" + p[8] + ")); [" + p[3] + "*k," + p[3] + "]";
            tr.property("Opacity").setValue(p[5]);
            if (p[4] > 0) addBlur(ly, p[4]);
            return ly;
        }
        for (var bp = 0; bp < backPetals.length; bp++) floater(backPetals[bp], "float_back_" + (bp + 1));

        // ---------- poster + solo layers ----------
        // typed text: name -> [rtl?, duration, lead after tIn, blink before?, blink after (s)]
        var typed = {
            "13_label": [false, 0.75, 0.30, true, 0.75],
            "01_opening": [false, 0.70, 0.30, true, 0.75],
            "03_date": [false, 0.50, 0.30, true, 0.75],
            "18_prod1": [true, 0.65, 0.30, true, 0],
            "19_prod2": [true, 0.85, 1.10, false, 0.75],
            "15a_offer1": [true, 0.80, 0.30, true, 0],
            "15b_offer2": [true, 0.65, 1.25, false, 0.75],
            "17_address": [true, 0.90, 0.10, false, 0.75]
        };
        var ribbonAng = { "02_ribbon_back": 180, "07_ribbon_front": 90 };
        var Ly = {};
        for (var i = 0; i < order.length; i++) {
            var n = order[i], ly, rest, R, it;
            if (meta[n] || soloOnly[n]) {
                it = imp(root.fsName + "/hi/" + n + ".png");
                ly = comp.layers.add(it);
                if (meta[n]) { var b = meta[n]; rest = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; } else { rest = soloOnly[n]; }
                R = 100 / 3;
                ly.property("Transform").property("Anchor Point").setValue([it.width / 2, it.height / 2]);
                Ly[n] = { layer: ly, rest: rest, R: R, w: it.width, h: it.height, poster: !!meta[n] };
            } else {
                ly = comp.layers.add(imp(root.fsName + "/layers/" + n + ".png"));
                var bb = full[n];
                rest = [(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2]; R = 100;
                ly.property("Transform").property("Anchor Point").setValue(rest);
                Ly[n] = { layer: ly, rest: rest, R: R, w: 1080, h: 1920, poster: true };
            }
            ly.name = n;
            var X0 = Ly[n];
            X0.restS = X0.poster ? safe(X0.rest) : X0.rest;
            X0.RS = X0.poster ? X0.R * SAFE : X0.R;
            ly.property("Transform").property("Position").setValue(X0.restS);
            ly.property("Transform").property("Scale").setValue([X0.RS, X0.RS]);
            ly.motionBlur = true;
            // every effect goes on now, before any property object is kept:
            // After Effects invalidates a layer's property objects when an effect is added to it later
            var fxs = ly.property("Effects");
            var bfx = fxs.addProperty("ADBE Gaussian Blur 2");
            try { bfx.property(3).setValue(0); } catch (eR) {}
            if (ribbonAng[n] !== undefined) {
                var rw = fxs.addProperty("ADBE Linear Wipe");
                rw.property(2).setValue(ribbonAng[n]); rw.property(3).setValue(120);
            }
            if (typed[n]) {
                var sl0 = fxs.addProperty("ADBE Slider Control");
                sl0.name = "type";
                var tw = fxs.addProperty("ADBE Linear Wipe");
                tw.property(2).setValue(typed[n][0] ? 90 : 270); tw.property(3).setValue(0);
            }
        }

        // property objects, taken once all effects exist
        var blurProp = {}, keys = {}, wipeProp = {}, typeProp = {};
        for (var nn in Ly) {
            var lyr = Ly[nn].layer, trn = lyr.property("Transform"), fxn = lyr.property("Effects");
            keys[nn] = { pos: trn.property("Position"), scl: trn.property("Scale"), rot: trn.property("Rotation"), op: trn.property("Opacity") };
            blurProp[nn] = fxn.property("ADBE Gaussian Blur 2").property(1);
            if (ribbonAng[nn] !== undefined || typed[nn]) wipeProp[nn] = fxn.property("ADBE Linear Wipe").property(1);
            if (typed[nn]) typeProp[nn] = fxn.property("ADBE Slider Control").property(1);
        }
        var used = {};
        function P(n) {
            if (!used[n]) { used[n] = true; K(blurProp[n], 0, 0); }
            return keys[n];
        }

        // ---------- 1) hook: full poster, then vanish one by one ----------
        var vanishOrder = ["17_address", "16_cta", "15_offer", "14_subtitle", "11_petal4", "10_petal3", "09_petal2", "08_petal1",
            "07_ribbon_front", "06_sunscreen", "05_gel", "04_rollon", "02_ribbon_back", "03_date", "01_opening", "13_label", "12_logo"];
        var tvOf = {};
        for (var v = 0; v < vanishOrder.length; v++) {
            var nv = vanishOrder[v], Xv = Ly[nv], kv = P(nv), tv = 0.45 + 0.045 * v;
            tvOf[nv] = tv;
            K(kv.op, 0, 100); K(kv.op, tv, 100); K(kv.op, tv + 0.16, 0);
            K(kv.pos, 0, Xv.restS); K(kv.pos, tv, Xv.restS); K(kv.pos, tv + 0.16, plus(Xv.restS, [0, -24]));
            K(kv.scl, 0, sc(Xv.RS)); K(kv.scl, tv, sc(Xv.RS)); K(kv.scl, tv + 0.16, sc(Xv.RS * 0.6));
            K(kv.rot, tv, 0); K(kv.rot, tv + 0.16, (v % 2) ? 8 : -8);
            K(blurProp[nv], tv, 0); K(blurProp[nv], tv + 0.16, 22);
        }
        for (var so in soloOnly) { K(P(so).op, 0, 0); }

        // ---------- 2) centre shots ----------
        // [name, tIn, tOut, scale multiplier, entrance offset, entrance rotation, centre]
        var solo = [
            // text kept to ~760 px wide: 160 px empty on each side (clear of the Instagram buttons)
            ["12_logo", 1.50, 2.50, 3.4, [0, 0], -20],
            ["13_label", 2.50, 4.00, 1.55, [0, 0], 0],
            ["01_opening", 4.00, 5.50, 0.86, [0, 0], 0],
            ["03_date", 5.50, 6.50, 1.7, [0, 0], 0],
            ["18_prod1", 6.50, 9.50, 0.94, [0, 0], 0],
            ["19_prod2", 6.50, 9.50, 0.94, [0, 0], 0],
            ["04_rollon", 9.50, 10.50, 1.6, [0, 500], -18],
            ["05_gel", 10.50, 11.50, 1.1, [0, 600], 12],
            ["06_sunscreen", 11.50, 12.50, 1.3, [0, 500], 18],
            ["15a_offer1", 12.50, 15.50, 0.92, [0, 0], 0],
            ["15b_offer2", 12.50, 15.50, 0.92, [0, 0], 0],
            ["16_cta", 15.50, 17.30, 1.25, [0, 0], 0]
        ];
        var typeStart = {};
        for (var s = 0; s < solo.length; s++) {
            var o = solo[s], n2 = o[0], X = Ly[n2], k = P(n2), S = X.R * o[3], t0 = o[1], t1 = o[2];
            var Cc = soloOnly[n2] ? soloOnly[n2] : C;
            var isTyped = !!typed[n2];
            // text never grows past the safe margins, not even while it leaves; products/logo zoom through
            var isText = isTyped || n2 === "16_cta";
            var push = isText ? 1.03 : 1.05, out = isText ? 1.1 : 1.35;
            K(k.pos, t0, plus(Cc, o[4])); K(k.pos, t0 + 0.45, Cc); K(k.pos, t1, Cc);
            K(k.scl, t0, sc(isTyped ? S : S * 0.55)); K(k.scl, t0 + 0.45, sc(S)); K(k.scl, t1, sc(S * push)); K(k.scl, t1 + 0.3, sc(S * out));
            K(k.op, t0, 0); K(k.op, t0 + 0.15, 100); K(k.op, t1, 100); K(k.op, t1 + 0.3, 0);
            K(k.rot, t0, o[5]); K(k.rot, t0 + 0.5, 0);
            K(blurProp[n2], t0, isTyped ? 0 : 25); K(blurProp[n2], t0 + 0.35, 0); K(blurProp[n2], t1, 0); K(blurProp[n2], t1 + 0.3, 40);
            if (isTyped) typeStart[n2] = t0 + typed[n2][2];
        }

        // ---------- 3) assemble into the poster ----------
        var asm = [
            ["12_logo", 17.50, [0, -80], 0], ["13_label", 17.70, [0, -60], 0], ["01_opening", 17.90, [0, -120], 0],
            ["03_date", 18.10, [-90, 0], 0], ["04_rollon", 18.35, [-760, 0], -25], ["05_gel", 18.55, [0, 1100], 8],
            ["06_sunscreen", 18.75, [760, 0], 25],
            ["14_subtitle", 20.20, [0, 70], 0], ["15_offer", 20.40, [0, 70], 0], ["16_cta", 20.60, [0, 0], 0],
            ["17_address", 20.85, [0, 0], 0]
        ];
        for (var a = 0; a < asm.length; a++) {
            var o2 = asm[a], n3 = o2[0], X3 = Ly[n3], k3 = P(n3), tA = o2[1];
            var popIn = (n3 === "16_cta" || n3 === "12_logo");
            var typedHere = (n3 === "17_address");
            K(k3.pos, tA, plus(X3.restS, o2[2])); K(k3.pos, tA + 0.55, X3.restS);
            K(k3.scl, tA, sc(X3.RS * (popIn ? 0.3 : (typedHere ? 1 : 0.9))));
            if (popIn) K(k3.scl, tA + 0.35, sc(X3.RS * 1.1));
            K(k3.scl, tA + 0.55, sc(X3.RS));
            K(k3.op, tA, 0); K(k3.op, tA + 0.18, 100);
            K(k3.rot, tA, o2[3]); K(k3.rot, tA + 0.6, 0);
            K(blurProp[n3], tA, typedHere ? 0 : 18); K(blurProp[n3], tA + 0.4, 0);
            if (typedHere) typeStart[n3] = tA + typed[n3][2];
        }

        // ribbons: back in on the hook, wipe on again in the assembly
        function ribbon(n, t0, dur) {
            var X4 = Ly[n], k4 = P(n), tv4 = tvOf[n], c = wipeProp[n];
            K(c, 0, 0); K(c, tv4 + 0.16, 0); K(c, tv4 + 0.2, 100); K(c, t0, 100); K(c, t0 + dur, 0);
            K(k4.op, t0 - 0.02, 0); K(k4.op, t0, 100);
            K(k4.pos, t0 - 0.02, X4.restS);
            K(k4.scl, t0 - 0.02, sc(X4.RS)); K(k4.rot, t0 - 0.02, 0);
            K(blurProp[n], t0 - 0.02, 0);
        }
        ribbon("02_ribbon_back", 19.10, 0.7);
        ribbon("07_ribbon_front", 19.50, 0.7);
        // placed petals: pop back in
        var petals = ["08_petal1", "09_petal2", "10_petal3", "11_petal4"];
        for (var p = 0; p < petals.length; p++) {
            var Xp = Ly[petals[p]], kp = P(petals[p]), tp = 19.80 + p * 0.1;
            K(kp.op, tp, 0); K(kp.op, tp + 0.15, 100);
            K(kp.pos, tp, Xp.restS);
            K(kp.scl, tp, [0, 0]); K(kp.scl, tp + 0.35, sc(Xp.RS * 1.2)); K(kp.scl, tp + 0.55, sc(Xp.RS));
            K(kp.rot, tp, p % 2 ? 120 : -120); K(kp.rot, tp + 0.55, 0);
            K(blurProp[petals[p]], tp - 0.02, 0);
            kp.pos.expression = "var t=Math.max(0,time-" + (tp + 0.6) + "); value+[Math.sin(t*0.9+" + p + ")*14*Math.min(1,t), Math.cos(t*0.7+" + p + ")*12*Math.min(1,t)]";
        }
        for (var n4 in used) { ease(keys[n4].pos); ease(keys[n4].scl); ease(keys[n4].rot); ease(blurProp[n4]); }

        // idle float for products after they land, CTA pulse at the end
        var idle = { "04_rollon": 19.00, "05_gel": 19.20, "06_sunscreen": 19.40 };
        var ph = 0;
        for (var n5 in idle) {
            ph++;
            Ly[n5].layer.property("Transform").property("Position").expression =
                "var t=Math.max(0,time-" + idle[n5] + "); value+[0, Math.sin(t*1.4+" + ph + ")*7*Math.min(1,t)]";
        }
        Ly["16_cta"].layer.property("Transform").property("Scale").expression =
            "var t=time-21.3; var k=t>0?1+0.035*Math.sin(t*5.5):1; [value[0]*k,value[1]*k]";

        // ---------- typewriter: wipe stepped at letter gaps (English/number words appear whole) + cursor ----------
        var CUTS = {
            "13_label": { x0: 0.0125, x1: 0.9875, cuts: [0.0637, 0.1149, 0.1661, 0.218, 0.2692, 0.3204, 0.3716, 0.4228, 0.474, 0.526, 0.5626, 0.6138, 0.6713, 0.7294, 0.782, 0.8339, 0.8851, 0.9363] },
            "01_opening": { x0: 0.0068, x1: 0.9928, cuts: [0.1845, 0.336, 0.4632, 0.6211, 0.7084, 0.8538] },
            "03_date": { x0: 0.0136, x1: 0.9857, cuts: [0.1834, 0.2362, 0.4302, 0.5691, 0.6672, 0.8151] },
            "17_address": { x0: 0.0181, x1: 0.9829, cuts: [0.9487, 0.904, 0.8973, 0.8536, 0.8222, 0.7928, 0.7595, 0.7272, 0.692, 0.6616, 0.6283, 0.596, 0.5646, 0.5323, 0.5, 0.4629, 0.4354, 0.4011, 0.3698, 0.3536, 0.308, 0.2605, 0.2424, 0.211, 0.1806, 0.1568, 0.1131, 0.0951, 0.0513] },
            "18_prod1": { x0: 0.0074, x1: 0.9926, cuts: [0.948, 0.9076, 0.8626, 0.8177, 0.7653, 0.7186, 0.7079, 0.6481, 0.6374, 0.5899] },
            "19_prod2": { x0: 0.0112, x1: 0.9894, cuts: [0.9445, 0.8867, 0.8165, 0.7681, 0.6873, 0.6218, 0.6077, 0.5381, 0.4737, 0.3422, 0.2802, 0.2183, 0.177, 0.1422, 0.0732] },
            "15a_offer1": { x0: 0.0129, x1: 0.9878, cuts: [0.922, 0.899, 0.8447, 0.8169, 0.7329, 0.6766, 0.5749, 0.5247, 0.4732, 0.4197, 0.3722, 0.3139, 0.2271, 0.162, 0.1031] },
            "15b_offer2": { x0: 0.0077, x1: 0.9927, cuts: [0.6669, 0.6174, 0.4982, 0.3728, 0.3241, 0.2828, 0.2341, 0.1148, 0.0751, 0.0357] }
        };
        for (var tn in typed) {
            var T = typed[tn], X6 = Ly[tn], t6 = typeStart[tn], D = T[1];
            var sv = typeProp[tn];
            if (tvOf[tn] !== undefined) {
                // poster text is fully visible during the hook, then hidden until it is typed
                K(sv, 0, 100); K(sv, tvOf[tn] + 0.16, 100); K(sv, tvOf[tn] + 0.2, 0);
            } else {
                K(sv, 0, 0);
            }
            K(sv, t6, 0); K(sv, t6 + D, 100);
            for (var kk = 1; kk <= sv.numKeys; kk++) { sv.setInterpolationTypeAtKey(kk, KeyframeInterpolationType.LINEAR); }
            var CU = CUTS[tn], cArr = "[" + CU.cuts.join(",") + "]";
            var stepJs = "var c=" + cArr + "; var N=c.length+1; var i=Math.ceil(s/100*N-1e-4);";
            wipeProp[tn].expression = "var s=effect('type')(1); " + stepJs +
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
            ct.property("Scale").expression = "thisComp.layer('" + tn + "').transform.scale";
            ct.property("Rotation").expression = "thisComp.layer('" + tn + "').transform.rotation";
            ct.property("Opacity").expression =
                "var L=thisComp.layer('" + tn + "'); var t0=" + t6 + ", t1=" + (t6 + D) + "; var o=0;" +
                "if(time>=t0-0.04&&time<=t1){o=100;}" +
                "else if(time>t1&&time<t1+" + T[4] + "){o=(Math.floor((time-t1)*4)%2==0)?0:100;}" +
                (T[3] ? "else if(time>=t0-0.6&&time<t0-0.04){o=(Math.floor((t0-time)*4)%2==0)?100:0;}" : "") +
                "o*L.transform.opacity/100;";
        }

        // foreground petals on top of everything
        for (var fp = 0; fp < frontPetals.length; fp++) floater(frontPetals[fp], "float_front_" + (fp + 1));

        // ---------- audio: music + sfx (also mixed into the mp4 with ffmpeg) ----------
        var af = app.project.items.addFolder("audio"), cache = {};
        var mf = new File(root.fsName + "/music/onerose_ladyvote_music.wav");
        if (mf.exists) {
            var mi = app.project.importFile(new ImportOptions(mf)); mi.parentFolder = af;
            var ml = comp.layers.add(mi); ml.startTime = 0; ml.moveToEnd();
        } else { L("missing music"); }
        var aud = new File(root.fsName + "/sfx/cues4.txt");
        if (aud.exists) {
            aud.open("r");
            while (!aud.eof) {
                var line = aud.readln(); if (!line) continue;
                var parts = line.split(" "), f = new File(root.fsName + "/sfx/" + parts[0]);
                if (!f.exists) { L("missing " + parts[0]); continue; }
                if (!cache[parts[0]]) { cache[parts[0]] = app.project.importFile(new ImportOptions(f)); cache[parts[0]].parentFolder = af; }
                var al = comp.layers.add(cache[parts[0]]); al.startTime = parseFloat(parts[1]); al.moveToEnd();
                // same balance as the final mix: sfx at 0.5 x gain against the music at 0.9
                var g = parts.length > 2 ? parseFloat(parts[2]) : 1, gdb = 20 * Math.log(0.5 * g / 0.9) / Math.LN10;
                al.property("Audio").property("Audio Levels").setValue([gdb, gdb]);
            }
            aud.close();
        } else { L("missing cues4.txt"); }

        var aep = new File(root.fsName + "/OneRose_LadyVote_v4.aep");
        app.project.save(aep);
        L("saved " + aep.fsName);
        app.endSuppressDialogs(false);
    } catch (err) {
        L("ERROR line " + err.line + ": " + err.toString());
    }
    log.close();
})();
