import * as admin from 'firebase-admin';

const getAdminAuth = () => {
    if (!admin.apps.length) {
        let envString = process.env.FIREBASE_SERVICE_ACCOUNT;
        if (!envString) {
            console.error("DEBUG: FIREBASE_SERVICE_ACCOUNT is undefined or empty!");
            envString = '{}';
        } else {
            // Un-escape potential extra wrapping quotes
            console.log("DEBUG: FIREBASE_SERVICE_ACCOUNT loaded, length:", envString.length);
            if (envString.startsWith("'") && envString.endsWith("'")) {
                envString = envString.slice(1, -1);
            }
        }

        try {
            const serviceAccount = JSON.parse(envString);
            if (!serviceAccount.project_id) {
                 console.error("DEBUG: serviceAccount object missing project_id. Keys present:", Object.keys(serviceAccount));
            }

            // Fix the escaped newlines replacing literal '\n' string to actual newlines
            if (serviceAccount.private_key) {
                serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
            }

            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount),
            });
            console.log("Firebase Admin Initialized successfully.");
        } catch (error) {
            console.error("Firebase Admin Initialization Error:", error);
            throw error;
        }
    }
    return admin.auth();
};

export const adminAuth = {
    verifyIdToken: (token: string) => getAdminAuth().verifyIdToken(token)
};
