# Post Explorer – Testing Report

## Testing Overview

This document records the test cases performed on the Post Explorer application.

| Test ID | Test Scenario | Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| TC01 | Load application | Open the application | Home page loads successfully | Home page loaded successfully | PASS |
| TC02 | Fetch posts | Open Explore page | Posts are displayed | Posts loaded and displayed successfully | PASS |
| TC03 | API loading state | Open Explore page and observe loading | Loading message appears while fetching | Loading message appeared before posts loaded | PASS |
| TC04 | API error state | Simulate an API failure | Error message is displayed | API error message displayed after blocking the request | PASS |
| TC05 | Empty API response | Simulate an empty response | Empty-state message is displayed | Empty-state message displayed successfully | PASS |
| TC06 | Search posts | Enter a matching title | Matching posts are displayed | Matching posts displayed successfully | PASS |
| TC07 | Search with no match | Enter an unavailable keyword | No matching results are shown | No matching posts displayed without errors | PASS |
| TC08 | Add favourite | Click Add to Favourites | Post is added to favourites | Post successfully appeared on Favourites page | PASS |
| TC09 | Remove favourite | Click Remove from Favourites | Post is removed from favourites | Post disappeared from Favourites page successfully | PASS |
| TC10 | Favourite persistence | Refresh the page after favouriting | Favourite remains saved | Favourite remained saved after browser refresh | PASS |
| TC11 | Contact form validation | Submit the form with invalid details | Validation messages appear | Validation messages appeared and invalid submission was prevented | PASS |
| TC12 | Responsive layout | Check at mobile, tablet and desktop widths | Layout adapts to screen size | Layout worked correctly at 360px, 768px and 1280px | PASS |

## Testing Summary

- Total Test Cases: 12
- Passed: 12
- Failed: 0
- Not Tested: 0

## Notes

Actual results and statuses will be updated after executing each test case.