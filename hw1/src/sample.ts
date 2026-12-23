import type { Post, Story } from '../shared/contracts';
export const stories: Story[] = [
  { _id: 'garden', authorName: 'The garden club', title: 'A slower kind of morning', mediaUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg' },
  { _id: 'outside', authorName: 'Weekend wanderers', title: 'A little more outside', mediaUrl: 'https://res.cloudinary.com/demo/image/upload/w_600/sample.jpg' },
  { _id: 'details', authorName: 'Everyday makers', title: 'Beauty in the details', mediaUrl: 'https://res.cloudinary.com/demo/image/upload/c_crop,w_600,h_800/sample.jpg' }
];
export const previewPosts: Post[] = [{ _id: '000000000000000000000001', authorUid: 'demo-preview', authorName: 'Community demo', text: 'A little colour from the community garden. A fictional example to welcome you here.', mediaUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', clientMutationId: '00000000-0000-4000-8000-000000000001', createdAt: '2026-12-24T00:00:00.000Z', updatedAt: '2026-12-24T00:00:00.000Z' }];
