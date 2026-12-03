# Professional Resume Expansion and Djinni Reconciliation

This is the implementation plan updated on December 2, 2026. It is based on the [original product plan](2026-12-02-resume-rework-source.md) and incorporates the candidate’s seven approved decisions.

**Status:** Sections 1–20 approved. Section 21 is next.

**Review sequence:** Each of the 24 numbered sections is a separate approval step. Present the result of the current section and wait for approval before starting the next. Section 20 describes the workstreams within the plan.

**Goal:** Present a Full-Stack Developer with 10+ years of commercial web development and established senior Magento and Hyvä expertise. Deliver an eight-section website, three matching PDF downloads and a ready-to-apply Djinni reconciliation report.

**Architecture:** Keep the static TARS, Gulp, Handlebars, SCSS and plain JavaScript pipeline. Use the same localized component data for the visible resume and discovery outputs. Preserve existing site behavior and keep the GitHub Pages canonical URL.

## Plan legend

| Marker | Meaning |
| --- | --- |
| **P0** | Core work that establishes the resume’s positioning and factual accuracy |
| **P1** | Required content and deliverables that build on the core work |
| **P2** | Final design and metadata refinements that are part of acceptance |
| `[ ]` | Acceptance criterion pending verification |
| `[x]` | Acceptance criterion verified |
| **Deferred** | Work tracked for a later phase, such as the named Job Application Tracker entry |

## 1. Project objective

Rework the resume to present a Full-Stack Developer with 10+ years of commercial web development, senior Magento and Hyvä expertise, and broader frontend and backend experience.

The updated resume must:

- Preserve established professional credibility.
- Expand professional positioning beyond Magento.
- Accurately represent modern frontend and backend competencies.
- Reconcile factual information with Djinni and prepare proposed changes for approval.
- Demonstrate transferable software engineering expertise.
- Distinguish commercial experience from independent projects and developing competencies.
- Improve information hierarchy and recruiter readability.
- Maintain professional visual consistency across website and PDF versions.

### Section 1 review checkpoint

- **Positioning:** Use 10+ years for total commercial web development. Preserve senior Magento and Hyvä expertise, historical titles, and verified achievements. Identify the context for broader skills before publishing them.
- **Deliverables:** Produce an eight-section resume on the existing website, matching English, Russian, and Ukrainian PDFs, and consistent machine-readable content. Prepare the Djinni field comparison for separate approval. Record Job Application Tracker in the Projects backlog.
- **Baseline:** The working tree was clean when this review began. The resume currently leads with Magento and already shows English at C1. The latest Djinni read showed `Full-Stack Developer / Magento, PHP, React, Vue.js`. Use this observed value as the baseline for the eventual comparison.
- **Approval:** The candidate approved the objective and deliverable scope. Section 2 covers the headline, subtitle, and positioning.

---

# 2. Professional positioning

## 2.1. Current positioning

The existing resume primarily presents the candidate as:

Senior Magento 2 Full-Stack Developer

Although this accurately represents the candidate's established specialization, it does not sufficiently communicate the broader professional profile.

The current resume underrepresents:

- Modern JavaScript application development.
- React and Vue ecosystems.
- Standalone backend application development.
- General-purpose software architecture.
- Modern full-stack engineering practices.
- AI-assisted software development.
- Professional adaptability across technology ecosystems.

## 2.2. Target positioning

Present the candidate as an experienced Full-Stack Developer whose strongest commercial specialization is Magento and Hyvä. Use Adobe Commerce to identify the broader ecosystem.

The candidate should be relevant to opportunities involving:

- Full-Stack Development.
- Frontend Engineering.
- PHP Backend Development.
- Magento and Adobe Commerce.
- Hyvä Development.
- React and Vue applications.
- E-commerce engineering.
- Software architecture.
- Performance engineering.
- Technical leadership.

## 2.3. Approved professional headline

On the website and in the PDF, use **Full-Stack Developer** with a separate **Magento · PHP · React · Vue.js** subtitle. Translate the role naturally in Russian and Ukrainian while keeping the technology line shared.

For a single professional-title field, use **Full-Stack Developer | Magento, PHP, React, Vue.js** where supported. On Djinni, the approved position is **Full-Stack Developer / Magento, PHP, React, Vue.js**.

Use **10+ years of commercial web development** for overall tenure. Apply senior positioning to established Magento expertise and preserve historical employment titles verbatim. The subtitle identifies the technical domains represented in the resume. Explain commercial React and independent Vue.js use in the supporting copy.

## 2.4. Professional narrative

The resume must communicate the following narrative:

An experienced software engineer with a strong commercial foundation in Magento, PHP, JavaScript, e-commerce architecture, and performance engineering, capable of applying established engineering principles across modern frontend and full-stack technology ecosystems.

Avoid presenting the candidate as:

- A Magento developer attempting to abandon Magento.
- A Junior developer starting a new career.
- An expert in every listed technology.
- A generalist without a clear specialization.
- A developer whose primary competency is operating AI tools.

### Section 2 review checkpoint

- The website now uses the localized **Full-Stack Developer** headline and the shared **Magento · PHP · React · Vue.js** subtitle. The browser title uses the single-field version.
- The supporting copy assigns **10+ years** to commercial web development, applies senior positioning to Magento and Hyvä, and distinguishes commercial React from independent Vue.js. Historical job titles remain intact.
- PDF exports are due in Section 15. Djinni changes are reviewed in Section 18.

---

# 3. Information architecture

## 3.1. Target resume structure

### Header

- Candidate's name.
- Professional title.
- Separate technology subtitle.
- Professional summary.
- Contact information.
- Professional links.
- Location.

### 01. Employment History

Commercial employment history and professional responsibilities.

### 02. Selected Achievements

Quantifiable professional accomplishments.

### 03. Magento Engineering Experience

Established Magento, Hyvä and e-commerce specialization in the broader Adobe Commerce ecosystem.

### 04. Technical Leadership

Architecture, mentoring, technical ownership, and stakeholder communication.

### 05. Modern Full-Stack Development

Modern frontend and backend engineering, with commercial and independent experience identified in the copy. Named project entries are deferred.

### 06. AI-Assisted Engineering

Professional application of AI-assisted software development workflows.

### 07. Technical Skills

Structured and expanded technical competency inventory.

### 08. Languages

Verified language proficiency.

### Reading order and layout

| Surface | Order |
| --- | --- |
| Wide screens | Sections 01–06 in the main column. Technical Skills (07) and Languages (08) in the sidebar. |
| Narrow screens and print | One column in numbered order, from Employment History to Languages. |

Use the numbered order in the HTML so keyboard and assistive-technology navigation follow the same sequence as print. Sections 05 and 06 are added when their content is approved in the corresponding plan sections.

## 3.2. Information hierarchy

The most important information must appear first.

A recruiter reviewing the resume for 10–20 seconds should immediately understand:

- The candidate's professional identity.
- Overall commercial experience.
- Strongest technical competencies.
- Modern frontend and backend capabilities.
- Quantifiable engineering achievements.
- Suitability for broader Full-Stack positions.

The new sections must expand the existing professional narrative rather than make the resume feel like several disconnected resumes combined into one.

### Section 3 review checkpoint

