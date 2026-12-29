const isTyping = ({ target }) => target.matches?.('input:not([type=checkbox]), textarea');

// 'undo', 'redo', 'save' or nothing. A text field keeps its own undo.
export const toShortcut = (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return null;
    const key = e.key.toLowerCase();
    if (key === 's') return 'save';
    if (isTyping(e)) return null;
    if (key === 'y' || (key === 'z' && e.shiftKey)) return 'redo';
    return key === 'z' ? 'undo' : null;
};
