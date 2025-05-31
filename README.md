# Workout Renderer Component

A React + TailwindCSS component for displaying structured workout data in a clean, user-friendly format.

## Approach

I designed a component hierarchy that breaks down the workout structure into logical pieces:

1. **WorkoutDisplay**: Main component that renders the entire workout
2. **WorkoutSegment**: Handles distinct segments (warmup, main set, cool down)
3. **WorkoutBlock**: Renders different types of blocks (intervals, sets, rest periods)

### Design Decisions

- **Color Coding by Intensity**: Different intensity levels (easy, hard, recovery) are visually distinguished
- **Nested Structure**: Set repetitions are visually nested to clearly show their relationship
- **Visual Hierarchy**: Important information is emphasized with typography and spacing
- **Tooltips**: Notes are displayed as tooltips for additional context without cluttering the UI

### Assumptions

- The workout data structure will follow the provided JSON format
- Intensity values will be consistent (easy, hard, recovery, fartlek)
- Each block has a unique ID
