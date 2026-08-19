# Dart Contract & Implementation Generator

![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?style=flat&logo=visualstudiocode&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Flutter](https://img.shields.io/badge/Flutter-02569B?style=flat&logo=flutter&logoColor=white)
![Dart](https://img.shields.io/badge/Dart-0175C2?style=flat&logo=dart&logoColor=white)

Extensión para VS Code que permite generar rápidamente contratos (`abstract class`) y sus implementaciones (`implements`) para proyectos Dart y Flutter.

## Uso

Desde el Explorer de VS Code, selecciona una carpeta:

```text
Click derecho → Create Contract & Implementation
```

Selecciona la ubicación de generación:

```text
Current folder
Subfolder
```

Ingresa el nombre del contrato:

```text
roxy_migurdia
```

### Current folder

Genera directamente en la carpeta seleccionada:

```text
roxy_migurdia.dart
roxy_migurdia_impl.dart
```

### Subfolder

Crea una subcarpeta con el nombre ingresado conteniendo:

```text
roxy_migurdia/
├── roxy_migurdia.dart
└── roxy_migurdia_impl.dart
```

---

### Código Generado

#### `roxy_migurdia.dart`

```dart
abstract class RoxyMigurdia {
}
```

#### `roxy_migurdia_impl.dart`

```dart
import 'roxy_migurdia.dart';

class RoxyMigurdiaImpl implements RoxyMigurdia {
}
```

El nombre del contrato determina automáticamente el nombre en `snake_case` para los archivos y en `PascalCase` para las clases escritas.

## Licencia

MIT
