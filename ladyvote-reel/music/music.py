# Original music bed for the One Rose x LadyVote reel. 120 BPM, F major.
# Timeline: hook 0-1.5 s, groove from 1.5 s (bar = 2 s), build 15.5-17.5, drop 17.5-23.5, final chord 23.5.
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 48000
DUR = 24.5
N = int(SR * DUR)
rng = np.random.default_rng(7)
mix = {k: np.zeros((2, N), np.float32) for k in ['kick', 'drums', 'bass', 'pad', 'ep', 'pluck', 'bell', 'fx']}
send = np.zeros((2, N), np.float32)   # reverb send

def mtof(m): return 440.0 * 2 ** ((m - 69) / 12.0)
def tt(d): return np.arange(int(d * SR)) / SR
def bp(x, lo, hi, order=2): return sosfilt(butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def hp(x, f, order=2): return sosfilt(butter(order, f, 'highpass', fs=SR, output='sos'), x)
def lp(x, f, order=2): return sosfilt(butter(order, f, 'lowpass', fs=SR, output='sos'), x)

def add(bus, start, sig, gain=1.0, pan=0.0, rev=0.0):
    i0 = int(start * SR)
    if i0 >= N: return
    s = (sig[:, : N - i0] if sig.ndim == 2 else sig[: N - i0]) * gain
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    if s.ndim == 1:
        mix[bus][0, i0:i0 + len(s)] += s * l * 1.414; mix[bus][1, i0:i0 + len(s)] += s * r * 1.414
        if rev: send[0, i0:i0 + len(s)] += s * l * rev; send[1, i0:i0 + len(s)] += s * r * rev
    else:
        mix[bus][:, i0:i0 + s.shape[1]] += s
        if rev: send[:, i0:i0 + s.shape[1]] += s * rev

def env_adsr(n, a, d, s, r, total):
    t = np.arange(n) / SR
    e = np.ones(n)
    e = np.where(t < a, t / max(a, 1e-4), e)
    dd = (t >= a) & (t < a + d)
    e = np.where(dd, 1 - (1 - s) * (t - a) / max(d, 1e-4), e)
    e = np.where(t >= a + d, s, e)
    rel = t >= total
    e = np.where(rel, s * np.exp(-(t - total) / max(r, 1e-4) * 3), e)
    return e

# ---------------- instruments ----------------
def kick(vel=1.0):
    t = tt(0.5)
    f = 52 + 140 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-t * 6.5) + 0.3 * np.sin(2 * np.pi * 175 * t) * np.exp(-t * 38)
    body = np.tanh(1.6 * body) / np.tanh(1.6)
    click = hp(rng.standard_normal(len(t)), 2500) * np.exp(-t * 320) * 0.25
    return (body + click) * vel

def clap(vel=1.0):
    t = tt(0.45)
    e = np.zeros_like(t)
    for ti in (0.0, 0.010, 0.021):
        e += np.where(t >= ti, np.exp(-(t - ti) * 190), 0)
    e += np.where(t >= 0.03, 0.55 * np.exp(-(t - 0.03) * 16), 0)
    return bp(rng.standard_normal(len(t)), 850, 3200) * e * vel

def hat(vel=1.0, open_=False):
    t = tt(0.4 if open_ else 0.09)
    e = np.exp(-t * (9 if open_ else 55))
    return hp(rng.standard_normal(len(t)), 7500, 4) * e * vel

def shaker(vel=1.0):
    t = tt(0.07)
    e = np.minimum(1, t / 0.006) * np.exp(-t * 60)
    return bp(rng.standard_normal(len(t)), 4500, 11000) * e * vel

def bass(m, dur, vel=1.0):
    f = mtof(m); t = tt(dur + 0.08)
    s = np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * 2 * f * t) + 0.25 * np.sin(2 * np.pi * 3 * f * t) + 0.1 * np.sin(2 * np.pi * 4 * f * t)
    e = env_adsr(len(t), 0.006, 0.12, 0.75, 0.05, dur)
    return np.tanh(1.3 * s * e) / np.tanh(1.3) * vel

