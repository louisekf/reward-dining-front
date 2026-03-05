// ─── Reward Manager Service ────────────────────────────────────────────────

export interface Dining {
    credit_card_number: string;
    merchant_number: number;
    dining_amount: number;
    dining_date: string; // "yyyy-MM-dd'T'HH:mm:ss'Z'"
}

export interface Confirmation {
    reward_confirmation_number: number;
    execution_chain: string;
}

export interface RewardDTO {
    reward_confirmation_number: number;
    reward_amount: number;
    merchant_number: number;
    reward_date: string;
}

// ─── Account Contribution Service ──────────────────────────────────────────

// Account.java: @JsonProperty("account_number") on 'number' field
// @JsonProperty("credit_card_number") via getCreditCardNumber()
// 'benefits' field -> JSON key: "benefits" (no annotation, but column is total_benefits)
export interface Account {
    id?: number;
    owner: string;
    account_number: string;
    credit_card_number?: string;
    benefits?: number;
}

// Beneficiary.java: no @JsonProperty -> uses field names as-is
// percentage, name, savings
export interface Beneficiary {
    id?: number;
    name: string;
    percentage: number;   // JSON field from backend: "percentage"
    savings?: number;
}

// AccountContributionRequest.java:
// @JsonProperty("allocation_percentage") -> used when SENDING to backend
export interface BeneficiaryRequest {
    name: string;
    allocation_percentage: number;
}

// AccountContributionResponse.java
export interface AccountContributionResponse {
    status_code: number;
    message: string;
}

// ─── Benefit Restaurant Service ─────────────────────────────────────────────

// Restaurant.java entity: no @JsonProperty
// fields: number, name, percentage, availability
// Used for POST (create) with @RequestBody Restaurant
export interface RestaurantCreateRequest {
    number: number;
    name: string;
    percentage: number;
    availability: string;
}

// RestaurantDTO.java: used for GET responses
// fields: name, benefit_percentage, benefit_availability_policy, execution_chain
export interface Restaurant {
    name: string;
    benefit_percentage: number;
    benefit_availability_policy: string;
    execution_chain?: string;
    // number is not in DTO but useful for UI - may be absent in GET responses
    number?: number;
}