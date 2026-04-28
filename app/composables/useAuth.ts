import type { Profile } from "~/types/profile"

export const useUserProfile = async () => {
	const supabase = useSupabaseClient()
	const user = useSupabaseUser()

	if (!user.value || !user.value.sub) {
		return null
	}

	const { data, error } = await supabase
		.from('profiles')
		.select('*')
		.eq('id', user.value.sub)
		.maybeSingle<Profile>()

	if (error) {
		console.error(error)
		return null
	}

	return data
}
