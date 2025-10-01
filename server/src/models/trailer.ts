import * as Organizations from './organizations';

export type Trailer = {
  id: string;
  name: string;
  orgId: string;
  repowrListingId?: string;
}

export const trailers: Trailer[] = [
  {
    id: "1",
    name: "Thunder Road Runner",
    orgId: Organizations.BazFreight.id,
  },
  {
    id: "2",
    name: "Silver Bullet Express",
    orgId: Organizations.BazFreight.id,
  },
  {
    id: "3",
    name: "Midnight Hauler",
    orgId: Organizations.BazFreight.id,
  },
  {
    id: "4",
    name: "Steel Stallion",
    orgId: Organizations.BuqLogistics.id,
  },
  {
    id: "5",
    name: "Road Warrior",
    orgId: Organizations.BuqLogistics.id,
  },
  {
    id: "6",
    name: "Iron Horse",
    orgId: Organizations.BuqLogistics.id,
  },
  {
    id: "7",
    name: "Flying Dutchman",
    orgId: Organizations.BuqLogistics.id,
  },
];

export function findAll(orgId: string): Trailer[] {
  return trailers.filter((trailer) => trailer.orgId === orgId);
}
