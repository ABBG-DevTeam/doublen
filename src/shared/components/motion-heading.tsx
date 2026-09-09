import { Fragment, type CSSProperties } from "react";

/** 원문 한 번만 읽히도록 시각적 단어 마스크와 접근 가능한 제목을 분리한다. */
export const MotionHeading = ({
  children,
  className,
}: {
  children: string;
  className?: string;
}) => (
  <h1 className={className} aria-label={children}>
    <span aria-hidden="true" className="motion-heading">
      {children.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 && " "}
          <span className="motion-word">
            <span
              style={{ "--word-index": Math.min(index, 8) } as CSSProperties}
            >
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </span>
  </h1>
);