- **Employment History** owns role titles, dates, employers, and role-specific work. **Selected Achievements** owns the strongest measured outcomes.
- **Magento Engineering Experience** explains the implementation behind the specialization. **Technical Leadership** covers architectural decisions, reviews, mentoring, and ownership.
- **Modern Full-Stack Development** adds commercial and independent context. **AI-Assisted Engineering** covers workflows and developer-led verification.
- **Technical Skills** provides a scannable index. **Languages** keeps current proficiency separate from the dated TOEFL result.
- The named Job Application Tracker is deferred in [the Projects backlog](../../../BACKLOG.md).

---

# 4. Header redesign

## 4.1. Candidate identity

Preserve the existing recognizable visual identity of the resume.

The candidate's name must remain the primary visual element.

The professional title must be immediately visible and have sufficient visual prominence.

## 4.2. Professional summary

Replace the exclusively Magento-oriented summary with a broader professional introduction.

Recommended content direction:

> Full-Stack Developer with 10+ years of commercial web development and senior-level Magento and Hyvä expertise. Delivered 20+ Magento 2 storefronts and led performance work across 10+ enterprise projects. Built commercial React interfaces, PHP modules and REST API integrations, and developed an application independently with Vue.js.

The final summary should:

- Be concise.
- Include measurable achievements.
- Establish commercial seniority.
- Introduce modern Full-Stack capabilities.
- Preserve Magento as an established specialization.
- Avoid unsupported claims.
- Avoid excessive technology enumeration.

Use approximately 50–90 words.

## 4.3. Contact information

Preserve verified contact information and professional links.

Maintain consistent presentation of:

- Email.
- LinkedIn.
- GitHub, where appropriate.
- Location.
- Public resume URL.

Do not add unverified contact information.

Do not introduce an explicit preferred-working-format statement into the professional summary or career positioning.

The existing location information may be retained.

### Section 4 review checkpoint

- Grouped the name, role, technology subtitle, and location above the professional summary. The profile and action controls retain their existing behavior.
- The summary now foregrounds **20+ storefronts**, **10+ enterprise projects**, and a shared theme library used by **12 storefronts**. It distinguishes commercial React interfaces from independent Vue.js development.
- The canonical resume URL is visible and clickable in print. The three downloadable PDFs will be regenerated in Section 15.

---

# 5. Employment History

## 5.1. General requirements

Preserve the existing chronological employment history.

Do not invent employers, responsibilities, project histories, or employment dates.

Distinguish actual commercial employment from independent learning projects.

## 5.2. Freelance Developer

April 2026 — Present

Self-employed

Preserve existing responsibilities:

- Magento 2 development.
- Custom PHP modules.
- Storefront functionality.
- React.js interfaces.
- WordPress customization.

Expand this entry only where additional commercial work is explicitly documented or confirmed.

Do not automatically attribute independent Node.js, Vue.js, PostgreSQL, or AI-assisted projects to freelance employment.

## 5.3. Senior Magento 2 Developer

April 2017 — April 2026

StudioRaz, Israel

Preserve the established engineering responsibilities:

- Shared theme library adopted by 12 storefronts.
- Custom Magento 2 PHP modules.
- Third-party REST API integrations.
- Checkout customization.
- Storefront engineering.
- Frontend architecture.
- Technical decision-making.
- Code reviews.
- Performance standards.

Where appropriate, emphasize transferable engineering capabilities rather than platform-specific implementation details alone.

Highlight:

- Modular software architecture.
- Reusable component systems.
- Business logic implementation.
- Integration engineering.
- Performance optimization.
- Technical ownership.
- Collaboration with business stakeholders.

## 5.4. Freelance Developer

2015 — April 2017

Self-employed

Preserve:

- Vanilla JavaScript development.
- Frontend feature implementation.
- Angular application interfaces.
- Connecting application views and user interactions to data.

This entry establishes the candidate's broader web development background before the long-term Magento specialization.

### Section 5 review checkpoint

- The three roles retain their titles, order, employers, locations and dates.
- The StudioRaz bullets foreground reusable architecture adopted by 12 storefronts, PHP business logic, REST APIs, checkout work and ownership of frontend standards.
- React and WordPress remain under current freelance work. Vanilla JavaScript and Angular remain under the earlier freelance role. Stakeholder examples belong in Technical Leadership unless evidence ties a specific example to an employer.

---

# 6. Selected Achievements

## 6.1. General design

This section must remain one of the strongest elements of the resume.

Prioritize measurable engineering outcomes over generic responsibilities.

Each achievement should communicate:

- What was delivered.
- The scale of the work.
- The engineering contribution.
- The measurable result, where available.

## 6.2. Mandatory quantitative achievements

| Achievement | Verified result |
|---|---|
| Magento storefront delivery | 20+ storefronts |
| Enterprise performance optimization | 10+ projects |
| Shared theme architecture | Adopted by 12 storefronts |
| Mobile Lighthouse improvement | Approximately 30 to 90 |
| Cumulative Layout Shift | Measured values as low as 0 |
| Luma to Hyvä migrations | 5+ projects |
| Hyvä compatibility modules | 25+ modules |
| Custom Page Builder content types | 5 |
| Developer mentoring | 4 developers |

Keep all nine figures consistent across the website, every PDF, and the Djinni report. Existing Djinni Highlights already match these figures. Give each metric a clear home in achievements, employment or leadership and use emphasis that survives text extraction.

## 6.3. Architecture achievements

Emphasize the shared theme architecture as evidence of:

- Reusable software design.
- Component standardization.
- Modular architecture.
- Maintainability.
- Cross-project consistency.
- Engineering efficiency.

Do not invent percentages for cost reductions, delivery acceleration, or code duplication.

## 6.4. Performance achievements

Preserve the existing Lighthouse and Core Web Vitals results.

Explain that the performance work involved:

- Legacy application modernization.
- Rendering optimization.
- Module refactoring.
- Third-party integration optimization.
- JavaScript and CSS bottleneck investigation.
- Architectural improvements.

Do not claim that all projects achieved identical Lighthouse or CLS results.

## 6.5. Achievement presentation

Quantitative results should receive stronger visual emphasis than surrounding descriptive text.

Avoid decorative dashboards or excessive statistical cards that would undermine the professional resume format.

The achievements must remain understandable when printed in monochrome and when extracted as plain text.

### Section 6 review checkpoint

- Achievement headings foreground storefront delivery, mobile Lighthouse, Hyvä migrations and modules, and Page Builder. The performance entry keeps the project count, page types and lowest measured CLS in the description.
- The shared theme metric stays under StudioRaz and the mentoring metric stays under Technical Leadership.
- The build regenerates the English achievement entries in `llms.txt` from the same data. The three downloadable PDFs are scheduled for Section 15 and the Djinni reconciliation report for Section 18.

---

# 7. Magento Engineering Experience

## 7.1. Section objective

Keep Magento 1/2 as the established commercial specialization. Use Adobe Commerce as ecosystem terminology. Specific licensed Adobe Commerce, Adobe Commerce Cloud and edition-exclusive functionality require verified evidence. Enterprise scale alone is insufficient to identify an edition.

This section must communicate depth of expertise without dominating the entire resume.

## 7.2. Content groups

### Backend and Business Logic

- Custom Magento 1/2 modules.
- PHP business logic.
- Dependency injection.
- Plugins.
- ViewModels.
- MySQL.
- REST API integrations.
- Checkout customization.
- Debugging and issue investigation.

