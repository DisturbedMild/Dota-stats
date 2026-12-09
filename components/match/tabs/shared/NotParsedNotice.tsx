interface NotParsedNoticeProps {
  matchId: number;
  what?: string;
}

/** Shown by tabs that need replay data when OpenDota has not parsed the match yet. */
const NotParsedNotice = ({ matchId, what = "this tab" }: NotParsedNoticeProps) => (
  <div className="my-8 p-6 rounded border border-white/20 bg-black/20 text-sm">
    <p className="mb-2 text-white font-medium">Replay not parsed yet</p>
    <p className="text-neutral-300">
      OpenDota has not parsed the replay of this match yet, so there is no data for {what}. You can request a parse
      on{" "}
      <a
        href={`https://www.opendota.com/request#${matchId}`}
        target="_blank"
        rel="noreferrer"
        className="text-light-blue hover:text-cyan-500"
      >
        OpenDota
      </a>{" "}
      and reload this page in a few minutes.
    </p>
  </div>
);

export default NotParsedNotice;
