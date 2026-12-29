import { members } from "../content/members";
import { SiteLayout } from "../components/SiteLayout";
import { sitePath } from "../sitePath";

export function AboutPage() {
  return (
    <SiteLayout currentPage="about">
      <header className="page-intro">
        <p className="eyebrow">Møt gruppa</p>
        <h1>Om oss</h1>
        <p>
          Vi er en vokalgruppe med tilknytning til Hvaler, og musikkglede er
          selve kjernen i det vi gjør.
        </p>
      </header>
      <section className="member-grid" aria-label="Medlemmene i D'Stemmer">
        {members.map((member) => (
          <article className="member-card" key={member.name}>
            <img
              className="member-image"
              src={sitePath(member.image, "about")}
              alt={`Portrett av ${member.name}`}
              loading="lazy"
            />
            <div>
              <h2>{member.name}</h2>
              <p className="member-role">{member.role}</p>
              <p className="member-bio">{member.bio}</p>
            </div>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
