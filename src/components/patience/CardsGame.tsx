"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  canFinish, dealTable, draw, finish, isRed, isWon, rank, rankName, send, SUIT_NAMES, SUITS,
  type Card, type From, type Table,
} from "@/lib/patience/klondike";
import { loadPatienceBests } from "@/lib/patience/scores";
import { goldBtn, OptionRow, readOptions, Result, Segments, seg, StageTop, writeOptions } from "@/components/studio/stage";

type Saved = { table: Table | null; draw: 1 | 3; past: Table[] };
const KEY = "lum-patience-cards-v1";
const UNDO = 200;

const nameOf = (c: Card) => `${rankName(c.r)} of ${SUIT_NAMES[c.s]}`;

function Face({ card }: { card: Card }) {
  return (
    <span className={`relative block h-full w-full rounded-md border border-edge bg-white sm:rounded-lg ${isRed(card) ? "text-[#c0231c]" : "text-ink"}`}>
      <span className="absolute left-[8%] top-[2%] flex items-center gap-[0.1em] text-[clamp(0.8rem,2.6vw,1.15rem)] font-bold leading-tight">
        {rank(card.r)}
        <span className="text-[0.85em]">{SUITS[card.s]}</span>
      </span>
      <span className="absolute inset-x-0 bottom-[6%] text-center text-[clamp(1.1rem,4.4vw,2.2rem)] leading-none">{SUITS[card.s]}</span>
    </span>
  );
}

const slot = "block aspect-[5/7] w-full rounded-md border-2 border-dashed border-white/30 sm:rounded-lg";
const back = "block h-full w-full rounded-md border-2 border-white/40 bg-iris sm:rounded-lg";

export default function CardsGame({ onBest }: { onBest: (n: number) => void }) {
  const [table, setTable] = useState<Table | null>(null);
  const [past, setPast] = useState<Table[]>([]);
  const [turn, setTurn] = useState<1 | 3>(1);
  const [note, setNote] = useState("");
  const loaded = useRef(false);
  const won = !!table && isWon(table);

  useEffect(() => {
    const s = readOptions<Saved>(KEY);
    if (s.table && Array.isArray(s.table.tabs)) {
      setTable(s.table);
      setPast(Array.isArray(s.past) ? s.past : []);
    }
    if (s.draw === 3) setTurn(3);
    loaded.current = true;
  }, []);

  // An unfinished game is there when you come back.
  useEffect(() => {
    if (loaded.current) writeOptions(KEY, { table: won ? null : table, draw: turn, past: won ? [] : past.slice(-30) });
  }, [table, turn, past, won]);

  const go = (next: Table | null, miss = "") => {
    if (!table || won) return;
    if (!next) {
      setNote(miss);
      return;
    }
    setPast((p) => [...p, table].slice(-UNDO));
    setTable(next);
    setNote("");
    if (isWon(next)) onBest(loadPatienceBests().cards + 1);
  };

  const tap = (from: From, card: Card) => table && go(send(table, from), `Nowhere to put the ${nameOf(card)} yet.`);

  const fresh = () => {
    setTable(dealTable());
    setPast([]);
    setNote("");
  };

  const options = (
    <OptionRow label="Turn over">
      <Segments label="Turn over" options={[[1, "1 card"], [3, "3 cards (harder)"]]} value={turn} onPick={setTurn} />
    </OptionRow>
  );

  if (!table || won)
    return (
      <>
        <StageTop left={won ? "You won" : "Klondike"} />
        <div className="flex flex-1 items-center justify-center py-8">
          {won ? <Result big="All 52 cards">In {table.moves} moves.</Result> : <span className="text-5xl font-bold">Ready?</span>}
        </div>
        <button className={`${goldBtn} w-full py-4`} onClick={fresh}>
          {won ? "Deal again" : "Deal"}
        </button>
        <div className="mt-6 border-t border-white/20 pt-5">{options}</div>
      </>
    );

  const top = table.waste[table.waste.length - 1];
  const fan = table.waste.slice(turn === 3 ? -3 : -1);

  return (
    <>
      <StageTop
        left={`${table.founds.reduce((a, b) => a + b, 0)} of 52 home`}
        right={
          <span className="flex gap-1">
            <button
              className={`${seg(false)} disabled:opacity-40`}
              disabled={!past.length}
              onClick={() => {
                setTable(past[past.length - 1]);
                setPast(past.slice(0, -1));
                setNote("");
              }}
            >
              Undo
            </button>
            <button className={seg(false)} onClick={fresh}>
              New deal
            </button>
          </span>
        }
      />
      <div className="mt-4 grid grid-cols-7 gap-1 sm:gap-2">
        <button aria-label={table.stock.length ? `Turn over, ${table.stock.length} left` : "Start the pile again"} onClick={() => go(draw(table, turn), "No cards left to turn over.")}>
          <span className="block aspect-[5/7]">
            {table.stock.length ? <span className={back} /> : <span className={`${slot} flex items-center justify-center text-2xl`}>↻</span>}
          </span>
        </button>
        <div className="col-span-2 flex">
          {fan.map((c, i) => {
            const last = i === fan.length - 1;
            return (
              <button
                key={`${c.r}-${c.s}`}
                disabled={!last}
                aria-label={nameOf(c)}
                onClick={() => tap({ pile: "waste" }, c)}
                className="aspect-[5/7] shrink-0"
                style={{ width: "calc(50% - 2px)", marginLeft: i ? "-28%" : 0 } as CSSProperties}
              >
                <Face card={c} />
              </button>
            );
          })}
          {!top && <span className={slot} style={{ width: "calc(50% - 2px)" }} />}
        </div>
        {table.founds.map((r, s) =>
          r ? (
            <button key={s} aria-label={`${nameOf({ r, s })}, on top of ${SUIT_NAMES[s]}`} className="aspect-[5/7]" onClick={() => tap({ pile: "found", s }, { r, s })}>
              <Face card={{ r, s }} />
            </button>
          ) : (
            <span key={s} className={`${slot} flex items-center justify-center text-2xl text-white/60`}>
              {SUITS[s]}
            </span>
          ),
        )}
      </div>
      <div className="mt-4 grid min-h-80 flex-1 grid-cols-7 items-start gap-1 sm:gap-2">
        {table.tabs.map((pile, col) => (
          <div key={col}>
            {!pile.length && <span className={slot} />}
            {pile.map(({ card, up }, at) => {
              // Each card covers most of the one before it. Face-down cards show less.
              const style = { marginTop: at ? (pile[at - 1].up ? "-100%" : "-124%") : 0 };
              return up ? (
                <button key={`${card.r}-${card.s}`} aria-label={nameOf(card)} onClick={() => tap({ pile: "tab", col, at }, card)} className="relative block aspect-[5/7] w-full" style={style}>
                  <Face card={card} />
                </button>
              ) : (
                <span key={`${card.r}-${card.s}`} className="relative block aspect-[5/7] w-full" style={style}>
                  <span className={back} />
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p className="my-3 min-h-7 text-center text-white/85" aria-live="polite">
        {note}
      </p>
      {canFinish(table) && (
        <button className={`${goldBtn} mb-4 w-full py-4`} onClick={() => go(finish(table))}>
          Finish it for me
        </button>
      )}
      <div className="border-t border-white/20 pt-5">{options}</div>
    </>
  );
}
