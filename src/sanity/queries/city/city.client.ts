import { client } from '@/sanity/sanity.client';
import {
  allCitiesQuery,
  citiesByCountryQuery,
  citiesLinksByCountryQuery,
  getCityQuery,
} from './city.queries';
import type { CityLinkType, CitySlugType } from './city.types';
import { City } from '@/sanity/types';
import {
  getDraftCity,
  withDraftCities,
  withDraftEdits,
} from '@/sanity/drafts';

export const getAllCities = async (): Promise<CitySlugType[]> => {
  const cities = await client.fetch(allCitiesQuery);
  return withDraftCities(cities);
};

export const getCitiesByCountry = async (
  countryName: string
): Promise<CitySlugType[]> => {
  const cities = await client.fetch(citiesByCountryQuery, {
    slug: countryName,
  });
  return withDraftCities(cities, countryName);
};

export const getCitiesLinkByCountry = async (
  countryName: string
): Promise<CityLinkType[]> => {
  const cities = await client.fetch(citiesLinksByCountryQuery, {
    slug: countryName,
  });
  return withDraftCities(cities, countryName);
};

export const getCity = async (cityName: string): Promise<City> => {
  const city = await client.fetch(getCityQuery, {
    slug: cityName,
  });
  return city ? withDraftEdits(city) : getDraftCity(cityName);
};
