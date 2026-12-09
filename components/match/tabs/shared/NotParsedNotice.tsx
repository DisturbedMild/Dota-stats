import EmptyState from "@/components/ui/feedback/EmptyState";

interface NotParsedNoticeProps {
  matchId: number;
  what?: string;
}

/** Shown by tabs that need replay data when OpenDota has not parsed the match yet. */
const NotParsedNotice = ({ matchId, what = "this tab" }: NotParsedNoticeProps) => (
  <EmptyState
    title="Replay not parsed yet"
    message={`OpenDota has not parsed the replay of this match yet, so there is no data for ${what}. Request a parse and reload this page in a few minutes.`}
    className="my-6"
  >
    <a href={`https://www.opendota.com/request#${matchId}`} target="_blank" rel="noreferrer" className="btn-primary mt-2">
      Request a parse on OpenDota
    </a>
  </EmptyState>
);

export default NotParsedNotice;
