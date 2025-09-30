import React from 'react';

const UserActions = ({ userId, onEdit, onDelete }) => {
    const buttonStyle = {
        padding: '5px',
        marginRight: '5px',
        border: 'none',
        cursor: 'pointer',
        color: 'white',
    };

    const editButtonStyle = { ...buttonStyle, backgroundColor: '#2196F3' }; 
    const deleteButtonStyle = { ...buttonStyle, backgroundColor: '#F44336' }; 

    return (
        <div>
            <button onClick={onEdit} style={editButtonStyle}>
                Szerkesztés
            </button>
            <button onClick={() => onDelete(userId)} style={deleteButtonStyle}>
                Törlés
            </button>
        </div>
    );
};

export default UserActions;