'use client';

import React, { useMemo } from 'react';
import Viewer3D from './Viewer3D';

interface DigitalTwinViewerProps {
  slug?: string;
}

export default function DigitalTwinViewer({ slug = 'konark-sun-temple' }: DigitalTwinViewerProps) {
  const monumentId = useMemo(() => {
    if (slug.includes('nalanda')) return 'nalanda';
    if (slug.includes('taj')) return 'taj';
    if (slug.includes('hampi')) return 'hampi';
    return 'konark';
  }, [slug]);

  return <Viewer3D monumentId={monumentId} />;
}