def saw(f, t, nh=14):
    s = np.zeros_like(t)
    for k in range(1, nh + 1):
        if k * f > SR / 2 - 1000: break
        s += np.sin(2 * np.pi * k * f * t + k * 0.37) / k
    return s

def pad(notes, dur, vel=1.0, att=0.35, rel=0.8):
    t = tt(dur + rel)
    L = np.zeros_like(t); R = np.zeros_like(t)
    for m in notes:
        f = mtof(m)
        L += saw(f * 2 ** (-7 / 1200), t) + 0.6 * saw(f * 2 ** (4 / 1200), t)
        R += saw(f * 2 ** (7 / 1200), t) + 0.6 * saw(f * 2 ** (-4 / 1200), t)
    e = env_adsr(len(t), att, 0.3, 0.85, rel, dur)
    L = lp(L, 2200) * e; R = lp(R, 2200) * e
    return np.vstack([L, R]) * vel / (len(notes) * 1.6)

def ep(notes, dur, vel=1.0):
    t = tt(dur + 0.6)
    out = np.zeros_like(t)
    for m in notes:
        f = mtof(m)
        idx = 1.6 * np.exp(-t * 4) + 0.15
        s = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * t))
        s += 0.06 * np.sin(2 * np.pi * 14 * f * t) * np.exp(-t * 30) if 14 * f < SR / 2 else 0
        out += s
    e = env_adsr(len(t), 0.004, 0.6, 0.45, 0.35, dur) * np.exp(-t * 0.6)
    trem = 0.5 + 0.5 * np.sin(2 * np.pi * 4.2 * t)
    sig = out * e * vel / len(notes)
    return np.vstack([sig * (0.75 + 0.25 * trem), sig * (0.75 + 0.25 * (1 - trem))])

def pluck(m, vel=1.0, dur=1.2):
    f = mtof(m); t = tt(dur)
    s = np.zeros_like(t)
    for k in range(1, 9):
        if k * f > SR / 2 - 1000: break
        s += (1 / k ** 1.15) * np.sin(2 * np.pi * k * f * t + rng.uniform(0, 6.28)) * np.exp(-t * (3.2 + 1.9 * k))
    s += lp(rng.standard_normal(len(t)), 5000) * np.exp(-t * 180) * 0.15
    return s * np.minimum(1, t / 0.002) * vel

def bell(m, vel=1.0, dur=2.2):
    f = mtof(m); t = tt(dur)
    idx = 2.2 * np.exp(-t * 5)
    s = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * 3.5 * t)) * np.exp(-t * 2.0)
    s += 0.25 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3.5)
    return s * np.minimum(1, t / 0.003) * vel