### Storefront Architecture

- XML layouts.
- Theme inheritance.
- Layout fallback.
- Parent-child theme architecture.
- Reusable storefront components.
- Magento UI library.
- Blank and Luma themes.

### Hyvä Ecosystem

- Hyvä Themes.
- Hyvä UI.
- Alpine.js.
- Tailwind CSS.
- Magewire.
- Third-party compatibility modules.
- Luma-to-Hyvä migrations.

### Third-Party Integrations

- Extension customization.
- Integration compatibility.
- Resolving module conflicts.
- Preserving business-critical functionality during modernization.

Preserve verified extension ecosystem references, including Mirasvit, Amasty, and Ubertheme.

### CMS and Storefront Functionality

- Magento Page Builder.
- Custom content types.
- Widgets.
- UI components.
- Email templates.
- Checkout workflows.

### Performance Engineering

- Lighthouse.
- Core Web Vitals.
- Rendering performance.
- Legacy frontend modernization.
- Third-party widget optimization.

## 7.3. Content constraints

Do not remove important Magento-specific terminology merely to make the resume more generic.

Do not convert Magento-specific experience into unsupported claims about other platforms.

The section should demonstrate that the candidate's broader architectural capabilities originate from real commercial engineering experience.

### Section 7 review checkpoint

- The six planned engineering groups appear in English, Russian, and Ukrainian using the existing section layout.
- Adobe Commerce describes the extension ecosystem. Magento 1 and 2 identify the module development experience, with dependency injection, plugins, and ViewModels scoped to Magento 2.
- The section describes engineering work and tools. The quantified performance and delivery results remain under Selected Achievements.

---

# 8. Technical Leadership

## 8.1. Section objective

Communicate engineering maturity independently of technology specialization.

Technical leadership is one of the candidate's principal transferable strengths.

## 8.2. Architecture and technical decisions

Represent verified experience involving:

- Architectural decision-making.
- Reusable engineering patterns.
- Maintainable software design.
- Evaluating technical constraints.
- Balancing engineering quality and business requirements.
- Identifying delivery risks.

## 8.3. Code reviews and mentoring

Preserve the documented mentoring of four developers.

Highlight:

- PHP debugging.
- Hyvä development.
- Alpine.js.
- Code review.
- Engineering standards.
- Knowledge sharing.

## 8.4. Technical ownership

Communicate responsibility across the development lifecycle:

- Requirements analysis.
- Technical planning.
- Implementation.
- Integration.
- Quality assurance responsibilities where documented.
- Deployment.
- Maintenance.

## 8.5. Stakeholder communication

Preserve experience communicating with business stakeholders.

Highlight the ability to explain:

- Technical constraints.
- Performance metrics.
- Core Web Vitals.
- Conversion-related considerations.
- Delivery risks.
- Engineering trade-offs.

Do not introduce unsupported management responsibilities, team sizes, or formal management titles.

### Section 8 review checkpoint

- The four entries cover architecture decisions, code review and mentoring, delivery ownership, and stakeholder communication in all three locales.
- The mentoring entry preserves the verified figure of 4 developers. Delivery ownership covers requirements through deployment. Maintenance appears as an architectural consideration. Dedicated QA and post-release ownership would require separate evidence.

---

# 9. Modern Full-Stack Development — New Section

## 9.1. Section objective

This is the most important new section of the resume expansion.

Its purpose is to demonstrate that the candidate's technical capabilities extend beyond Magento-specific development.

The section must establish a credible transition from platform-oriented engineering to general-purpose application development.

It should demonstrate:

- Modern frontend development.
- Standalone backend development.
- Client-server application architecture.
- Database-driven applications.
- Authentication and authorization.
- API design.
- Application state management.
- Software engineering principles.
- Independent application development at a general level.

## 9.2. Modern Frontend Engineering

Represent verified experience and demonstrated competencies involving:

- JavaScript ES6+.
- TypeScript.
- React.
- Vue 3.
- Angular.
- Component-based architecture.
- Application state management.
- Client-side routing.
- Responsive interfaces.
- Accessibility.
- Reusable UI components.
- Modern frontend tooling.

Tie commercial React.js to freelance work from April 2026 and commercial Angular to the 2015–April 2017 role. Treat Vue.js as independent experience. Keep TypeScript in Technical Skills without assigning it to a commercial role or quoting a duration.

Do not imply that the candidate has held a Senior React or Senior Vue position unless supported by the employment history.

## 9.3. Standalone Backend Engineering

Represent verified experience involving:

- PHP.
- Object-oriented programming.
- REST APIs.
- MySQL.
- Database-driven applications.
- Authentication.
- Authorization and data ownership.
- Business logic.
- Data persistence.
- Layered application architecture.

Include PDO, SOLID principles, and separation of concerns where supported by project evidence.

The purpose is to demonstrate backend competencies that are not dependent on Magento's application framework.

## 9.4. Independent development and deferred project entry

Describe independent Vue.js application development at a general level. Keep it distinct from the employment history. Commercial PHP, MySQL and REST API work may be discussed as transferable backend experience.

Defer the named **Job Application Tracker** entry. When implementation is authorized, create a root `BACKLOG.md` with a **Projects** todo to evaluate it as an **Independent Full-Stack Project**. Record that the last documented stack was Vue 3, Pinia, Vue Router, Vite and JavaScript with PHP 8.5, Fat-Free Framework, PDO and MySQL. The historical paths `/vue-test/vue-project` and `/php-api` are leads for finding the code.

When the project is taken up, verify the repository or local path, branch, version-specific stack and features before describing them publicly. Check authentication, user-scoped CRUD, archiving and restoration, routing, state, persistence and backend layers against the code. A public link is optional and requires permission. Treat it as independent engineering work. Commercial use, deployment and paying customers are unverified.

## 9.5. Technology evidence and classification

Classify individual skills as **established commercial experience**, **demonstrated independent project experience**, **confirmed working knowledge**, **developing competency**, or **unverified competency**. Publish the first three with accurate context. Include developing skills selectively when relevant. Collect unverified skills in the reconciliation report and keep them out of public resume content.

- **Commercial:** Magento 1/2, PHP, MySQL, JavaScript, HTML and CSS, React.js, Angular, WordPress, Hyvä, Alpine.js, Tailwind CSS, REST API integrations, storefront architecture, performance engineering and technical leadership.
- **Independent:** Vue.js. Evaluate version-specific skills such as Pinia and Vue Router with the deferred project.
- **Approved inventory entry:** TypeScript. Keep it without a duration or employer attribution.
- **Classification pending:** Next.js, Node.js and PostgreSQL, along with individual claims for Express.js, NestJS, Nuxt, Redis, Redux, Redux Toolkit, Vitest, Cypress, Bun, WooCommerce, CSS Modules, Sass, LESS, Postman, ESLint and Prettier. Check each against relevant evidence and report any open items. Using a tool in a repository can support a narrow workflow claim when the candidate’s usage is known.

Existing Djinni skill tags remain as they are. List any disputed or unsupported tag in the reconciliation report.

## 9.6. Professional experience durations

Particular attention is required for the following Djinni values:

