import { Eyes } from "../components/Logo";

export default function NotFound() {
  return (
    <main className="lost wrap">
      <Eyes uid="lost" look={{ x: -22, y: 14 }} />
      <h1>We looked everywhere. This page isn&apos;t here.</h1>
      <a className="btn btn-yellow" href="/">See our videos</a>
    </main>
  );
}
