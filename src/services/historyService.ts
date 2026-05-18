import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  getDocs, 
  Timestamp,
  doc,
  getDoc
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { StatusReportPayload } from '../types';

export interface DocumentHistoryEntry {
  id?: string;
  projectId: string;
  templateId: string;
  documentType: 'status_report' | 'change_request';
  createdAt: any;
  payload: StatusReportPayload;
  fileName: string;
}

export const historyService = {
  async saveDocument(data: StatusReportPayload, fileName: string) {
    try {
      const docRef = await addDoc(collection(db, 'documents'), {
        projectId: data.projectName,
        templateId: data.documentType,
        documentType: data.documentType,
        createdAt: Timestamp.now(),
        payload: data,
        fileName: fileName,
        status: 'published'
      });
      return docRef.id;
    } catch (error) {
      console.error("Error saving document to history:", error);
      throw error;
    }
  },

  async getHistory(documentType?: string) {
    try {
      let q = query(collection(db, 'documents'), orderBy('createdAt', 'desc'));
      
      if (documentType) {
        q = query(collection(db, 'documents'), 
          where('documentType', '==', documentType),
          orderBy('createdAt', 'desc')
        );
      }
      
      const querySnapshot = await getDocs(q);
      const history: DocumentHistoryEntry[] = [];
      querySnapshot.forEach((doc) => {
        history.push({ id: doc.id, ...doc.data() } as DocumentHistoryEntry);
      });
      return history;
    } catch (error) {
      console.error("Error fetching history:", error);
      throw error;
    }
  }
};
