# Bank Statement Analyzer

Hello! This is my test project - a client application for analyzing bank statements from CSV files.

How to start:

First, run the command 

```bash

npm install && npm run dev

# to check the test:
npm run test

npm run dev
```



Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### About the solution

About the solution
I immediately moved the business logic of calculations to a separate file - this made it easy to cover it with tests (Vitest) regardless of the UI. The most time was unexpectedly spent on Tailwind v4 in conjunction with shadcn-ui, since I had to manually configure class scanning. I also decided to add session saving to localStorage.

![img.png](img.png)