| Technology | Existing Djinni value |
|---|---:|
| React | 3 years |
| TypeScript | 3 years |
| Next.js | 4 years |
| Node.js | 4 years |
| PostgreSQL | 4 years |

These values must not be automatically copied into the resume.

Verify:

- Actual usage periods.
- Commercial versus independent experience.
- Relevant projects.
- Nature and depth of involvement.
- Whether the duration represents continuous or intermittent usage.

Record the unresolved durations in the report. Keep React and TypeScript in their approved contexts without years. Next.js, Node.js and PostgreSQL require an established experience classification before public inclusion.

## 9.7. Section design

Use the existing visual language of the resume.

Organize content into clearly identifiable groups:

- Frontend Engineering.
- Backend Engineering.
- Independent application development at a general level.

A named project card is outside this phase.

Avoid using the words Junior, Trainee, Beginner, or Aspiring as general professional labels.

### Section 9 review checkpoint

- Modern Full-Stack Development follows Technical Leadership and uses the existing section and list styles.
- The copy ties React.js and Angular to their approved freelance periods, describes commercial backend work, and gives a general account of independent Vue.js and PHP application development.
- TypeScript stays in Technical Skills. The backlog records the last documented Job Application Tracker stack and the project-specific claims to verify before publication. Skill classifications and durations still requiring confirmation are tracked in Sections 9.5 and 9.6 for reconciliation.

---

# 10. AI-Assisted Engineering — New Section

## 10.1. Section objective

Demonstrate the candidate's ability to use modern AI-assisted development workflows as a professional engineering productivity tool.

AI should be presented as an extension of existing engineering expertise, not a replacement for it.

## 10.2. Relevant tools

Review the verified usage of:

- Codex.
- Claude Code.
- Cursor.
- MCP-enabled development workflows.

Include these tools where actual use is verified. Use generalized examples drawn from resume modernization and MCP-assisted source reconciliation. Naming the project or disclosing internal details requires candidate approval. Treat the examples as engineering workflows without attributing them to commercial AI work.

## 10.3. Engineering applications

Describe practical AI-assisted workflows involving:

### Requirements and Planning

- Requirements analysis.
- Technical task preparation.
- Specification development.
- Implementation planning.

### Software Architecture

- Architectural analysis.
- Evaluating alternative approaches.
- Identifying dependencies.
- Reviewing architectural constraints.

### Implementation

- Assisted development.
- Repetitive task automation.
- Code generation where appropriate.
- Application feature development.

### Refactoring and Maintenance

- Legacy code analysis.
- Refactoring preparation.
- Dependency investigation.
- Maintainability improvements.

### Debugging and Quality

- Error investigation.
- Root cause analysis.
- Code review assistance.
- Test preparation where applicable.
- Validation of generated changes.

### Documentation

- Technical documentation.
- Implementation specifications.
- Engineering decision records.

## 10.4. Human engineering responsibility

The section should communicate that the developer remains responsible for:

- Architectural decisions.
- Technical correctness.
- Security considerations.
- Reviewing generated changes.
- Validating implementation results.
- Maintaining engineering standards.

Do not imply that AI independently replaces professional engineering judgment.

## 10.5. Recommended wording direction

> AI-assisted software engineering using Codex, Claude Code, Cursor, and MCP integrations to support technical planning, architecture analysis, implementation, refactoring, debugging, and code review. Emphasis on developer-led technical decisions, validation of generated changes, and maintainable engineering outcomes.

Use this as a content direction rather than mandatory final wording.

## 10.6. Content constraints

Do not claim:

- Measured productivity improvements without evidence.
- AI engineering or machine learning specialization.
- Professional LLM application development unless demonstrated.
- Commercial experience durations that have not been verified, including the AI-tool durations currently shown on Djinni.
- Autonomous development capabilities beyond actual usage.

## 10.7. Visual design

This section should be more compact than Employment History or Magento Engineering Experience.

Avoid:

- AI-generated illustrations.
- Robot imagery.
- Excessive tool logos.
- Marketing language.
- Futuristic visual effects.

Maintain the same professional engineering-oriented style as the remaining resume.

### Section 10 review checkpoint

- The section follows Modern Full-Stack Development. Three entries cover planning and architecture, implementation and verification, and MCP workflows and documentation in all three locales.
- Codex and Model Context Protocol (MCP) are supported by the documented workflows. Actual usage of Claude Code and Cursor and the tool durations listed on Djinni still require confirmation for the reconciliation report.
- The copy describes developer-led decisions and verification of changes using generalized examples.

---

# 11. Technical Skills — Full Reorganization

## 11.1. Section objective

Transform the existing skill inventory into a comprehensive, organized representation of the candidate's technical profile.

The section should support:

- Human readability.
- Recruiter keyword searches.
- ATS compatibility.
- Accurate professional positioning.
- Synchronization with Djinni.
- Clear separation of technical domains.

## 11.2. Proposed skill taxonomy

### Programming Languages

- JavaScript.
- TypeScript.
- PHP.
- SQL, if verified.

### Frontend Engineering

- React.
- Vue.js.
- Angular.
- Alpine.js.
- jQuery.
- Knockout.js.
- Semantic HTML.
- CSS.
- Responsive web development.
- Component-based architecture.

Review additional frameworks and libraries against available evidence.

### Frontend Frameworks and State Management

- Next.js.
- Nuxt.
- Redux.
- Redux Toolkit.
- Pinia.
- Vue Router.

Include only verified competencies, using the appropriate experience classification.

### Styling and UI Engineering

- Tailwind CSS.
- CSS Modules.
- Sass.
- LESS.
- SVG.
- Icon fonts.
- RTL layouts.
- WCAG.
- Web accessibility.
- Pixel-perfect implementation.

### Backend Engineering

- PHP.
- REST APIs.
- Authentication.
- Authorization.
- Object-oriented programming.
- SOLID principles.
- Dependency injection.
- Business logic.
- Layered application architecture.

Review Node.js, Express.js, and NestJS separately before including them as established competencies.

### Databases and Data Management

- MySQL.
- PDO.
- Relational database concepts.
- PostgreSQL, if verified.
- Redis, if verified.

### Magento and Adobe Commerce

- Magento 1/2.
- Custom module development.
- Dependency injection.
- Plugins.
- ViewModels.
- XML layouts.
- Theme inheritance.
- UI components.
- Widgets.
- RequireJS.
- JavaScript mixins.
- Page Builder.
- Checkout customization.
- Third-party extension integration.

### Hyvä Ecosystem

- Hyvä Themes.
- Hyvä UI.
- Hyvä compatibility modules.
- Alpine.js.
- Tailwind CSS.
- Magewire.
- Luma-to-Hyvä migration.

### CMS and E-commerce

- Magento.
- Adobe Commerce.
- WordPress.
- WooCommerce, if verified.
- Custom themes.
- Extension customization.
- Storefront development.

### Software Architecture

- Modular architecture.
- Reusable components.
- Separation of concerns.
- Design patterns.
- Maintainability.
- Technical ownership.
- Software integration.
- Architecture evaluation.

### Performance Engineering

- Core Web Vitals.
- Lighthouse.
- Google PageSpeed Insights.
- Rendering optimization.
- JavaScript optimization.
- CSS optimization.
- Technical auditing.
- Legacy code refactoring.

### Development and Build Tools

