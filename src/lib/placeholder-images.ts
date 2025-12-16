import data from './placeholder-images.json';

type ImagePlaceholderData = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// The JSON file has a root key 'placeholderImages' which is an array
const typedData: { placeholderImages: ImagePlaceholderData[] } = data;

export const PlaceHolderImages: ImagePlaceholderData[] = typedData.placeholderImages;