def noise_sweep(d, f0, f1, rising=True):
    n = int(d * SR); out = np.zeros(n); blk = 1024
    x = rng.standard_normal(n + blk)
    for i in range(0, n, blk):
        frac = i / n
        fc = f0 * (f1 / f0) ** frac
        seg = bp(x[i:i + blk * 2], fc * 0.7, min(fc * 1.4, SR / 2 - 100))[blk // 2: blk // 2 + blk]
        out[i:i + blk] = seg[: len(out[i:i + blk])]
    return out

def crash(vel=1.0, d=2.5):
    t = tt(d)
    return np.vstack([hp(rng.standard_normal(len(t)), 4000) * np.exp(-t * 2.2),
                      hp(rng.standard_normal(len(t)), 4000) * np.exp(-t * 2.2)]) * vel

# ---------------- arrangement ----------------
BEAT = 0.5; BAR0 = 1.5
def bt(bar, beat): return BAR0 + bar * 2.0 + beat * BEAT

CH = {  # chord tones (mid), bass root, arp tones
    'F': ([53, 57, 60, 64], 41, [65, 69, 72, 76]),
    'Dm': ([50, 53, 57, 60], 38, [62, 65, 69, 72]),
    'Bb': ([46, 50, 53, 57], 34, [58, 62, 65, 69]),
    'C': ([48, 52, 55, 57, 62], 36, [60, 64, 67, 69]),
}
prog = ['F', 'Dm', 'Bb', 'C', 'F', 'Dm', 'Bb', 'C', 'F', 'Dm', 'Bb']
kicks = []

# hook: stab at 0, reverse cymbal into the first bar
add('ep', 0.0, ep([53, 57, 60, 64, 67], 0.9, 1.0), 0.5, rev=0.4)
add('pad', 0.0, pad([53, 57, 60, 64, 67], 0.7, 1.0, att=0.01, rel=0.6), 0.55, rev=0.3)
add('bell', 0.0, bell(77, 1.0), 0.18, pan=0.2, rev=0.5)
add('kick', 0.0, kick(1.0), 0.95); kicks.append(0.0)
add('fx', 0.0, crash(1.0, 2.0), 0.16, rev=0.3)
add('bass', 0.0, bass(41, 0.6), 0.5)
t = tt(1.05)
rc = hp(rng.standard_normal(len(t)), 5000) * np.exp(-(1.05 - t) * 4.5)
add('fx', 1.5 - 1.05, rc, 0.22, rev=0.2)
sw = noise_sweep(1.05, 400, 6000)
add('fx', 1.5 - 1.05, sw * (tt(1.05) / 1.05) ** 2, 0.18, rev=0.2)

for bar, ch in enumerate(prog):
    tones, root, arp = CH[ch]
    t0 = bt(bar, 0)
    build = (bar == 7); drop = bar >= 8; aprime = 4 <= bar <= 6
    # drums
    if build:
        for b in (0, 1):
            add('kick', bt(bar, b), kick(0.9), 0.9); kicks.append(bt(bar, b))
        for i in range(8):
            add('drums', bt(bar, i * 0.25), clap(0.35 + 0.05 * i), 0.38, rev=0.25)
        for i in range(8):
            add('drums', bt(bar, 2 + i * 0.25), clap(0.55 + 0.06 * i), 0.38, rev=0.25)
        r = noise_sweep(2.0, 300, 9000)
        add('fx', t0, r * (tt(2.0) / 2.0) ** 2.2, 0.3, rev=0.3)
        tr = tt(2.0); f = 220 * (1760 / 220) ** (tr / 2.0)
        add('fx', t0, np.sin(2 * np.pi * np.cumsum(f) / SR) * (tr / 2.0) ** 2 * 0.5, 0.14, rev=0.3)
    else:
        kpat = [0, 1, 2, 3] if drop else [0, 1.5, 2]
        if bar in (3, 10): kpat = kpat + [3.5]
        for b in kpat:
            add('kick', bt(bar, b), kick(1.0 if b in (0, 2) else 0.8), 0.95); kicks.append(bt(bar, b))
        for b in (1, 3):
            add('drums', bt(bar, b), clap(1.0), 0.42, rev=0.22)
        step = 0.25 if drop else 0.5
        nb = int(4 / step)
        for i in range(nb):
            b = i * step
            if not drop and b % 1 == 0: continue
            acc = 1.0 if (b % 1 == 0.5) else 0.6
            add('drums', bt(bar, b), hat(acc), 0.12, pan=0.25)
        if drop:
            for b in (0.5, 1.5, 2.5, 3.5):
                add('drums', bt(bar, b), hat(0.7, open_=True), 0.06, pan=-0.2, rev=0.1)
        if aprime or drop:
            for i in range(16):
                add('drums', bt(bar, i * 0.25 + (0.04 if i % 2 else 0)), shaker(0.8 if i % 2 else 0.5), 0.07, pan=-0.35)
    # bass
    if build:
        add('bass', t0, bass(root, 1.0), 0.45)
    else:
        bpat = [(0, 0.7, 0), (1.5, 0.35, 0), (2, 0.7, 0), (3.5, 0.35, 12)] if not drop else \
               [(0, 0.45, 0), (0.75, 0.2, 0), (1.5, 0.35, 12), (2, 0.45, 0), (2.75, 0.2, 0), (3.5, 0.35, 12)]
        for b, d, o in bpat:
            add('bass', bt(bar, b), bass(root + o, d * 2 * BEAT), 0.45)
    # pad
    add('pad', t0, pad(tones, 2.0, 1.0, att=0.25 if not build else 1.2), 0.35 if not drop else 0.42, rev=0.25)
    # electric piano comping
    if not build:
        for b, d in ([(0, 1.2), (2.5, 1.2)] if not drop else [(0, 0.6), (0.75, 0.5), (1.5, 0.6), (2.5, 0.6), (3.25, 0.5)]):
            add('ep', bt(bar, b), ep([m + 12 for m in tones], d * BEAT * 2), 0.32, rev=0.25)
    # plucked arpeggio
    if aprime or drop:
        pat = [0, 1, 2, 3, 2, 1, 2, 3]
        for i, k in enumerate(pat):
            add('pluck', bt(bar, i * 0.5), pluck(arp[k] + 12, 0.9 if i % 2 == 0 else 0.7), 0.22, pan=(-0.45 if i % 2 else 0.45), rev=0.35)
    # bell melody
    mel = {'F': [(0, 81, 1.0), (1.5, 79, 0.5), (2, 77, 1.0), (3, 72, 1.0)],
           'Dm': [(0, 74, 1.0), (1.5, 77, 0.5), (2, 81, 1.5)],
           'Bb': [(0, 79, 1.0), (1, 77, 0.5), (1.5, 74, 0.5), (2, 77, 2.0)]}
    if (aprime or drop) and ch in mel:
        for b, m, d in mel[ch]:
            add('bell', bt(bar, b), bell(m, 1.0), 0.16, pan=0.15, rev=0.5)
            if drop: add('bell', bt(bar, b), bell(m - 12, 0.6), 0.09, pan=-0.15, rev=0.4)

# drop impact
t = tt(1.6)
f = 62 * np.exp(-t * 1.4) + 36
boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.6)
add('fx', 17.5, boom, 0.55)
add('fx', 17.5, crash(1.0, 2.5), 0.2, rev=0.3)
add('fx', 17.5, lp(rng.standard_normal(len(t)), 900) * np.exp(-t * 9), 0.25)

