import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Admin {
    principal: Principal;
}
export interface AnimalRescueStats {
    weeklySoldDonated: number;
    totalSoldDonated: number;
    totalTokensBurned: bigint;
    totalAnimalsRescued: bigint;
}
export type Time = bigint;
export interface RescueStory {
    status: string;
    storyText: string;
    timestamp: Time;
    animalName: string;
}
export interface backendInterface {
    adminAdd(sender: Principal): Promise<Admin>;
    adminsList(): Promise<Array<Admin>>;
    statsGet(): Promise<AnimalRescueStats>;
    statsUpdateTotalAnimals(newTotal: bigint): Promise<bigint>;
    statsUpdateTotalBurned(newTotal: bigint): Promise<bigint>;
    statsUpdateTotalDonated(newTotal: number): Promise<number>;
    statsUpdateWeeklyDonated(newWeekly: number): Promise<number>;
    storiesAdd(animalName: string, storyText: string, status: string): Promise<RescueStory>;
    storiesGetAll(): Promise<Array<RescueStory>>;
}
