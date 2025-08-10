import { Ministry } from '../models/Ministry';

export async function fetchMinistries(): Promise<Ministry[]> {
    // Simula fetch de API
    return Promise.resolve([
        { id: 1, name: 'Evangelismo', description: 'MinistÃ©rio de Evangelismo' },
        { id: 2, name: 'Louvor', description: 'MinistÃ©rio de MÃºsica e Louvor' }
    ]);
}
