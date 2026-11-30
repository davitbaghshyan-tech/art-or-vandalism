import s from "./TapeStrip.module.css";

const TEXT = Array(8).fill("ART OR VANDALISM?").join("\u00A0\u00A0\u00A0") + "\u00A0\u00A0\u00A0";

export default function TapeStrip({ ready }) {
  return (
    <div className={`${s.tape} ${ready ? s.ready : ""}`} aria-hidden="true">
      <div className={s.track}>{TEXT}{TEXT}</div>
    </div>
  );
}
