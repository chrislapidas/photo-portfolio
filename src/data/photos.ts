// photos.ts — add your photos here.
// Drop exported JPEGs into public/photos/, then add an entry below.
// width/height should match the actual image dimensions (used for PhotoSwipe).

export type Category = 'wedding' | 'event' | 'pride' | 'portrait' | 'landscape';

export interface Photo {
  src: string;
  thumb: string;
  width: number;
  height: number;
  alt: string;
  category: Category;
  camera?: 'X100VI' | 'A7C';
  location?: string;
}

export const photos: Photo[] = [
  {
    src: '/photos/DSC07253.jpg',
    thumb: '/photos/DSC07253.jpg',
    width: 4963,
    height: 2482,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07269.jpg',
    thumb: '/photos/DSC07269.jpg',
    width: 5020,
    height: 3347,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07290.jpg',
    thumb: '/photos/DSC07290.jpg',
    width: 4215,
    height: 2810,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07295.jpg',
    thumb: '/photos/DSC07295.jpg',
    width: 5396,
    height: 3597,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07343.jpg',
    thumb: '/photos/DSC07343.jpg',
    width: 4496,
    height: 2997,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07350.jpg',
    thumb: '/photos/DSC07350.jpg',
    width: 4000,
    height: 6000,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07447.jpg',
    thumb: '/photos/DSC07447.jpg',
    width: 6000,
    height: 4000,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07481.jpg',
    thumb: '/photos/DSC07481.jpg',
    width: 6000,
    height: 3000,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07489.jpg',
    thumb: '/photos/DSC07489.jpg',
    width: 3240,
    height: 3240,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07686.jpg',
    thumb: '/photos/DSC07686.jpg',
    width: 6000,
    height: 3000,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07690.jpg',
    thumb: '/photos/DSC07690.jpg',
    width: 3271,
    height: 4906,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07700.jpg',
    thumb: '/photos/DSC07700.jpg',
    width: 5271,
    height: 3514,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07720.jpg',
    thumb: '/photos/DSC07720.jpg',
    width: 5749,
    height: 2975,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07746.jpg',
    thumb: '/photos/DSC07746.jpg',
    width: 3919,
    height: 2613,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07770.jpg',
    thumb: '/photos/DSC07770.jpg',
    width: 5316,
    height: 3544,
    alt: 'Photo',
    category: 'pride',
  },
  {
    src: '/photos/DSC07875.jpg',
    thumb: '/photos/DSC07875.jpg',
    width: 3555,
    height: 5333,
    alt: 'Photo',
    category: 'pride',
  },
];
