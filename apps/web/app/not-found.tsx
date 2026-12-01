import Image from "next/image";
export default function NotFound() {
  return (
    <section className="not-found">
      <div>
        <Image
          src="/brand/marks/nexaris-symbol-only-black-transparent.png"
          alt="Símbolo N de NEXARIS"
          width={142}
          height={124}
        />
        <h1>Esta página no está aquí.</h1>
        <a href="/">Volver al inicio ↗</a>
      </div>
    </section>
  );
}
