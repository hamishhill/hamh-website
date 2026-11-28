import type { StructureResolver } from 'sanity/structure'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'

export const SINGLETONS = ['profile', 'siteSettings']

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      S.listItem().title('Profile').id('profile').schemaType('profile').child(S.document().schemaType('profile').documentId('profile')),
      orderableDocumentListDeskItem({ type: 'project', title: 'Projects', S, context }),
      S.documentTypeListItem('role').title('Experience'),
      S.divider(),
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .schemaType('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.listItem()
        .title('Archive')
        .child(
          S.list()
            .title('Archive')
            .items([S.documentTypeListItem('page').title('Pages (retired)'), S.documentTypeListItem('post').title('Insights (retired)')]),
        ),
    ])
