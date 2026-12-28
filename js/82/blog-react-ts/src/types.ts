export interface company {
    bs: string;
    name: string;
    catchPhrase: string
}

export interface user{
    id: number;
    name: string;
    website: string;
    company: company;
    username: string
}
export interface post{
    title : string;
    body: string;
    id: number
}
export interface comment{
    body: string;
    id: number
}