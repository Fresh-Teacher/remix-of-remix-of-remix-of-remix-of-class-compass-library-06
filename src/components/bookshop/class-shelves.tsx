import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { bookshopCompactShelves, bookshopWideShelves } from '@/lib/bookshop/class-shelves';
import { bookshopEntrance } from '@/lib/bookshop/entrance-assets';
import styles from '@/styles/bookshop/class-shelves.css?raw';

export function BookshopClassShelves() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const opened = useRef(false);
  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem('bookshop-door-open') === '1') {
        opened.current = true;
        setOpen(true);
      }
    } catch { /* Storage unavailable. */ }
    setReady(true);
  }, []);
  const openDoor = () => {
    if (opened.current) return;
    opened.current = true;
    setOpen(true);
    try { sessionStorage.setItem('bookshop-door-open', '1'); } catch { /* Storage unavailable. */ }
    const audio = document.getElementById('audiocracker');
    if (audio instanceof HTMLAudioElement) {
      audio.removeAttribute('data-early-played');
      void audio.play().catch(() => {});
    }
  };
  return <section id="class" className="bookshop-class-shelves" data-testid="bookshop-class-shelves" data-ready={ready} data-open={open} aria-label="Shop books by class">
    <style>{styles}</style>
    <div className="bookshop-bookcase">
      <div className={`bookshop-entrance${open ? ' is-open' : ''}`}>
        <Button variant="source" size="source" className="bookshop-gate bookshop-gate-left" aria-label="Open Bookshop left door" tabIndex={open ? -1 : 0} aria-hidden={open} onClick={openDoor} disabled={!ready}>
          <img src={bookshopEntrance.leftDoor} alt="" width={280} height={676} fetchPriority="high" decoding="async" />
        </Button>
        <Button variant="source" size="source" className="bookshop-gate bookshop-gate-right" aria-label="Open Bookshop right door" tabIndex={open ? -1 : 0} aria-hidden={open} onClick={openDoor} disabled={!ready}>
          <img src={bookshopEntrance.rightDoor} alt="" width={279} height={676} fetchPriority="high" decoding="async" />
        </Button>
        <Button variant="source" size="source" className="bookshop-door-prompt" aria-label="Open Bookshop" tabIndex={open ? -1 : 0} aria-hidden={open} onClick={openDoor} disabled={!ready}>
          <b>Tap on the door to enter</b>
          <img src={bookshopEntrance.arrow} alt="" width={150} height={300} />
        </Button>
      </div>
      <nav aria-label="Shop books by class" inert={!open}>
        <p className="bookshop-shelf-instruction">Choose one class from the shelf to continue.</p>
        {[bookshopCompactShelves, bookshopWideShelves].map((rows, layout) => <div key={layout} className={`bookshop-shelf-layout ${layout === 0 ? 'bookshop-shelves-compact' : 'bookshop-shelves-wide'}`}>
          {rows.map((row, index) => <div className="bookshop-glass-row" key={index}>
            <div className="bookshop-class-covers">
              {row.map(book => <Link key={book.href} to={book.to} search={book.search} preload={false} aria-label={`Shop ${book.name} books`}>
                <img src={book.src} alt={book.name} width={1654} height={2339} decoding="async" />
              </Link>)}
            </div>
            <img className="bookshop-glass-shelf" src={bookshopEntrance.glassShelf} alt="" width={836} height={80} decoding="async" />
          </div>)}
        </div>)}
      </nav>
    </div>
  </section>;
}