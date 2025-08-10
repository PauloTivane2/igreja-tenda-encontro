import React from 'react';
import { useMinistryViewModel } from '../viewModels/useMinistryViewModel';

export function Ministerios() {
    const { ministries, loading } = useMinistryViewModel();

    if (loading) return <p>Carregando ministÃ©rios...</p>;

    return (
        <ul>
            {ministries.map(ministry => (
                <li key={ministry.id}>{ministry.name}</li>
            ))}
        </ul>
    );
}
