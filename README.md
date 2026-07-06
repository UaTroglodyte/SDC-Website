# Sahuarita Dance Center Website

A modern, responsive website developed for **Sahuarita Dance Center**, designed to provide families with easy access to class enrollment, studio information, performance details, and other resources.

## Overview

This project was built as a real-world client website using HTML, CSS, and JavaScript. One of the primary goals was to replace manually maintained class schedules with dynamic content pulled directly from the Jackrabbit Dance Management API.

The website is fully responsive and organized into reusable components for easier maintenance and future expansion.

## Features

- Dynamic class listings using the Jackrabbit Openings API
- Automatic filtering for active Fall classes
- Responsive class enrollment page
- Class categorization and sorting
- Expandable accordion interface for browsing classes
- Class descriptions for each category
- Performance pages with interactive image slideshows
- Staff directory
- Tuition, policies, FAQ, dress code, and contact pages
- Shared navigation and footer across all pages
- Mobile-friendly responsive design

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Jackrabbit Openings API

## Project Structure

```
SDC Website/
│
├── index.html
├── enroll.html
├── performances.html
├── staff.html
├── calendar.html
├── faq.html
├── tuition.html
├── policies.html
├── dresscode.html
├── contact.html
├── locations.html
│
├── css/
│   ├── main.css
│   ├── home.css
│   ├── enroll.css
│   ├── performances.css
│   ├── staff.css
│   └── info.css
│
├── js/
│   ├── enroll.js
│   ├── performances.js
│   └── nav.js
│
└── imgs/
```

## Dynamic Enrollment

The enrollment page retrieves class information directly from the Jackrabbit API.

Classes are automatically:

- Filtered by session (Fall)
- Filtered to active classes
- Excluded if they are private lessons or competition teams
- Grouped by dance style
- Sorted by:
  1. Class level
  2. Day of week
  3. Start time

This allows the website to stay up-to-date without manually editing class listings.

## Future Improvements

- Online calendar integration
- Staff management through JSON/database
- Search and filtering on enrollment page
- Parent portal integration
- Performance gallery
- Online registration enhancements
- Accessibility improvements

## Author

Anthony Martin

Developed as a client website for Sahuarita Dance Center.
