export const useUserMeta = () => {
	const user = useSupabaseUser()

	const meta = computed(() => user.value?.user_metadata || null)

	const firstName = computed(() => {
		if (meta.value?.given_name) return meta.value.given_name

		const full = meta.value?.full_name || ''
		return full.split(' ')[0] || ''
	})
	const lastName = computed(() => {
		if (meta.value?.family_name) return meta.value.family_name

		const full = meta.value?.full_name || ''
		return full.split(' ').slice(1).join(' ') || ''
	})
	const fullName = computed(() => meta.value?.full_name || '')
	const avatar = computed(() => meta.value?.avatar_url || '')


	return {
		user,
		meta,
		firstName,
		lastName,
		fullName,
		avatar
	}
}