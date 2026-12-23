$d = "D:\one rose\LadyVote-Reel"
$ff = "$d\ffmpeg\ffmpeg-master-latest-win64-gpl\bin\ffmpeg.exe"
$o = "-loglevel", "error", "-y"
# hook: noise that builds while the poster vanishes, cut off when the last piece is gone (0.48 -> 1.33)
& $ff @o -f lavfi -i "anoisesrc=color=pink:duration=0.85:amplitude=0.9" -af "highpass=f=400,lowpass=f=6000,afade=t=in:d=0.75:curve=exp,afade=t=out:st=0.75:d=0.1,volume=0.8" -ar 48000 "$d\sfx\sfx_suck.wav"
# no typing sounds any more: the music carries the typing
# columns: file, time (s), gain (mixed at 0.5 x gain under the music at 0.9; measured 3-6 dB under the music)
$cues = @"
sfx_suck.wav 0.48 1.6
sfx_hit.wav 1.48 0.9
sfx_swish.wav 2.45 1.8
sfx_swish.wav 3.95 1.8
sfx_swish.wav 5.45 1.8
sfx_swish.wav 6.45 1.8
sfx_whoosh.wav 9.4 2.8
sfx_whoosh.wav 10.4 2.8
sfx_whoosh.wav 11.4 2.8
sfx_swish.wav 12.45 1.8
sfx_ding.wav 15.55 0.8
sfx_whoosh.wav 17.45 2.8
sfx_swish.wav 17.7 1.8
sfx_swish.wav 18.05 1.8
sfx_whoosh.wav 18.3 2.5
sfx_whoosh.wav 18.5 2.5
sfx_whoosh.wav 18.7 2.5
sfx_ribbon.wav 19.1 2.0
sfx_shimmer.wav 19.8 1.1
sfx_swish.wav 20.2 1.8
sfx_swish.wav 20.4 1.8
sfx_ding.wav 20.6 0.8
"@
Set-Content -Path "$d\sfx\cues4.txt" -Value $cues -Encoding ascii
Get-ChildItem "$d\sfx" | Select-Object Name, Length
