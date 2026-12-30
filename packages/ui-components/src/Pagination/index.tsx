'use client';

import { useEffect, useMemo, useRef, useState, forwardRef, type ComponentPropsWithoutRef } from 'react';

type PageItem = number | 'ellipsis';

// Bound the render window even when both the item count and sibling count are huge.
const MAX_SIBLING_COUNT = 100;

export interface PaginationProps
  extends Omit<ComponentPropsWithoutRef<'nav'>, 'onChange' | 'children' | 'dangerouslySetInnerHTML'> {
  count: number;
  pageSize?: number;
  page?: number;
  defaultPage?: number;
  siblingCount?: number;
  onPageChange?: (page: number) => void;
  previousLabel?: string;
  nextLabel?: string;
  pageLabel?: (page: number) => string;
}

const getPageItems = (currentPage: number, totalPages: number, siblingCount: number): PageItem[] => {
  const pages = new Set<number>([1, totalPages]);
  const firstVisiblePage = Math.max(1, currentPage - siblingCount);
  const lastVisiblePage = Math.min(totalPages, currentPage + siblingCount);

  for (let page = firstVisiblePage; page <= lastVisiblePage; page += 1) {
    pages.add(page);
  }

  const sortedPages = [...pages].sort((left, right) => left - right);
  return sortedPages.reduce<PageItem[]>((items, page) => {
    const previousPage = items[items.length - 1];
    if (typeof previousPage === 'number' && page - previousPage > 1) {
      items.push('ellipsis');
    }
    items.push(page);
    return items;
  }, []);
};

const toNonNegativeInteger = (value: number | undefined, fallback: number) => {
  if (value === undefined || !Number.isFinite(value)) return fallback;
  return Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.trunc(value)));
};

const normalizePage = (page: number | undefined, totalPages: number) => Math.min(totalPages, Math.max(1, toNonNegativeInteger(page, 1)));

const Pagination = forwardRef<HTMLElement, PaginationProps>(
  (
    {
      count,
      pageSize,
      page: controlledPage,
      defaultPage,
      siblingCount,
      onPageChange,
      previousLabel = 'Previous page',
      nextLabel = 'Next page',
      pageLabel = (page) => `Page ${page}`,
      className,
      ...navProps
    },
    ref,
  ) => {
    const itemCount = toNonNegativeInteger(count, 0);
    const itemsPerPage = Math.max(1, toNonNegativeInteger(pageSize, 10));
    const siblings = Math.min(MAX_SIBLING_COUNT, toNonNegativeInteger(siblingCount, 1));
    const totalPages = Math.max(1, Math.ceil(itemCount / itemsPerPage));
    const [uncontrolledPage, setUncontrolledPage] = useState(() => Math.max(1, toNonNegativeInteger(defaultPage, 1)));
    const lastCorrection = useRef<number>();
    const currentPage = normalizePage(controlledPage ?? uncontrolledPage, totalPages);
    const pageItems = useMemo(() => getPageItems(currentPage, totalPages, siblings), [currentPage, siblings, totalPages]);

    useEffect(() => {
      // An empty result may still be loading. Keep the requested page until data arrives.
      if (controlledPage !== undefined || itemCount === 0 || currentPage === uncontrolledPage) {
        lastCorrection.current = undefined;
        return;
      }

      // StrictMode can replay the effect before the corrected page is committed.
      if (lastCorrection.current === currentPage) return;
      lastCorrection.current = currentPage;
      setUncontrolledPage(currentPage);
      onPageChange?.(currentPage);
    }, [controlledPage, currentPage, itemCount, onPageChange, uncontrolledPage]);

    const setPage = (nextPage: number) => {
      const normalizedPage = normalizePage(nextPage, totalPages);
      // A controlled parent can still hold an out-of-range page after filtering.
      if (normalizedPage === (controlledPage ?? currentPage)) return;
      if (controlledPage === undefined) {
        setUncontrolledPage(normalizedPage);
      }
      onPageChange?.(normalizedPage);
    };

    return (
      <nav ref={ref} className={['ui-pagination', className].filter(Boolean).join(' ')} aria-label="Pagination" {...navProps}>
        <button type="button" className="ui-pagination-button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>
          {previousLabel}
        </button>
        <ol className="ui-pagination-list">
          {pageItems.map((item, index) =>
            item === 'ellipsis' ? (
              <li key={`ellipsis-${index}`} className="ui-pagination-ellipsis" aria-hidden="true">
                …
              </li>
            ) : (
              <li key={item}>
                <button
                  type="button"
                  className="ui-pagination-button"
                  aria-current={item === currentPage ? 'page' : undefined}
                  aria-label={pageLabel(item)}
                  onClick={() => setPage(item)}
                >
                  {item}
                </button>
              </li>
            ),
          )}
        </ol>
        <button type="button" className="ui-pagination-button" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>
          {nextLabel}
        </button>
      </nav>
    );
  },
);

Pagination.displayName = 'Pagination';

export default Pagination;
