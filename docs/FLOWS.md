# Tidemark prototype flows

Both flows run in the live app. Diagrams render on GitHub.

## Flow 1: getting started

```mermaid
flowchart LR
  A["Opening scene (boat)"] -->|"Step ashore"| B["01 Welcome"]
  B -->|"Get started"| C["02 Today (5 sample habits)"]
  B -->|"I already have an account"| R["Restore from backup file"]
  R --> C
  C -->|"Tap a habit"| D["Habit logged, tide fills"]
```

## Flow 2: creating and tracking a habit

```mermaid
flowchart LR
  C["02 Today"] -->|"Add a habit"| E["03 Create a habit"]
  E -->|"Save with empty name"| X["Inline error"]
  X --> E
  E -->|"Cancel"| C
  E -->|"Save habit"| C2["02 Today (new habit listed)"]
  C2 -->|"Progress tab"| P["04 Your progress"]
  P -->|"Settings tab"| S["05 Settings"]
  S -->|"Log out"| B["01 Welcome"]
```
