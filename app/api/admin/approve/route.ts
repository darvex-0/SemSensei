import { NextRequest, NextResponse } from 'next/server';
import { adminAuth } from '@/lib/firebase-admin';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase Admin Client with Service Role Key
// This bypasses RLS policies
const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const ALLOWED_ADMIN_EMAIL = 'lisenitlisenit@gmail.com';

export async function POST(req: NextRequest) {
    try {
        // 1. Get Authorization Header
        const authHeader = req.headers.get('Authorization');
        if (!authHeader?.startsWith('Bearer ')) {
            return NextResponse.json({ error: 'Missing or invalid token' }, { status: 401 });
        }
        const token = authHeader.split('Bearer ')[1];

        // 2. Verify Firebase Token
        let decodedToken;
        try {
            decodedToken = await adminAuth.verifyIdToken(token);
        } catch (error: any) {
            console.error("Token verification failed:", error);
            // Return exact error to frontend for debugging
            return NextResponse.json({ error: `Token error: ${error.message || error}` }, { status: 401 });
        }

        // 3. Strict Email Check
        if (decodedToken.email !== ALLOWED_ADMIN_EMAIL) {
            console.warn(`Unauthorized access attempt by: ${decodedToken.email}`);
            return NextResponse.json({ error: 'Forbidden: You are not lisenitlisenit@gmail.com' }, { status: 403 });
        }

        // 4. Parse Body
        const { id, action } = await req.json();
        if (!id || !['approve', 'reject'].includes(action)) {
            return NextResponse.json({ error: 'Invalid parameters' }, { status: 400 });
        }

        const newStatus = action === 'approve' ? 'approved' : 'rejected';

        // 5. Update Database via Service Role
        const { error } = await supabaseAdmin
            .from('resources')
            .update({ status: newStatus })
            .eq('id', id);

        if (error) {
            console.error("Supabase update error:", error);
            throw error;
        }

        return NextResponse.json({ success: true, status: newStatus });

    } catch (error: any) {
        console.error("Admin API Error:", error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
