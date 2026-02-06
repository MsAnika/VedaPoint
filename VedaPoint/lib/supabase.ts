import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

// Replace these with the values from your Supabase Settings -> API
const supabaseUrl = 'https://lgcclnogixnhghsaixco.supabase.co';
const supabaseAnonKey = 'sb_publishable_kUVGgfj8GYQAeH3F3BtgOQ_wUnSmCWz';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);