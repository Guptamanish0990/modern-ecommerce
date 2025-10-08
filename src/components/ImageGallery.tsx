'use client';

import { useState } from 'react';

export default function ImageGallery({ images }: { images: string[] }) {
  const [idx, setIdx] = useState(0);
  const main = images[idx] ?? images[0];
  return (
    <div className="space-y-3">
      {main && <img src={main} alt="" className="w-full h-96 object-cover rounded-2xl bg-gray-100" />}
      <div className="grid grid-cols-5 gap-2">
        {images.map((src, i) => (
          <button key={i} onClick={() => setIdx(i)} className={`relative aspect-square rounded-xl overflow-hidden ${i===idx?'ring-2 ring-gray-900':''}`}>
            <img src={src} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
