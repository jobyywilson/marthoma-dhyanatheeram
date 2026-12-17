import { Routes } from '@angular/router';
import { Accommodation } from './accommodation';
import { Home } from './home';
import { Inauguration } from './inauguration';
import { Leadership } from './leadership';

export const routes: Routes = [
  {
    path: '', pathMatch: 'full', component: Home,
    title: 'Lakeside Retreat & Resort in Kollam',
    data: { canonicalPath: '/', description: 'Stay at Mar Thoma Dhyanatheeram, a lakeside retreat and public resort on Perungalam Island, Kollam. Plan a stay, a group retreat or a relaxing day by the water.' },
  },
  {
    path: 'accommodation', component: Accommodation,
    title: 'Accommodation in Kollam | Mar Thoma Dhyanatheeram',
    data: { canonicalPath: '/accommodation/', description: 'Explore lakeside rooms, family suites and dormitories at Mar Thoma Dhyanatheeram on Perungalam Island, Kollam. Enquire about your stay.' },
  },
  {
    path: 'inauguration', component: Inauguration,
    title: 'Inauguration | Mar Thoma Dhyanatheeram',
    data: { canonicalPath: '/inauguration/', description: 'Cut the ribbon to launch the Mar Thoma Dhyanatheeram website.', noindex: true, inauguration: true },
  },
  {
    path: 'leadership', component: Leadership,
    title: 'Leadership & Stewardship | Mar Thoma Dhyanatheeram',
    data: { canonicalPath: '/leadership/', description: 'Meet the church and project leadership guiding Mar Thoma Dhyanatheeram in Perungalam, Kollam.' },
  },
];
