# JackBolesLearningAngularF26

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.8.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## API Information

For Assignment 7, I am using the iTunes Search API to retrieve album information for my record collection application. 

The API provides album titles, artist names, genres, release dates, and album artwork.

**API Documentation:** https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/

**Example Request URL:**

https://itunes.apple.com/search?term=foo+fighters&media=music&entity=album&limit=10

## API Implementation
I chose option B because it works directly with Angular signals and automatically handles loading and error states. It also lets me keep using my existing add, edit, and 
delete methods with the resource's writable signal.

## Local Changes
Any records that are added, edited, or deleted are only changed locally in the application's angular signal. When the page is refreshed, these changes disappear because
the application loads the original album data from the iTunes Search API again.

## Lazy Loading
Before Lazy Loading
Initial chunk files | Names         |  Raw size | Estimated transfer size
main-DXT4XTNF.js    | main          | 355.47 kB |                93.93 kB
styles-5INURTSO.css | styles        |   0 bytes |                 0 bytes

                    | Initial total | 355.47 kB |                93.93 kB

After Lazy Loading
Lazy chunk files    | Names         |  Raw size | Estimated transfer size
chunk-EEZ2TPC7.js   | record-form   |  49.59 kB |                11.00 kB
chunk-SMNZNNME.js   | record-detail |   1.84 kB |               833 bytes

I changed the detail, add, edit, and 404 pages to use lazy loading with loadComponent() so they only load when needed.
The record list page stays loaded because it is the landing page that users see when they first open the application.

## Lifecycle
### What happened when you read this.id() in the constructor, and why?
When I tried reading this.id() in the constructor, I got an error because the required input did not have a value yet. This happened
because the constructor runs before Angular sets the route parameter. Moving the code into ngOnInit() fixed the issue because the input was
available by then.

### What action in your app caused ngOnDestroy to run, and what does that tell you about what the router does with a page when you leave it?
The ngOnDestroy() method ran when I left the record detail page and returned to the record list. This happened when I clicked the back link in my
application or used the browser's back button. It shows that the router destroys the detail component when navigating away from the page.

### localStorage
I chose to store the IDs of saved records and the user's light or dark mode preference in localStorage so they are remembered after refreshing the page or 
closing the browser. Only the saved IDs and sort preference are stored instead of the entire API response to avoid storing unnecessary data. Passwords 
should never be stored in localStorage because they could be accessed by malicious scripts.

### Angular Material
I chose #DF5D5A as my primary theme color because I think the shade of red fits well with the style of my record collection application app.
| Material Component | Where It Is Used |
| ------------------ | ------------------|
| Toolbar | App – used to display the application title. |
| Card | RecordListItem – used to display album information. |
| Button | RecordListItem and RecordForm – used for record actions and form submission. |
| Icon | RecordListItem – used to display the delete icon. ||
| Paginator           | RecordList - used to control the number of records displayed per page and allows navigation between pages.              |
| Dialog             | ConfirmDialog - used to confirm record deletion.           |
| Snack Bar          | RecordForm, RecordList, and SavedService - used to display feedback after record actions.             |

### Pagination
I chose client-side pagination because the iTunes Search API does not support page parameters. The application loads the records from the API and uses a computed signal to slice the full list based on the current page index and page size.
