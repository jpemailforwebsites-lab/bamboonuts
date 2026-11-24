import { useRef, useState } from "react";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="8,5 19,12 8,19" fill="currentColor" />
    </svg>
  );
}

export function VideoSlot({
  url,
  title,
  poster,
  feature = false,
}: {
  url: string;
  title: string;
  poster?: string;
  feature?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function play() {
    const video = ref.current;
    if (!video) return;
    setPlaying(true);
    void video.play();
  }

  const media = (
    <video
      ref={ref}
      playsInline
      preload="metadata"
      poster={poster}
      controls={playing}
      aria-label={title}
      onPlay={() => setPlaying(true)}
    >
      <source src={url} type="video/mp4" />
    </video>
  );

  if (feature) {
    return (
      <div className="device-bezel">
        {media}
        {playing ? null : (
          <>
            <div className="play-scrim" aria-hidden="true" />
            <button className="play" type="button" aria-label={title} onClick={play}>
              <PlayIcon />
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="poster">
      {media}
      {playing ? null : (
        <>
          <div className="play-scrim" aria-hidden="true" />
          <button className="play" type="button" aria-label={title} onClick={play}>
            <PlayIcon />
          </button>
        </>
      )}
    </div>
  );
}
