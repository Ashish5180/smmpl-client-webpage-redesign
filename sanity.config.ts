'use client'

/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/app/studio/[[...tool]]/page.tsx` route
 */

import {visionTool} from '@sanity/vision'
import {defineConfig, type Template} from 'sanity'
import {structureTool} from 'sanity/structure'

import {PRODUCT_CATEGORIES} from './lib/products'
// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import {apiVersion, dataset, projectId} from './sanity/env'
import {schema} from './sanity/schemaTypes'
import {structure} from './sanity/structure'

const MANAGED_SINGLETON_TYPES = new Set(['siteSettings', 'product'])

const productDivisionTemplates: Template[] = PRODUCT_CATEGORIES.map(
  (category, index) => ({
    id: category._id,
    title: category.title,
    schemaType: 'product',
    value: {
      title: category.title,
      slug: {_type: 'slug', current: category.slug},
      tagline: category.tagline,
      description: category.description,
      seoDescription: category.seoDescription,
      order: index + 1,
      specifications: category.specifications.map((spec, specIdx) => ({
        _key: `spec-${specIdx + 1}`,
        label: spec.label,
        value: spec.value,
      })),
    },
  }),
)

const productTemplateIds = new Set(productDivisionTemplates.map((t) => t.id))

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  // Add and edit the content schema in the './sanity/schemaTypes' folder
  schema: {
    ...schema,
    templates: (prev) => [...prev, ...productDivisionTemplates],
  },
  document: {
    // Prevent creating stray duplicate singletons or rogue product categories from the global "+" menu
    newDocumentOptions: (prev, {creationContext}) => {
      if (creationContext.type === 'global') {
        return prev.filter(
          (item) =>
            !MANAGED_SINGLETON_TYPES.has(item.templateId) &&
            !productTemplateIds.has(item.templateId),
        )
      }
      return prev
    },
    // Prevent cloning fixed-ID singletons / canonical product divisions
    actions: (prev, {schemaType}) => {
      if (MANAGED_SINGLETON_TYPES.has(schemaType)) {
        return prev.filter(({action}) => action !== 'duplicate')
      }
      return prev
    },
  },
  plugins: [
    structureTool({structure}),
    // Vision is for querying with GROQ from inside the Studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({defaultApiVersion: apiVersion}),
  ],
})
