# Testing

Run backend smoke tests with `npm test --prefix server`. The health endpoint test does not require MongoDB. For authenticated resource workflows, start MongoDB and the API, register a test account, then verify create/list/update/delete and cross-user isolation using an API client.

Known initial limitations:
- Maintenance API and UI are not implemented yet.
- Projects and team-member invitation workflows are planned, not implemented.
- Token storage uses localStorage for this development starter; production should consider secure, httpOnly cookies and a suitable CSRF strategy.
- Automated integration tests for MongoDB-backed workflows still need to be added.
