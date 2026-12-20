import express from "express";

const app = express();
const PORT = 3000;

const patientsDb = [
    {
        id: 1,
        firstName: "John",
        lastName: "Doe",
    },
    {
        id: 2,
        firstName: "Jane",
        lastName: "Smith",
    },
];

app.post("/patients", (req, res) => {
    const { patients } = req.body;

    if (!Array.isArray(patients) || patients.length === 0) {
        return res.status(400).json({
            error: 'Expected a non-empty "patients" array',
        });
    }

    const added = [];

    for (const patient of patients) {
        if (!patient.firstName || !patient.lastName) {
            return res.status(400).json({
                error: "Each patient must have firstName and lastName fields",
            });
        }

        const record = {
            id: patientsDb.length + 1,
            firstName: patient.firstName.trim(),
            lastName: patient.lastName.trim(),
        };

        patientsDb.push(record);
        added.push(record);
    }

    res.status(201).json({
        message: "Patients added successfully",
        addedCount: added.length,
        data: added,
    });
});

// Endpoint to retrieve all patients
app.get("/patients", (req, res) => {
    res.json(patientsDb);
});

let filtered = null;
app.get("/patients/surnames", (req, res) => {
    filtered = patientsDb.map(obj => Object.values(obj)[1]);
    res.json(filtered);
});

app.listen(PORT, () => {
    console.log(`Server is running on: http://localhost:${PORT}`);
});
