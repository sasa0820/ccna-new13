import React, { useState } from 'react';
import { Image as ImageIcon, ZoomIn, X } from 'lucide-react';
import { useDiagramImages } from '../hooks/useDiagramImages';

interface DiagramViewerProps {
  diagramKey?: string | null;
  title?: string;
  compact?: boolean;
}

export const DiagramViewer: React.FC<DiagramViewerProps> = ({
  diagramKey,
  title = '問題図・ネットワーク構成図',
  compact = false,
}) => {
  const { images, loading } = useDiagramImages(diagramKey);
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);

  if (!diagramKey) return null;

  if (loading) {
    return (
      <div className="border border-sky-900/50 bg-slate-950/60 rounded-xl p-4 text-xs text-slate-400 animate-pulse">
        構成図・画像を読み込み中...
      </div>
    );
  }

  if (images.length === 0) return null;

  return (
    <>
      <div className="border border-sky-900/60 bg-slate-950/70 rounded-xl p-3 sm:p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-sky-400 flex items-center space-x-1.5">
            <ImageIcon className="w-4 h-4" />
            <span>【{title}】</span>
          </span>
          <span className="text-[11px] text-slate-400 flex items-center space-x-1">
            <ZoomIn className="w-3.5 h-3.5" />
            <span>画像クリックで拡大</span>
          </span>
        </div>

        <div className="space-y-3">
          {images.map((src, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setZoomSrc(src)}
              className="block w-full bg-white rounded-lg p-2 border border-slate-700 hover:border-cyan-400 transition cursor-zoom-in overflow-hidden"
              aria-label={`${title} ${idx + 1} を拡大表示`}
            >
              <img
                src={src}
                alt={`${title} ${idx + 1}`}
                className={`mx-auto object-contain w-full ${compact ? 'max-h-72' : 'max-h-[440px]'}`}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {zoomSrc && (
        <div
          onClick={() => setZoomSrc(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
          role="dialog"
          aria-modal="true"
          aria-label="図の拡大表示"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl max-h-[92vh] bg-white rounded-2xl p-3 shadow-2xl overflow-auto"
          >
            <button
              type="button"
              onClick={() => setZoomSrc(null)}
              aria-label="拡大表示を閉じる"
              className="sticky top-2 float-right z-10 p-2 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white shadow-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={zoomSrc}
              alt={title}
              className="max-w-full max-h-[85vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </>
  );
};
