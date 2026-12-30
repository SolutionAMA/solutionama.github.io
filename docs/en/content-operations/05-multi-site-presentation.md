# Multi-site Content and Presentation

**Status:** Direction established; cross-site sharing model remains open

## 1. Objective

SolutionAMA and the other related websites have different purposes, audiences, content requirements, and presentation identities. Their structures should support those differences rather than forcing every site into one common design.

The objective is to reuse methods, suitable tools, and content where there is a real benefit, while preserving each site's independent purpose and editorial ownership.

Multi-site support is a long-term possibility, not an initial implementation requirement.

## 2. Site Roles

The current broad positioning is:

| Site | Primary focus |
| --- | --- |
| SolutionAMA | Creator workflows, solutions, technology, and project documentation |
| KJVAMA | King James Bible study and related learning resources |
| OPSHUBAMA | Operations, procedures, and technical guidance |
| WORKHUBAMA | Projects, workflows, and work execution |
| ENG4KOR | English learning and educational material |

These descriptions provide context. They are not final content taxonomies or technical specifications for every site.

## 3. Distinguish Language Support from Cross-site Reuse

A bilingual site and a shared-content system solve different problems.

For SolutionAMA, English and Korean are language versions of the same site's content where bilingual publication is intended. The site uses `/en/` and `/ko/` URL prefixes. Browser language may select the initial language on the first visit to the root URL; after that, the URL and the user's explicit language choice determine navigation.

This language arrangement does not imply that content should be shared automatically between SolutionAMA and the other websites. Cross-site reuse requires a separate editorial and technical decision.

## 4. Separation of Responsibilities

Where reuse is appropriate, distinguish:

- **Source content:** The meaning, facts, and core material.
- **Language adaptation:** Translation and editorial adaptation for the intended language and audience.
- **Site configuration:** Repository, language, content path, URL rules, and supported capabilities.
- **Presentation:** Theme, templates, components, layout, typography, and styling.
- **Distribution:** The site or channel through which the content is published.
- **Ownership:** The site or project responsible for approving and maintaining the content.

A site's visual identity should not require changing the underlying meaning of shared material. However, language and audience adaptation may require substantive editorial work.

## 5. Cross-site Reuse Models

No cross-site distribution model is selected at this stage.

If a real reuse requirement emerges, possible approaches include:

### Model A — Shared canonical source

A centrally maintained source is imported or referenced by selected sites during their build.

Potential benefits include a single maintained source and coordinated corrections. It also introduces build dependencies, versioning, rollback, and cross-site change-impact concerns.

### Model B — Site-owned copies synchronized from a source

A source is adapted and synchronized into selected site repositories. Each site maintains its own published copy and presentation.

This can preserve independent builds and site-specific editing, but requires clear ownership, synchronization, and conflict-resolution rules.

### Model C — Independent content with shared practices

Each site maintains its own content while reusing agreed conventions, templates, tools, or selected references. This may be the simplest approach when the content itself is not genuinely shared.

**Pending decision:** Do not implement shared-content infrastructure until concrete cross-site reuse cases, ownership, and update responsibilities have been identified.

## 6. Content Portability

When content is intended for reuse, prefer semantic Markdown and a documented set of supported extensions. Avoid unnecessary dependencies on one site's CSS classes, navigation structure, or theme components.

Test content against each target site's actual MkDocs configuration. Similar Markdown syntax does not guarantee identical rendering across different configurations.

## 7. Presentation and Preview

Each site should retain control over its own navigation, theme, layout, typography, and components.

If a custom authoring tool is later justified, preview should use a profile that reflects the selected site's actual renderer and configuration as closely as practical. Differences between preview and published output should be documented and tested.

## 8. Expansion Criteria

Add multi-site capabilities only when:

1. A specific cross-site workflow or reuse case has been identified.
2. The content owner and approval responsibility are clear.
3. Language adaptation and site-specific editorial needs are understood.
4. The expected benefit exceeds synchronization and maintenance costs.
5. The approach does not weaken the independence or clarity of the participating sites.
