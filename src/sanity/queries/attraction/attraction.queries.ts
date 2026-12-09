import { groq } from 'next-sanity';

export const getFiveAttractionsQuery = groq`
  *[_type == 'attraction' && city->slug.current == $slug][0...5] {
  ...
  }
`;

export const getAttractionsQuery = groq`
  *[_type == 'attraction' && city->slug.current == $slug] {
  ...
  }
`;

export const getAttractionsByCountryQuery = groq`
 *[_type == 'attraction' && country == $slug] {
  ...,
  city-> {
    ...
  }
  }`;

// Slugs of cities that have at least one attraction (may repeat).
export const citySlugsWithAttractionsQuery = groq`
  *[_type == 'attraction' && defined(city)].city->slug.current
`;
