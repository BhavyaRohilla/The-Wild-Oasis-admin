import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://qlwihtsfhluyqoftfmjt.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFsd2lodHNmaGx1eXFvZnRmbWp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc4NjA2NzgsImV4cCI6MjA3MzQzNjY3OH0.ft-Um_NnV0geZtwvdqQKy3xzQzkffel6jQ_-ZoeLrEo";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
