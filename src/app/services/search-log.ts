import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, serverTimestamp, query, where, orderBy, limit, collectionData } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface SearchLog {
  query: string;
  userId?: string;
  createdAt?: any;
}

@Injectable({ providedIn: 'root' })
export class SearchLogService {

  constructor(private firestore: Firestore) {}

  /** Save searched text */

  saveLog(data: any, sessionId: string) {
    const colRef = collection(this.firestore, 'searchLogs');
    return addDoc(colRef, {
      sessionId: sessionId,      // 👈 session id stored
      payload: data,             // your search data
      createdAt: serverTimestamp()
    });
    return addDoc(colRef, data);
  }
  
  // saveSearch(queryText: string, userId?: string) {
  //   const ref = collection(this.firestore, 'search_logs');

  //   return addDoc(ref, {
  //     query: queryText,
  //     userId: userId || 'guest',
  //     createdAt: serverTimestamp()
  //   });
  // }

  /** Get latest searches */
  getRecentSearches(): Observable<SearchLog[]> {

    const sessionId = localStorage.getItem('sessionId') || 'guest';

  const ref = collection(this.firestore, 'searchLogs');

  const q = query(
    ref,
    where('sessionId', '==', sessionId),   // ✅ correct field
    orderBy('createdAt', 'desc'),
    limit(10)
  );

  return collectionData(q, { idField: 'id' }) as Observable<SearchLog[]>;
  }
}
