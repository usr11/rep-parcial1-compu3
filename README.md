# Taller Individual: Node.js

## Descripción

Este taller tiene como objetivo reforzar los conocimientos adquiridos sobre Node.js. Durante el desarrollo del taller, trabajarás con un proyecto que contiene algunos errores que deberás identificar y corregir. Además, implementarás validaciones para los campos de entrada y agregarás nuevas funcionalidades relacionadas con el módulo de libros.

## Objetivos del Taller

1. **Identificar y corregir errores** en el código existente.
2. **Agregar validaciones** para los campos de entrada.
3. **Implementar funcionalidades** para el módulo de libros:
    - Agregar libros.
    - Actualizar libros.

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado lo siguiente:

- [Node.js](https://nodejs.org/) (versión 20 o superior).
- Un editor de texto como [Visual Studio Code](https://code.visualstudio.com/).
- Conocimientos básicos de JavaScript y Node.js.

## Instrucciones

1. **Clona el repositorio** del taller en tu máquina local:
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd taller_individual_node
    ```

2. **Instala las dependencias** del proyecto:
    ```bash
    npm install
    ```

3. **Revisa el código existente**:
    - Identifica los errores en el código y corrígelos.
    - Asegúrate de que el proyecto funcione correctamente después de realizar los cambios.

4. **Agrega validaciones**:
    - Implementa validaciones para los campos de entrada en las rutas existentes.
    - Asegúrate de manejar errores de manera adecuada y devolver respuestas claras al cliente.

5. **Implementa las nuevas funcionalidades**:
    - **Agregar libros**: Crea una ruta para agregar nuevos libros al sistema.
    - **Actualizar libros**: Crea una ruta para actualizar la información de libros existentes.
    - **Buscar libros por autor**: Crea una ruta para actualizar la información de libros existentes.
    

6. **Prueba tu solución**:
    - Verifica que todas las funcionalidades trabajen correctamente.
    - Asegúrate de que las validaciones y los mensajes de error sean claros.

## Entregables

- Código corregido y funcional.
- Validaciones implementadas.
- Funcionalidades de agregar y actualizar libros completadas.
- Documentación breve de las rutas y cómo probarlas.

## Evaluación

Se evaluará lo siguiente:

1. Corrección de errores en el código.
2. Implementación de validaciones.
3. Correcta implementación de las funcionalidades solicitadas.
4. Calidad del código (legibilidad, buenas prácticas, etc.).

## Entrega

La entrega del taller se realizará a través de [Github Classroom](https://classroom.github.com/). 

### Restricciones

- **No está permitido el uso de GitHub Copilot ni de cualquier otra herramienta de inteligencia artificial generativa** para completar este taller.
- Puedes utilizar tus propios repositorios y recursos disponibles en internet, siempre y cuando cites las fuentes utilizadas.
- El trabajo debe ser completamente individual y original. Cualquier indicio de plagio será motivo de descalificación.
 
 
 if (brand) {
    filter.brand = { $regex: brand, $options: "i" }; // insensible a mayúsculas
  } 

  public async filterVehicles(query: any): Promise<VehicleDocument[]> {
  const {
    brand,
    year,
    fuelType,
    transmission,
    minPrice,
    maxPrice,
    status,
  } = query;

  const filter: any = {};

  // Filtro por marca (insensible a mayúsculas)
  if (brand) {
    filter.brand = { $regex: brand, $options: "i" };
  }

  // Filtro por año
  if (year) {
    filter.year = Number(year);
  }

  // Tipo de combustible
  if (fuelType) {
    filter.fuelType = fuelType;
  }

  // Tipo de transmisión
  if (transmission) {
    filter.transmission = transmission;
  }

  // Estado (ej: available, sold, etc.)
  if (status) {
    filter.status = status;
  }

  // Rango de precios
  if (minPrice || maxPrice) {
    filter.price = {};

    if (minPrice) {
      filter.price.$gte = Number(minPrice);
    }

    if (maxPrice) {
      filter.price.$lte = Number(maxPrice);
    }
  }

  // Consulta a la BD
  return VehicleModel.find(filter);
}

import { Request, Response } from "express";
import vehicleService from "../services/vehicle.service";

export const filterVehicles = async (req: Request, res: Response): Promise<void> => {
  try {
    const vehicles = await vehicleService.filterVehicles(req.query);

    res.status(200).json({
      message: "Vehículos filtrados correctamente",
      data: vehicles,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error al filtrar vehículos",
      error: error.message,
    });
  }
};