$d = "D:\one rose\LadyVote-Reel"
$ff = "$d\ffmpeg\ffmpeg-master-latest-win64-gpl\bin\ffmpeg.exe"
# audio is pre-mixed (music + sfx, -14.2 LUFS, peaks at -1.6 dBFS) in audio\, so this only joins it to the frames
$frames = @("-framerate", "30", "-start_number", "0", "-i", "$d\frames7\f_%04d.tif")
$enc = @("-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart")
& $ff -loglevel error -y @frames -i "$d\audio\audio_v6_music_sfx.wav" -map 0:v -map 1:a @enc "$d\OneRose-LadyVote-Opening-v6.mp4"
# second copy with sound effects only, for adding a trending sound inside Instagram
& $ff -loglevel error -y @frames -i "$d\audio\audio_v6_sfx_only.wav" -map 0:v -map 1:a @enc "$d\OneRose-LadyVote-Opening-v6-no-music.mp4"
& $ff -loglevel error -y -i "$d\OneRose-LadyVote-Opening-v6.mp4" -vf "select='not(mod(n\,15))',scale=120:213,tile=10x5" -frames:v 1 "$d\sheet10.png"
Get-Item "$d\OneRose-LadyVote-Opening-v6*.mp4" | Select-Object Name, Length
