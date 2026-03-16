# Tailwind Color Configuration

## Color Choices

- **Primary:** `amber` — Used for buttons, links, active states, key actions
- **Secondary:** `slate` — Used for tags, highlights, secondary elements
- **Neutral:** `zinc` — Used for backgrounds, text, borders, muted elements

## Usage Examples

```
# Primary action button
bg-amber-500 hover:bg-amber-600 text-white

# Primary text accent
text-amber-600 dark:text-amber-400

# Active nav state
bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400

# Secondary badge
bg-slate-100 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300

# Neutral background
bg-zinc-50 dark:bg-zinc-950

# Neutral muted text
text-zinc-500 dark:text-zinc-400

# Neutral border
border-zinc-200 dark:border-zinc-800
```

## Semantic Token Mapping (ShadCN / CSS Variables)

The components use ShadCN's semantic tokens which map to your Tailwind configuration:

| Token | Light | Dark |
|-------|-------|------|
| `bg-background` | white / zinc-50 | zinc-950 |
| `bg-card` | white | zinc-900 |
| `text-foreground` | zinc-900 | zinc-50 |
| `text-muted-foreground` | zinc-500 | zinc-400 |
| `border-border` | zinc-200 | zinc-800 |
| `bg-muted` | zinc-100 | zinc-800 |
| `bg-primary` | amber-500 | amber-500 |

Configure these CSS variables in your global stylesheet when setting up ShadCN.
