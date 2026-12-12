# Parcial final
Parcial final de Isabela Carballo Gutierrez, Santiago Bravo Pareja 

# Bloque 1: Teoría aplicada.

Punto 1.

1)

- Pruebas de regresión.
- Pruebas de rendimiento.
- Pruebas funcionales.
- Pruebas unitarias.
- Pruebas de aceptación.
- Pruebas de integración.

2)

1. Pruebas unitarias.
2. Pruebas de integración.
3. Pruebas funcionales.
4. Pruebas de regresión.
5. Pruebas de rendimiento.
6. Pruebas de aceptación.

3)

Comenzaría con las pruebas unitarias porque permiten detectar rápidamente errores en la lógica del cálculo del total, después realizaría las pruebas de integración para comprobar que el cálculo funcione correctamente con los demás componentes del sistema, para despues implementar las pruebas funcionales para verificar que el carrito presente los valores correctos al usuario, procederia a ejecutar las pruebas de regresión para asegurar que el cambio no haya dañado funcionalidades existentes, tambien realizaría pruebas de rendimiento para comprobar que el sistema mantenga un buen tiempo de respuesta y por ultimo ejecutaría las pruebas de aceptación para confirmar que el cambio cumple con las necesidades del negocio y está listo para salir a producción.

Punto 2.

1)

C: inicio de test.
E: test catálogo.
D: fin de test.

2)

No se imprime la letra A en el test porque hace parte del fixture user, el cual no es automatico, y el test solicitado que es ver catalogo no lo necesita.

3)

Si, ya que este es automatico porque esta seteado como "auto: true".

4)

El problema es que como cada worker trabaja en paralelo, si una de las pruebas cambia la contraseña o el usuario los demas workers tendran problemas al inciiar sesion.

Esta es la linea de codigo responsable:

await use({ email: 'qa@tienda.com', password: 'Clave123*' });

La solucion que proponemos es crear usuarios independientes para cada worker y que asi puedan ejecutar las pruebas sin afectar a otros.

# Bloque 2: Exploración y diseño de casos de prueba.

https://with-bugs.practicesoftwaretesting.com

1)

1. ¿Qué criterio define el "límite razonable" de cantidad por producto: un número fijo global, distinto por producto o según inventario?
2. ¿Qué valor máximo deben aceptar el carrito y el campo de cantidad antes de mostrar un mensaje de validación?
3. ¿Cómo se debe calcular y presentar el subtotal por producto: precio unitario multiplicado por cantidad, redondeado a dos decimales?
4. ¿Qué moneda, formato decimal y tipo de redondeo deben mostrarse en precios y totales?
5. ¿Qué mensaje de confirmación debe mostrarse al agregar un producto y cuánto tiempo debe permanecer visible?
6. ¿El ícono del carrito debe mostrar unidades individuales, productos distintos o el número de líneas del carrito?
7. ¿Qué debe ocurrir al intentar eliminar el último producto: carrito vacío, botón para regresar al catálogo y total en $0.00?
8. ¿Cómo deben combinarse los filtros y el orden: primero orden, después filtro, o ambos deben producir una única lista?
9. ¿Se permiten cantidades decimales, cero, negativas o solo números enteros positivos?
10. ¿La búsqueda debe coincidir con nombre, descripción, categoría, marca o todos esos campos?

2)

### CP-01 - Ordenar productos por precio

- Precondiciones: Cliente registrado o invitado; listado de productos disponible.
- Pasos: 
    1. Abrir el catálogo. 
    2. Seleccionar "Price (Low - High)" en el ordenamiento. 
    3. Revisar los precios de la primera página. 4. Seleccionar "Price (High - Low)" y repetir la revisión.
- Datos de prueba: Precio ascendente y precio descendente.
- Resultado esperado: Los productos se muestran de menor a mayor y luego de mayor a menor, sin omitir ni duplicar productos.

### CP-02 - Filtrar productos por rango de precio

- Precondiciones: Catálogo cargado y con productos en rangos distintos.
- Pasos: 
    1. Ajustar el filtro mínimo a 10. 
    2. Ajustar el máximo a 20. 
    3. Revisar cada producto mostrado.
- Datos de prueba: Rango mínimo 10, máximo 20.
- Resultado esperado: Solo aparecen productos cuyo precio está entre 10 y 20 inclusive y el listado indica cuando no hay coincidencias.

### CP-03 - Buscar productos existentes y inexistentes

- Precondiciones: Catálogo cargado.
- Pasos: 
    1. Escribir "Hammer" en la búsqueda y ejecutar la búsqueda. 
    2. Revisar resultados. 
    3. Escribir "producto-inexistente-123" y ejecutar la búsqueda.
- Datos de prueba: "Hammer"; "producto-inexistente-123".
- Resultado esperado: "Hammer" devuelve productos relacionados. La cadena inexistente devuelve cero resultados y un estado vacío claro.

### CP-04 - Agregar una cantidad válida desde el detalle

- Precondiciones: Cliente registrado o invitado; abrir el detalle de "Combination Pliers".
- Pasos: 
    1. Cambiar la cantidad a 3. 
    2. Pulsar "Add to cart". 
    3. Revisar la confirmación y el ícono del carrito.
