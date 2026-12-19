/**
 * Small helpers for native drag and drop (no library).
 * Drop positions are "insert before index", so dropping after the last item is length.
 */

/** Moves the item at `from` so it lands before what was at index `to`. */
export function reorder(list, from, to) {
  if (from === to || from + 1 === to) return list;
  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(from < to ? to - 1 : to, 0, item);
  return copy;
}

/** 'before' or 'after', from where the pointer is over the element. */
export function side(event, axis = 'y') {
  const r = event.currentTarget.getBoundingClientRect();
  return axis === 'x'
    ? (event.clientX < r.left + r.width / 2 ? 'before' : 'after')
    : (event.clientY < r.top + r.height / 2 ? 'before' : 'after');
}

/** Starts a drag; Firefox needs some data set or the drag never begins. */
export function startDrag(event, image) {
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', '');
  if (image) event.dataTransfer.setDragImage(image, 16, 16);
}
