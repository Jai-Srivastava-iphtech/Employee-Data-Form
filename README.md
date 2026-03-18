# Employee Data Form – HTML, CSS & JavaScript Project

## Introduction

Employee Data Form is a clean and responsive **frontend employee management interface** built with **HTML5, CSS3, and vanilla JavaScript**.  
It is designed to collect employee information, validate inputs in real time, and display submissions inside a structured employee directory table with edit and delete actions.

This project demonstrates practical frontend skills such as **form validation**, **DOM manipulation**, **dynamic table rendering**, and **responsive UI design** without using any frameworks.

---

## Screens Included

- **Employee Form Panel**: Personal, role, and notes sections for entering employee details
- **Directory Table Panel**: Displays all submitted employee records in a structured layout
- **Edit Flow**: Update any existing employee entry directly from the table
- **Delete Flow**: Remove employee records with confirmation prompt
- **Empty State UI**: Friendly placeholder message when no employees are present

---

## Features

### Employee Form

- Multi-section employee details form
- Real-time input sanitization and validation
- Field-level error messages
- Employee code format validation with uniqueness check
- Date of joining and salary range validation

---

### Directory Table

- Auto-renders all submitted employee records
- Member count chip with singular and plural handling
- Styled badges for employment type and work mode
- Edit and delete actions for each row
- Empty-state message when no records are available

---

### UI and UX

- Split hero layout with image and form panel
- Smooth scroll behavior between form and directory sections
- Responsive design for desktop and mobile screens
- Clean visual feedback for validation states
- Editorial-style typography with modern card and table styling

---

## Prerequisites

- Any modern web browser (Chrome, Edge, Firefox, Safari)
- No build tools required

---

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6)
- Google Fonts (`Fraunces` and `Outfit`)

---

## Project Structure

```text
Employee-data-form/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── styles.css
    ├── js/
    │   └── app.js
    └── images/
        └── hero-office.avif
```

---

## How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Launch `index.html` in any modern browser.
4. Fill in the employee form and submit to view records in the directory table.

---

## Data Handling Notes

- All employee records are stored in a JavaScript array during the current browser session.
- Data is not connected to any backend or database.
- Refreshing the page clears all submitted employee records.
- Employee code values are auto-formatted to uppercase and checked for duplicates.

---

## License

This project is created for **learning and portfolio purposes**.

---

## Contributing

Contributions are welcome.  
If you find any bugs, validation issues, or UI improvements, feel free to open an issue or submit a pull request.

---

## Support

If you face any form validation, layout, or responsiveness issues, feel free to reach out.

---

## Acknowledgements

Thanks to the frontend developer community for inspiration around clean form design, accessible validation patterns, and practical JavaScript-based CRUD interfaces.

---

## Screenshots

**Desktop UI**

<img src="https://snipboard.io/F1XVGL.jpg" alt="Employee Data Form UI" width="760" />

---

## Demo Video

[Watch Demo on ScreenPal](https://go.screenpal.com/watch/cOebXjnZMWO)
