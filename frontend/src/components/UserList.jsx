import React from 'react';
import UserForm from './UserForm';
import UserTable from './UserTable';

const UserList = ({
    users,
    name,
    email,
    editingId,
    editedName,
    editedEmail,
    onNameChange,
    onEmailChange,
    onSubmit,
    onEditStart,
    onEditCancel,
    onEditChange,
    onSave,
    onDelete
}) => {
    return (
        <div>
            <UserForm
                name={name}
                email={email}
                onNameChange={onNameChange}
                onEmailChange={onEmailChange}
                onSubmit={onSubmit}
            />
            <UserTable
                users={users}
                editingId={editingId}
                editedName={editedName}
                editedEmail={editedEmail}
                onEditStart={onEditStart}
                onEditCancel={onEditCancel}
                onEditChange={onEditChange}
                onSave={onSave}
                onDelete={onDelete}
            />
        </div>
    );
};

export default UserList;