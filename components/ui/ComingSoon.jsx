import Footer from "@/components/layout/Footer";
import s from "./ComingSoon.module.css";

export default function ComingSoon({ title, text }) {
  return (
    <>
      <main className={s.main}>
        <h1 className={s.title}>{title}</h1>
        <p>{text}</p>
      </main>
      <Footer />
    </>
  );
}
