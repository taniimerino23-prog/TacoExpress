import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../config/firebase';

const ordersCollection = collection(db, 'orders');
const productsCollection = collection(db, 'products');

// Ambas plataformas leen y escriben en las colecciones 'orders' y 'products'.
export async function getProducts() {
  const snapshot = await getDocs(productsCollection);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function createMobileOrder({ userId, customerName, items, total }) {
  if (!userId) throw new Error('Debes iniciar sesión para crear un pedido.');
  if (!Array.isArray(items) || items.length === 0) throw new Error('Agrega al menos un producto.');
  const payload = {
    userId,
    customerName: String(customerName || '').trim(),
    items,
    total: Number(total),
    status: 'En espera',
    createdAt: new Date().toISOString(),
    platform: 'mobile',
  };
  const result = await addDoc(ordersCollection, payload);
  return { id: result.id, ...payload };
}

export async function getOrdersForUser(userId) {
  if (!userId) return [];
  const q = query(ordersCollection, where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}
