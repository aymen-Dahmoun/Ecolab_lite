import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Student {
    id: string;
    name: string;
    parentPhone: string;
}

export interface AttendanceRecord {
    date: string; // ISO date string
    studentId: string;
    status: 'present' | 'absent' | 'excused' | 'late';
}

export interface PaymentRecord {
    month: string; // e.g., "2024-02"
    studentId: string;
    status: 'paid' | 'pending';
    amount?: string; // Optional price paid
}

export interface Note {
    id: string;
    title: string;
    content: string;
    createdAt: string;
}

interface StudentState {
    students: Student[];
    attendance: AttendanceRecord[];
    payments: PaymentRecord[];
    notes: Note[];

    addStudent: (student: Omit<Student, 'id'>) => void;
    updateStudent: (id: string, student: Partial<Student>) => void;
    deleteStudent: (id: string) => void;

    markAttendance: (date: string, studentId: string, status: AttendanceRecord['status']) => void;
    markPayment: (month: string, studentId: string, status: PaymentRecord['status'], amount?: string) => void;

    addNote: (note: Omit<Note, 'id' | 'createdAt'>) => void;
    updateNote: (id: string, note: Partial<Note>) => void;
    deleteNote: (id: string) => void;

    clearData: () => void;
}

export const useStudentStore = create<StudentState>()(
    persist(
        (set) => ({
            students: [],
            attendance: [],
            payments: [],
            notes: [],

            addStudent: (student) => set((state) => ({
                students: [...state.students, { ...student, id: Date.now().toString() }]
            })),

            updateStudent: (id, updatedStudent) => set((state) => ({
                students: state.students.map((s) => s.id === id ? { ...s, ...updatedStudent } : s)
            })),

            deleteStudent: (id) => set((state) => ({
                students: state.students.filter((s) => s.id !== id),
                attendance: state.attendance.filter((a) => a.studentId !== id),
                payments: state.payments.filter((p) => p.studentId !== id),
                notes: (state.notes || []).filter((n) => n.id !== id),
            })),

            markAttendance: (date, studentId, status) => set((state) => {
                const remaining = state.attendance.filter(
                    (a) => !(a.date === date && a.studentId === studentId)
                );
                return {
                    attendance: [...remaining, { date, studentId, status }]
                };
            }),

            markPayment: (month, studentId, status, amount) => set((state) => {
                const remaining = state.payments.filter(
                    (p) => !(p.month === month && p.studentId === studentId)
                );
                return {
                    payments: [...remaining, { month, studentId, status, amount }]
                };
            }),

            addNote: (note) => set((state) => ({
                notes: [...(state.notes || []), { ...note, id: Date.now().toString(), createdAt: new Date().toISOString() }]
            })),

            updateNote: (id, updatedNote) => set((state) => ({
                notes: (state.notes || []).map((n) => n.id === id ? { ...n, ...updatedNote } : n)
            })),

            deleteNote: (id) => set((state) => ({
                notes: (state.notes || []).filter((n) => n.id !== id)
            })),

            clearData: () => set({ students: [], attendance: [], payments: [], notes: [] }),
        }),
        {
            name: 'ecolab-lite-storage',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