- Git.
- GitHub.
- Docker.
- DDEV.
- Composer.
- Vite.
- npm.
- Gulp.
- Grunt.
- Xdebug.
- GitHub Actions.
- CI/CD.

Review additional tools such as Bun, Postman, ESLint, and Prettier against actual usage.

### Testing and Quality Assurance

Include verified competencies involving:

- Debugging.
- Code review.
- Test preparation.
- Application validation.
- Vitest.
- Cypress.

Do not claim testing-framework expertise solely because a technology appears as a Djinni skill tag.

### AI-Assisted Engineering

- Codex.
- Claude Code.
- Cursor.
- MCP integrations.
- AI-assisted planning.
- Refactoring workflows.
- Code analysis.
- Development assistance.

### Professional Tools and Environment

- Jira.
- Confluence, if verified.
- Figma, if verified.
- Linux.
- macOS.
- Windows / WSL.

## 11.3. Skill prioritization

The most professionally important skills must receive the greatest visual prominence.

Priority should approximately follow:

1. Established commercial specialization.
2. Transferable software engineering competencies.
3. Demonstrated modern application development.
4. Supporting development tools.
5. Developing or supplementary competencies.

Avoid allowing minor tools or currently developing technologies to visually compete with established strengths such as PHP, JavaScript, Magento, Hyvä, architecture, and performance engineering.

## 11.4. Skill duplication

Some technologies legitimately belong to multiple domains.

For example:

- Alpine.js belongs to frontend engineering and the Hyvä ecosystem.
- PHP belongs to programming languages, backend engineering, and Magento.
- Tailwind CSS belongs to styling and Hyvä.

Avoid unnecessary repetition in the final inventory.

Preserve duplication only when it meaningfully explains a technology's professional context.

## 11.5. Skill proficiency representation

Do not introduce:

- Arbitrary percentage ratings.
- Five-star skill ratings.
- Subjective proficiency bars.
- Unsupported years of experience.
- Artificial numerical scores.

Where proficiency distinctions are required, prefer meaningful evidence-based classifications such as:

- Commercial experience.
- Independent project experience.
- Working knowledge.

These distinctions must reflect actual experience rather than arbitrary assessment.

### Section 11 review checkpoint

- Ten groups lead with Magento and Hyvä, followed by programming languages, backend and databases, architecture and code quality, performance, frontend and CMS, UI and accessibility, AI-assisted workflows, and supporting tools.
- Vue.js is identified as independent development. TypeScript stays in the inventory without an employer or duration. Sass (SCSS) is listed as a supporting tool based on work in this repository.
- Carry the open classifications and experience durations in Sections 9.5 and 9.6 into the reconciliation report. Project-specific backend and frontend tooling claims remain in the Projects backlog pending source verification.
- The existing build reads the same skills inventory for the page, translations, JSON-LD, and `llms.txt`.

---

# 12. Languages

## 12.1. Current proficiency

The website, all three PDFs and the current Djinni language field already show **English — C1 (Advanced)**. Preserve this level in localized website copy, all PDFs, JSON-LD and `llms.txt`. Keep Ukrainian and Russian at Native. Values indicating no proficiency are outside the resume language list.

## 12.2. Historical TOEFL result

Record the historical result separately as **TOEFL iBT: 90/120 — June 2026**, with June 27, 2026 as the documented test date. The current tooltip incorrectly attaches CEFR C1 to that score. Display the score and date without a CEFR classification unless verified against the official report. Keep current proficiency and the test result distinct in each locale and wherever the historical result is shown.

### Section 12 review checkpoint

- English C1 and both native language levels remain in all three locales. On the website, activating the C1 badge opens the TOEFL panel with the shared score, localized test date and section breakdown.
- The print layout and `llms.txt` display the dated TOEFL score separately from the proficiency levels. The score carries no CEFR classification. JSON-LD reports current proficiency. Refreshing the downloadable PDFs is scheduled for Section 15.

---

# 13. Visual Design Requirements

## 13.1. Overall design direction

Preserve the recognizable professional identity of the current resume while accommodating the expanded information architecture.

The visual result should feel:

- Professional.
- Technical.
- Mature.
- Structured.
- Minimalistic.
- Readable.
- Internationally appropriate.
- Suitable for experienced software engineers.

Avoid redesigning the resume into a generic portfolio landing page.

The resume itself must remain the central product.

## 13.2. Visual hierarchy

Maintain a consistent hierarchy:

1. Candidate identity.
2. Professional title.
3. Professional summary.
4. Major numbered sections.
5. Subsection headings.
6. Employment and project titles.
7. Quantitative achievements.
8. Supporting descriptions.
9. Secondary metadata.

Every content level must have a clear visual distinction.

## 13.3. Section numbering

Preserve and extend the existing numbered section system:

- 01. Employment History
- 02. Selected Achievements
- 03. Magento Engineering Experience
- 04. Technical Leadership
- 05. Modern Full-Stack Development
- 06. AI-Assisted Engineering
- 07. Technical Skills
- 08. Languages

Section numbering and terminology must remain consistent across all supported resume representations.

## 13.4. Typography

Maintain a professional, readable typography system.

Requirements:

- Clear heading hierarchy.
- Consistent font weights.
- Comfortable body-text line height.
- Strong contrast.
- Readable secondary information.
- Consistent treatment of technical terminology.
- Correct rendering of special characters, including Hyvä.
- No excessive font-size reduction to accommodate added content.

Avoid decorative typography that reduces readability.

## 13.5. Spacing

Maintain consistent:

- Section spacing.
- Paragraph spacing.
- List spacing.
- Heading spacing.
- Content indentation.
- Page margins.
- Alignment.

Longer content must not result in visually compressed sections.

Prioritize comfortable reading over artificially minimizing document length.

## 13.6. Color system

Preserve the existing recognizable color identity unless a change is necessary for readability or accessibility.

Use color primarily for:

- Visual hierarchy.
- Section distinction.
- Links.
- Subtle emphasis.
- Important numerical achievements.

Avoid introducing multiple unrelated accent colors for different technology categories.

Apply the repository’s WCAG 2.2 AAA contrast requirements in both themes and settled interaction states. Preserve keyboard focus behavior and respect the reduced-motion preference.

## 13.7. Icons and visual elements

Use icons selectively and consistently.

Icons may support:

- Contact information.
- Professional links.
- Navigation.
- Existing resume functionality.

Do not introduce decorative technology-logo collections.

All essential information must remain understandable without icons.

## 13.8. Achievement emphasis

Important numerical results may receive differentiated typography.

For example:

- 20+ delivered storefronts.
- 25+ compatibility modules.
- 12 storefronts using shared architecture.
- Approximately 30 to 90 Lighthouse improvement.

Emphasis must not interrupt natural reading order or create an excessively promotional visual style.

### Section 13 review checkpoint

- The eight major headings use a dedicated number gutter so wrapped titles stay aligned with their content. Section numbers and achievement figures use tabular numerals, and major headings use a consistent weight.
- The existing typography scale, theme palette, icon set, and 1024px section layout breakpoint remain in use. Downloadable PDF pagination is scheduled for Section 15.

---

# 14. Responsive Website Experience

## 14.1. Desktop presentation

The resume must provide:

