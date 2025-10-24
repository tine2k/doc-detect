### Requirements

The goal is to build a web application that user can use to upload a file. This file can contain a document of a person (like birth certificate, payslip or a rental agreement) The sofware should identfy the person the document is for, what the document is and how likely the document was manipulated. After the upload, the web application should process the image with a local LLM and try to find the information about the document. After it has done that, it should present the results to the user

### Goal

The goal of this application is to support a reviewer of these documents to go through many documents quickly and find those that were manipulated or are of a wrong type. 

### Technology requirements

The front end should be a React application based on tailwind.css. The backend should be Node.js application that connects to a local LLM using Ollama, which has to be install locally.
