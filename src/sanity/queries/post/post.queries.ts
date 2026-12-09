import { groq } from 'next-sanity';

export const postQuery = groq`
*[_type=='post' && slug.current == $slug][0] {
    ...,
    city->,
    relatedPosts[]->{ _id, _createdAt, _updatedAt, title, slug, country, category, description, mainImage, updatedAt, publishedAt },    
    "numberOfCharacters": length(pt::text(body)),
  // assumes 5 characters as mean word length
  // https://ux.stackexchange.com/questions/22520/how-long-does-it-take-to-read-x-number-of-characters
    "estimatedWordCount": round(length(pt::text(body)) / 5),
  // Words per minute: 180
    "estimatedReadingTime": round(length(pt::text(body)) / 5 / 200 )
  
} 
`;

export const postsQuery = groq`
  *[_type=='post' && country == $slug] {
    ...,
    city->,
    "numberOfCharacters": length(pt::text(body)),
  // assumes 5 characters as mean word length
  // https://ux.stackexchange.com/questions/22520/how-long-does-it-take-to-read-x-number-of-characters
    "estimatedWordCount": round(length(pt::text(body)) / 5),
  // Words per minute: 180
    "estimatedReadingTime": round(length(pt::text(body)) / 5 / 200 )
  } | order(_createdAt desc)
`;

export const allPostsQuery = groq`
*[_type=='post']{
    slug,
    country
} 
`;
