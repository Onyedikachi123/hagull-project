## Installation

### Prerequisites

- Node.js version 22.6.0
- npm version 10.8.2

### Starting the app with NPM

1. **Clone the Repository**

   ```bash
   Clone repository
   cd hagull-dashboard
   ```

2.   Install Dependencies

        ```bash
        npm install
        ```

3. Run the Application
   
        npm start
        
### Starting the app with Docker

1. **Clone the Repository**

   ```bash
   Clone repository
   cd hagull-dashboard
   ```

2. **Build the docker image**

   ```bash
   docker image build -t hagull-fe:dev .
   ```

3. **Run the app**
   
   ```bash
   docker run -d -p 5173:5173 hagull-fe:dev
   ```
        





