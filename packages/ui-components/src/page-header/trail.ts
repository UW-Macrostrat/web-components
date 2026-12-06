import {
  Boundary,
  Breadcrumb,
  Classes,
  Menu,
  MenuItem,
  OverflowList,
  OverflowListProps,
  PopoverNext,
} from "@blueprintjs/core";
import hyper from "@macrostrat/hyper";
import classNames from "classnames";
import { ReactNode, useCallback, useMemo, useRef } from "react";
import styles from "./page-header.module.sass";

const h = hyper.styled(styles);

export interface Crumb {
  text: ReactNode;
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}

/** A slot in the trail. Its crumb is looked up at render time, so the list
 * of slots can stay the same object while the header re-renders. */
interface TrailItem {
  /** Index into `crumbs`; absent for the current crumb. */
  index?: number;
  /** The site root: collapses last, and vanishes rather than moving into
   * the overflow menu when a logo beside the trail links to the same place. */
  isRoot?: boolean;
  /** The current page's own crumb, which never collapses (it truncates). */
  isCurrent?: boolean;
}

interface BreadcrumbTrailProps {
  crumbs: Crumb[];
  /** Rendered as the trail's final, current crumb (compact mode). */
  current?: ReactNode;
  /** Changes when `current` changes width (e.g. another title form), so the
   * trail collapses afresh. */
  currentKey?: string;
  /** Whether a logo sits beside the trail, standing in for the root crumb. */
  hasLogo: boolean;
}

/**
 * A breadcrumb trail over Blueprint's `OverflowList`. Crumbs collapse from the
 * start into a "…" menu, except the root, which is handed to the list last so
 * it outlives the crumbs below it (CSS `order` puts it back at the head). The
 * current page's crumb never collapses; once everything else has gone, it is
 * the only item that gives, by truncating.
 *
 * Ported from the Macrostrat website's `BreadcrumbTrail`.
 */
export function BreadcrumbTrail({
  crumbs,
  current,
  currentKey,
  hasLogo,
}: BreadcrumbTrailProps) {
  const hasCurrent = current != null;
  const latest = useRef({ crumbs, current });
  latest.current = { crumbs, current };

  // `OverflowList` restarts its collapse whenever `items` is a new array, and
  // PageHeader re-renders while it measures: rebuilt each render, the two
  // feed each other until React gives up. So only a change of content counts.
  const crumbsKey = crumbs.map(crumbKey).join("\u0001");
  const items = useMemo(
    () => buildItems(crumbs.length, hasCurrent),
    [crumbsKey, hasCurrent, currentKey],
  );

  const renderItem = useCallback((item: TrailItem) => {
    if (item.isCurrent) {
      return h(
        "li.current-crumb",
        { key: "current" },
        h(
          "span",
          { className: Classes.BREADCRUMB_CURRENT, "aria-current": "page" },
          latest.current.current,
        ),
      );
    }
    const crumb = latest.current.crumbs[item.index!];
    return h(
      "li",
      {
        key: item.index,
        className: classNames({ "root-crumb": item.isRoot }),
      },
      h(Breadcrumb, {
        text: crumb?.text,
        href: crumb?.href,
        onClick: crumb?.onClick,
      }),
    );
  }, []);

  const renderOverflow = useCallback(
    (overflowItems: TrailItem[]) => {
      let menuItems = overflowItems;
      if (hasLogo) {
        menuItems = overflowItems.filter((item) => !item.isRoot);
      }
      // A collapsed root on its own leaves nothing to open, so no button.
      if (menuItems.length === 0) {
        return null;
      }
      const menu = h(
        Menu,
        menuItems.map((item) => {
          const crumb = latest.current.crumbs[item.index!];
          return h(MenuItem, {
            key: item.index,
            text: crumb?.text,
            href: crumb?.href,
            onClick: crumb?.onClick,
          });
        }),
      );
      return h(
        "li.overflow-crumb",
        { key: "overflow" },
        h(
          PopoverNext,
          { content: menu, placement: "bottom-start" },
          h("span", {
            "aria-label": "Collapsed breadcrumbs",
            role: "button",
            tabIndex: 0,
            className: Classes.BREADCRUMBS_COLLAPSED,
          }),
        ),
      );
    },
    [hasLogo],
  );

  const listProps: OverflowListProps<TrailItem> = {
    className: classNames(Classes.BREADCRUMBS, "trail", {
      "has-current": hasCurrent,
    }),
    tagName: "ol",
    navigable: true,
    navigationAriaLabel: "Breadcrumb",
    collapseFrom: Boundary.START,
    // Without a current crumb nothing has to survive, so the root may go too.
    minVisibleItems: hasCurrent ? 1 : 0,
    items,
    visibleItemRenderer: renderItem,
    overflowRenderer: renderOverflow,
  };
  return h(OverflowList<TrailItem>, listProps);
}

/** Order the trail for collapsing: ancestors below the root first, then the
 * root, then the current crumb (which `minVisibleItems` protects). */
function buildItems(count: number, hasCurrent: boolean): TrailItem[] {
  const items: TrailItem[] = [];
  for (let i = 1; i < count; i++) {
    items.push({ index: i });
  }
  if (count > 0) {
    items.push({ index: 0, isRoot: true });
  }
  if (hasCurrent) {
    items.push({ isCurrent: true });
  }
  return items;
}

/** What a crumb shows, as far as a string can say; elements count as equal. */
function crumbKey(crumb: Crumb): string {
  let text = "";
  if (typeof crumb.text == "string" || typeof crumb.text == "number") {
    text = String(crumb.text);
  }
  return `${crumb.href ?? ""}\u0000${text}`;
}
