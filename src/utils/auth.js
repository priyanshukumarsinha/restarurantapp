import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { app } from '../../firebase.config'

const auth = getAuth(app)

// The database rules decide what an admin may do. This only decides which links are shown.
export const ADMIN_EMAIL = '1ds22cb039@dsce.edu.in'
export const isAdmin = (user) => user?.email === ADMIN_EMAIL

export const signIn = () => signInWithPopup(auth, new GoogleAuthProvider())
export const signOutUser = () => signOut(auth)

// Calls back with the signed-in user, or null, now and every time it changes
export const watchUser = (callback) =>
    onAuthStateChanged(auth, (user) =>
        callback(user && { uid: user.uid, displayName: user.displayName, email: user.email, photoURL: user.photoURL })
    )
