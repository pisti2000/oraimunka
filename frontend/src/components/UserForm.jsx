import React from 'react';
import './UserForm.css';

const UserForm = ({ name, email, onNameChange, onEmailChange, onSubmit }) => {
    return (
        <form onSubmit={onSubmit} className="user-form">
            <h2>Új felhasználó hozzáadása</h2>
            <input
                type="text"
                placeholder="Név"
                value={name}
                onChange={onNameChange}
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={onEmailChange}
            />
            <button type="submit">Hozzádás</button>
        </form>
    );
};

export default UserForm;