# final chord at 23.5
add('kick', 23.5, kick(1.0), 0.9); kicks.append(23.5)
add('pad', 23.5, pad([53, 57, 60, 64, 67], 0.9, 1.0, att=0.02, rel=0.5), 0.45, rev=0.35)
add('ep', 23.5, ep([65, 69, 72, 76, 79], 0.9), 0.4, rev=0.4)
add('bell', 23.5, bell(81, 1.0), 0.2, rev=0.6)
add('fx', 23.5, crash(1.0, 1.0), 0.14, rev=0.3)
add('bass', 23.5, bass(41, 0.8), 0.45)

# ---------------- sidechain + reverb + master ----------------
def bandshare(x):
    sp = np.abs(np.fft.rfft(x[0])) ** 2; fr = np.fft.rfftfreq(x.shape[1], 1 / SR); tot = sp.sum() + 1e-12
    return ' '.join('%4.0f%%' % (100 * sp[(fr >= lo) & (fr < hi)].sum() / tot) for lo, hi in ((20, 80), (80, 250), (250, 1000), (1000, 4000), (4000, 24000)))
for k in mix:
    print('bus %-6s RMS %6.1f dB   bands(20-80,80-250,250-1k,1-4k,4k+): %s' % (k, 20 * np.log10(np.sqrt(np.mean(mix[k] ** 2)) + 1e-9), bandshare(mix[k])))

