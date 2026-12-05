import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

const ORDERS_COLLECTION = 'orders';

export async function getOrders() {
  const ordersQuery = query(collection(db, ORDERS_COLLECTION), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(ordersQuery);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function createOrder(newOrder) {
  const payload = {
    ...newOrder,
    customerName: String(newOrder.customerName || '').trim(),
    status: newOrder.status || 'En espera',
    createdAt: newOrder.createdAt || new Date().toISOString(),
  };
  const result = await addDoc(collection(db, ORDERS_COLLECTION), payload);
  return { id: result.id, ...payload };
}

export async function updateOrder(orderId, updatedFields) {
  const orderRef = doc(db, ORDERS_COLLECTION, String(orderId));
  await updateDoc(orderRef, updatedFields);
  return { id: String(orderId), ...updatedFields };
}
