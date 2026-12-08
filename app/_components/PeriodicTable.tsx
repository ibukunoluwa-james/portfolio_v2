"use client";

import { useRef, useState } from "react";
import {
  elements,
  families,
  familyLabel,
  projects,
  shippedAlongside,
  type Element,
} from "./stack";
import styles from "./periodic.module.css";

/**
 * [column, row] on a 9×4 grid, in the shape of the real table: a tall column
 * at each edge, a two-wide block on the left, a gap across the top middle
 * (the legend lives there) and a full bottom row.
 */
const slots: [number, number][] = [
  [1, 1], [1, 2], [1, 3], [1, 4],
  [2, 2], [2, 3], [2, 4],
  [3, 4], [4, 4],
  [5, 2], [5, 3], [5, 4],
  [6, 2], [6, 3], [6, 4],
  [7, 2], [7, 3], [7, 4],
  [8, 2], [8, 3], [8, 4],
  [9, 1], [9, 2], [9, 3], [9, 4],
];

// Must match the side-panel media query in periodic.module.css.
const SIDE_PANEL_QUERY = "(min-width: 1024px) and (min-aspect-ratio: 1/1)";

const shippedCount = elements.filter((element) => element.shipped.length).length;

/**
 * Finds where the symbol's letters sit in the name so they can be
 * highlighted: TypeScript → [0, 4], Docker Compose → [0, 7].
 * Second letter: the very next character if it matches (Python → Py),
 * else a capital (GitHub → H), else the first match after the first letter.
 */
function symbolIndices(name: string, symbol: string): [number, number] {
  const first = name.toLowerCase().indexOf(symbol[0].toLowerCase());
  const target = symbol[1].toLowerCase();

  if (name[first + 1]?.toLowerCase() === target) return [first, first + 1];

  const rest = name.slice(first + 1);
  const capital = rest.indexOf(target.toUpperCase());
  const any = rest.toLowerCase().indexOf(target);
  const offset = capital !== -1 ? capital : any;

  return [first, first + 1 + offset];
}

function MarkedName({ element }: { element: Element }) {
  const marks = symbolIndices(element.name, element.symbol);
  return (
    <>
      {[...element.name].map((char, index) =>
        marks.includes(index) ? (
          <b key={index} className={styles.mark}>
            {char}
          </b>
        ) : (
          char
        )
      )}
    </>
  );
}

