/**
 * Wraps the docs sidebar with a drag handle on its right edge, so readers can
 * resize the left navigation panel. The width is the --doc-sidebar-width CSS
 * variable, which the theme also uses to size the main column, and it is
 * saved in localStorage. Double-click the handle to go back to the default.
 */
import React, {useCallback, useEffect, useRef} from 'react';
import Sidebar from '@theme-original/DocRoot/Layout/Sidebar';
import styles from './styles.module.css';

const STORAGE_KEY = 'bcdocs.sidebarWidth';
const MIN_WIDTH = 220;
const MAX_WIDTH = 700;
const KEY_STEP = 20;

function clampWidth(width) {
  const max = Math.min(MAX_WIDTH, window.innerWidth * 0.6);
  return Math.round(Math.max(MIN_WIDTH, Math.min(max, width)));
}

function applyWidth(width) {
  // custom.css sets the default width with !important, so this must be too.
  document.documentElement.style.setProperty(
    '--doc-sidebar-width',
    `${width}px`,
    'important',
  );
}

function saveWidth(width) {
  try {
    localStorage.setItem(STORAGE_KEY, String(width));
  } catch (e) {
    // Storage can be blocked; the width still applies to this page view.
  }
}

function resetWidth() {
  document.documentElement.style.removeProperty('--doc-sidebar-width');
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    // Ignore blocked storage.
  }
}

function currentWidth(handle) {
  const aside = handle.previousElementSibling;
  return aside ? aside.getBoundingClientRect().width : MIN_WIDTH;
}

function ResizeHandle() {
  const handleRef = useRef(null);

  useEffect(() => {
    let saved = null;
    try {
      saved = Number(localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      // Ignore blocked storage.
    }
    if (saved) {
      applyWidth(clampWidth(saved));
    }
  }, []);

  const onPointerDown = useCallback((event) => {
    if (event.button !== 0) {
      return;
    }
    event.preventDefault();
    const handle = handleRef.current;
    const left = handle.previousElementSibling.getBoundingClientRect().left;
    handle.setPointerCapture(event.pointerId);
    document.body.classList.add(styles.resizing);

    const onMove = (moveEvent) => {
      applyWidth(clampWidth(moveEvent.clientX - left));
    };
    const onUp = () => {
      handle.removeEventListener('pointermove', onMove);
      handle.removeEventListener('pointerup', onUp);
      handle.removeEventListener('pointercancel', onUp);
      document.body.classList.remove(styles.resizing);
      saveWidth(Math.round(currentWidth(handle)));
    };
    handle.addEventListener('pointermove', onMove);
    handle.addEventListener('pointerup', onUp);
    handle.addEventListener('pointercancel', onUp);
  }, []);

  const onKeyDown = useCallback((event) => {
    const step =
      event.key === 'ArrowLeft' ? -KEY_STEP : event.key === 'ArrowRight' ? KEY_STEP : 0;
    if (!step) {
      return;
    }
    event.preventDefault();
    const width = clampWidth(currentWidth(handleRef.current) + step);
    applyWidth(width);
    saveWidth(width);
  }, []);

  return (
    <div
      ref={handleRef}
      className={styles.resizeHandle}
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize navigation panel"
      title="Drag to resize. Double-click to reset."
      tabIndex={0}
      onPointerDown={onPointerDown}
      onDoubleClick={resetWidth}
      onKeyDown={onKeyDown}
    />
  );
}

export default function SidebarWrapper(props) {
  return (
    <>
      <Sidebar {...props} />
      {!props.hiddenSidebarContainer && <ResizeHandle />}
    </>
  );
}
