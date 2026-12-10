import type { Metadata } from "next";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  title: "RIZE-App – Dein täglicher Impuls",
  description: "Die Trainings-App von Coach Flo mit passenden Tagesaufgaben, Übungsvideos und deinem Trainingsfortschritt. Im App Store und bei Google Play.",
};

function StoreLinks() {
  return (
    <div className="store-buttons" aria-label="RIZE herunterladen">
      <a className="store-badge-link apple-badge-link" href="https://apps.apple.com/de/app/id6756070104">
        <img src="/assets/download-app-store.svg" alt="RIZE im App Store laden" width="120" height="40" />
      </a>
      <a className="store-badge-link google-badge-link" href="https://play.google.com/store/apps/details?id=de.coachflo.rize">
        <img src="/assets/google-play-badge.png" alt="RIZE bei Google Play herunterladen" width="646" height="250" />
      </a>
    </div>
  );
}

const features = [
  ["Deine Tagesaufgabe", "RIZE kombiniert Übung, Intensität und Umfang passend zu deinem persönlichen Level.", "▰"],
  ["Fortschritt, der motiviert", "Serien, Level, Impact, Meilensteine und Aktivität machen deine Entwicklung sichtbar.", "↗"],
  ["Workout-Bibliothek", "Finde Übungen über Suche und Muskelgruppen – inklusive Details und Video-Erklärungen.", "◎"],
  ["Dein Muskelfokus", "Richte Tagesaufgaben auf gewünschte Muskelgruppen aus und schließe unpassende Übungen aus.", "✦"],
];

export default function RizePage() {
  return (
    <main className="rize-page">
      <SiteHeader inverse />

      <section className="rize-hero">
        <div className="rize-hero-copy">
          <p className="section-kicker light">Die Trainings-App von Coach Flo</p>
          <h1>RIZE: Training, das in deinen Tag passt.</h1>
          <p className="lead">Mit RIZE bekommst du eine Tagesaufgabe, die zu deinem Level passt. Flo zeigt dir die Übungen im Video, und in der App siehst du, was du schon geschafft hast.</p>
          <StoreLinks />
        </div>
        <div className="rize-hero-visual">
          <img src="/assets/rize-launch-hero.webp" alt="Die RIZE-App mit Tagesaufgabe, Übungsansicht und Trainingstimer" width="1535" height="1024" fetchPriority="high" />
        </div>
      </section>

      <section className="rize-features" id="features">
        <div className="section-head">
          <div><p className="section-kicker">Das steckt in RIZE</p><h2>Übersichtlich und leicht zu nutzen.</h2></div>
          <p>Du bekommst eine passende Übung für deinen Tag und behältst deinen Trainingsfortschritt im Blick.</p>
        </div>
        <div className="feature-grid">
          {features.map(([title, text, icon]) => <article key={title}><span>{icon}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="rize-app-detail">
        <div className="rize-app-detail-copy">
          <p className="section-kicker">Direkt in der Übung</p>
          <h2>Klare Anleitung, ohne Umwege.</h2>
          <p>RIZE führt dich durch deine Aufgabe, zählt die Zeit mit und zeigt dir die Bewegung direkt in der App. So weißt du während des Trainings, was als Nächstes kommt.</p>
          <ul><li>Passende Dauer und Intensität</li><li>Video direkt bei der Übung</li><li>Fortschritt automatisch festhalten</li></ul>
        </div>
        <div className="rize-app-shot">
          <img loading="lazy" decoding="async" src="/assets/rize-workout-wall-sit.png" alt="Geführte RIZE-Übung mit Timer, Startschaltfläche und Bewegungsvideo" />
        </div>
      </section>

      <section className="rize-cta" id="download">
        <h2>RIZE herunterladen</h2>
        <p>Für iPhone, iPad und Android. Du kannst kostenlos starten.</p>
        <StoreLinks />
      </section>

      <SiteFooter />
    </main>
  );
}
