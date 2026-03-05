# My Website — Ganadería JYR

Plantilla estática base. Archivos relevantes en `public/`.

Cómo ver la web localmente:

1. Abrir `public/index.html` en el navegador (doble clic) — funciona sin servidor.
2. Para un servidor local desde la raíz del proyecto (requiere Node.js):

```powershell
npx serve public
```

O con `http-server`:

```powershell
npx http-server public -p 8080
```
# My Website

This project is a simple web application built using JavaScript and HTML. Below are the details regarding the structure and setup of the project.

## Project Structure

```
my-website
├── public
│   └── index.html        # Main HTML file for the website
├── src
│   ├── index.js          # Entry point for the JavaScript application
│   ├── App.js            # Main component of the application
│   ├── components
│   │   └── Header.js     # Header component displaying the website's header
│   ├── styles
│   │   └── main.css      # CSS styles for the web application
│   └── utils
│       └── api.js        # Utility functions for API calls
├── package.json           # Configuration file for npm
├── .gitignore             # Files and directories to be ignored by Git
└── README.md              # Documentation for the project
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd my-website
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm start
   ```

## Usage

Open your browser and go to `http://localhost:3000` to view the application.

## Contributing

Feel free to submit issues or pull requests if you have suggestions or improvements for the project.