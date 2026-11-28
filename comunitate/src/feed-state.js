const REFRESH_EVENTS = new Set(['SIGNED_IN', 'SIGNED_OUT', 'USER_UPDATED', 'PASSWORD_RECOVERY']);

export function createAuthRefreshScheduler(refresh, defer = callback => setTimeout(callback, 0)) {
  let queued = false;
  return event => {
    if (!REFRESH_EVENTS.has(event) || queued) return false;
    queued = true;
    defer(() => {
      queued = false;
      void refresh();
    });
    return true;
  };
}

export function createLatestRequestGate() {
  let latest = 0;
  return {
    start: () => ++latest,
    isLatest: requestId => requestId === latest,
  };
}

export function uniqueRowsById(rows) {
  const seen = new Set();
  return (rows || []).filter(row => {
    if (row?.id == null || seen.has(row.id)) return false;
    seen.add(row.id);
    return true;
  });
}

export function canShowAdminCard({ user, profile, hasAdminRole }) {
  return Boolean(user && profile && hasAdminRole);
}
