'use client';

import { useEffect } from 'react';
import { useVaivenStorage } from '@/hooks/storage/useVaivenStorage';
import { disableMetaPixel, enableMetaPixel } from '@/lib/metaPixel';

// Runs the Meta Pixel only while the visitor accepts advertising cookies.
const MetaPixel = () => {
  const data = useVaivenStorage();
  const isReady = Boolean(data);
  const isAllowed = data?.consent?.categories.advertising ?? false;

  useEffect(() => {
    if (!isReady) return;

    if (isAllowed) enableMetaPixel();
    else disableMetaPixel();
  }, [isReady, isAllowed]);

  return null;
};

export default MetaPixel;
