import { useEffect, useState } from 'react';

type DiagramBundle = Record<string, string[]>;

let cachedBundle: DiagramBundle | null = null;
let inflightPromise: Promise<DiagramBundle> | null = null;

function loadDiagramBundle(): Promise<DiagramBundle> {
  if (cachedBundle) {
    return Promise.resolve(cachedBundle);
  }
  if (!inflightPromise) {
    inflightPromise = fetch('/diagrams_bundle.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<DiagramBundle>;
      })
      .then((data) => {
        cachedBundle = data;
        return data;
      })
      .catch((err) => {
        console.error('Failed to load diagram bundle:', err);
        inflightPromise = null;
        return {};
      });
  }
  return inflightPromise;
}

export function useDiagramImages(diagramKey?: string | null): {
  images: string[];
  loading: boolean;
} {
  const [images, setImages] = useState<string[]>(() =>
    diagramKey && cachedBundle ? cachedBundle[diagramKey] || [] : []
  );
  const [loading, setLoading] = useState<boolean>(
    Boolean(diagramKey && !cachedBundle)
  );

  useEffect(() => {
    if (!diagramKey) {
      setImages([]);
      setLoading(false);
      return;
    }

    if (cachedBundle) {
      setImages(cachedBundle[diagramKey] || []);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    loadDiagramBundle().then((bundle) => {
      if (!active) return;
      setImages(bundle[diagramKey] || []);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [diagramKey]);

  return { images, loading };
}
