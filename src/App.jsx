import React, { useState } from 'react';
import "./App.css"
import * as service from './services/studentService';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentDetails from './components/StudentDetails';


export default function App() {
const [students, setStudents] = useState([]);
const [view, setView] = useState('list'); // 'list' | 'add' | 'edit' | 'details'
const [selected, setSelected] = useState(null);

async function handleLoad() {
try {
const data = await service.getAllStudents();
setStudents(data);
} catch (err) {
alert('Failed to load students: ' + err.message);
}
}


function handleAddClick() {
setSelected(null);
setView('add');
}

function handleEditClick(student) {
setSelected(student);
setView('edit');
}


async function handleDelete(id) {
if (!window.confirm('Delete this student?')) return;
try {
await service.deleteStudent(id);
alert('Deleted. Click "Load Students" to refresh.');
} catch (err) {
alert('Delete failed: ' + err.message);
}
}

function handleView(student) {
setSelected(student);
setView('details');
}


async function handleCreate(payload) {
try {
await service.createStudent(payload);
alert('Created. Click "Load Students" to refresh.');
setView('list');
} catch (err) {
alert('Create failed: ' + err.message);
}
}

async function handleUpdate(payload) {
try {
await service.updateStudent(selected.id, payload);
alert('Updated. Click "Load Students" to refresh.');
setView('list');
} catch (err) {
alert('Update failed: ' + err.message);
}
}


function handleCancel() {
setView('list');
}

return (
<div style={{ padding: 20, fontFamily: 'Arial, Helvetica, sans-serif' }}>
<h1>Student Result App</h1>


{view === 'list' && (
<StudentList
students={students}
onLoad={handleLoad}
onAdd={handleAddClick}
onEdit={handleEditClick}
onDelete={handleDelete}
onView={handleView}
/>
)}


{view === 'add' && (
<StudentForm onCancel={handleCancel} onSubmit={handleCreate} />
)}


{view === 'edit' && (
<StudentForm initial={selected} onCancel={handleCancel} onSubmit={handleUpdate} />
)}


{view === 'details' && (
<StudentDetails student={selected} onBack={() => setView('list')} />
)}
</div>
);
}