import React from 'react';


export default function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView }) {
return (
<div>
<h2>Students</h2>
<div style={{ marginBottom: 12 }}>
    <div className="top-buttons">
        <button onClick={onLoad}>Load Students</button>{' '}
<button onClick={onAdd}>Add Student</button>
    </div>

</div>


{students.length === 0 ? (
<div className='top-buttons'>No students loaded. Click "Load Students".</div>
) : (
<table border="1" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Section</th>
<th>Marks</th>
<th>Grade</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{students.map((s) => (
<tr key={s.id}>
<td>{s.id}</td>
<td>{s.name}</td>
<td>{s.section}</td>
<td>{s.marks}</td>
<td>{s.grade}</td>
<td>
<button onClick={() => onView(s)}>View</button>{' '}
<button onClick={() => onEdit(s)}>Edit</button>{' '}
<button onClick={() => onDelete(s.id)}>Delete</button>
</td>
</tr>
))}
</tbody>
</table>
)}
</div>
);
}