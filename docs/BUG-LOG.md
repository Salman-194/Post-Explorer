# Post Explorer – Bug Log

This document records verified bugs and improvements identified during Post Explorer development.

| Bug ID | Bug Description | Severity | Fix Applied | Fixing Commit |
|---|---|---|---|---|
| BUG-01 | Invalid or corrupted localStorage data could cause JSON parsing errors. | Medium | Added try/catch and Array.isArray() validation. | `da7bd9f` |
| BUG-02 | The application needed a clear loading state while retrieving posts from the API. | Low | Added a loading message before fetching posts. | `da7bd9f` |
| BUG-03 | API failures needed to be handled without leaving the application in an unclear state. | High | Improved API error handling and displayed an error state. | `da7bd9f` |
| BUG-04 | Favourite posts needed a complete add/remove toggle workflow. | Medium | Implemented favourite toggle functionality. | `e01444d` |

## Bug Log Summary

- Verified entries: 4
- High Severity: 1
- Medium Severity: 2
- Low Severity: 1
- Additional bug: Pending verification

## Notes

Only issues supported by actual project implementation changes are documented. Day 17 practice exercises are excluded because they were separate learning exercises, not confirmed Post Explorer bugs.