- Comfortable reading width.
- Clear section boundaries.
- Consistent alignment.
- Logical navigation.
- Readable technical skill groups.
- Clear separation between employment, achievements and general independent development.

## 14.2. Tablet presentation

Preserve the complete information hierarchy without requiring excessive horizontal scrolling or compressed typography.

## 14.3. Mobile presentation

The mobile resume must remain comfortable to read.

Requirements:

- No horizontal overflow.
- Readable text without zooming.
- Correctly wrapped technical terminology.
- Accessible links and controls.
- Logical stacking of content.
- Clear section transitions.
- No truncated achievements or skill lists.

## 14.4. Functional preservation

Preserve all existing useful resume functionality.

Do not remove or degrade existing:

- Navigation.
- Language switching.
- Theme switching, where available.
- PDF download or print functionality.
- Professional links.
- Accessibility features.

### Section 14 review checkpoint

- The production build passed. Local Chrome checks covered English, Russian, and Ukrainian under both deployment paths at widths of 320, 390, 767, 768, 1023, 1024, and 1280px.
- Sections stack below 1024px and place skills and languages in a sidebar from 1024px. The tested layouts showed no horizontal overflow or clipping in the checked headings, achievements, or skill groups.
- Verified the skip link, language preference on reload, appearance cycle, TOEFL disclosure, visible professional links, localized PDF responses, and LinkedIn contact text in print. These checks verified the existing responsive layout without requiring code changes.

---

# 15. PDF and Print Design

## 15.1. Document objective

The PDF must remain a standalone professional resume suitable for:

- Djinni applications.
- LinkedIn applications.
- Direct recruiter communication.
- ATS processing.
- Email attachments.
- International recruitment.

## 15.2. Page count

The current resume contains four pages.

The preferred target is approximately four to five pages after expansion.

However, page count is a design target rather than a strict constraint.

Do not sacrifice readability, factual completeness, or professional layout solely to meet a page-count limit.

## 15.3. Pagination

Ensure that:

- Major headings are not isolated at page bottoms.
- Employment titles remain visually connected to their descriptions.
- Project titles remain connected to project content.
- Related skill groups are not split unnecessarily.
- Individual achievement descriptions remain readable.
- Large blank areas are avoided.
- Content does not overflow or become clipped.

## 15.4. Print readability

The document must remain professional when:

- Printed in color.
- Printed in monochrome.
- Viewed on a desktop.
- Viewed on a mobile device.
- Extracted as text.

## 15.5. ATS compatibility

Maintain:

- Selectable text.
- Logical reading order.
- Recognizable section headings.
- Standard professional terminology.
- Accessible contact information.
- Text-based technology names.
- Consistent employment dates.

Avoid representing essential information exclusively through visual graphics, icons, or non-text elements.

## 15.6. PDF and website content parity

The website and PDF may use different layouts.

However, their factual content must remain synchronized.

Do not allow different experience durations, language proficiency, achievements, or professional titles to appear between representations without an intentional and documented reason.

### Section 15 review checkpoint

- Refreshed the English, Russian, and Ukrainian downloads from the localized production page. Each PDF uses a single column and spans five A4 pages.
- Print spacing and page breaks keep individual employment and achievement entries and related skill groups together where possible.
- Checked visual pagination, extracted section order and proficiency lines, Cyrillic text, and clickable email, LinkedIn, and canonical resume links.

---

# 16. Localization

## 16.1. Language coverage

Update English, Russian and Ukrainian together. Produce matching site content and a downloadable PDF for each locale. Keep the current locale codes, filenames and language-switching behavior.

## 16.2. Translation quality

Translations must:

- Preserve professional meaning.
- Use natural technical terminology.
- Maintain an experienced engineering tone.
- Preserve quantitative achievements.
- Preserve employment history and dates.
- Preserve technology and product names.
- Avoid awkward literal translations.

## 16.3. Terminology consistency

Maintain consistent terminology for:

- Full-Stack Development.
- Frontend Engineering.
- Backend Engineering.
- Software Architecture.
- Storefront Development.
- Performance Engineering.
- Technical Leadership.
- AI-Assisted Engineering.

Technology names must retain their recognized professional spelling.

## 16.4. Content equivalence

Every supported language version must contain equivalent factual information.

Translated versions should not introduce stronger or weaker professional claims than the authoritative content.

### Section 16 review checkpoint

- Reviewed terminology, employment dates, achievement figures, experience classifications, and language proficiency across English, Russian, and Ukrainian. The existing localized copy meets this checkpoint.
- Confirmed that all three translation dictionaries have identical key coverage and that the localized resume headings, body copy, and header text render from their matching locale values.
- Matched 155 printable source values per locale against the corresponding PDF, including the headline, employment dates, achievement descriptions, skills, current language levels, and dated TOEFL score. The detailed interactive TOEFL chart is a website-only presentation.
- The production build and local Chrome checks passed on both deployment paths, including saved preferences, language cycling, and the locale-specific PDF links.

---

# 17. Machine-Readable Content and SEO Consistency

The Resume project already includes crawlability and SEO improvements.

Preserve these improvements and synchronize their content with the updated resume.

Review all existing machine-readable representations, including:

- Page title.
- Meta description.
- Open Graph metadata.
- Social sharing metadata.
- ProfilePage structured data.
- Person structured data.
- Professional summary.
- Technical competencies.
- Employment history.
- Language proficiency.
- llms.txt.
- Sitemap and canonical references where relevant.

The updated professional positioning must not coexist with outdated Magento-only titles or outdated English proficiency in machine-readable content.

Keep `https://denistrator.github.io/resume/` canonical and retain the Cloudflare mirror. Source new section content from component data in discovery output. Preserve experience context when presenting skills as machine-readable text or structured data.

Do not reopen the previous hosting migration or crawler-accessibility investigation as part of this task.

### Section 17 review checkpoint

- English `llms.txt` follows all eight visible sections and includes the Magento, leadership, modern full-stack, and AI-assisted engineering entries from component data.
- The initial title, social previews, and profile data retain the approved full-stack positioning. The Person entity retains current English proficiency and skill context. Canonical and sitemap references keep the GitHub Pages URL for both deployments.

---

# 18. Djinni Profile Synchronization

## 18.1. Synchronization principles

Prepare a ready-to-apply comparison between the resume and Djinni. The reviewed About, Highlights and Looking for fields already contain the revised descriptions. The current slash-separated structured headline is approved. Account writes and CV uploads belong to a separately approved step.

Synchronization does not require identical wording.

Each platform may use different presentation formats and content lengths.

However, factual information must not conflict.

## 18.2. Mandatory synchronization fields

| Data category | Requirement |
|---|---|
| Professional title | Consistent positioning |
| Overall experience | Consistent duration |
| Employment history | Identical factual information |
| Technical competencies | No contradictory claims |
| Individual skill experience | Verified and consistent |
| Professional achievements | Identical quantitative results |
| Project experience | Consistent classification |
| English proficiency | C1 |
| Ukrainian proficiency | Native |
| Russian proficiency | Native |
| Professional identity | Consistent |
| Professional links | Accurate and current |

## 18.3. Djinni-specific information

The following information does not necessarily need to appear in the resume:

- Salary expectations.
- Hourly rate.
- Platform-specific category.
- Profile visibility.
- Employment preferences.
- Search filters.
- Subscription settings.
- Recruiter communication preferences.

