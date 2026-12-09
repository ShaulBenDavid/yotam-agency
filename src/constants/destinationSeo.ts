// Page title and Google description per destination (keys: lower-case slug).
// Destinations without an entry keep the default: "חופשה ב{title}" and the
// start of the CMS description.
export interface DestinationSeo {
  title: string;
  description: string;
}

export const destinationSeo: Record<string, DestinationSeo> = {
  kawaguchiko: {
    title: "טיול לקוואגוצ'יקו: אגם, הר פוג'י ופגודת צ'ורייטו | FLYSAN",
    description:
      "קוואגוצ'יקו שלמרגלות הר פוג'י: האגם, פגודת צ'ורייטו, אושינו האקאי, מתי הכי קל לראות את ההר ומה כדאי לדעת לפני שמשלבים אותה בטיול ליפן.",
  },
  hiroshima: {
    title: "טיול להירושימה ומיאג'ימה: פארק השלום והשער שבמים | FLYSAN",
    description:
      "הירושימה והאי מיאג'ימה: פארק הזיכרון לשלום, מקדש איצוקושימה והשער שבמים, אוכל מקומי ומה כדאי לדעת לפני שמשלבים אותן בטיול ליפן.",
  },
  okinawa: {
    title: 'טיול לאוקינאווה: חופים, איים ותרבות ריוקיו | FLYSAN',
    description:
      'אוקינאווה, האיים הטרופיים של יפן: חופים ושוניות, איי קרמה ואישיגאקי, טירת שורי ותרבות ממלכת ריוקיו. מה כדאי לדעת לפני שמשלבים אותה בטיול.',
  },
};

export const getDestinationSeo = (slug: string): DestinationSeo | undefined =>
  destinationSeo[slug.toLowerCase()];
