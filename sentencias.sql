CREATE DATABASE Biblioteca2025;
USE Biblioteca2025;

CREATE TABLE Alumnos (
    id_alumno INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    curso VARCHAR(20)
);


CREATE TABLE Libros (
    id_libro INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    autor VARCHAR(100),
    anio_publicacion INT
);


CREATE TABLE Prestamos (
    id_prestamo INT AUTO_INCREMENT PRIMARY KEY,
    id_alumno INT,
    id_libro INT,
    fecha_prestamo DATE,
    fecha_devolucion DATE,
    FOREIGN KEY (id_alumno) REFERENCES Alumnos(id_alumno),
    FOREIGN KEY (id_libro) REFERENCES Libros(id_libro)
);


INSERT INTO Alumnos (nombre, apellido, curso) VALUES
('Ana', 'Pérez', '1° 2da'),
('Luis', 'García', '2° 1ra'),
('María', 'López', '1° 3ra');



INSERT INTO Libros (titulo, autor, anio_publicacion) VALUES
('El principito', 'Antoine de Saint-Exupéry', 1943),
('Cien años de soledad', 'Gabriel García Márquez', 1967),
('Don Quijote de la Mancha', 'Miguel de Cervantes', 1605);


INSERT INTO Prestamos (id_alumno, id_libro, fecha_prestamo, fecha_devolucion) VALUES
(1, 2, '2025-08-01', '2025-08-10'),
(2, 1, '2025-08-05', NULL);


