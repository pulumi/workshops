# AGENTS.md — 01-app

- `app.ts` holds the resources and exports them for the unit tests. `index.ts` is the stack's entry point and exports `url`.
- Unit tests call `pulumi.runtime.setMocks` before they import `../app`. Keep that order; the program must be imported after the mocks.
- Credentials never go in this folder. Stack config imports the ESC environment `workshop/aws-oidc`.
- `Pulumi.it-*.yaml` files are created by the integration test and ignored by git.
