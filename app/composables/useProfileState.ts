import type { Profile } from "~/types/profile";

export const useProfileState = () =>
	useState<Profile | null>('profile', () => null)