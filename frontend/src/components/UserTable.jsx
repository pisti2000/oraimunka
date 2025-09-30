import React from 'react';
import UserActions from './UserActions';


const UserTable = ({ users, editingId, editedName, editedEmail, onEditStart, onEditCancel, onEditChange, onSave, onDelete }) => {
    const tableHeaderStyle = { border: '1px solid #ccc', padding: '10px', backgroundColor: '#f0f0f0' };
    const tableCellStyle = { border: '1px solid #ccc', padding: '10px', textAlign: 'left' };
    const noUsersCellStyle = { border: '1px solid #ccc', padding: '10px', textAlign: 'center' };

    return (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
                <tr>
                    <th style={tableHeaderStyle}>#ID</th>
                    <th style={tableHeaderStyle}>Név</th>
                    <th style={tableHeaderStyle}>Email</th>
                    <th style={tableHeaderStyle}>Regisztráció</th>
                    <th style={tableHeaderStyle}>Műveletek</th>
                </tr>
            </thead>
            <tbody>
                {users.length > 0 ? (
                    users.map(user => (
                        <tr key={user.id}>
                            <td style={tableCellStyle}>{user.id}</td>
                            {editingId === user.id ? (
                                <>
                                    <td style={tableCellStyle}>
                                        <input
                                            type="text"
                                            value={editedName}
                                            onChange={e => onEditChange('name', e.target.value)}
                                        />
                                    </td>
                                    <td style={tableCellStyle}>
                                        <input
                                            type="email"
                                            value={editedEmail}
                                            onChange={e => onEditChange('email', e.target.value)}
                                        />
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td style={tableCellStyle}>{user.name}</td>
                                    <td style={tableCellStyle}>{user.email}</td>
                                </>
                            )}
                            <td style={tableCellStyle}>{new Date(user.created_at).toLocaleDateString()}</td>
                            <td style={tableCellStyle}>
                                {editingId === user.id ? (
                                    <>
                                        <button onClick={() => onSave(user.id)} style={{ padding: '5px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer', marginRight: '5px' }}>
                                            Mentés
                                        </button>
                                        <button onClick={onEditCancel} style={{ padding: '5px', backgroundColor: '#9E9E9E', color: 'white', border: 'none', cursor: 'pointer' }}>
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
                        <td colSpan="5" style={noUsersCellStyle}>Nincsenek felhasználók az adatbázisban.</td>
                    </tr>
                )}
            </tbody>
        </table>
    );
};

export default UserTable;