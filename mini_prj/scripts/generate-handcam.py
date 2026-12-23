"""Original procedural POV clip. Usage: py scripts/generate-handcam.py <ffmpeg>.
No third-party photographs, footage, or exercise assets are used.
"""
from pathlib import Path
import io
import math
import subprocess
import sys
from PIL import Image, ImageDraw

width, height, fps, seconds = 640, 360, 60, 6
output = Path(__file__).resolve().parents[1] / 'apps/web/public/media/handcam.webm'
output.parent.mkdir(parents=True, exist_ok=True)
process = subprocess.Popen([sys.argv[1], '-y', '-hide_banner', '-loglevel', 'error',
    '-f', 'image2pipe', '-c:v', 'mjpeg',
    '-framerate', str(fps), '-i', 'pipe:0', '-an', '-c:v', 'libvpx-vp9',
    '-b:v', '350k', '-pix_fmt', 'yuv420p', str(output)], stdin=subprocess.PIPE)
for frame in range(fps * seconds):
    t = frame / fps
    sway, bob = int(8 * math.sin(t * 4)), int(4 * math.sin(t * 8))
    image = Image.new('RGB', (width, height), '#cbe3e2')
    draw = ImageDraw.Draw(image)
    horizon = 140 + bob
    draw.rectangle((0, horizon, width, height), fill='#8eab7c')
    draw.polygon([(295+sway,horizon),(345+sway,horizon),(600+sway,height),(40+sway,height)], fill='#d4c4a0')
    for index in range(18):
        depth = ((index / 18 + t * .18) % 1) ** 2
        y = horizon + int((height-horizon) * depth)
        half = int(25 + 255 * depth)
        draw.line((320+sway-half,y,320+sway+half,y),fill='#a9936f',width=max(1,int(depth*3)))
    for side in (-1,1):
        for index in range(8):
            depth = ((index / 8 + t * .09) % 1) ** 1.5
            size = 5 + int(80 * depth)
            x = 320 + sway + side * (42+int(360*depth))
            y = horizon + int(170 * depth)
            draw.rectangle((x-3,y-size//2,x+3,y),fill='#675743')
            draw.ellipse((x-size//2,y-size*2,x+size//2,y-size//3),fill='#476f56')
    draw.rectangle((14,14,380,50),fill='#183c37')
    draw.text((25,26),'ORIGINAL SYNTHETIC HANDCAM POV | 60 FPS SOURCE',fill='white')
    encoded = io.BytesIO()
    image.save(encoded, format='JPEG', quality=85)
    process.stdin.write(encoded.getvalue())
process.stdin.close()
if process.wait() != 0:
    raise SystemExit('Encoder failed')
print(f'Original {fps*seconds}-frame / {fps} fps source written to {output.name}')
