/**
 * Content Collections Configuration
 * 
 * Defines all content collections for the site with their schemas and validation rules.
 * Uses Astro's Content Collections API with Zod for type-safe content management.
 * 
 * Collections:
 * - projects: Case studies with structured narrative format
 * All collections use the glob loader to read MDX files from their respective directories.
 * Schemas enforce data structure and provide TypeScript types throughout the application.
 * 
 * @module content.config
 */

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Projects (Case Studies) Collection
 * 
 * Structured case studies following a narrative format: Overview → Problem → 
 * Constraints → Implementation → Key Decisions → Engineering Challenge → Evidence →
 * Limitations → Learnings → Tech Stack.
 * 
 * Features:
 * - Required narrative sections for consistent storytelling
 * - Key decisions with reasoning and alternatives
 * - Impact metrics (quantitative and qualitative)
 * - Featured flag for homepage showcase
 * - Optional custom order for manual curation
 * - Related project and decision slugs for cross-referencing
 */
const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    /** Project title */
    title: z.string(),

    /** Your role in the project */
    role: z.string(),

    /** Year the project was completed */
    year: z.number(),

    /** Project duration (e.g., "3 months", "1.5 years") */
    duration: z.string().optional(),

    /** Team size for scope context */
    teamSize: z.number().optional(),

    /** Brief summary of outcomes and impact */
    outcomeSummary: z.string(),

    /** High-level project overview */
    overview: z.string(),

    /** Problem being addressed */
    problem: z.string(),

    /** Project constraints and limitations */
    constraints: z.array(z.string()),

    /** Solution approach and strategy */
    approach: z.string(),

    /** Key technical decisions with reasoning */
    keyDecisions: z.array(z.object({
      decision: z.string(),
      reasoning: z.string(),
      alternatives: z.array(z.string()).optional(),
    })),

    /** Technologies and frameworks used */
    techStack: z.array(z.string()),

    /** Project impact and results */
    impact: z.object({
      /** Quantitative metrics (optional) */
      metrics: z.array(z.object({
        label: z.string(),
        value: z.string(),
      })).optional(),
      /** Qualitative impact description */
      qualitative: z.string(),
    }),

    /**
     * The hardest engineering problem in the project, told only from evidence in
     * the repository (commits, tests, docs). Leave it out when there is no honest
     * story to tell, for example in design-stage projects.
     */
    challenge: z.object({
      /** Short headline for the problem */
      title: z.string(),
      /** One to three short paragraphs: what went wrong or was hard, and what changed */
      paragraphs: z.array(z.string()).min(1),
    }).optional(),

    /** Verifiable sources behind the evidence section (commits, CI runs, reports) */
    evidenceLinks: z.array(z.object({
      label: z.string(),
      url: z.string(),
    })).optional(),

    /** When the evidence figures were last checked against the source (free text, e.g. "2026-11-23") */
    verifiedOn: z.string().optional(),

    /** What is not built, not validated, or not true yet */
    limitations: z.array(z.string()).default([]),

    /** Key learnings and takeaways */
    learnings: z.array(z.string()),

    /** Whether to feature on homepage */
    featured: z.boolean().default(false),

    /** Project status */
    status: z.enum(['completed', 'ongoing', 'archived']).default('completed'),

    /** Custom sort order (lower numbers first) */
    order: z.number().optional(),

    /** Show this project in the homepage "Currently building" block (overrides the first featured project) */
    current: z.boolean().optional(),

    /** Optional short line for the homepage "Now building" block (falls back to outcomeSummary) */
    nowBuilding: z.string().optional(),

    /** Public source repository URL */
    repo: z.string().url().optional(),

    /** Live demo URL */
    demo: z.string().url().optional(),

    /** Extra links shown at the top of the case study (URL may be site-relative) */
    links: z.array(z.object({
      label: z.string(),
      url: z.string(),
    })).optional(),

    /** Project domain for grouping */
    domain: z.enum(['backend-systems', 'apps-ai', 'infra-tools']).default('backend-systems'),

    /** Related project slugs for cross-referencing */
    relatedProjects: z.array(z.string()).optional(),

    /** Render MDX body above the structured case study sections */
    showBodyFirst: z.boolean().default(false),

    /** Put structured reference sections in a collapsed appendix after a narrative body. */
    storyLayout: z.boolean().default(false),

    /** Optional topic index for story walkthroughs (shown in left corner on desktop) */
    walkthrough: z.array(z.object({
      label: z.string(),
      slug: z.string(),
    })).optional(),

  }),
});

/**
 * Blog Collection
 * 
 * Blog posts and technical articles with MDX support.
 * 
 * Features:
 * - Draft mode for unpublished content
 * - Publish and update dates
 * - Optional tags for categorization
 */
const writingCollection = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/writing' }),
  schema: z.object({
    /** Article title */
    title: z.string(),

    /** Article description for SEO and previews */
    description: z.string(),

    /** Original publication date */
    publishDate: z.coerce.date(),

    /** Last updated date (optional) */
    updatedDate: z.coerce.date().optional(),

    /** Tags for categorization */
    tags: z.array(z.string()).optional(),

    /** Whether the article is a draft (hidden from production) */
    draft: z.boolean().default(false),
  }),
});
/**
 * Engineering Notes Collection
 *
 * Synced by CI from the published/ folder of the private
 * SinghChinmayy/Engineering-Notes repo into src/content/engineering-notes. Topic notes live in notes/<subject>/ and
 * solved exercises in practice/<subject>/; both share this schema.
 */
const notesCollection = defineCollection({
  loader: glob({ pattern: '{notes,practice}/*/*.md', base: './src/content/engineering-notes' }),
  schema: z.object({
    title: z.string(),
    /** Folder name, e.g. "sql" or "system-design" */
    subject: z.string(),
    /** "practice" for exercises; topic notes leave it out */
    kind: z.enum(['note', 'practice']).default('note'),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    /** How sure I am about a topic note */
    status: z.enum(['learning', 'confident']).optional(),
    /** Practice difficulty */
    difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
    created: z.coerce.date(),
    updated: z.coerce.date(),
    aliases: z.array(z.string()).optional(),
    related: z.array(z.string()).optional(),
  }),
});

/**
 * Export all collections
 * 
 * This object is used by Astro to register all content collections
 * and generate TypeScript types for type-safe content queries.
 */
export const collections = {
  projects: projectsCollection,
  writing: writingCollection,
  notes: notesCollection,
};