- Datos de prueba: Producto Combination Pliers, precio unitario $14.15, cantidad 3.
- Resultado esperado: El sistema confirma correctamente que el producto fue agregado y el ícono muestra 3 unidades.

### CP-05 - Impedir cantidades inválidas

- Precondiciones: Producto disponible abierto desde su detalle.
- Pasos: 
    1. Introducir 0 en cantidad. 
    2. Intentar agregar. 
    3. Introducir -1 y repetir.
- Datos de prueba: Cantidades 0 y -1.
- Resultado esperado: El sistema impide ambas acciones y muestra una validación clara; no modifica el carrito.

### CP-06 - Respetar el límite máximo de cantidad

- Precondiciones: Producto disponible abierto desde su detalle.
- Pasos: 
    1. Introducir el límite máximo definido por el Product Owner más una unidad. 
    2. Intentar agregar al carrito. 
    3. Introducir exactamente el límite y agregar.
- Datos de prueba: Máximo esperado más 1; máximo esperado.
- Resultado esperado: La cantidad superior al límite no se agrega y muestra el máximo permitido. La cantidad igual al límite sí se agrega.

### CP-07 - Verificar productos, precios y total en el carrito

- Precondiciones: Carrito vacío al inicio.
- Pasos: 
    1. Agregar 3 unidades de Combination Pliers. 
    2. Agregar 2 unidades de Pliers. 
    3. Abrir el carrito. 
    4. Revisar nombre, cantidad, precio unitario y subtotal de cada línea.
- Datos de prueba: Combination Pliers $14.15 x3; Pliers $12.01 x2.
- Resultado esperado: Se muestran ambas líneas con sus precios y subtotales correctos. El total general es $66.47.

### CP-08 - Eliminar un producto y revisar el carrito vacío

- Precondiciones: Carrito con al menos dos productos.
- Pasos: 
    1. Abrir el carrito. 
    2. Pulsar eliminar en una línea. 
    3. Revisar el carrito. 
    4. Eliminar la última línea.
- Datos de prueba: Dos productos previamente agregados.
- Resultado esperado: La línea eliminada desaparece y el total se recalcula. Al quitar la última línea, el carrito queda vacío, muestra el estado correspondiente y el total es $0.00.

3)

### ERR-01 - El subtotal de cada producto queda en $00.00

- **Pasos para reproducir:**
  1. Abrir [Combination Pliers](https://with-bugs.practicesoftwaretesting.com/#/product/1).
  2. Cambiar la cantidad a 3.
  3. Pulsar "Add to cart".
  4. Abrir el icono del carrito.
- Resultado esperado: La línea debe mostrar $42.45 como subtotal: $14.15 x 3.
- Resultado obtenido: La cantidad es 3 y el total general es $42.45, pero la columna Total de la línea muestra $00.00.
- Captura: [evidencias/bug_total_linea_carrito.png]

### ERR-02 - Agregar una cantidad válida muestra un error

- Pasos para reproducir:
  1. Abrir [Combination Pliers](https://with-bugs.practicesoftwaretesting.com/#/product/1).
  2. Cambiar la cantidad a 3.
  3. Pulsar "Add to cart".
- Resultado esperado: Debe mostrarse una confirmación positiva y el icono del carrito debe reflejar las 3 unidades.
- Resultado obtenido: El ícono sí muestra 3 unidades, pero aparece una alerta roja con el texto "Oeps, something went wrong."
- Captura: [evidencias/bug_confirmacion_agregar.png]

### ERR-03 - Errores ortográficos en controles principales

- Pasos para reproducir:
  1. Abrir el catálogo.
  2. Revisar el encabezado lateral, el botón de búsqueda y la navegación.
  3. Abrir el detalle de un producto y revisar el título de productos relacionados.
- Resultado esperado: Los textos deben ser "Sort", "Search", "Contact" y "Related products".
- Resultado obtenido: Se muestran "Sorth", "Serch", "Contakt" y "Reltded products".
- Captura: [evidencias/bug_textos_home.png]

# Bloque 3: Automatización con Playwright

Aplicación bajo prueba: https://practicesoftwaretesting.com

## Estructura

- `pages/`: objetos de página con acciones y selectores semánticos de Playwright.
- `fixtures/`: credenciales de usuario, páginas y fixture automático de inicio de sesión.
- `tests/`: pruebas CP-04 y CP-07 del Bloque 2.

Los selectores priorizan `getByRole`, `getByPlaceholder` y el contenido accesible. Las credenciales se leen de las variables de entorno `TOOLSHOP_EMAIL` y `TOOLSHOP_PASSWORD`; no se guardan en el repositorio. Registra tu propia cuenta antes de ejecutar las pruebas.

En PowerShell, define las credenciales y ejecuta las pruebas:

```powershell
$env:TOOLSHOP_EMAIL = "tu-correo"
$env:TOOLSHOP_PASSWORD = "tu-contrasena"
npm test
```

La configuración usa Chromium, baseURL de la aplicación normal, un worker para evitar interferencias sobre el carrito y trace activado en cada ejecución. El archivo `trace.zip` se genera en la carpeta correspondiente bajo `test-results/`; abre un trace con:

```powershell
npx playwright show-trace test-results\<carpeta-del-test>\trace.zip
```

No se inicializó Git ni se crearon commits, según la instrucción del estudiante.

