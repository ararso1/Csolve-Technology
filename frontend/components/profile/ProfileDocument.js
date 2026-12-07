import {
  about,
  aiCapabilities,
  capabilities,
  caseStudies,
  communityImpact,
  company,
  futureVision,
  industries,
  leadership,
  methodology,
  partners,
  partnershipServices,
  solutions,
  stats,
  techStack,
  visionMission,
  whyChooseUs,
} from "@/data/profile";
import { PageHeader, ProfilePage, SectionLabel } from "./ProfilePage";

export default function ProfileDocument() {
  return (
    <div className="profile-document">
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
              Company Profile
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
              Practical technology for businesses, institutions, and communities
              across Africa.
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

      <ProfilePage pageNumber={2}>
        <PageHeader
          eyebrow="About Us"
          title="About Csolve Technology"
          subtitle="A strategic technology and media partner helping organizations modernize, compete, and grow."
        />

        <div className="stack-md">
          <div>
            <SectionLabel>Who We Are</SectionLabel>
            <div className="stack-sm">
              {about.whoWeAre.map((paragraph) => (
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
              {about.problems.map((item) => (
                <li key={item.slice(0, 40)}>
                  <span className="bullet-dot" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid-2">
            <div className="panel">
              <SectionLabel>Our Approach</SectionLabel>
              <p className="text-body-sm">{about.approach}</p>
            </div>
            <div className="panel-accent">
              <SectionLabel>Our Commitment</SectionLabel>
              <p className="text-body-sm">{about.commitment}</p>
            </div>
          </div>
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={3}>
        <PageHeader
          eyebrow="Purpose"
          title="Vision, Mission & Values"
          subtitle="The principles that guide every partnership and every solution we deliver."
        />

        <div className="grid-2 mb-7">
          <div className="panel-navy">
            <SectionLabel light>Vision</SectionLabel>
            <p className="text-body">{visionMission.vision}</p>
          </div>
          <div className="panel">
            <SectionLabel>Mission</SectionLabel>
            <p className="text-body">{visionMission.mission}</p>
          </div>
        </div>

        <SectionLabel>Core Values</SectionLabel>
        <div className="stack-sm">
          {visionMission.values.map((value) => (
            <div key={value.title} className="value-row">
              <p className="value-row-title">{value.title}</p>
              <p className="text-body-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={4}>
        <PageHeader
          eyebrow="Capabilities"
          title="Our Digital Transformation Capabilities"
          subtitle="End-to-end capabilities that help organizations move from legacy operations to intelligent, connected enterprises."
        />

        <div className="grid-2-tight">
          {capabilities.map((cap) => (
            <div key={cap.title} className="panel-sm">
              <h3 className="panel-title">{cap.title}</h3>
              <p className="text-body-xs">{cap.description}</p>
            </div>
          ))}
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={5}>
        <PageHeader
          eyebrow="Portfolio"
          title="Enterprise Solutions Portfolio"
          subtitle="Proven solutions that unify operations, reduce costs, and create measurable business value."
        />

        <div>
          {solutions.map((solution) => (
            <div key={solution.title} className="row-line">
              <p className="row-title">{solution.title}</p>
              <p className="text-body-xs">{solution.value}</p>
            </div>
          ))}
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={6}>
        <PageHeader
          eyebrow="Innovation"
          title="Artificial Intelligence & Innovation"
          subtitle="Turning data into competitive advantage — with AI solutions that deliver immediate business value."
        />

        <div className="panel-navy mb-4">
          <p className="text-body">
            Artificial intelligence is no longer optional for organizations that
            want to lead. Csolve Technology helps enterprises adopt AI
            practically — with solutions that deliver immediate business value,
            not experimental complexity.
          </p>
        </div>

        <SectionLabel>How We Help Organizations Adopt AI</SectionLabel>
        <div className="grid-2-tight">
          {aiCapabilities.map((item) => (
            <div key={item.title} className="panel-xs">
              <h3 className="panel-title-accent">{item.title}</h3>
              <p className="text-body-xxs">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="panel-accent mt-4">
          <p className="text-body-sm">
            <span className="fw-semibold">The Outcome: </span>
            Organizations that partner with Csolve Technology on AI adoption see
            reduced operational costs, faster decision cycles, and new
            capabilities that differentiate them in their market.
          </p>
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={7}>
        <PageHeader
          eyebrow="Sectors"
          title="Industries We Transform"
          subtitle="Digital transformation succeeds when technology reflects how each sector actually operates."
        />

        <div>
          {industries.map((industry) => (
            <div key={industry.title} className="industry-row">
              <p className="row-title">{industry.title}</p>
              <p className="text-body-xs">{industry.impact}</p>
            </div>
          ))}
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={8}>
        <PageHeader
          eyebrow="Framework"
          title="Digital Transformation Methodology"
          subtitle="The Csolve Digital Transformation Framework — a structured approach that ensures measurable business value."
        />

        <div>
          {methodology.map((step) => (
            <div key={step.step} className="method-step">
              <div className="method-badge">{step.step}</div>
              <div className="method-body">
                <h3 className="method-title">{step.title}</h3>
                <p className="method-subtitle">{step.subtitle}</p>
                <p className="text-body-xs mt-4" style={{ marginTop: "0.375rem" }}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={9}>
        <PageHeader
          eyebrow="Experience"
          title="Selected Projects & Experience"
          subtitle="Real-world transformations delivering measurable impact across government, education, and enterprise."
        />

        <div>
          {caseStudies.map((project) => (
            <div key={project.title} className="panel-xs case-card">
              <h3 className="case-title">{project.title}</h3>
              <div className="case-cols">
                {["challenge", "solution", "impact"].map((key) => (
                  <div key={key}>
                    <p className="case-key">{key}</p>
                    <p className="text-tiny">{project[key]}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={10}>
        <PageHeader
          eyebrow="Technology"
          title="Technology Expertise"
          subtitle="Modern, enterprise-grade technologies implemented with a business-focused approach."
        />

        <p className="text-body mb-5">
          Csolve Technology combines modern, enterprise-grade technologies with
          business-focused implementation — ensuring solutions are scalable,
          secure, and built for the long term.
        </p>

        <div>
          {techStack.map((item) => (
            <div key={item.layer} className="tech-row">
              <p className="row-title">{item.layer}</p>
              <p className="text-body-xs">{item.technologies}</p>
            </div>
          ))}
        </div>

        <div className="stat-dark-grid">
          {stats.slice(0, 3).map((stat) => (
            <div key={stat.label} className="stat-dark">
              <p className="stat-dark-value">{stat.value}</p>
              <p className="stat-dark-label">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="panel-accent mt-4">
          <h3 className="panel-title">What This Means for You</h3>
          <p className="text-body-xs">
            You gain solutions built on proven, widely adopted technologies —
            supported by a team that understands both the engineering and the
            business context.
          </p>
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={11}>
        <PageHeader
          eyebrow="Differentiators"
          title="Why Csolve Technology"
          subtitle="Why CEOs, government leaders, and enterprise organizations choose us as their transformation partner."
        />

        <div className="grid-2-tight">
          {whyChooseUs.map((item) => (
            <div key={item.title} className="panel-sm">
              <h3 className="panel-title-sm">{item.title}</h3>
              <p className="text-body-xxs">{item.description}</p>
            </div>
          ))}
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={12}>
        <PageHeader
          eyebrow="Partnership"
          title="Strategic Partnership Model"
          subtitle="A long-term technology partner — not a one-time vendor."
        />

        <div className="panel-navy mb-4">
          <h3 className="panel-title-white">Digital Transformation Partnership</h3>
          <p className="text-body-sm">
            Csolve Technology operates as a long-term technology partner — not a
            one-time vendor. Our partnership model is designed for organizations
            that want sustained transformation, not isolated projects.
          </p>
        </div>

        <SectionLabel>How We Partner</SectionLabel>
        <div>
          {partnershipServices.map((service) => (
            <div key={service.area} className="row-line-wide">
              <p className="row-title">{service.area}</p>
              <p className="text-body-xs">{service.value}</p>
            </div>
          ))}
        </div>

        <div className="panel-sm mt-4">
          <h3 className="panel-title-sm">The Partnership Difference</h3>
          <p className="text-body-xs">
            We understand your business challenges before we write a single line
            of code. We design transformation strategies, implement with
            discipline, and continuously improve operations through innovation.
          </p>
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={13}>
        <PageHeader
          eyebrow="Alliances"
          title="Our Partners"
          subtitle="Trusted collaborations that power digital transformation across government, enterprise, education, and technology."
        />

        <p className="text-body mb-6">{partners.intro}</p>

        <div>
          {partners.categories.map((category) => (
            <div key={category.title} className="partner-block">
              <SectionLabel>{category.title}</SectionLabel>
              <div className="grid-3">
                {category.partners.map((partner) => (
                  <div key={partner.name} className="partner-card">
                    <div className="partner-initial">
                      {partner.name.charAt(0)}
                    </div>
                    <p className="partner-name">{partner.name}</p>
                    <p className="partner-rel">{partner.relationship}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="panel-accent mt-4">
          <p className="text-body-xs">
            <span className="fw-semibold">Growing Together: </span>
            With 300+ websites &amp; apps and 30+ corporate systems delivered,
            Csolve Technology continues to expand its partner network — building
            alliances that create lasting value across Africa.
          </p>
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={14}>
        <PageHeader
          eyebrow="Impact"
          title="Community Impact"
          subtitle="Technology for people, not just organizations."
        />

        <p className="text-body mb-5">
          Csolve Technology believes that digital transformation extends beyond
          enterprise walls. We are committed to using technology as a force for
          education, empowerment, and community development.
        </p>

        <div className="grid-2-tight">
          {communityImpact.map((item) => (
            <div key={item.title} className="panel">
              <h3 className="panel-title-accent">{item.title}</h3>
              <p className="text-body-xs">{item.description}</p>
            </div>
          ))}
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={15}>
        <PageHeader
          eyebrow="Forward"
          title="Future Vision"
          subtitle="Building intelligent organizations for Africa's digital future."
        />

        <div className="panel-navy mb-4">
          <h3 className="panel-title-white">Building Intelligent Organizations</h3>
          <p className="text-body-sm">
            The next era of enterprise success belongs to organizations that
            think, adapt, and operate intelligently. Csolve Technology is
            building toward that future — for our partners and for Africa.
          </p>
        </div>

        <div className="grid-2-tight">
          {futureVision.map((item) => (
            <div key={item.title} className="panel-sm">
              <h3 className="panel-title-sm">{item.title}</h3>
              <p className="text-body-xxs">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="panel-accent mt-4">
          <h3 className="panel-title-sm">Our Promise</h3>
          <p className="text-body-xs">
            Csolve Technology will remain at the forefront of Africa&apos;s
            digital transformation — empowering organizations to become
            intelligent, resilient, and ready for what comes next.
          </p>
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={16}>
        <PageHeader
          eyebrow="Leadership"
          title="Founding Team & Leadership"
          subtitle="Technology and business professionals committed to building solutions that create lasting impact."
        />

        <div>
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

        <div className="panel-muted mt-5">
          <h3 className="panel-title">Our Team</h3>
          <p className="text-body-xs">
            Technology professionals across software engineering, artificial
            intelligence, enterprise systems, cloud infrastructure,
            cybersecurity, digital platforms, IT consulting, digital education,
            and social media management — backed by a track record of 300+
            websites &amp; apps and 30+ corporate systems delivered.
          </p>
        </div>
      </ProfilePage>

      <ProfilePage pageNumber={17} variant="cover">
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
              Let&apos;s Build the Future Together
            </h2>
            <p className="contact-intro">
              Whether you are a CEO seeking operational transformation, a
              government leader modernizing public services, or an enterprise
              organization ready to scale — Csolve Technology, Africa&apos;s
              leading technology company, is your strategic partner.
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
