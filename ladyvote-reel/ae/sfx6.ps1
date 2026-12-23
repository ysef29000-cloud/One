$d = "D:\one rose\LadyVote-Reel"
# v6 cues: the v5 camera-move sounds, plus a soft swish when each line's letters / words gather
# (a shimmer for the popping price words). Sound peaks: whoosh +0.35 s, swish +0.12 s, suck builds to its end (+0.85 s).
# columns: file, time (s), gain (mixed at 0.5 x gain under the music at 0.9)
$cues = @"
sfx_suck.wav 0.48 1.6
sfx_hit.wav 1.48 0.9
sfx_swish.wav 1.5 1.6
sfx_swish.wav 2.45 2.2
sfx_whoosh.wav 3.77 2.8
sfx_swish.wav 4.45 2.0
sfx_swish.wav 5.47 1.8
sfx_suck.wav 5.65 2.4
sfx_swish.wav 6.5 2.0
sfx_swish.wav 7.3 2.0
sfx_whoosh.wav 9.2 2.8
sfx_whoosh.wav 10.2 2.8
sfx_whoosh.wav 11.2 2.8
sfx_suck.wav 11.65 2.4
sfx_swish.wav 12.45 2.0
sfx_shimmer.wav 13.1 1.3
sfx_whoosh.wav 15.1 2.8
sfx_hit.wav 15.48 0.55
sfx_ding.wav 15.6 0.7
sfx_suck.wav 16.65 1.6
sfx_swish.wav 17.45 1.8
sfx_whoosh.wav 17.47 2.5
sfx_swish.wav 17.95 1.8
sfx_whoosh.wav 17.95 2.5
sfx_whoosh.wav 18.15 2.5
sfx_whoosh.wav 18.35 2.5
sfx_ribbon.wav 19.1 2.0
sfx_shimmer.wav 19.8 1.1
sfx_swish.wav 20.15 1.8
sfx_swish.wav 20.35 1.8
sfx_ding.wav 20.6 0.8
sfx_swish.wav 20.85 1.8
"@
Set-Content -Path "$d\sfx\cues6.txt" -Value $cues -Encoding ascii
Get-ChildItem "$d\sfx" | Select-Object Name, Length
