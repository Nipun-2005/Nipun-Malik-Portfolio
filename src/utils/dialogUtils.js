let cachedSupportsDisplayTransition;

function canTransitionDisplay() {
  if (cachedSupportsDisplayTransition !== undefined) return cachedSupportsDisplayTransition;
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  const initialDisplay = getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedSupportsDisplayTransition =
    initialDisplay === 'block' && getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedSupportsDisplayTransition;
}

export function supportsTopLayerExit() {
  return (
    typeof window !== 'undefined' &&
    window.CSS?.supports?.('overlay', 'auto') &&
    canTransitionDisplay()
  );
}

/**
 * Animates a native <dialog> closed across browsers, falling back to `data-closing`
 * when top-layer `overlay` or discrete `display` transitions are unsupported.
 */
export async function closeTopLayerDialog(dialog, onClosed) {
  if (!dialog || !dialog.open) {
    onClosed?.();
    return;
  }

  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations ? dialog.getAnimations({ subtree: true }) : [];
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((anim) => anim.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    dialog.removeAttribute('data-closing');
  }

  if (dialog.open) {
    dialog.close();
  }
  onClosed?.();
}
