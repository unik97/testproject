import { supabase } from "@/src/lib/supabase";

export interface InquiryData {
  name: string;
  email: string;
  message: string;
}

export async function submitInquiry(data: InquiryData) {
  const { error } = await supabase
    .from("inquiries")
    .insert([data]);

  if (error) {
    throw new Error(error.message);
  }
}
