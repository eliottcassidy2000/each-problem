# Erdős #600: successive book thresholds

## Target and scope

For fixed r≥2, determine whether the difference e(n,r+1)−e(n,r) tends to infinity, and separately whether their ratio tends to one. [Formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean). Both questions are open in this docket. Finite host repair, fixed-order gains, or estimates on a subsequence do not yet settle either limit. The related Mantel-threshold optimization has its own directory at [Erdős #1033](../erdos-1033/README.md).

## Next proof test

On arbitrarily large windows even a summably small relative distance beyond the clone factor is covered. The missing step is a lower bound at every sufficiently large order, not just full windows. Try same-order repair on a connected extremizer; no current host construction guarantees this.

- [Beyond the clone limit](https://github.com/eliottcassidy2000/math/commit/a79ce1aafc66d1a2d748c44520bd9fccad0bf77e): for caps k and mk, the window extends past mN by `floor(N / (log N · (log log N)^(1+η)))`, retaining relative gap `1 / (log n · (log log n)^(1+ε))` throughout. Uses two-step bad-order growth and isolate padding. [Reusable mechanism](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/sparse-exception-charging).

## Earlier notes

- [ERDOS-600-1033.md](../euler/ERDOS-600-1033.md)
- [littlewood-erdos-600-spectral-insertion.md](../problems/littlewood-erdos-600-spectral-insertion.md)
