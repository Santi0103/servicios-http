export interface Character {
    id: number;
    name: string;
    type: string;
    language: string;
    genres: string[];
    status: string;
    runtime: number;
    premiered: string;
    officialSite: string | null;
    summary: string;
}