These fields may remain platform-specific.

## 18.4. Source reconciliation

Resolve discrepancies in this order:

1. Candidate-approved corrections and decisions.
2. Verified employment and project evidence.
3. Latest approved resume content.
4. Current Djinni profile data.
5. Historical resume drafts and documents.

Record each discrepancy, the evidence used, the proposed wording, and the unresolved decision if any. For Djinni, show current and proposed values for each field that would change. Note already-aligned fields separately. Keep the current Djinni headline **Full-Stack Developer / Magento, PHP, React, Vue.js**. Djinni does not accept the pipe character. Keep the 10+ overall experience narrative distinct from unverified per-skill durations. Flag the current 3-year React and TypeScript and 4-year Next.js, Node.js and PostgreSQL figures for confirmation.

Leave current profile fields, skill tags, employment preferences, salary, CVs, default CV and visibility intact during repository work. A later account update through Djinni MCP requires explicit approval of the current and proposed values. CV upload or default selection requires separate approval.

### Section 18 review checkpoint

The December 3 read-only profile review confirmed that the approved headline, employment chronology, achievement figures, and language levels align. Retain existing Djinni skill durations. Highlights and Looking for can stay as written. The approved About changes remain for manual application.

| About field | Current text or scope | Approved update |
| --- | --- | --- |
| About opening | “Full-Stack Web Developer with 10+ years of commercial development experience, specializing in Magento, Adobe Commerce, PHP, JavaScript, and modern frontend engineering.” | “Full-Stack Developer with 10+ years of commercial web development and 10+ years of Magento development. I specialize in Magento 2 and Hyvä, building PHP modules, REST API integrations, checkout workflows, and storefronts.” |
| About frontend paragraph | Lists React, Vue.js, and TypeScript together without context. | “I build React.js and Vue.js interfaces. My technical skills also include JavaScript (ES6+), TypeScript, Alpine.js, Tailwind CSS, jQuery, Knockout.js, RequireJS, responsive interfaces, WCAG, and RTL layouts.” |
| About backend paragraph | Lists PHP, MySQL, REST APIs, and Magento backend work. | “PHP, REST APIs, dependency injection, plugins, ViewModels, custom modules, business logic, third-party integrations, Composer, and Xdebug. Node.js is also in my technical skills inventory.” |
| About development workflow | Lists development and build tools. | Keep that paragraph and append “I use Codex and Model Context Protocol (MCP) integrations for requirements analysis, planning, implementation, refactoring, code review, documentation, and verification. I make the final technical decisions and verify changes before committing. I have also used Claude Code.” |

Denis will personally replace the English and Ukrainian Djinni PDFs. English remains the intended default. The live replacement was not verified.

#### Latest resume decisions

These decisions supersede earlier draft wording.

- Publish two experience totals in the resume: 10+ years of commercial web development and 10+ years of Magento development. Keep role dates under Employment History. Djinni skill durations stay as recorded.
- Use Magento 2 as the primary term and Magento 2 (Adobe Commerce) where it clarifies the ecosystem. The resume makes no specific edition or hosting claims. The candidate will handle the Magento Cloud tag directly.
- Keep commercial React work under Employment History. Lead independent development with React and Next.js and mention Vue.js second. The relative emphasis is editorial. Project-specific details remain in the backlog.
- Describe AI agents and MCP in the resume workflows. Codex remains in the skills inventory. Cursor stays outside the resume.
- List Node.js and TypeScript as skills and MySQL under Backend engineering. PostgreSQL stays outside the resume. Other unconfirmed Djinni tools and narrow claims stay outside the resume.

---

# 19. Content Quality Standards

All new and revised professional text must:

- Sound natural to experienced recruiters.
- Use professional international English.
- Communicate engineering competence.
- Remain concise.
- Avoid repetitive descriptions.
- Prefer concrete responsibilities and results.
- Preserve meaningful technical terminology.
- Distinguish established expertise from developing competencies.

Avoid excessive use of generic phrases such as:

- Passionate developer.
- Results-driven professional.
- Cutting-edge technologies.
- Highly motivated individual.
- Innovative solutions.
- Dynamic environments.
- Revolutionary workflows.
- Seamless experiences.

Avoid promotional language that cannot be supported by actual experience.

The document should sound like an experienced engineer describing professional work, not an AI-generated marketing brochure.

### Section 19 review checkpoint

The editorial pass tightened the summary and frontend entries, clarified the scope of Lighthouse and CLS measurements, and kept engineering methods in Magento Engineering Experience. The Russian and Ukrainian checkout labels use natural terminology. Metadata describes commercial React work and independent React, Next.js, and Vue.js development. Approved totals, metrics, role dates, and skill contexts remain intact. Downloadable PDFs were outside this pass.

---

# 20. Implementation Phases

## Phase 1 — Source Review and Reconciliation

Review the existing resume, all supported language versions, current Djinni data, and relevant independent project evidence.

Identify:

- Missing competencies.
- Outdated information.
- Contradictory claims.
- Unsupported experience durations.
- Repeated content.
- Verified quantitative achievements.

Deliverable: The Section 18 reconciliation checkpoint in this plan, covering the source discrepancies, approved Djinni copy, and candidate-owned updates.

## Phase 2 — Information Architecture

Prepare the complete eight-section resume structure.

Define:

- Section purposes.
- Subsection hierarchy.
- Content ownership.
- Relationships between commercial experience and independent projects.
- Placement of important achievements.

Deliverable: Final content structure and a root `BACKLOG.md` with the deferred Projects todo for Job Application Tracker.

## Phase 3 — Professional Content Expansion

Prepare updated content for:

- Professional title.
- Professional summary.
- Employment History.
- Selected Achievements.
- Magento Engineering Experience.
- Technical Leadership.
- Modern Full-Stack Development.
- AI-Assisted Engineering.
- Technical Skills.
- Languages.

Deliverable: Complete revised resume content with unsupported claims clearly identified.

## Phase 4 — Visual Design Adaptation

Adapt the existing resume design to the expanded content.

Review:

- Typography.
- Visual hierarchy.
- Section numbering.
- Content grouping.
- Spacing.
- Achievement presentation.
- Independent project presentation.
- Responsive layouts.

Deliverable: Updated resume design.

## Phase 5 — PDF and Localization

Ensure complete and consistent website and PDF representations across all supported languages.

Review pagination, readability, localization quality, and factual equivalence.

Deliverable: Updated localized resume representations and PDFs.

## Phase 6 — Metadata Synchronization

Update all existing public and machine-readable resume representations to reflect the final approved content.

Deliverable: Consistent professional identity across visible and machine-readable content.

## Phase 7 — Final Quality Assurance

Perform comprehensive content, design, functional, and consistency validation.

Deliverable: Final verification report and list of unresolved items.

### Section 20 review checkpoint

