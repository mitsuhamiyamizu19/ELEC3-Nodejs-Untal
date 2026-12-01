# ELEC3-Nodejs-Untal

**Name:** Bhing Marrie Claire S. Untal  
**Section:** IV-BSIT C  
**Course:** ELEC 3 - Node.js

## Activities

| Activity | Description | Folder |
| --- | --- | --- |
| N1 | Project setup with npm, `package.json`, and npm packages | [set1/n1-setup](set1/n1-setup/) |
| N2 | Modular calculator using custom modules and `process.argv` | [set1/n2-calculator](set1/n2-calculator/) |
| N3 | File manager using the `fs` and `path` modules | [set1/n3-file-manager](set1/n3-file-manager/) |
| N4 | Basic HTTP server with home, about, contact, and 404 pages | [set2/n4-server](set2/n4-server/) |
| N5 | REST-style students API with in-memory CRUD endpoints | [set2/n5-api](set2/n5-api/) |
| N6 | Students API with logger and JSON-header middleware | [set2/n6-middleware](set2/n6-middleware/) |

## Project Structure

```text
set1/
├── n1-setup/
│   ├── index.js
│   ├── package.json
│   └── screenshots/
├── n2-calculator/
│   ├── index.js
│   ├── operations.js
│   ├── formatter.js
│   └── screenshots/
└── n3-file-manager/
	├── index.js
	├── files/
	└── screenshots/

set2/
├── n4-server/
│   ├── server.js
│   └── screenshots/
├── n5-api/
│   ├── server.js
│   └── screenshots/
└── n6-middleware/
	├── server.js
	└── screenshots/
```

## How to Run

Make sure Node.js and npm are installed.

### N1 - Project Setup

```sh
cd set1/n1-setup
npm install
npm start
```

The project uses `lodash` as a regular dependency and `nodemon` as a development dependency. It prints a greeting using the name configured in `index.js`.

### N2 - Modular Calculator

```sh
cd set1/n2-calculator
node index.js add 12 8
node index.js divide 5 0
```

Supported operations: `add`, `subtract`, `multiply`, `divide`, and `average`. Each operation requires at least two valid numbers. Division by zero and unknown operations display an error. The `index.js` CLI imports the math functions from `operations.js` and formats output with `formatter.js`.

### N3 - File Manager

```sh
cd set1/n3-file-manager
node index.js create notes.txt "Hello"
node index.js read notes.txt
node index.js update notes.txt "More text"
node index.js delete notes.txt
node index.js list
```

All files are stored in the `files/` folder. Use file names only; folder paths are not allowed. `create` writes the supplied content (replacing a file with the same name), `update` appends text, and `list` displays each file's full path, name, extension, and contents. Three sample text files are created on the first run.

### Set 1 Screenshots

- **N1:** [n1_ss.png](set1/n1-setup/screenshots/n1_ss.png)
- **N2:** [n2_ss.png](set1/n2-calculator/screenshots/n2_ss.png)
- **N3:** [n3_ss1.png](set1/n3-file-manager/screenshots/n3_ss1.png), [n3_ss2.png](set1/n3-file-manager/screenshots/n3_ss2.png)

Set 1 review changes are tracked on the `set1` branch.

## Set 2 Activities

N4, N5, and N6 are separate servers that each use port 8000. Run only one of them at a time. There is currently no combined Set 2 server or root `package.json`.

### N4 - Basic HTTP Server

```sh
cd set2/n4-server
node server.js
```

Open `http://localhost:8000/`, `/about`, and `/contact` in a browser. Other paths display a 404 page. Capture each page with the browser address bar visible.

#### N4 Screenshots

- [n4_ss1.png](set2/n4-server/screenshots/n4_ss1.png)
- [n4_ss2.png](set2/n4-server/screenshots/n4_ss2.png)
- [n4_ss3.png](set2/n4-server/screenshots/n4_ss3.png)

The 404 screenshot has not been added yet.

### N5 - REST-style API

```sh
cd set2/n5-api
node server.js
```

The server listens on port 8000 and exposes `GET /api/students`, `GET /api/students/:id`, `POST /api/students`, `PUT /api/students/:id`, and `DELETE /api/students/:id`. POST and PUT requests accept a JSON body containing `name` and `course`.

#### N5 Screenshots

- [n5_ss1.png](set2/n5-api/screenshots/n5_ss1.png)
- [n5_ss2.png](set2/n5-api/screenshots/n5_ss2.png)
- [n5_ss3.png](set2/n5-api/screenshots/n5_ss3.png)
- [n5_ss4.png](set2/n5-api/screenshots/n5_ss4.png)
- [n5_ss5.png](set2/n5-api/screenshots/n5_ss5.png)
- [n5_ss6.png](set2/n5-api/screenshots/n5_ss6.png)
- [n5_ss7.png](set2/n5-api/screenshots/n5_ss7.png)

### N6 - Middleware and API Testing

```sh
cd set2/n6-middleware
node server.js
```

Use Postman or Thunder Client to test the five students endpoints. The server logs each request and applies the JSON content type through middleware.

#### N6 Screenshots

- [n6_ss1.png](set2/n6-middleware/screenshots/n6_ss1.png)
- [n6_ss2.png](set2/n6-middleware/screenshots/n6_ss2.png)
- [n6_ss3.png](set2/n6-middleware/screenshots/n6_ss3.png)
- [n6_ss4.png](set2/n6-middleware/screenshots/n6_ss4.png)
- [n6_ss5.png](set2/n6-middleware/screenshots/n6_ss5.png)
- [n6_ss6.png](set2/n6-middleware/screenshots/n6_ss6.png)

Set 2 review changes are tracked on the `set2` branch.

