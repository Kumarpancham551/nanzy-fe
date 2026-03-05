// types/auth.d.ts
export interface PaymentDetails {
    planActiveStatus: 'active' | 'inactive' | 'canceled' | 'pending'
    sessionId: string | null
    customerId: string | null
    paymentStatus: string | null
    subscriptionId: string | null
}

export interface Subscription {
    paymentDetails: PaymentDetails
    interviewUsage: number
    memberUsage: number
    expiry_date: string
    planName: string
    interviewLimit: string | number
    memberLimit: string | number
    couponCode?: string
    purchase_method: 'coupon' | 'stripe' | 'paypal' | 'other'
}

export interface AuthUser {
    id: string
    name: string
    email: string
    role: 'admin' | 'candidate' | 'recruiter' | 'owner' | 'company'
    profilePic?: string
    subscription?: Subscription
}

export interface AuthResponse {
    token: string
    user: AuthUser
    subscription?: Subscription
}