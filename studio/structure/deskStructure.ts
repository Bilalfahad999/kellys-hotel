import type { StructureResolver } from 'sanity/structure';
import {
  CogIcon, ClockIcon, HomeIcon, UsersIcon, BookIcon, HeartIcon, SearchIcon,
  RestaurantIcon, StarIcon, CalendarIcon, ImageIcon, CommentIcon, PackageIcon, PanelLeftIcon,
} from '@sanity/icons';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';

/**
 * Custom desk — the owner's admin workflow. Content is grouped the way the
 * owner thinks ("what do I want to change?"), singletons are pinned as single
 * editable pages, and ordered collections use drag-to-reorder lists.
 */
export const deskStructure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      // ---- Site-wide settings (singletons) ----
      S.listItem().title('Site settings').icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.listItem().title('Opening & holiday hours').icon(ClockIcon)
        .child(S.document().schemaType('openingHours').documentId('openingHours')),
      S.divider(),

      // ---- Page content (singletons) ----
      S.listItem().title('Homepage').icon(HomeIcon)
        .child(S.document().schemaType('homepage').documentId('homepage')),
      S.listItem().title('Functions page').icon(UsersIcon)
        .child(S.document().schemaType('functionsPage').documentId('functionsPage')),
      S.listItem().title('Our Story page').icon(BookIcon)
        .child(S.document().schemaType('ourStoryPage').documentId('ourStoryPage')),
      S.listItem().title('Community page').icon(HeartIcon)
        .child(S.document().schemaType('communityPage').documentId('communityPage')),
      S.listItem().title('SEO metadata').icon(SearchIcon)
        .child(S.document().schemaType('seoSettings').documentId('seoSettings')),
      S.divider(),

      // ---- Collections ----
      S.listItem().title('Menus').icon(RestaurantIcon)
        .child(S.documentTypeList('menu').title('Menus')),
      S.listItem().title('Specials').icon(StarIcon)
        .child(S.documentTypeList('special').title('Specials')
          .defaultOrdering([{ field: 'endDate', direction: 'asc' }])),
      S.listItem().title('Events').icon(CalendarIcon)
        .child(S.documentTypeList('event').title('Events')
          .defaultOrdering([{ field: 'startDateTime', direction: 'asc' }])),

      // Functions bundle (packages + platters, both orderable)
      S.listItem().title('Function packages & catering').icon(UsersIcon).child(
        S.list().title('Functions').items([
          orderableDocumentListDeskItem({ type: 'functionPackage', title: 'Packages', icon: UsersIcon, S, context }),
          orderableDocumentListDeskItem({ type: 'cateringPlatter', title: 'Catering platters', icon: PackageIcon, S, context }),
        ]),
      ),

      // Ordered visual collections
      orderableDocumentListDeskItem({ type: 'heroSlide', title: 'Hero images', icon: PanelLeftIcon, S, context }),
      orderableDocumentListDeskItem({ type: 'galleryImage', title: 'Gallery', icon: ImageIcon, S, context }),

      S.listItem().title('Reviews').icon(CommentIcon)
        .child(S.documentTypeList('review').title('Reviews')
          .defaultOrdering([{ field: 'date', direction: 'desc' }])),

      // Community collections
      S.listItem().title('Community content').icon(HeartIcon).child(
        S.list().title('Community').items([
          orderableDocumentListDeskItem({ type: 'communityInitiative', title: 'Initiatives', icon: HeartIcon, S, context }),
          orderableDocumentListDeskItem({ type: 'communityPartner', title: 'Partners', icon: UsersIcon, S, context }),
        ]),
      ),
    ]);
