import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import type { LanyardProps } from '../vendor/react-bits/Lanyard';

interface Props {
  name: string;
  role: string;
  location: string;
  portrait: string;
  mark: string;
}

interface BadgeScene {
  Lanyard: ComponentType<LanyardProps>;
  front: string;
  back: string;
}

const FACE_WIDTH = 512;
const FACE_HEIGHT = 720;

async function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

function makeFace() {
  const canvas = document.createElement('canvas');
  canvas.width = FACE_WIDTH;
  canvas.height = FACE_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No se pudo preparar la cara de la credencial');

  const background = ctx.createLinearGradient(0, 0, FACE_WIDTH, FACE_HEIGHT);
  background.addColorStop(0, '#1d4272');
  background.addColorStop(.52, '#112a4c');
  background.addColorStop(1, '#08182c');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, FACE_WIDTH, FACE_HEIGHT);
  ctx.strokeStyle = '#4b7da8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(14, 14, FACE_WIDTH - 28, FACE_HEIGHT - 28, 28);
  ctx.stroke();

  return { canvas, ctx };
}

function drawPortrait(ctx: CanvasRenderingContext2D, image: HTMLImageElement) {
  const x = 33;
  const y = 139;
  const width = 446;
  const height = 405;
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const imageWidth = image.naturalWidth * scale;
  const imageHeight = image.naturalHeight * scale;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 18);
  ctx.clip();
  ctx.drawImage(image, x + (width - imageWidth) / 2, y + (height - imageHeight) * .29, imageWidth, imageHeight);
  ctx.restore();
}

async function makeFaces({ portrait, mark, name, role, location }: Props) {
  const [photo, owl] = await Promise.all([loadImage(portrait), loadImage(mark)]);
  const front = makeFace();
  const back = makeFace();

  front.ctx.drawImage(owl, 410, 69, 64, 64);
  front.ctx.fillStyle = '#a7daff';
  front.ctx.font = '700 22px system-ui, sans-serif';
  front.ctx.fillText('INGENIERÍA EN SISTEMAS', 34, 111, 351);
  drawPortrait(front.ctx, photo);
  front.ctx.fillStyle = '#f1f7ff';
  front.ctx.font = '700 43px system-ui, sans-serif';
  front.ctx.fillText(name, 34, 606, 444);
  front.ctx.fillStyle = '#a7daff';
  front.ctx.font = '600 28px system-ui, sans-serif';
  front.ctx.fillText(role, 34, 652, 444);

  back.ctx.drawImage(owl, 132, 167, 248, 248);
  back.ctx.textAlign = 'center';
  back.ctx.fillStyle = '#f1f7ff';
  back.ctx.font = '700 43px system-ui, sans-serif';
  back.ctx.fillText(name, FACE_WIDTH / 2, 500, 446);
  back.ctx.fillStyle = '#a7daff';
  back.ctx.font = '600 28px system-ui, sans-serif';
  back.ctx.fillText(role, FACE_WIDTH / 2, 551, 446);
  back.ctx.fillStyle = '#d3e5fa';
  back.ctx.font = '500 25px system-ui, sans-serif';
  back.ctx.fillText(location, FACE_WIDTH / 2, 598, 446);

  return { front: front.canvas.toDataURL('image/webp', .94), back: back.canvas.toDataURL('image/webp', .94) };
}

export default function ProfileLanyard({ name, role, location, portrait, mark }: Props) {
  const [scene, setScene] = useState<BadgeScene | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let request = 0;

    function update() {
      const current = ++request;
      setReady(false);
      setScene(null);
      if (motion.matches || !('WebGL2RenderingContext' in window)) return;

      Promise.all([
        import('../vendor/react-bits/Lanyard'),
        makeFaces({ name, role, location, portrait, mark }),
      ]).then(([module, faces]) => {
        if (current === request) setScene({ Lanyard: module.default, ...faces });
      }).catch(() => {
        // The HTML portrait stays visible if the 3D preview cannot load.
      });
    }

    update();
    motion.addEventListener('change', update);
    return () => {
      ++request;
      motion.removeEventListener('change', update);
    };
  }, [name, role, location, portrait, mark]);

  return (
    <div className="badge-lanyard" data-lanyard-live={ready || undefined}>
      {scene && (
        <scene.Lanyard
          frontImage={scene.front}
          backImage={scene.back}
          cardColor="#183456"
          strapColor="#3973aa"
          finish="glossy"
          metal="silver"
          size={.62}
          strapLength={.34}
          strapWidth={.74}
          gravity={.92}
          damping={.55}
          elasticity={.42}
          breeze={0}
          intro={false}
          flipLabel="Girar la credencial"
          onReady={() => setReady(true)}
          onUnavailable={() => {
            setReady(false);
            setScene(null);
          }}
        />
      )}
      {ready && <p className="badge-lanyard-hint">Arrastra para balancear · Toca para girar</p>}
    </div>
  );
}
