import { RepowrCredentials } from './repowr';

type Organization = {
  id: string;
  name: string;
  isRepowrEnabled: boolean;
  repowrCredentials?: RepowrCredentials;
}

const BazFreight: Organization = {
  id: "1",
  name: "Baz Freight",
  isRepowrEnabled: false,
};

const BuqLogistics: Organization = {
  id: "2",
  name: "Buq Logistics",
  isRepowrEnabled: false,
};

const organizations: Organization[] = [BazFreight, BuqLogistics];

function get(id: string): Organization | undefined {
  return organizations.find((org) => org.id === id);
}

export {
  Organization,
  organizations,
  BazFreight,
  BuqLogistics,
  get,
};
