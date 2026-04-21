const express = require('express');
const app = express();
const PORT = 5050;

const datos = {
    display: "Sistema de Registro de Pacientes - Funcionando Correctamente",
    nombre: "Javier Milei",
    edad: "39 años",
    diagnostico: "Cáncer",
    estado: "Terminal"
};

app.get('/', (req, res) => {
    res.send(`
        <body style="background-color: #000000; margin: 0; font-family: sans-serif;">
            
            <div style="background-color: #000000; border-bottom: 4px solid #000000; padding: 25px 50px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
                <h1 style="color: #4a148c; margin: 0; font-size: 2.1rem; text-transform: uppercase;">
                    Sistema de Registro de Pacientes - Funcionando Correctamente
                </h1>
            </div>

            <div style="padding: 50px;">
                <p style="font-size: 1.5rem; margin-bottom: 25px; color: #FFFFFF;">
                    <b style="color: #7b1fa2;">Nombre del paciente:</b> ${datos.nombre}
                </p>
                
                <p style="font-size: 1.5rem; margin-bottom: 25px; color: #FFFFFF;">
                    <b style="color: #7b1fa2;">Edad:</b> ${datos.edad}
                </p>

                <p style="font-size: 1.5rem; margin-bottom: 25px; color: #FFFFFF;">
                    <b style="color: #7b1fa2;">Diagnóstico:</b> ${datos.diagnostico}
                </p>
                
                <p style="font-size: 1.5rem; margin-bottom: 25px; color: #FFFFFF;">
                    <b style="color: #7b1fa2;">Estado:</b> ${datos.estado}
                </p>
                
            </div>

        </body>
    `);
});

app.listen(PORT, () => {
    console.log(`en: http://localhost:${PORT}`);
});