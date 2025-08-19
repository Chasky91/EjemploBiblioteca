import React, { useState } from 'react';

const CRUDAlumnos = () => {
  // Estado para almacenar la lista de alumnos
  const [alumnos, setAlumnos] = useState([
    { id: 1, nombre: 'Juan', apellido: 'Pérez', curso: 'JavaScript' },
    { id: 2, nombre: 'María', apellido: 'García', curso: 'React' },
    { id: 3, nombre: 'Carlos', apellido: 'López', curso: 'Python' }
  ]);

  // Estado para el formulario
  const [formulario, setFormulario] = useState({
    id: null,
    nombre: '',
    apellido: '',
    curso: ''
  });

  // Estado para controlar si estamos editando
  const [editando, setEditando] = useState(false);

  // Estado para mostrar/ocultar el modal
  const [mostrarModal, setMostrarModal] = useState(false);

  // Función para manejar cambios en los inputs
  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  // Función para crear un nuevo alumno (CREATE)
  const crearAlumno = () => {
    const nuevoId = Math.max(...alumnos.map(a => a.id)) + 1;
    const nuevoAlumno = {
      ...formulario,
      id: nuevoId
    };
    setAlumnos([...alumnos, nuevoAlumno]);
    resetearFormulario();
    setMostrarModal(false);
  };

  // Función para preparar la edición de un alumno
  const prepararEdicion = (alumno) => {
    setFormulario(alumno);
    setEditando(true);
    setMostrarModal(true);
  };

  // Función para actualizar un alumno (UPDATE)
  const actualizarAlumno = () => {
    setAlumnos(alumnos.map(alumno => 
      alumno.id === formulario.id ? formulario : alumno
    ));
    resetearFormulario();
    setMostrarModal(false);
  };

  // Función para eliminar un alumno (DELETE)
  const eliminarAlumno = (id) => {
    if (window.confirm('¿Estás seguro de eliminar este alumno?')) {
      setAlumnos(alumnos.filter(alumno => alumno.id !== id));
    }
  };

  // Función para resetear el formulario
  const resetearFormulario = () => {
    setFormulario({
      id: null,
      nombre: '',
      apellido: '',
      curso: ''
    });
    setEditando(false);
  };

  // Función para abrir el modal de nuevo alumno
  const abrirModalNuevo = () => {
    resetearFormulario();
    setMostrarModal(true);
  };

  // Función para cerrar el modal
  const cerrarModal = () => {
    setMostrarModal(false);
    resetearFormulario();
  };

  // Función para enviar el formulario
  const enviarFormulario = (e) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (!formulario.nombre || !formulario.apellido || !formulario.curso) {
      alert('Por favor, completa todos los campos');
      return;
    }

    if (editando) {
      actualizarAlumno();
    } else {
      crearAlumno();
    }
  };

  return (
    <div className="container mt-4">
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" 
        rel="stylesheet" 
      />
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
        rel="stylesheet" 
      />
      <style>
        {`
          .modal.show {
            animation: fadeIn 0.3s ease-in-out;
          }
          
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          .table-hover tbody tr:hover {
            background-color: #f8f9fa;
            transform: scale(1.01);
            transition: all 0.2s ease-in-out;
          }
          
          .btn {
            transition: all 0.2s ease-in-out;
          }
          
          .btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
          }
          
          .card {
            transition: all 0.3s ease-in-out;
          }
          
          .card:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0,0,0,0.1);
          }
          
          .badge {
            font-size: 0.9em;
          }
        `}
      </style>

      {/* Título principal */}
      <div className="row mb-4">
        <div className="col">
          <h1 className="text-center text-primary">
            <i className="fas fa-graduation-cap me-2"></i>
            Gestión de Alumnos - CRUD
          </h1>
        </div>
      </div>

      {/* Botón para agregar nuevo alumno */}
      <div className="row mb-3">
        <div className="col">
          <button 
            className="btn btn-success btn-lg"
            onClick={abrirModalNuevo}
          >
            <i className="fas fa-plus me-2"></i>
            Agregar Nuevo Alumno
          </button>
        </div>
      </div>

      {/* Tabla de alumnos (READ) */}
      <div className="row">
        <div className="col">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">
                <i className="fas fa-list me-2"></i>
                Lista de Alumnos
              </h3>
            </div>
            <div className="card-body">
              {alumnos.length === 0 ? (
                <div className="alert alert-info text-center">
                  <i className="fas fa-info-circle me-2"></i>
                  No hay alumnos registrados
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped table-hover">
                    <thead className="table-dark">
                      <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Apellido</th>
                        <th>Curso</th>
                        <th className="text-center">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {alumnos.map((alumno) => (
                        <tr key={alumno.id}>
                          <td>{alumno.id}</td>
                          <td>{alumno.nombre}</td>
                          <td>{alumno.apellido}</td>
                          <td>
                            <span className="badge bg-info">
                              {alumno.curso}
                            </span>
                          </td>
                          <td className="text-center">
                            <button
                              className="btn btn-warning btn-sm me-2"
                              onClick={() => prepararEdicion(alumno)}
                            >
                              <i className="fas fa-edit me-1"></i>
                              Editar
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => eliminarAlumno(alumno.id)}
                            >
                              <i className="fas fa-trash me-1"></i>
                              Eliminar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal para CREATE y UPDATE */}
      {mostrarModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">
                  <i className={`fas ${editando ? 'fa-edit' : 'fa-plus'} me-2`}></i>
                  {editando ? 'Editar Alumno' : 'Agregar Nuevo Alumno'}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={cerrarModal}
                ></button>
              </div>

              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      <i className="fas fa-user me-1"></i>
                      Nombre *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="nombre"
                      value={formulario.nombre}
                      onChange={manejarCambio}
                      placeholder="Ingresa el nombre"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      <i className="fas fa-user me-1"></i>
                      Apellido *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      name="apellido"
                      value={formulario.apellido}
                      onChange={manejarCambio}
                      placeholder="Ingresa el apellido"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 mb-3">
                    <label className="form-label">
                      <i className="fas fa-book me-1"></i>
                      Curso *
                    </label>
                    <select
                      className="form-control"
                      name="curso"
                      value={formulario.curso}
                      onChange={manejarCambio}
                    >
                      <option value="">Selecciona un curso</option>
                      <option value="JavaScript">JavaScript</option>
                      <option value="React">React</option>
                      <option value="Python">Python</option>
                      <option value="Java">Java</option>
                      <option value="PHP">PHP</option>
                      <option value="Node.js">Node.js</option>
                    </select>
                  </div>
                </div>
                <div className="alert alert-light">
                  <small className="text-muted">
                    <i className="fas fa-info-circle me-1"></i>
                    Los campos marcados con * son obligatorios
                  </small>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={cerrarModal}
                >
                  <i className="fas fa-times me-1"></i>
                  Cancelar
                </button>
                <button
                  type="button"
                  className={`btn ${editando ? 'btn-warning' : 'btn-success'}`}
                  onClick={enviarFormulario}
                >
                  <i className={`fas ${editando ? 'fa-save' : 'fa-plus'} me-1`}></i>
                  {editando ? 'Actualizar' : 'Agregar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer informativo */}
      <div className="row mt-5">
        <div className="col">
          <div className="card bg-light">
            <div className="card-body text-center">
              <h5 className="card-title text-primary">
                <i className="fas fa-info-circle me-2"></i>
                CRUD - Operaciones Disponibles
              </h5>
              <div className="row">
                <div className="col-md-3">
                  <div className="text-success">
                    <i className="fas fa-plus fa-2x mb-2"></i>
                    <p><strong>CREATE</strong><br />Agregar nuevos alumnos</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-info">
                    <i className="fas fa-eye fa-2x mb-2"></i>
                    <p><strong>READ</strong><br />Ver lista de alumnos</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-warning">
                    <i className="fas fa-edit fa-2x mb-2"></i>
                    <p><strong>UPDATE</strong><br />Editar información</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-danger">
                    <i className="fas fa-trash fa-2x mb-2"></i>
                    <p><strong>DELETE</strong><br />Eliminar alumnos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CRUDAlumnos;