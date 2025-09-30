import React from 'react';
import UserActions from './UserActions';
import './UserTable.css';

const UserTable = ({
    users,
    editingId,
    editedName,
    editedEmail,
    onEditStart,
    onEditCancel,
    onEditChange,
    onSave,
    onDelete
}) => {
    return (
        <table className="table">
            <thead>
                <tr>
                    <th>#ID</th>
                    <th>Név</th>
                    <th>Email</th>
                    <th>Regisztráció</th>
                    <th>Műveletek</th>
                </tr>
            </thead>
            <tbody>
                {users.length > 0 ? (
                    users.map(user => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            {editingId === user.id ? (
                                <>
                                    <td>
                                        <input
                                            type="text"
                                            value={editedName}
                                            onChange={e => onEditChange('name', e.target.value)}
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="email"
                                            value={editedEmail}
                                            onChange={e => onEditChange('email', e.target.value)}
                                        />
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                </>
                            )}
                            <td>{new Date(user.created_at).toLocaleDateString()}</td>
                            <td>
                                {editingId === user.id ? (
                                    <>
                                        <button
                                            onClick={() => onSave(user.id)}
                                            className="button-save"
                                        >
                                            Mentés
                                        </button>
                                        <button
                                            onClick={onEditCancel}
                                            className="button-cancel"
                                        >
                                            Mégse
                                        </button>
                                    </>
                                ) : (
                                    <UserActions
                                        userId={user.id}
                                        onEdit={() => onEditStart(user)}
                                        onDelete={() => onDelete(user.id)}
                                    />
                                )}
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="5" className="center">Nincsenek felhasználók az adatbázisban.</td>
                    </tr>
                )}
            </tbody>
        </table>
    );
};

export default UserTable;
