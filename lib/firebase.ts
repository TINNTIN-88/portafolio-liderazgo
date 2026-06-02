import { initializeApp, getApps } from 'firebase/app'
import { getFirestore, collection, addDoc, getDocs, query, orderBy, Timestamp, onSnapshot } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Initialize Firebase only if config is available
const isFirebaseConfigured = Object.values(firebaseConfig).every(value => value !== undefined && value !== '')

const app = isFirebaseConfigured && getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
const db = isFirebaseConfigured && app ? getFirestore(app) : null

export interface Comment {
  id?: string
  name: string
  comment: string
  createdAt: Date | Timestamp
}

export const addComment = async (name: string, comment: string): Promise<boolean> => {
  if (!db) return false
  try {
    await addDoc(collection(db, 'comments'), {
      name,
      comment,
      createdAt: Timestamp.now(),
    })
    return true
  } catch (error) {
    console.error('Error adding comment:', error)
    return false
  }
}

export const getComments = async (): Promise<Comment[]> => {
  if (!db) return []
  try {
    const q = query(collection(db, 'comments'), orderBy('createdAt', 'desc'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Comment[]
  } catch (error) {
    console.error('Error getting comments:', error)
    return []
  }
}

export const subscribeToComments = (callback: (comments: Comment[]) => void): (() => void) => {
  if (!db) {
    callback([])
    return () => {}
  }
  
  const q = query(collection(db, 'comments'), orderBy('createdAt', 'desc'))
  return onSnapshot(q, (querySnapshot) => {
    const comments = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Comment[]
    callback(comments)
  }, (error) => {
    console.error('Error subscribing to comments:', error)
    callback([])
  })
}

export { db, isFirebaseConfigured }
