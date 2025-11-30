# Home Library Service

A simple Home Library Service built with NestJS. It provides CRUD endpoints to manage your music by tracks, albums, artists and store them as favorites.

## Prerequisites

- Git - [Download & Install Git](https://git-scm.com/downloads).
- Node.js - [Download & Install Node.js](https://nodejs.org/en/download/) and the npm package manager.

## Downloading

```
git clone https://github.com/andriihordov/nodejs2025Q2-service.git
```

## Installing NPM modules

```
npm install
```

## Environment variables

To start application you should create the `.env` file with content which defined in `.env.example` file (also simply rename it)

## Running application

```
npm start
```

## OpenAPI Docs

After starting the app on port (4000 as default) you can open
in your browser OpenAPI documentation by typing http://localhost:4000/doc/.
For more information about OpenAPI/Swagger please visit https://swagger.io/.

## Features

### Endpoints

The application serves following endpoints:

#### /user

- **GET** - get all users
- **POST** - create a user

#### /user/{UUID}

- **GET** - get a single user by id
- **PUT** - update user's password
- **DELETE** - delete the user

#### /track

- **GET** - get all tracks
- **POST** - create a track

#### /track/{UUID}

- **GET** - get a single track by id
- **PUT** - update track's info
- **DELETE** - delete the track

#### /artist

- **GET** - get all artists
- **POST** - create an artist

#### /artist/{UUID}

- **GET** - get a single artist by id
- **PUT** - update artist's info
- **DELETE** - delete the artist

#### /album

- **GET** - get all albums
- **POST** - create an album

#### /album/{UUID}

- **GET** - get a single album by id
- **PUT** - update album's info
- **DELETE** - delete the album

#### /favs

- **GET** - get all favorites

#### /favs/artist/{UUID}

- **POST** - add an artist to the favorites
- **DELETE** - delete the artist from the favorites

#### /favs/album/{UUID}

- **POST** - add an album to the favorites
- **DELETE** - delete the album from the favorites

#### /favs/track/{UUID}

- **POST** - add a track to the favorites
- **DELETE** - delete the track from the favorites

#### /doc

- The OpenAPI documentation with details for API-testing

### Endpoint responses

- For **GET** requests:
  - In the fail cases:
    - If a requested `id` is invalid (not UUID) - `status code` 400 and
    ```
    {
        message: `id: '${id}' is not a valid UUID`
    }
    ```
    - If a record for the requested `id` does not exist - `status code` 404 and
    ```
    {
        message: `A record for the id: '${id}' does not exist`,
    }
    ```
- For **POST** requests to create new records:
  - In a case of successful request - `status code` 201 and a newly created record.
  - In the fail cases:
    - If request missed required fields - `status code` 400 and
    ```
    {
        message: `The request body does not contain the required fields`,
        details: [`field: requirements`]
    }
    ```
- For **PUT** requests to update records:
  - In a case of updating user password:
    - For successful request - `status code` 201 and an updated record (exclude password). The update could be checked by comparing `version` and `updatedAt` fields (should be increased).
    - In the fail cases:
      - If a requested `id` is invalid (not UUID) - `status code` 400 and
      ```
      {
          message: `id: '${id}' is not a valid UUID`
      }
      ```
      - If a record for the requested `id` does not exist - `status code` 404 and
      ```
      {
          message: `A record for the id: '${id}' does not exist`,
      }
      ```
      - If an old user password does not match with record - `status code` 403 and
      ```
      {
          message: `The old password '${oldPass}' is incorrect`,
      }
      ```
  - In other cases:
    - For successful request - `status code` 200 and an updated record.
    - For the fail cases:
      - If a requested `id` is invalid (not UUID) - `status code` 400 and
      ```
      {
          message: `id: '${id}' is not a valid UUID`
      }
      ```
      - If a record for the requested `id` does not exist - `status code` 404 and
      ```
      {
          message: `A record for the id: '${id}' does not exist`,
      }
      ```
- For **DELETE** requests to delete records:
  - In a case of success - `status code` 204 without message.
  - In the fail cases:
    - If a requested `id` is invalid (not UUID) - `status code` 400 and
    ```
    {
        message: `id: '${id}' is not a valid UUID`
    }
    ```
    - If a record for the requested `id` does not exist - `status code` 404 and
    ```
    {
        message: `A record for the id: '${id}' does not exist`,
    }
    ```

## Testing

After application running open new terminal and enter:

To run all tests without authorization

```
npm run test
```

To run only one of all test suites

```
npm run test -- <path to suite>
```

### Auto-fix and format

```
npm run lint
```

```
npm run format
```

### Debugging in VSCode

Press <kbd>F5</kbd> to debug.

For more information, visit: https://code.visualstudio.com/docs/editor/debugging
