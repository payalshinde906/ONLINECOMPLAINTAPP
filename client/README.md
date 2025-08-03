# Online Complaint Registration and Management System

A full-stack web application that allows users to register complaints, track their status, and interact with admins.

## 👨‍💻 Technologies Used
- **Frontend**: React.js, CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Role-Based Access**: Admin, User
- **Tools**: Thunder Client, Postman, Nodemon

## 🚀 Features
- User Registration & Login (JWT Auth)
- Complaint Submission with Status Tracking
- Role-Based Dashboard (User/Admin)
- Admin Complaint Management (Filter, Update Status)
- My Complaints Page (User View)
- Real-Time Complaint Status Updates

## 📂 Folder Structure
ONLINECOMPLAINTAPP/
├── client/                   # React frontend
│   ├── node_modules/
│   ├── public/
│   └── src/
│       ├── components/       # Reusable UI components
│       ├── context/          # Globalstatecontextprovider 
│       ├── api.js            # API calls setup (Axios,etc)
│       ├── App.css
│       ├── App.js
│       ├── App.test.js
│       ├── index.css
│       ├── index.js
│       ├── logo.svg
│       ├── reportWebVitals.js
│       └── setupTests.js
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── server/                  # Node.js + Express backend
│   ├── controllers/         #Requestlogin(functionsroutes)
│   ├── middleware/          # Auth, error handling, etc.
│   ├── models/              # Mongoose mode(UserComplaint)
│   ├── node_modules/
│   ├── routes/              # Route definitions
│   ├── app.js or index.js   # Main backend entry point
│   ├── .env                 # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── README.md                # Project overview


## 🔐 Roles

- **User**: Submit complaints, view status
- **Admin**: View all complaints, change status, manage users


## ⚙️ Development Setup

This project was bootstrapped with Create React App.

Available Scripts
In the project directory, you can run:

### `npm start`
Runs the app in the development mode.
Open http://localhost:3000 to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.


## 📦 Future Enhancements

- Email notifications for updates
- Complaint categorization (e.g., Electricity, Water, Infrastructure)
- File attachments for complaints
- Admin analytics dashboard

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