| Phase | Status | Evidence or remaining work |
| --- | --- | --- |
| 1. Source review and reconciliation | Complete | Section 18 records the comparison, approved claims and About wording, and manual Djinni actions. |
| 2. Information architecture | Complete | The website renders all eight sections in order. The named independent project remains in the root backlog. |
| 3. Professional content expansion | Complete locally | Sections 2–12 and 19 cover the expanded content and editorial review in all three website locales. |
| 4. Visual design adaptation | Complete locally | Sections 13–14 verified heading hierarchy, numbering, and the responsive layouts under both deployment paths. |
| 5. PDF and localization | Partial | All three website locales passed local checks. The existing downloadable PDFs predate the latest editorial changes. PDF refresh is outside the current pass. |
| 6. Metadata synchronization | Complete locally | The production build carries the revised copy in metadata, JSON-LD, and `llms.txt`. The last live audit found older content on both hosts. Recheck both after an authorized deployment. |
| 7. Final quality assurance | Pending | Section 21 will evaluate acceptance criteria. Live parity requires a deployment, and any manual Djinni changes are tracked separately in Section 18. |

---

# 21. Acceptance Criteria

## Content

- [ ] Professional positioning extends beyond Magento.
- [ ] Established Magento expertise remains prominent.
- [ ] The resume contains all eight intended sections.
- [ ] Modern Full-Stack Development is represented.
- [ ] Independent Vue.js experience is correctly framed. The named Job Application Tracker is listed under Projects in `BACKLOG.md`.
- [ ] AI-Assisted Engineering is represented professionally.
- [ ] Technical skills are comprehensive and logically grouped.
- [ ] Employment dates and historical titles are preserved.
- [ ] All verified quantitative achievements are preserved.
- [ ] No unsupported employment or experience claims are introduced.
- [ ] Commercial and independent experience are distinguishable.
- [ ] English remains C1 (Advanced) across current proficiency fields. The historical TOEFL result shows its score and date separately, without an unverified CEFR label.
- [ ] No unnecessary preferred-working-format statement is introduced.

## Design

- [ ] Existing professional visual identity is preserved.
- [ ] Information hierarchy is consistent.
- [ ] New sections integrate naturally into the existing design.
- [ ] Technical skills are readable and well organized.
- [ ] Numerical achievements receive appropriate emphasis.
- [ ] Desktop, tablet, and mobile layouts remain readable.
- [ ] No visual overflow or content clipping occurs.
- [ ] No arbitrary proficiency bars or ratings are introduced.

## PDF

- [ ] PDF content matches the approved resume content.
- [ ] Text remains selectable.
- [ ] Reading order remains logical.
- [ ] Pagination is professional.
- [ ] No isolated headings or unnecessary blank pages appear.
- [ ] PDF remains suitable for ATS processing.
- [ ] Existing download and print functionality remains operational.

## Synchronization

- [ ] The Djinni report gives the current structured title and the approved replacement.
- [ ] Quantitative achievements match.
- [ ] Language proficiency matches.
- [ ] The report distinguishes aligned claims from unresolved skill classifications and durations.
- [ ] English, Russian and Ukrainian website versions and all three PDFs carry equivalent facts.
- [ ] Website and PDF content remain synchronized.
- [ ] Machine-readable representations contain updated professional information.
- [ ] Existing canonical and crawlability improvements are preserved.

## Regression Prevention

- [ ] Existing resume functionality is preserved.
- [ ] Existing accessibility features are preserved.
- [ ] Existing deployment compatibility is preserved.
- [ ] Existing professional links remain valid.
- [ ] No unrelated visual redesign is introduced.
- [ ] No unsupported technical claims are introduced.

---

# 22. Expected Final Deliverables

Provide:

1. A source reconciliation report.
2. The updated eight-section professional resume.
3. Expanded Modern Full-Stack Development content.
4. Expanded AI-Assisted Engineering content.
5. A reorganized technical skill inventory.
6. Updated supported language versions.
7. Updated PDF resume representations.
8. Synchronized machine-readable resume content.
9. A ready-to-apply old-to-new Djinni reconciliation report.
10. A list of unresolved or unverified professional claims.
11. A summary of content and design decisions.
12. A completed acceptance-criteria report.
13. A root `BACKLOG.md` with a Projects todo for the Job Application Tracker.
14. All three refreshed PDFs available for candidate review before any external upload.

---

# 23. Out of Scope

Do not introduce unrelated changes involving:

- Hosting migration.
- Domain migration.
- Cloudflare security configuration.
- New application features unrelated to the resume.
- Unnecessary dependencies.
- Fundamental changes to the existing visual identity.
- Fabricated experience.
- Invented employment.
- Unverified achievements.
- Publishing a named Job Application Tracker entry in this phase.
- Changes to Djinni account data, uploaded CVs or the default CV in this phase.

Technical implementation architecture is intentionally not prescribed by this specification.

---

# 24. Definition of Done

The task is complete when the resume documents senior Magento and Hyvä expertise, architectural and performance achievements, commercial frontend and backend work, independent Vue.js development, and verified AI-assisted workflows.

The updated website, three PDFs, localized content and machine-readable outputs must agree. The ready-to-apply Djinni report completes this phase, with remaining discrepancies and proposed values available for candidate approval.

The updated resume must expand professional opportunities without misrepresenting experience, weakening established expertise, or introducing unnecessary visual and informational complexity.

---

## **Target visual and content structure**

Professional identity

# **Full-Stack Developer**

**Magento · PHP · React · Vue.js**

10+ years of commercial web development

Professional summary · Contacts · Location · Professional links

| | Section | Focus | |
| --- | --- | --- | --- |
| 01 | **Employment History** | Preserve and refine | |
| 02 | **Selected Achievements** | Strengthen quantitative evidence | |
| 03 | **Magento Engineering Experience** | Preserve commercial specialization | |
| 04 | **Technical Leadership** | Emphasize transferable expertise | |
| 05 | **Modern Full-Stack Development** | Frontend · Backend · Independent development | New |
| 06 | **AI-Assisted Engineering** | Planning · Development · Quality | New |
| 07 | **Technical Skills** | Comprehensive reorganization | |
| 08 | **Languages** | Synchronize proficiency | |

## **Implementation priorities**

| Priority | Area | Expected impact |
| --- | --- | --- |
| P0 | Professional positioning | Broader career opportunities |
| P0 | Modern Full-Stack Development | Demonstrated non-Magento competencies |
| P0 | Factual synchronization | Professional credibility |
| P1 | Technical Skills reorganization | Recruiter and ATS readability |
| P1 | AI-Assisted Engineering | Modern engineering positioning |
| P1 | PDF and website consistency | Reliable job applications |
| P2 | Visual hierarchy refinements | Improved readability |
| P2 | Metadata synchronization | Machine-readable professional identity |

## Verification when implementation resumes

- Run `DISABLE_NOTIFIER=1 tars build --min` and `npm run check:contrast`. Inspect TARS logs and built HTML, CSS and assets.
- Verify section order and numbering, localized headline and subtitle, and content equivalence across English, Russian and Ukrainian. Check both themes, keyboard use, narrow/mobile widths, print, and each PDF download.
- Export and inspect all three PDFs. Confirm text extraction, reading order, email and LinkedIn links, Cyrillic and Hyvä rendering, locally correct dates and language labels, and clean page breaks. Use four to five pages as a design target and prioritize readability.
- Verify matching position, summary, language level and approved capability context in initial HTML, JSON-LD and `llms.txt`. Check that both deployments retain the GitHub Pages canonical URL and existing 404 and discovery files.
- Reconcile every claim added to the public resume against the approved source hierarchy. Deliver one report with proposed Djinni changes and outstanding evidence.
