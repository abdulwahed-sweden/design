# Learning components

Presentation components for a `LearningUnit` and its seven `Stage`s
(`intro`, `prerequisites`, `explanation`, `example`, `practice`,
`assessment`, `summary`): `StageShell`, `StageRail`, `ExerciseCard`,
`Feedback`, `Formula`, `Definition`, `WorkedExample`, `SummaryCard`.

They hold no learner state, progress or scoring. `ExerciseCard` gets its
`status` from the caller; deciding what is correct belongs to SweetLearn.
