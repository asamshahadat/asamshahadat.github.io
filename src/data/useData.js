import { useCallback, useEffect, useState } from 'react';
import { DATA_URLS } from '../config';

const TIMEOUT = 10000;

// name -> loaded list, and name -> running request. Each file is fetched once per visit.
const loaded = new Map();
const running = new Map();

const fetchList = async (name) => {
  for (const url of DATA_URLS[name]) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT);
    try {
      const response = await fetch(url, { signal: controller.signal });
      const list = response.ok ? await response.json() : null;
      if (Array.isArray(list)) {
        return list;
      }
    } catch {
      // Try the next address
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error(`${name} could not be loaded`);
};

const load = (name) => {
  if (!running.has(name)) {
    const request = fetchList(name).then((list) => {
      loaded.set(name, list);
      return list;
    });
    request.catch(() => running.delete(name));
    running.set(name, request);
  }
  return running.get(name);
};

// Loads one of the files in DATA_URLS. status is "loading", "ready" or "error".
const useData = (name) => {
  const [state, setState] = useState(() => ({
    items: loaded.get(name) || [],
    status: loaded.has(name) ? 'ready' : 'loading',
  }));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (loaded.has(name)) {
      return undefined;
    }
    let active = true;
    load(name).then(
      (items) => active && setState({ items, status: 'ready' }),
      () => active && setState({ items: [], status: 'error' })
    );
    return () => {
      active = false;
    };
  }, [name, attempt]);

  const retry = useCallback(() => {
    setState({ items: [], status: 'loading' });
    setAttempt((count) => count + 1);
  }, []);

  return { ...state, retry };
};

export default useData;
