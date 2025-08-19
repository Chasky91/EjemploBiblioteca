import React, { use, useState,useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [alumnos, setAlumnos] = useState([])
  
  const [formulario, setFormulario] = useState({ id: null, nombre: '', apellido: '', curso: '' });
  const [editando, setEditando] = useState(false);
  const [mostrarModal, setMostrarModal] = useState(false);

  const manejarCambio = (e) => setFormulario({ ...formulario, [e.target.name]: e.target.value });

  useEffect(() => {
    const getAlumnos = async () => {
      const { data } = await axios.get('http://localhost:5000/alumnos')
      setAlumnos(data.mensaje)
      console.log(data)
    }
    getAlumnos()
  }, [])

  const guardar = () => {
    if (!formulario.nombre || !formulario.apellido || !formulario.curso) {
      alert('Completa todos los campos');
      return;
    }

    if (editando) {
      setAlumnos(alumnos.map(a => a.id === formulario.id ? formulario : a));
    } else {
      const nuevoId = Math.max(...alumnos.map(a => a.id), 0) + 1;
      setAlumnos([...alumnos, { ...formulario, id: nuevoId }]);
    }
    
    resetear();
  };

  const eliminar = (id) => {
    if (confirm('¿Eliminar alumno?')) {
      setAlumnos(alumnos.filter(a => a.id !== id));
    }
  };

  const editar = (alumno) => {
    setFormulario(alumno);
    setEditando(true);
    setMostrarModal(true);
  };

  const resetear = () => {
    setFormulario({ id: null, nombre: '', apellido: '', curso: '' });
    setEditando(false);
    setMostrarModal(false);
  };

  return (
    <div className="container mt-4">
      <link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" rel="stylesheet" />
      
      <h2 className="text-center mb-4">Gestión de Alumnos</h2>
      
      <button className="btn btn-success mb-3" onClick={() => setMostrarModal(true)}>
        + Nuevo Alumno
      </button>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Curso</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {alumnos.map(alumno => (
            <tr key={alumno.id}>
              <td>{alumno.nombre}</td>
              <td>{alumno.apellido}</td>
              <td><span className="badge bg-primary">{alumno.curso}</span></td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => editar(alumno)}>
                  Editar
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => eliminar(alumno.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {mostrarModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>{editando ? 'Editar' : 'Nuevo'} Alumno</h5>
                <button className="btn-close" onClick={resetear}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input 
                    className="form-control" 
                    name="nombre" 
                    value={formulario.nombre} 
                    onChange={manejarCambio} 
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Apellido</label>
                  <input 
                    className="form-control" 
                    name="apellido" 
                    value={formulario.apellido} 
                    onChange={manejarCambio} 
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Curso</label>
                  <select className="form-select" name="curso" value={formulario.curso} onChange={manejarCambio}>
                    <option value="">Seleccionar...</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="React">React</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={resetear}>Cancelar</button>
                <button className="btn btn-success" onClick={guardar}>Guardar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;