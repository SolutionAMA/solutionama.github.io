# SolutionAMA Documentation

Official documentation source for SolutionAMA.

SolutionAMA helps people turn questions, ideas, and problems into practical solutions and working projects through discovery, design, documentation, and development.

This repository contains the public documentation site and the project knowledge that supports the ongoing design and development of the SolutionAMA environment.

## Project structure

- mkdocs.yml — site configuration, theme, and navigation
- docs/ — Markdown source files published on the website
- requirements.txt — Python build dependencies
- .github/workflows/deploy.yml — automatic GitHub Pages build and deployment

## Local development

Create and activate a Python virtual environment:

~~~
python -m venv .venv
~~~

Windows PowerShell:

~~~
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
~~~

Start the local documentation server:

~~~
python -m mkdocs serve
~~~

## Build and validate

Run a strict build before publishing:

~~~
python -m mkdocs build --strict
~~~

The generated website is written to the site/ directory. Edit the Markdown source files in docs/ and the configuration in mkdocs.yml; do not edit generated files directly.

## Publishing

Every push to the main branch triggers the GitHub Actions workflow. It builds the documentation and deploys the generated site to GitHub Pages.

The Markdown files in this repository are the source of truth. The published website is generated from them during deployment.

## Deployment settings

In the repository, open Settings → Pages and set the build and deployment source to GitHub Actions.

The initial public address is:

https://solutionama.github.io/
