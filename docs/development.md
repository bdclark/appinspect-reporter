# Development Guide

## Project Structure

```text
src/
├── cli/                   # Command-line interface
│   ├── commands/          # CLI command implementations
│   ├── utils/             # CLI utilities and helpers
│   └── index.ts           # Main CLI entry point
├── core/                  # Core business logic
│   ├── processor.ts       # Data processing and transformation
│   └── generator.ts       # Static HTML generation
├── schemas/               # TypeScript schemas and validation
│   └── appinspect.ts      # AppInspect JSON schema definitions
└── web/                   # React frontend application
    ├── components/        # React components
    │   ├── Dashboard/     # Summary dashboard component
    │   ├── Filters/       # Filtering system component
    │   └── Results/       # Results display component
    ├── App.tsx            # Main React application
    └── main.tsx           # React entry point
```

## Build Process

The project uses a dual build system:

1. **CLI Build**: TypeScript compiler for Node.js modules (ESNext)
2. **Web Build**: Vite for React frontend bundling

### CLI Build

- Uses `tsconfig.cli.json`
- Compiles to `dist/cli/`
- Includes core logic and schemas

### Web Build

- Uses `vite.config.ts`
- Compiles to `dist/web/`
- React frontend with Material-UI

## Development Setup

**Install dependencies:**

   ```bash
   npm install
   ```

**Build the project:**

   ```bash
   npm run build
   ```

**Test CLI commands:**

You have two options, local or linked (global-style).

*Local (direct):*

   ```bash
   # Generate report
   node bin/cli.js generate test/fixtures/sample-report.json

   # Serve report locally
   node bin/cli.js serve test/fixtures/sample-report.json
   ```

*Linked (global):*

   ```bash
   # Link the package locally so it behaves like a global install
   npm link

   # Generate report
   appinspect-reporter generate test/fixtures/sample-report.json

   # Serve report locally
   appinspect-reporter serve test/fixtures/sample-report.json
   ```

**Develop React frontend:**

   ```bash
   npm run dev
   ```

## Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Type checking
npm run typecheck

# Linting
npm run lint
```

## Architecture Notes

### Data Flow

1. CLI validates AppInspect JSON using Zod schemas
2. Core processor transforms data into standardized format
3. Generator creates static HTML with embedded data
4. React frontend renders interactive interface

### Type Safety

- Full TypeScript coverage
- Zod runtime validation
- Strict compiler settings
- ESLint enforcement

### Error Handling

- Graceful degradation for malformed data
- Always attempt to show summary even if details fail
- Clear error messages with context
- Partial report generation when possible

## Publishing

### Automated Release

```bash
npm run release
```

### Manual Release

1. Update version in `package.json`
2. Run tests: `npm test`
3. Build: `npm run build`
4. Publish: `npm publish`

The binary will be available as `appinspect-reporter` globally.
