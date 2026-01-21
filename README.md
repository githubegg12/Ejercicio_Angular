# Angular Forms Exercise

This project demonstrates various techniques for handling forms in Angular, including Template-Driven Forms, Reactive Forms, Reusable Form Components, and Custom Validators.

## Features

### 1. Template-Driven Form (TDF)
- **Component**: `TareaTdfComponent`
- **Location**: `src/app/tarea-tdf/`
- **Description**: A simple form using the `FormsModule` approach.
- **Validations**: Required field, minimum length (3 characters).
- **Feedback**: Displays dynamic error messages based on valid/invalid state.

### 2. Reactive Forms
- **Component**: `TareaFormComponent`
- **Location**: `src/app/tarea-form/`
- **Description**: A more robust form using `ReactiveFormsModule` and `FormBuilder`.
- **Validations**: 
  - Required field, minimum length.
  - **Custom Synchronous Validator**: Checks for forbidden words (e.g., "prohibido", "malo").
  - **Custom Asynchronous Validator**: Simulates a backend check to prevent the title "titulo ocupado".
- **Fields**: Title, Description, Completed (checkbox).

### 3. Reusable Form Component
- **Component**: `FormTareaComponent`
- **Location**: `src/app/form-tarea/`
- **Description**: A standalone component that encapsulates a form and emits valid data to its parent.
- **Output**: Emits a `guardado` event when the form is valid and submitted.

## Getting Started

### Prerequisites
- Node.js
- Angular CLI

### Installation

1. Clone the repository (if not already local).
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

To start the development server:

```bash
ng serve || npm start
```

Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

### Build

To build the project:

```bash
ng build
```

The build artifacts will be stored in the `dist/` directory.

## File Structure

- `src/app/validators/`: Contains the custom validator functions.
- `src/app/tarea-tdf/`: Template-driven form implementation.
- `src/app/tarea-form/`: Reactive form implementation.
- `src/app/form-tarea/`: Reusable component implementation.
- `src/app/app.ts` & `src/app/app.html`: Root component integrating all examples.
