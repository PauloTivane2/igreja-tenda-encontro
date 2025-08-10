import { useState, useEffect } from 'react';
import { Ministry } from '../models/Ministry';
import { fetchMinistries } from '../services/ministryService';

export function useMinistryViewModel() {
    const [ministries, setMinistries] = useState<Ministry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMinistries().then(data => {
            setMinistries(data);
            setLoading(false);
        });
    }, []);

    return { ministries, loading };
}
