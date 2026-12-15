import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./Icons";

const STEPS = [
  { n: "01", title: "350 ml nước lạnh", body: "Nước lọc, không cần đun nóng." },
  { n: "02", title: "1 gói 10 g", body: "Bột trà vi nang, không vón cục." },
  { n: "03", title: "Lắc nhẹ, uống ngay", body: "Trong buổi tập hoặc trong 30 phút sau khi vận động." },
];

export function BrewFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const promise = video.play();
          if (promise) promise.catch(() => setPlaying(false));
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  return (
    <section className="section brew on-ink" id="cach-dung" aria-labelledby="brew-title">
      <div className="container brew__inner">
        <div className="brew__copy">
          <h2 id="brew-title">Pha với nước lạnh. Tan hoàn toàn.</h2>
          <p className="lead">
            Một gói stick được vi nang hóa để tan trong nước lạnh. Đổ, lắc, uống — không cần
            nước nóng, không cặn, không mùi tanh.
          </p>
          <ol className="brew__steps">
            {STEPS.map((step) => (
              <li key={step.n}>
                <span className="brew__n">{step.n}</span>
                <span>
                  <strong>{step.title}</strong>
                  <span>{step.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <figure className="brew__figure">
          <div className="brew__frame">
            <video
              ref={videoRef}
              className="brew__video"
              width="960"
              height="540"
              poster="/assets/video/brew-poster.jpg"
              muted
              loop
              playsInline
              preload="none"
              aria-label="Phim vi mô: bột trà BuildCo tan trong nước lạnh"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            >
              <source src="/assets/video/brew.webm" type="video/webm" />
              <source src="/assets/video/brew.mp4" type="video/mp4" />
            </video>
            <button type="button" className="brew__toggle" onClick={toggle}>
              {playing ? <PauseIcon /> : <PlayIcon />}
              {playing ? "Tạm dừng" : "Phát"}
            </button>
            <span className="brew__rec" aria-hidden="true">
              <span /> 6 giây · loop
            </span>
          </div>
          <figcaption>
            Phim minh họa dựng từ mô tả pha chế trong báo cáo đề tài: bột trà tan trong nước
            lạnh, lát dưa hấu và rong biển. Không có âm thanh.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
