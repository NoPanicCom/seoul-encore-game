export const routeIds = Object.freeze(['han', 'market', 'namsan']);

const storageKey = id => `seoulEncore:v2:nightTour:${id}`;

export function createPassport(storageAccess = () => globalThis.localStorage) {
  const sessionAwards = new Set();
  let recordedAwards = new Set();

  function read() {
    try {
      const storage = storageAccess();
      recordedAwards = new Set(routeIds.filter(id => storage.getItem(storageKey(id)) === '1'));
    } catch {
      // Keep the last confirmed state while storage is unavailable.
    }
    const earned = new Set([...sessionAwards, ...recordedAwards]);
    const pending = new Set([...sessionAwards].filter(id => !recordedAwards.has(id)));
    return {earned, pending};
  }

  function award(id) {
    if (!routeIds.includes(id)) {
      throw new RangeError(`Unknown night tour route: ${id}`);
    }

    const previous = read();
    const first = !previous.earned.has(id);
    sessionAwards.add(id);
    if (!recordedAwards.has(id)) {
      try {
        storageAccess().setItem(storageKey(id), '1');
        recordedAwards.add(id);
      } catch {
        // The player still earns the stamp in this session and may retry later.
      }
    }

    return {...read(), saved: recordedAwards.has(id), first};
  }

  return {read, award};
}
