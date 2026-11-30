import s from "./GlitchTitle.module.css";

export default function GlitchTitle({ ready }) {
  return (
    <h1 className={`${s.title} ${ready ? s.ready : ""}`} aria-label="Art or Vandalism?">
      <span className={s.line}>Art</span>
      <span className={`${s.line} ${s.or}`}>or</span>
      <span className={s.line}>Vandalism?</span>
    </h1>
  );
}
