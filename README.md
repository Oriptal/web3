# web3

Third ITMO web programming lab built with JavaServer Faces, PrimeFaces, and PostgreSQL-backed persistence.

## Overview

The project evolves the point-checking assignment into a stateful server-rendered web application. It includes a JSF interface, interactive canvas-based point input, persistent point history, and a relational storage layer configured through JPA.

## Studied Topics

- JavaServer Faces and Facelets
- PrimeFaces component-based UI
- canvas interaction with server round-trips
- JPA persistence with PostgreSQL
- server-side state management

## Stack

- Java
- JSF / Facelets
- PrimeFaces
- JPA
- PostgreSQL
- Maven

## Structure

- `src/main/java/` - managed beans, entities, and services
- `src/main/webapp/pages/` - JSF pages
- `src/main/webapp/resources/js/canvas.js` - interactive graph logic
- `src/main/resources/META-INF/persistence.xml` - persistence configuration

## Build

```bash
mvn package
```
