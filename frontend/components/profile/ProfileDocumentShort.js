import {
  about,
  capabilities,
  company,
  institutionalRecognition,
  leadership,
  majorProjects,
  projectImpactStats,
  shortPartnerGroups,
  stats,
  visionMission,
} from "@/data/profile";
import { PageHeader, ProfilePage, SectionLabel } from "./ProfilePage";

export default function ProfileDocumentShort() {
  return (
    <div className="profile-document">
      {/* 1 — Cover */}
      <ProfilePage pageNumber={1} variant="cover">
        <div className="cover-grid" />
        <div className="cover-orb cover-orb-cyan" />
        <div className="cover-orb cover-orb-gold" />
        <div className="cover-ring" />

        <div className="cover-inner">
          <div className="cover-top">
            <div className="cover-logo-plate">
              <img
                src="/assets/img/csolve-logo.png"
                alt="Csolve Technology"
              />
            </div>
            <p className="cover-doc-label">
              Company Overview
              <span>2026</span>
            </p>
          </div>

          <div className="cover-hero">
            <div className="cover-accent-bar" />
            <p className="cover-eyebrow">
              {company.country} · {company.industry}
            </p>
            <h1 className="cover-title">
              We Build More
              <br />
              <em>Than Systems</em>
            </h1>
            <p className="cover-positioning">{company.positioning}</p>
            <p className="cover-tagline">
              A trusted technology partner for government, education, and
              institutions driving digital transformation across Africa.
            </p>
          </div>

          <div className="cover-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="cover-stat">
                <p className="cover-stat-value">{stat.value}</p>
                <p className="cover-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </ProfilePage>

      {/* 2 — About */}
      <ProfilePage pageNumber={2}>
        <PageHeader
          eyebrow="About Us"
          title="About Csolve Technology"
          subtitle="Africa’s leading technology company — delivering digital transformation for government, education, and enterprise."
        />

        <div className="stack-md">
          <div>
            <SectionLabel>Who We Are</SectionLabel>
            <div className="stack-sm">
              {about.whoWeAre.slice(0, 2).map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-body">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="stat-grid-4">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <p className="stat-card-value">{stat.value}</p>
                <p className="stat-card-label">{stat.label}</p>
              </div>
            ))}
          </div>

          <div>
            <SectionLabel>What Problems We Solve</SectionLabel>
            <ul className="bullet-list">
              {about.problems.slice(0, 6).map((item) => (
                <li key={item.slice(0, 40)}>
                  <span className="bullet-dot" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid-2">
            <div className="panel-navy">
              <SectionLabel light>Vision</SectionLabel>
              <p className="text-body-sm">{visionMission.vision}</p>
            </div>
            <div className="panel">
              <SectionLabel>Mission</SectionLabel>
              <p className="text-body-sm">{visionMission.mission}</p>
            </div>
          </div>
        </div>
      </ProfilePage>

      {/* 3 — Capabilities */}
      <ProfilePage pageNumber={3}>
        <PageHeader
          eyebrow="Capabilities"
          title="What We Deliver"
          subtitle="End-to-end digital capabilities for government, education, and enterprise transformation."
        />

        <SectionLabel>Core Values</SectionLabel>
        <div className="stack-sm mb-5">
          {visionMission.values.map((value) => (
            <div key={value.title} className="value-row">
              <p className="value-row-title">{value.title}</p>
              <p className="text-body-sm">{value.description}</p>
            </div>
          ))}
        </div>

        <SectionLabel>Key Capabilities</SectionLabel>
        <div className="grid-2-tight">
          {capabilities.slice(0, 8).map((cap) => (
            <div key={cap.title} className="panel-xs">
              <h3 className="panel-title-sm">{cap.title}</h3>
              <p className="text-body-xxs">{cap.description}</p>
            </div>
          ))}
        </div>
      </ProfilePage>

      {/* 4 — Partners + Recognition */}
      <ProfilePage pageNumber={4}>
        <PageHeader
          eyebrow="Partnerships"
          title="Trusted by Government & Institutions"
          subtitle="Government offices and public institutions lead our partnership network — proof of delivery at institutional scale."
        />

        {shortPartnerGroups.map((group) => (
          <div key={group.title} className="sp-partner-group">
            <div className="sp-partner-group-head">
              <SectionLabel>{group.title}</SectionLabel>
              {group.featured && (
                <span className="sp-badge">Priority Focus</span>
              )}
            </div>
            <div
              className={
                group.featured ? "sp-partner-grid featured" : "sp-partner-grid"
              }
            >
              {group.items.map((partner) => (
                <div
                  key={partner.name}
                  className={`sp-partner-card${
                    group.featured ? " featured" : ""
                  }`}
                >
                  <div className="sp-partner-logo" aria-hidden="true">
                    {partner.short}
                  </div>
                  <div className="sp-partner-body">
                    <p className="sp-partner-name">{partner.name}</p>
                    <p className="sp-partner-detail">{partner.detail}</p>
                    <p className="sp-partner-loc">
                      <i className="fas fa-map-marker-alt" /> {partner.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="sp-recognition">
          <div className="sp-recognition-top">
            <span className="sp-recognition-icon">
              <i className="fas fa-award" />
            </span>
            <div>
              <p className="sp-recognition-eyebrow">
                {institutionalRecognition.title}
              </p>
              <h3 className="sp-recognition-title">
                {institutionalRecognition.headline}
              </h3>
            </div>
          </div>
          <p className="sp-recognition-text">
            {institutionalRecognition.text}
          </p>
          <div className="sp-recognition-issuers">
            {institutionalRecognition.issuers.map((issuer) => (
              <div key={issuer.name} className="sp-recognition-issuer">
                <div className="sp-partner-logo gold">{issuer.short}</div>
                <div>
                  <p className="sp-partner-name">{issuer.name}</p>
                  <p className="sp-partner-detail">{issuer.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ProfilePage>

      {/* 5 — Major Projects */}
      <ProfilePage pageNumber={5}>
        <PageHeader
          eyebrow="Impact"
          title="Major Projects & Achievements"
          subtitle="Flagship government and education digitalization programs delivering measurable public-service impact."
        />

        <div className="sp-impact-stats">
          {projectImpactStats.map((stat) => (
            <div key={stat.label} className="sp-impact-stat">
              <p className="sp-impact-value">{stat.value}</p>
              <p className="sp-impact-label">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="sp-project-grid">
          {majorProjects.map((project) => (
            <article key={project.title} className="sp-project-card">
              <div className="sp-project-top">
                <div className="sp-project-icon">
                  <i className={project.icon} />
                </div>
                <span className="sp-project-metric">{project.metric}</span>
              </div>
              <h3 className="sp-project-title">{project.title}</h3>
              <p className="sp-project-org">{project.org}</p>
              <p className="sp-project-summary">{project.summary}</p>
            </article>
          ))}
        </div>
      </ProfilePage>

      {/* 6 — Leadership */}
      <ProfilePage pageNumber={6}>
        <PageHeader
          eyebrow="Leadership"
          title="Founding Team"
          subtitle="Technology and business leaders committed to building solutions that create lasting institutional impact."
        />

        <div className="mb-5">
          {leadership.map((member) => (
            <div key={member.name} className="leader-row">
              <div>
                <img
                  src={member.image}
                  alt={member.name}
                  className="leader-photo"
                />
                <p className="leader-name">{member.name}</p>
                <p className="leader-role">{member.title}</p>
              </div>
              <p className="text-body-xs">{member.bio}</p>
            </div>
          ))}
        </div>

        <div className="panel-navy">
          <h3 className="panel-title-white">Why Institutions Choose Csolve</h3>
          <p className="text-body-sm">
            Proven delivery with government offices, education systems, and
            public institutions — from paperless school platforms to city-wide
            service dashboards. We combine deep African market understanding
            with enterprise-grade engineering to advance Digital Ethiopia 2030
            and continental digital transformation.
          </p>
        </div>
      </ProfilePage>

      {/* 7 — Contact */}
      <ProfilePage pageNumber={7} variant="cover">
        <div className="cover-grid dim" />
        <div className="cover-orb cover-orb-cyan" />
        <div className="cover-orb cover-orb-gold" />
        <div className="cover-ring" />

        <div className="cover-inner">
          <div className="cover-top">
            <div className="cover-logo-plate">
              <img
                src="/assets/img/csolve-logo.png"
                alt="Csolve Technology"
              />
            </div>
            <p className="cover-doc-label">
              Get In Touch
              <span>Partner with Csolve</span>
            </p>
          </div>

          <div className="cover-hero">
            <div className="cover-accent-bar" />
            <h2 className="contact-heading">
              Let&apos;s Digitize Public Services Together
            </h2>
            <p className="contact-intro">
              From government digitalization and paperless education systems to
              city-wide service platforms — Csolve Technology is ready to
              partner with institutions advancing Africa&apos;s digital future.
            </p>

            <div className="contact-rows">
              {[
                { label: "Location", value: company.location },
                { label: "Email", value: company.email },
                { label: "Phone", value: company.phone },
                { label: "Website", value: company.website },
                { label: "LinkedIn", value: company.linkedin },
              ].map((item) => (
                <div key={item.label} className="contact-row">
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-footer">
            <div className="contact-footer-logo">
              <div className="cover-logo-plate">
                <img
                  src="/assets/img/csolve-logo.png"
                  alt="Csolve Technology"
                />
              </div>
            </div>
            <p className="contact-footer-pos">{company.positioning}</p>
            <p className="contact-footer-tag">
              &ldquo;{company.tagline}&rdquo;
            </p>
            <p className="contact-footer-note">
              Transforming organizations. Empowering communities. Building
              Africa&apos;s digital future.
            </p>
            <p className="contact-footer-copy">
              © Csolve Technology. All rights reserved.
            </p>
          </div>
        </div>
      </ProfilePage>
    </div>
  );
}
