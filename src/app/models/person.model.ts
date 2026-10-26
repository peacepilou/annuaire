// Une personne de randomuser.me : seulement les champs que l'app affiche
export type Person = {
  login: { uuid: string };
  gender: 'female' | 'male';
  name: { first: string; last: string };
  email: string;
  phone: string;
  cell: string;
  dob: { age: number };
  location: { city: string; country: string };
  picture: { large: string; medium: string };
};

// GET https://randomuser.me/api/ : la liste arrive rangée dans results
export type PeopleResponse = {
  results: Person[];
  info: { seed: string; results: number; page: number; version: string };
};
