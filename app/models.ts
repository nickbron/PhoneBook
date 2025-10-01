export interface IContact {
  id?: number;
  name: string;
  phone: string;
}

export interface IContactsState {
  searchString: string;
  contacts: IContact[];
}

export type countOfRecords = 10 | 20 | 30 | "";
