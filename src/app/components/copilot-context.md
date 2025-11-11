# ✅ Copilot Context — Next.js + Sitecore + Unit Testing

We are using:
- Next.js with TypeScript (`.tsx`)
- React Testing Library + Jest
- jsdom test environment
- Components receive data using Sitecore-style props:
  
Example:
interface SitecoreField {
  value: string;
}

Component props should be strongly typed:
{
  fields: {
    [FieldName]: SitecoreField;
  };
  onSubmit?: Function;
}

# ✅ Component Requirements
Every new component must include:
✔ Strong TypeScript props
✔ Fields rendered using SITECORE props (fields.x.value)
✔ At least one UI event (button, input, checkbox etc.)
✔ Conditional UI logic (example: checkbox toggles extra input)
✔ Validation or some internal state management
✔ Export default functional component

File location:
src/app/components/{ComponentName}.tsx

# ✅ Unit Test Requirements
For every component, generate Jest RTL test file:
src/app/components/__tests__/{ComponentName}.test.tsx

Test cases should include:
✔ Render component successfully
✔ Validate default visible fields
✔ Test interaction (fireEvent)
✔ Test dynamic condition UI
✔ Test onSubmit() called when valid

Mock Sitecore data like:
const mockFields = {
  title: { value: "My Title" },
  description: { value: "Lorem Ipsum" },
};

Always import:
import "@testing-library/jest-dom";

Use:
import { render, screen, fireEvent } from "@testing-library/react";

#running 
use cmd instead powershell
example :
cmd / c <your command> #this ensure command runs in cmd