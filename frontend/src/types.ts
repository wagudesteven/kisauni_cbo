export interface Member {
  id?: number;
  user?: number | null;
  full_name: string;
  national_id: string;
  phone_number: string;
  email?: string | null;

  current_address: string;
  ward: string;
  date_of_birth: string; // ISO string
  gender: string;
  marital_status: string;

  date_of_registration: string;
  contribution_consent: boolean;
  constitution_acknowledgment: boolean;
  data_consent: boolean;

  is_paid: boolean;
  completed: boolean;

  id_copy_self?: File | string;
  id_copy_spouse?: File | string | null;
  id_copy_parents?: File | string | null;
  children_documents?: File | string | null;

  registered_at?: string;
}

export interface Dependent {
  id?: number;
  member: number;
  dependent_type: string;
  full_name: string;
  national_id?: string | null;
  date_of_birth: string; // ISO string
}
