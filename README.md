# ToDo-List-App

## project desciption

 This is a full-stack To-Do List application built using the MERN Stack.
 it allow users to create,view,update status and delete task.
 The frontend is build with React,and the backend uses Node.js,Express.js
 and MongoDB 
   
# Technology Used

-MongoDB(DB)
-Expressjs(Backend)
-Reactjs(Frontend)
-Nodejs(Backend)
-Mongoose
-Axios

## Project Structure

Backend
 -server.js
 -routes/todo.js
 -controller/todo-controller.js
 -model/todo-model.js

Frontend
 -src/
 -component/
   -todoform.jsx
   -todoitem.jsx
   -todolist.jsx
   -searchbar.jsx 
-App.jsx  


## installation

 ### Backend
  ```bash
   npm install
   npm run dev
   ```
   ### Frontend
  ```bash
   npm install
   npm run dev
   ``` 

## envirenment variable

create a `.env` file in the backend.

```env
PORT = 4000
MONGO_URI=your_mongodb_connection_string
```


## API Endpoints:

Method     Endpoint          Description

GET        /api/todos        ---> Get all the todos docs
POST       /api/todos        --->Create a new todos docs
GET        /api/todos/:id    --->Get a single todos docs
DELETE     /api/todos:id     --->Delete a single todos docs
PUT        /api/todos/:id    --->Updates a singletodos docs

## Features

-Add Todos
-View Todos
-Update Todos status
-Delete Todos
-Search Todos
-Automatic Date Display
-Responsive UI

## Challenges Faced

- connectint React frontend with Express backend
-fixing Cors issue
-handling mongodb connection errors
-managing react state and api integration

## How i solved them

-configure Express routes correctly
-Enable cors middleware
-used axios for API request
-used React hooks (`useState` and `useEffect`) to manage state
-Tested all APIs using Postman

## Author

Nitu Ravani