tn = np.arange(N) / SR
kicks = sorted(kicks)
# rebuild duck properly: each kick restarts the envelope
duck = np.ones(N, np.float32)
for j, k in enumerate(kicks):
    i0 = int(k * SR); i1 = int(kicks[j + 1] * SR) if j + 1 < len(kicks) else N
    seg = tn[i0:i1] - k
    duck[i0:i1] = 1 - 0.55 * np.exp(-seg * 9)
for bus, amt in (('pad', 1.0), ('bass', 0.6), ('ep', 0.6), ('pluck', 0.35)):
    mix[bus] *= (1 - amt) + amt * duck

ir_t = np.arange(int(2.4 * SR)) / SR
irL = rng.standard_normal(len(ir_t)) * np.exp(-ir_t / 0.38); irR = rng.standard_normal(len(ir_t)) * np.exp(-ir_t / 0.38)
irL = lp(irL, 5500); irR = lp(irR, 5500)
pre = int(0.022 * SR)
irL = np.concatenate([np.zeros(pre), irL]); irR = np.concatenate([np.zeros(pre), irR])
irL /= np.sqrt((irL ** 2).sum()); irR /= np.sqrt((irR ** 2).sum())
wet = np.vstack([fftconvolve(hp(send[0], 250), irL)[:N], fftconvolve(hp(send[1], 250), irR)[:N]]) * 0.55 * 1.6

target = {'kick': -13.0, 'bass': -14.5, 'pad': -20.0, 'ep': -20.0, 'pluck': -20.5, 'bell': -21.5, 'drums': -23.5, 'fx': -24.0}
gains = {k: 10 ** ((target[k] - 20 * np.log10(np.sqrt(np.mean(mix[k] ** 2)) + 1e-9)) / 20) for k in target}
send *= 1.0
print('bus gains', {k: round(float(v), 2) for k, v in gains.items()})
out = sum(mix[k] * g for k, g in gains.items()) + wet
out = np.vstack([hp(out[0], 28), hp(out[1], 28)])
# gentle glue: slow RMS compressor
rms = np.sqrt(lp(np.mean(out ** 2, 0), 8) + 1e-9)
thr = 0.25
gain = np.where(rms > thr, (thr / rms) ** 0.35, 1.0)
out *= gain
out /= np.max(np.abs(out)) / 0.95
out = np.tanh(1.15 * out) / np.tanh(1.15)
# end fade
fade = np.ones(N); fs = int(24.0 * SR); fade[fs:] = np.linspace(1, 0, N - fs) ** 1.5
out *= fade
out /= np.max(np.abs(out)) / 0.891  # -1 dBFS
wavfile.write('music/onerose_ladyvote_music.wav', SR, (out.T * 32767).astype(np.int16))

# report
def db(x): return 20 * np.log10(x + 1e-9)
print('peak dBFS %.2f' % db(np.max(np.abs(out))))
for a, b, name in ((0, 1.5, 'hook'), (1.5, 9.5, 'A'), (9.5, 15.5, "A'"), (15.5, 17.5, 'build'), (17.5, 23.5, 'drop'), (23.5, 24.5, 'end')):
    seg = out[:, int(a * SR):int(b * SR)]
    print('%-6s RMS %.1f dBFS' % (name, db(np.sqrt(np.mean(seg ** 2)))))
spec = np.abs(np.fft.rfft(out[0])) ** 2; fr = np.fft.rfftfreq(N, 1 / SR)
tot = spec.sum()
for lo, hi in ((20, 80), (80, 250), (250, 1000), (1000, 4000), (4000, 10000), (10000, 24000)):
    print('band %5d-%5d Hz: %5.1f %%' % (lo, hi, 100 * spec[(fr >= lo) & (fr < hi)].sum() / tot))
