
export type SharedPhoto = {
  id: string;
  thumbnail: string;
  uri: string;
  caption: string;
  date: string;
};

const photoIdsByChat: Record<string, number[]> = {
  c1: [10, 11, 12, 13, 14, 15],
  c2: [20, 21, 22, 23, 24, 25],
  c3: [30, 31, 32, 33, 34, 35],
  c4: [40, 41, 42, 43, 44, 45],
};

const captions = [
  'A beautiful moment',
  'Photo from our day',
  'A memory to share',
  'Captured today',
  'A special photo',
  'Another shared moment',
];

const dates = [
  '12 Dec 2026',
  '13 Dec 2026',
  '14 Dec 2026',
  '15 Dec 2026',
  '16 Dec 2026',
  '17 Dec 2026',
];

export function getSharedPhotos(
  chatId: string
): SharedPhoto[] {
  const photoIds = photoIdsByChat[chatId] ?? [];

  return photoIds.map((photoId, index) => ({
    id: `${chatId}-${photoId}`,
    thumbnail:
      `https://picsum.photos/id/${photoId}/400/400`,
    uri:
      `https://picsum.photos/id/${photoId}/1000/1000`,
    caption: captions[index] ?? 'Shared photo',
    date: dates[index] ?? 'Dec 2026',
  }));
}
