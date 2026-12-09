import { Routes } from '@/routes';
import { defineField, defineType } from 'sanity';
import { GUIDE_CATEGORIES } from '@/constants/guides';

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle (shown under the headline)',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description (card excerpt)',
      type: 'string',
    }),
    defineField({
      name: 'category',
      title: 'Guide category',
      type: 'string',
      options: { list: GUIDE_CATEGORIES.map((c) => ({ title: c, value: c })) },
    }),
    defineField({
      name: 'featured',
      title: 'Featured guide (top of the guides page)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        { name: 'alt', title: 'Alt text (Hebrew)', type: 'string' },
        { name: 'caption', title: 'Caption', type: 'string' },
      ],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
    }),
    defineField({
      name: 'updatedAt',
      title: 'Updated at (shown on the page)',
      type: 'datetime',
    }),
    defineField({
      name: 'summary',
      title: 'In short (bullet points)',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [
        {
          type: 'block',
        },
        {
          type: 'image',
          fields: [
            { name: 'alt', title: 'Alt text (Hebrew)', type: 'string' },
            { name: 'caption', title: 'Caption', type: 'string' },
          ],
        },
        {
          name: 'callout',
          title: 'Practical tip box',
          type: 'object',
          fields: [
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'text', title: 'Text', type: 'text', rows: 3 },
          ],
        },
        {
          name: 'guideCta',
          title: 'Call to action box',
          type: 'object',
          fields: [{ name: 'text', title: 'Text', type: 'string' }],
        },
      ],
    }),
    defineField({
      name: 'faq',
      title: 'FAQ',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'faqItem',
          fields: [
            { name: 'question', title: 'Question', type: 'string' },
            { name: 'answer', title: 'Answer', type: 'text', rows: 3 },
          ],
        },
      ],
    }),
    defineField({
      name: 'relatedPosts',
      title: 'Related guides',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'post' }] }],
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO title (up to 60 characters)',
      type: 'string',
      validation: (rule) => rule.max(60).warning(),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description (up to 155 characters)',
      type: 'string',
      validation: (rule) => rule.max(155).warning(),
    }),
    defineField({
      name: 'country',
      title: 'Country',
      type: 'string',
      options: {
        list: [
          { title: 'SRI_LANKA', value: Routes.SRI_LANKA },
          { title: 'JAPAN', value: Routes.JAPAN },
          { title: 'THAILAND', value: Routes.THAILAND },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'city',
      title: 'City',
      type: 'reference',
      to: { type: 'city' },
    }),
  ],

  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'mainImage',
    },
    prepare(selection) {
      const { title } = selection;
      return { ...selection, subtitle: title && `by ${title}` };
    },
  },
});
