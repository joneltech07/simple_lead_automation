export interface Profile {
	id: string
	email: string
  role: 'admin' | 'user'
	status: 'onboarding' | 'pending' | 'approved' | 'rejected'
}