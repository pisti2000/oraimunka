import React from 'react';
import './UserActions.css';

const UserActions = ({ userId, onEdit, onDelete }) => {
    return (
        <div className="user-actions">
            <button onClick={onEdit} className="edit-button">
                Szerkesztés
            </button>
            <button onClick={() => onDelete(userId)} className="delete-button">
                Törlés
            </button>
        </div>
    );
};

export default UserActions;