function Detail({
  element,
  number,
  onSelect,
}: {
  element: Element;
  number: number;
  onSelect: (element: Element) => void;
}) {
  const alongside = shippedAlongside(element);
  const shipped = element.shipped.length > 0;

  return (
    <div className={styles.detail} data-family={element.family}>
      <div className={styles.detailHead}>
        <div className={styles.detailTile} aria-hidden="true">
          <span className={styles.number}>{number}</span>
          <span className={styles.detailSymbol}>{element.symbol}</span>
        </div>
        <div className={styles.detailTitle}>
          <p className={styles.detailFamily}>{familyLabel[element.family]}</p>
          <h4 className={styles.detailName}>
            <MarkedName element={element} />
          </h4>
          <span className={styles.status} data-shipped={shipped}>
            {shipped ? "Shipped" : "Worked with"}
          </span>
        </div>
      </div>

      <dl className={styles.facts}>
        <div className={styles.fact}>
          <dt className={styles.factLabel}>What it is</dt>
          <dd>{element.about}</dd>
        </div>

        <div className={styles.fact}>
          <dt className={styles.factLabel}>How I&apos;ve used it</dt>
          <dd className={element.use ? undefined : styles.muted}>
            {element.use ?? "On my CV, but not part of a project featured here yet."}
          </dd>
        </div>

        {shipped && (
          <div className={styles.fact}>
            <dt className={styles.factLabel}>Shipped in</dt>
            <dd>
              <ul className={styles.chips}>
                {element.shipped.map((key) => {
                  const project = projects[key];
                  return (
                    <li key={key}>
                      {project.href ? (
                        <a
                          className={styles.projectChip}
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {project.label}
                          <span aria-hidden="true"> ↗</span>
                        </a>
                      ) : (
                        <span className={styles.projectChip}>{project.label}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        )}

        {alongside.length > 0 && (
          <div className={styles.fact}>
            <dt className={styles.factLabel}>Shipped alongside</dt>
            <dd>
              <ul className={styles.chips}>
                {alongside.map((other) => (
                  <li key={other.symbol}>
                    <button
                      type="button"
                      className={styles.elementChip}
                      data-family={other.family}
                      onClick={() => onSelect(other)}
                    >
                      <span className={styles.chipSymbol} aria-hidden="true">
                        {other.symbol}
                      </span>
                      {other.name}
                    </button>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}

export default function PeriodicTable() {
  const [active, setActive] = useState<number | null>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLElement | null>(null);

  const select = (index: number) => setActive(index);

  // In portrait the panel sits under the table; after a tap, make sure it's
  // on screen so the tile and its details can be read together.
  const revealPanel = () => {
    if (window.matchMedia(SIDE_PANEL_QUERY).matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "nearest",
    });
  };

  const selectElement = (element: Element) => {
    const index = elements.indexOf(element);
    setActive(index);
    tileRefs.current[index]?.focus({ preventScroll: true });
  };

  // Roving tabindex: one tab stop for the whole table, arrows move within it.
  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = elements.length - 1;
    const next: Record<string, number> = {
      ArrowRight: Math.min(index + 1, last),
      ArrowDown: Math.min(index + 1, last),
      ArrowLeft: Math.max(index - 1, 0),
      ArrowUp: Math.max(index - 1, 0),
      Home: 0,
      End: last,
    };
    if (!(event.key in next)) return;

    event.preventDefault();
    select(next[event.key]);
    tileRefs.current[next[event.key]]?.focus();
  };

  const tabStop = active ?? 0;

  return (
    <div className={styles.layout}>
      <div className={styles.table}>
        <div className={styles.grid}>
          <div className={styles.legend}>
            <ul className={styles.families}>
              {families.map((family) => (
                <li key={family.id} className={styles.family} data-family={family.id}>
                  <span className={styles.swatch} aria-hidden="true" />
                  {family.label}
                </li>
              ))}
            </ul>
            <p className={styles.key}>
              <span className={styles.keyFilled} aria-hidden="true" /> Shipped
              <span className={styles.keyOutline} aria-hidden="true" /> Worked
              with
            </p>
          </div>

          <ul className={styles.tiles} role="group" aria-label="Skills">
            {elements.map((element, index) => {
              const [col, row] = slots[index];
              return (
                <li
                  key={element.symbol}
                  className={styles.slot}
                  style={{ "--col": col, "--row": row } as React.CSSProperties}
                >
                  <button
                    ref={(node) => {
                      tileRefs.current[index] = node;
                    }}
                    type="button"
                    className={styles.tile}
                    data-family={element.family}
                    data-shipped={element.shipped.length > 0}
                    aria-pressed={active === index}
                    aria-controls="element-detail"
                    tabIndex={tabStop === index ? 0 : -1}
                    onClick={() => {
                      select(index);
                      revealPanel();
                    }}
                    onFocus={() => select(index)}
                    onPointerEnter={(event) => {
                      // Touch fires pointerenter on tap; let the click handle it.
                      if (event.pointerType === "mouse") select(index);
                    }}
                    onKeyDown={(event) => onKeyDown(event, index)}
                  >
                    <span className={styles.number} aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className={styles.symbol} aria-hidden="true">
                      {element.symbol}
                    </span>
                    <span className={styles.name}>
                      <MarkedName element={element} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Every element's details are rendered into one stacked cell and only
          the active one is visible. The panel's height is the tallest entry,
          so hovering never shifts the page. Not a live region: it changes on
          every hover. Keyboard users reach it with Tab after the table. */}
      <aside
        ref={panelRef}
        id="element-detail"
        className={styles.panel}
        aria-label="Skill details"
      >
        <div className={styles.layers}>
          <div
            className={styles.layer}
            data-active={active === null}
            inert={active !== null}
          >
            <div className={styles.empty}>
              <p className={styles.emptyTitle}>
                <span className={styles.onHover}>Hover</span>
                <span className={styles.onTouch}>Tap</span> an element
              </p>
              <p className={styles.emptyText}>
                Each one opens here: what it is, how I&apos;ve used it, and
                where it shipped.
              </p>
              <ul className={styles.stats}>
                <li>
                  <span className={styles.statValue}>{elements.length}</span>{" "}
                  elements
                </li>
                <li>
                  <span className={styles.statValue}>{families.length}</span>{" "}
                  families
                </li>
                <li>
                  <span className={styles.statValue}>{shippedCount}</span>{" "}
                  shipped
                </li>
              </ul>
            </div>
          </div>

          {elements.map((element, index) => (
            <div
              key={element.symbol}
              className={styles.layer}
              data-active={active === index}
              inert={active !== index}
            >
              <Detail
                element={element}
                number={index + 1}
                onSelect={selectElement}
              />
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
