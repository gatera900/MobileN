/**
 * DrawerUIContext — syncs BottomNav tabs with the drawer panel section.
 * HomeScreen calls openDrawerTo('history' | 'settings') before openDrawer().
 */
import React, { createContext, useContext, useState, useCallback } from 'react';

const DrawerUIContext = createContext(null);

export const DrawerUIProvider = ({ children }) => {
  const [drawerSection, setDrawerSection] = useState('history');

  const openDrawerTo = useCallback((section = 'history') => {
    setDrawerSection(section);
  }, []);

  return (
    <DrawerUIContext.Provider value={{ drawerSection, setDrawerSection, openDrawerTo }}>
      {children}
    </DrawerUIContext.Provider>
  );
};

export const useDrawerUI = () => {
  const ctx = useContext(DrawerUIContext);
  if (!ctx) throw new Error('useDrawerUI must be used within DrawerUIProvider');
  return ctx;
};
