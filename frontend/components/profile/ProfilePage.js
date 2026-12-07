export function ProfilePage({
  children,
  pageNumber,
  variant = "content",
  className = "",
}) {
  return (
    <section
      className={`profile-page ${
        variant === "cover" ? "profile-page-cover" : "profile-page-content"
      } ${className}`.trim()}
      data-page={pageNumber}
    >
      {children}
      {variant === "content" && (
        <footer className="profile-footer">
          <span className="profile-footer-brand">
            <img
              src="/assets/img/csolve-icon.png"
              alt=""
              width={16}
              height={16}
            />
            Csolve Technology
          </span>
          <span className="profile-footer-page">{pageNumber}</span>
        </footer>
      )}
    </section>
  );
}

export function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="page-header">
      {eyebrow && <p className="page-header-eyebrow">{eyebrow}</p>}
      <h2 className="page-header-title">{title}</h2>
      {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
      <div className="page-header-rule" />
    </header>
  );
}

export function SectionLabel({ children, light = false }) {
  return (
    <h3 className={`section-label${light ? " light" : ""}`}>{children}</h3>
  );
}
