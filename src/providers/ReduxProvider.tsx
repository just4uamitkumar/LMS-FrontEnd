'use client';

import React, { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from '@/lib/redux/store';
import { setupListeners } from '@reduxjs/toolkit/query';

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  // Create store once, before any render
  const [store] = useState(() => makeStore());

  // Setup listeners after mount (cleanup avoids memory leaks)
  useEffect(() => {
    const unsubscribe = setupListeners(store.dispatch);
    return unsubscribe;
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}