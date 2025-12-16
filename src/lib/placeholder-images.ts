import data from './placeholder-images.json';

type ImagePlaceholderData = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

type PlaceholderData = {
    placeholderImages: ImagePlaceholderData[];
}

const typedData: PlaceholderData = data;

export const PlaceHolderImages: ImagePlaceholderData[] = typedData.placeholderImages;
