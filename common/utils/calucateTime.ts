export const calculatedTimeFromLastMatch = (time: number) => {
  const date = Date.now();
  const timesGone = (date - time * 1000) / (1000 * 60 * 60 * 24);
  return timesGone.toFixed(0);
};

/** "Today", "1 day ago", "12 days ago" from a unix timestamp in seconds. */
export const formatDaysAgo = (time: number) => {
  const days = Number(calculatedTimeFromLastMatch(time));
  if (days <= 0) return "Today";
  return days === 1 ? "1 day ago" : `${days} days ago`;
};
