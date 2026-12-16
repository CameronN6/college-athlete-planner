
# College Athlete Planner

## Project Overview
College Athlete Planner is a web application designed to help college student-athletes organize their academic and athletic responsibilities.

## Features
- Assignment and deadline tracking
- Workout tracking
- Daily schedule management
- Persistent data storage using localStorage
- Progress dashboard
- Add and delete activities

## Technologies Used
- HTML
- CSS
- JavaScript
- Docker
- Nginx
- GitHub Actions
- Git and GitHub

## Installation
1. Clone the repository.
2. Open the project folder.
3. Open index.html using a local development server.

## Testing
GitHub Actions checks JavaScript syntax whenever changes are pushed to main or submitted through a pull request.

## Data Storage
The application uses browser localStorage to save assignments, workouts, and schedule activities.

## Future Improvements
- More dashboard statistics
- Improved calendar functionality
- Additional athlete productivity tools

## Developer
Cameron Newborn
## Deployment

Google Cloud deployment could not be completed because my account did not have permission to enable the required Cloud Run Admin API. With instructor approval, I used Docker as an alternative way to run and demonstrate the application.

The application was built into a Docker image using the provided Dockerfile and served locally through Nginx.

To run the application:

```bash
docker build -t college-athlete-planner .
docker run -d -p 8080:80 --name college-athlete-planner college-athlete-planner
```

Open `http://localhost:8080` in a browser to access the application.

Screenshots of the application running and the Docker container are included as deployment evidence.