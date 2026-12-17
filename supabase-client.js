(function () {
    const SUPABASE_URL = 'https://bpuszhsbuvnqtytohlev.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJwdXN6aHNidXZucXR5dG9obGV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc0NDk3MjUsImV4cCI6MjEwMzAyNTcyNX0.senKTdmTXVnfkO2ZU5wSbIJlDRIMqDH5Khg1a3b0XNU';

    window.getSupabaseClient = function () {
        if (!window._supabaseClientInstance) {
            if (!window.supabase) {
                throw new Error('Supabase SDK has not loaded yet.');
            }
            window._supabaseClientInstance = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
                auth: {
                    persistSession: true,
                    detectSessionInUrl: true
                }
            });
        }
        return window._supabaseClientInstance;
    };

    try {
        window.supabaseClient = window.getSupabaseClient();
    } catch (e) {
        // Deferred instantiation if script tag order varies
    }
})();