import { NextResponse } from 'next/server';
import { supabase, isMockMode, getBusinesses } from '@/lib/supabaseClient';

export async function GET(request: Request) {
    if (isMockMode) {
        const mockData = await getBusinesses();
        return NextResponse.json(mockData);
    }

    const { data, error } = await supabase.from('businesses').select('*').eq('status', 'approved');

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        if (isMockMode) {
            return NextResponse.json({ message: 'Success in mock mode', id: 'mock-id' }, { status: 201 });
        }

        const { data, error } = await supabase.from('businesses').insert([{ ...body, status: 'pending' }]);

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 400 });
        }

        return NextResponse.json(data, { status: 201 });
    } catch (err) {
        return NextResponse.json({ error: 'Invalid Request Body' }, { status: 400 });
    }
}
