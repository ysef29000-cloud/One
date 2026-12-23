$d = "D:\one rose\LadyVote-Reel"
# v5 cues: every sound sits on a camera move (whip, slide, zoom-through, slam). The sfx files are the v4 ones in sfx\
# (sfx_suck.wav was made by sfx4.ps1). Sound peaks: whoosh +0.35 s, swish +0.12 s, suck builds to its end (+0.85 s).
# columns: file, time (s), gain (mixed at 0.5 x gain under the music at 0.9)
$cues = @"
sfx_suck.wav 0.48 1.6
sfx_hit.wav 1.48 0.9
sfx_swish.wav 1.5 1.6
sfx_whoosh.wav 3.77 2.8
sfx_swish.wav 5.45 1.8
sfx_suck.wav 5.65 2.4
sfx_whoosh.wav 9.2 2.8
sfx_whoosh.wav 10.2 2.8
sfx_whoosh.wav 11.2 2.8
sfx_suck.wav 11.65 2.4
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
"@
Set-Content -Path "$d\sfx\cues5.txt" -Value $cues -Encoding ascii
Get-ChildItem "$d\sfx" | Select-Object Name, Length
