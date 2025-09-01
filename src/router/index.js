import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('../pages/Homepage/Home.vue'), meta: { title: 'Home' } },
    { path: '/rooms-and-suites', name: 'rooms', component: () => import('../pages/Rooms/RoomsPage.vue'), meta: { title: 'Rooms & Suites' } },

    {
      path: '/rooms-and-suites/standard-room',
      name: 'rooms-standard',
      component: () => import('../pages/Rooms/Detail/StandardRooms.vue'),
    },
    
    {
      path: '/rooms-and-suites/one-bedroom-suite',
      name: 'rooms-suite',
      component: () => import('../pages/Rooms/Detail/OneSuitesRooms.vue'),
    },

    { path: '/facilities', name: 'facilities', component: () => import('../pages/Facilities/FacilitiesPage.vue'), meta: { title: 'Facilities' } },
    { path: '/dining', name: 'dining', component: () => import('../pages/Dining/DiningPage.vue'), meta: { title: 'Dining' } },
    { path: '/meetings-and-events', name: 'meetings', component: () => import('../pages/Meetings/MeetingsEvents.vue'), meta: { title: 'Meetings & Events' } },
    { path: '/special-offers', name: 'offers', component: () => import('../pages/Special-Offers/SpecialOffer.vue'), meta: { title: 'Special Offers' } },

    {
      path: '/special-offers/:slug',
      name: 'offers-detail',
      component: () => import('../pages/Special-Offers/detail/SpecialOffersDetail.vue'),
      meta: { title: 'Special Offer' },
    },

    { path: '/local-area', name: 'local', component: () => import('../pages/Local-Area/LocalArea.vue'), meta: { title: 'Local Area' } },
    { path: '/gallery', name: 'gallery', component: () => import('../pages/Gallery/GalleryPage.vue'), meta: { title: 'Gallery' } },
    { path: '/contact-us', name: 'contact', component: () => import('../pages/Contact-Us/ContactUs.vue'), meta: { title: 'Contact Us' } },
  ],
})

export default router
