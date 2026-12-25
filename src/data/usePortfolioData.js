import { useMemo } from 'react';
import useData from './useData';

const PLACEHOLDER_ID = 1;

// Portfolio projects from the public data repo, newest (highest id) first
const usePortfolioData = () => {
  const { items, status, retry } = useData('portfolio');
  const projects = useMemo(
    () => items.filter((project) => project.id !== PLACEHOLDER_ID).sort((a, b) => b.id - a.id),
    [items]
  );
  return { projects, status, retry };
};

export default usePortfolioData;
