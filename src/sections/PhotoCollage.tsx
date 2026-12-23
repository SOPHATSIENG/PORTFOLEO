import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type MotionStyle,
} from "framer-motion";
import { photos, type Photo } from "../data/photos";

function Snapshot({
  photo,
  travel,
}: {
  photo: Photo;
  travel: MotionValue<number>;
}) {
  const { src, angle, order } = photo;
  // Each photo passes the viewer at a different point in the pinned scroll.
  const finish = 0.36 + (order / (photos.length - 1)) * 0.64;
  const progress = useTransform(travel, [0, finish], [0, 1]);
  const opacity = useTransform(progress, [0.68, 1], [1, 0]);
  function path(start: number, end: number) {
    return [start + "%", end + "%", end + (end - 50) * 0.85 + "%"];
  }
  const stops = [0, 0.62, 1];
  const x = useTransform(progress, stops, path(photo.start[0], photo.end[0]));
  const y = useTransform(progress, stops, path(photo.start[1], photo.end[1]));
  const mx = useTransform(progress, stops, path(photo.mobile[0], photo.mobileEnd[0]));
  const my = useTransform(progress, stops, path(photo.mobile[1], photo.mobileEnd[1]));
  const size = useTransform(progress, stops, [
    photo.start[2] + "%", photo.end[2] + "%", "34%",
  ]);
  const ms = useTransform(progress, stops, [
    photo.mobile[2] + "%", photo.mobileEnd[2] + "%", "70%",
  ]);
  return (
    <motion.div
      className="snapshot"
      style={
        {
          "--x": x,
          "--y": y,
          "--size": size,
          "--mx": mx,
          "--my": my,
          "--ms": ms,
          opacity,
          rotate: angle,
        } as MotionStyle
      }
    >
      <img alt="" loading="lazy" src={src} />
    </motion.div>
  );
}

export default function PhotoCollage({ gallery }: { gallery: Photo[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const reduced = useReducedMotion();
  // The first viewport of travel brings the cluster up from below the cards.
  // Once pinned, the individual images spread out across the screen.
  const scale = useTransform(scrollYProgress, [0, 1 / 2.2], [0.65, 1]);
  const opacity = useTransform(scrollYProgress, [0.06, 0.32], [0, 1]);
  const travel = useTransform(scrollYProgress, [1 / 2.2, 1], [0, reduced ? 0 : 1]);
  return (
    <div id="photos" ref={ref} aria-hidden="true">
      <div className="photo-stage">
        <motion.div
          className="photo-board"
          style={reduced ? undefined : { scale, opacity }}
        >
          {gallery.map((photo) => (
            <Snapshot key={photo.order} photo={photo} travel={travel} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}


