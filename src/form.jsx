import { use, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function newMedicalHistory(){
    const navigate = useNavigate();

    const [form, setForm] = useState({
        chronicConditions: '',
        allergies: '',
        pastSurgeries: '',
        familyHistory: '',
        notes: ''
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }
}