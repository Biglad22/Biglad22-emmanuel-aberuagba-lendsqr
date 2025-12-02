import React, { createContext, useContext, useEffect, useState } from "react";
import PageLoaderUI from "../components/pageLoader/PageLoaderUI";

/**
 * Lightweight service so route-loaders (or any non-React module) can toggle the loader.
 * Subscribers receive a boolean (isLoading).
 */
const pageLoaderService = {
  _subs: new Set<(v: boolean) => void>(),
  setLoading(v: boolean) {
    for (const s of this._subs) s(v);
  },
  subscribe(fn: (v: boolean) => void) {
    this._subs.add(fn);
    return () => this._subs.delete(fn);
  },
};

/**
 * Functions usable anywhere (including route loaders)
 */
export function setPageLoading(value: boolean) {
  pageLoaderService.setLoading(value);
}
export const startPageLoading = () => setPageLoading(true);
export const stopPageLoading = () => setPageLoading(false);

/**
 * React Context for components that want to read/update loader inside React tree
 */
type PageLoaderContextValue = {
  isLoading: boolean;
  setLoading: (v: boolean) => void;
};

const PageLoaderContext = createContext<PageLoaderContextValue | undefined>(
  undefined
);

export function PageLoaderProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() =>{
    const unsubscribe = pageLoaderService.subscribe(setIsLoading);
    return ()=>{
        unsubscribe()
    };
  }, []);

  const setLoading = (v: boolean) => {
    setIsLoading(v);
    pageLoaderService.setLoading(v);
  };

  return (
    <PageLoaderContext.Provider value={{ isLoading, setLoading }}>
      {children}
      {isLoading && (
        <PageLoaderUI  />
      )}
    </PageLoaderContext.Provider>
  );
}

export function usePageLoader() {
  const ctx = useContext(PageLoaderContext);
  if (!ctx) throw new Error("usePageLoader must be used within PageLoaderProvider");
  return ctx;
}

export default PageLoaderProvider;