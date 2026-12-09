// Page title and Google description per destination (keys: lower-case slug).
// Destinations without an entry keep the default: "חופשה ב{title}" and the
// start of the CMS description.
export interface DestinationSeo {
  title: string;
  description: string;
}

export const destinationSeo: Record<string, DestinationSeo> = {
  kawaguchiko: {
    title: "טיול לקוואגוצ'יקו: האגם שלמרגלות הר פוג'י | FLYSAN",
    description:
      "קוואגוצ'יקו שלמרגלות הר פוג'י: אגם, עיירות קטנות, ריוקנים עם אונסן ונוף שמשתנה עם העונות, והקשר העמוק בין האזור להר הקדוש של יפן.",
  },
  hiroshima: {
    title: "טיול להירושימה ומיאג'ימה: פארק השלום והשער שבמים | FLYSAN",
    description:
      "הירושימה והאי מיאג'ימה: עיר שנבנתה מחדש ונושאת את זיכרון העבר, פארק הזיכרון לשלום, ומקדש איצוקושימה ושער הטוריי שעומד בתוך הים.",
  },
  okinawa: {
    title: 'טיול לאוקינאווה: חופים, איים ותרבות ריוקיו | FLYSAN',
    description:
      'אוקינאווה, האיים הסובטרופיים של יפן: תרבות ממלכת ריוקיו, טירת שורי, מוזיקה ומטבח מקומיים, וים צלול של חופים לבנים ושוניות אלמוגים.',
  },
};

export const getDestinationSeo = (slug: string): DestinationSeo | undefined =>
  destinationSeo[slug.toLowerCase()];
