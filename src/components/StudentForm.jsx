import React, { useState } from 'react';


export default function StudentForm({ initial = { name: '', section: '', marks: '', grade: '' }, onCancel, onSubmit }) {
const [name, setName] = useState(initial.name ?? '');
const [section, setSection] = useState(initial.section ?? '');
const [marks, setMarks] = useState(initial.marks ?? '');
const [grade, setGrade] = useState(initial.grade ?? '');


function handleSubmit(e) {
e.preventDefault();

if (!name.trim()) return alert('Name required');
const payload = { name: name.trim(), section: section.trim(), marks: Number(marks) || 0, grade: grade.trim() };
onSubmit(payload);
}


return (
<form onSubmit={handleSubmit}>
<h2>{initial.id ? 'Edit Student' : 'Add Student'}</h2>
<div>
<label>Name: </label>
<input value={name} onChange={(e) => setName(e.target.value)} />
</div>
<div>
<label>Section: </label>
<input value={section} onChange={(e) => setSection(e.target.value)} />
</div>
<div>
<label>Marks: </label>
<input value={marks} onChange={(e) => setMarks(e.target.value)} type="number" />
</div>
<div>
<label>Grade: </label>
<input value={grade} onChange={(e) => setGrade(e.target.value)} />
</div>
<div style={{ marginTop: 12 }}>
<button type="submit">Save</button>{' '}
<button type="button" onClick={onCancel}>Cancel</button>
</div>
</form>
);
}