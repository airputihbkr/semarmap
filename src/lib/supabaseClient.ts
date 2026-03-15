import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mock.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Helper for Mock Data if Supabase is not configured
export const isMockMode = !process.env.NEXT_PUBLIC_SUPABASE_URL;

// Initial Default Mocks
const INITIAL_MOCK_BUSINESSES = [
  { id: '1', name: 'Gudeg Bu Har', category: 'Culinary', description: 'Legendary Gudeg', latitude: -6.9950, longitude: 110.4200, address: 'Jl. Mataram', status: 'approved' },
  { id: '2', name: 'Bandeng Presto Juwana', category: 'Culinary', description: 'Famous Bandeng', latitude: -6.9845, longitude: 110.4155, address: 'Jl. Pandanaran', status: 'approved' },
  { id: '3', name: 'Kerajinan Batik Semarang', category: 'Crafts', description: 'Traditional Batik', latitude: -6.9800, longitude: 110.4100, address: 'Kampung Batik Kampung Batik', status: 'approved' },
  { id: '4', name: 'Jasa Servis Elektronik', category: 'Services', description: 'Quick Tech Repair', latitude: -7.0010, longitude: 110.4350, address: 'Tembalang', status: 'approved' },
  { id: '5', name: 'Kopi Susu Semar', category: 'UMKM', description: 'Local roaster', latitude: -7.0200, longitude: 110.4400, address: 'Banyumanik', status: 'approved' },
  { id: '6', name: 'Lumpia Gang Lombok', category: 'Culinary', description: 'Authentic Semarang Lumpia', latitude: -6.9723, longitude: 110.4289, address: 'Gang Lombok', status: 'approved' },
  { id: '7', name: 'Souvenir Simpang Lima', category: 'Crafts', description: 'Pernak pernik unik', latitude: -6.9896, longitude: 110.4227, address: 'Simpang Lima', status: 'approved' }
];

const getLocalMocks = () => {
  if (typeof window === 'undefined') return INITIAL_MOCK_BUSINESSES;
  const stored = localStorage.getItem('mockBusinesses');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('mockBusinesses', JSON.stringify(INITIAL_MOCK_BUSINESSES));
  return INITIAL_MOCK_BUSINESSES;
};

const setLocalMocks = (data: any[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('mockBusinesses', JSON.stringify(data));
  }
};

export const getAllBusinesses = async () => {
  if (isMockMode) return getLocalMocks();
  const { data } = await supabase.from('businesses').select('*').order('created_at', { ascending: false });
  return data || [];
};

export const getBusinesses = async () => {
  if (isMockMode) return getLocalMocks().filter((b: any) => b.status === 'approved');
  const { data } = await supabase.from('businesses').select('*').eq('status', 'approved');
  return data || [];
};

export const updateBusinessStatus = async (id: string, status: string) => {
  if (isMockMode) {
    const mocks = getLocalMocks();
    const updated = mocks.map((b: any) => b.id === id ? { ...b, status } : b);
    setLocalMocks(updated);
    return { error: null };
  }
  const { error } = await supabase.from('businesses').update({ status }).eq('id', id);
  return { error };
};

export const addBusiness = async (data: any) => {
  if (isMockMode) {
    const mocks = getLocalMocks();
    const newBusiness = { ...data, id: Date.now().toString(), status: 'pending' };
    setLocalMocks([newBusiness, ...mocks]);
    return { data: newBusiness, error: null };
  }
  const { data: result, error } = await supabase.from('businesses').insert([data]);
  return { data: result, error };
};
