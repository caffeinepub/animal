import { useQuery } from "@tanstack/react-query";
import type { AnimalRescueStats, RescueStory } from "../backend.d";
import { useActor } from "./useActor";

export function useStats() {
  const { actor, isFetching } = useActor();
  return useQuery<AnimalRescueStats>({
    queryKey: ["stats"],
    queryFn: async () => {
      if (!actor) {
        return {
          totalAnimalsRescued: BigInt(0),
          totalSoldDonated: 0,
          weeklySoldDonated: 0,
          totalTokensBurned: BigInt(0),
        };
      }
      return actor.statsGet();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useStories() {
  const { actor, isFetching } = useActor();
  return useQuery<RescueStory[]>({
    queryKey: ["stories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.storiesGetAll();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}
