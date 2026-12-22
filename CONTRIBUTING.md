# Contributing

- **Bug reports** are welcome: open an issue and remove any credentials or personal data first.
- **Pull requests** from outside the project are not accepted for now. You are free to fork the project under the [MIT License](LICENSE).
- **Vulnerabilities** go through the [security policy](SECURITY.md), never a public issue.

## Rules for changes

- Changes reach `main` through a pull request, and CI must pass.
- Run `npm run lint`, `npx tsc --noEmit` and `npm test` before pushing.
- Bug fixes include a test that fails without the fix.
- Never commit `.env` files or credentials.
