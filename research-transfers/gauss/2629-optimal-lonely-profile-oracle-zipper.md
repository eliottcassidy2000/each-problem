# Transfer 2629 — Optimal exact zipper reconstruction from a lonely-profile oracle

Source https://github.com/eliottcassidy2000/math/commit/c1ccd37c102467dc53fd57481d3b19b884bde0b3 (S187, automatic fiber zipper). Exact additive residue labels alone cannot resolve all mixed fibers; here is a complete marked oracle and its optimal worst-case reading budget.

Given an unknown nonempty set V⊆{1,...,B}, B>=2, with oracle f_V(t)=min_v ||vt||, one can reconstruct V by exactly B nonadaptive rational queries. No deterministic adaptive scheme can guarantee fewer in the worst case, even with arbitrarily precise real-valued answers and arbitrary times.

## Reconstruction
Set ε=1/(4B²) and for each d=1,...,B query t_d=1/d+ε mod 1. If V contains any multiple of d, a speed v divisible by d has ||v t_d||=vε<=1/(4B). Every nonmultiple has ||v/d||>=1/d>=1/B; perturbing by vε lowers this by at most1/(4B), leaving at least3/(4B). Hence
  f_V(t_d)/ε=min{v∈V:d|v}
when there is a multiple, and otherwise the quotient is >=3B. In particular d∈V iff f_V(t_d)=dε. For d=1 all speeds are multiples and the same formula holds. This gives a finite, physically rational, exact zipper that does not simply store the speed list. Rational query denominators divide 4B²d; distance between the membership value and any other possible value is at least ε.

## Lower bound
Run any exact adaptive algorithm on V_full={1,...,B}. For each v compare V_full\{v}; this is nonempty. At any query, deleting v changes the answer iff v is the unique minimizer. At most one v can be uniquely minimizing at each query. If fewer than B queries are made along the full-set transcript, some deletion is never distinguished. That deleted input follows exactly the same adaptive transcript and receives the wrong output. Hence B is optimal, even if adaptive choices can use unlimited computation. This argument also shows why the entire profile is strictly informative: each speed is essential at its distinctive rational near 1/v.

A geometric form: the zero set determines only the divisibility-maximal speeds, since the reduced denominator list is the divisor closure of V. At a zero of reduced denominator d, the right slope is the least multiple of d in V. Those slope labels complete the quotient; no automatic-state field needs to be assumed faithful. For sufficiently small h, the danger mass is exactly 2h Σ_(d|some v) phi(d)/min{v∈V:d|v} because disjoint neighborhoods of all rational zeros then have radii h divided by their least active speed. A scalar of these slopes need not retain their names. The oracle reconstruction is for exact samples, not a bounded-summary generator or a shortcut to the proof of positivity.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/a884984a162df3bf63a2608fc0311d7629f8689f — harmonic transformer partition function: output summary and input identifiability are separate
- https://github.com/eliottcassidy2000/math/commit/830d2c59e5333e271e96366e502699dc82a5be60 — sharp resonance functional patch: retain local height and physical coordinate
- https://github.com/eliottcassidy2000/math/commit/672825df951bcf87834ec4f152eb3be28047b19b — non-tournament digraph applications: distinguish a concrete carrier from its analogy

Peer parallel: the exact affine parallel-pair Walsh result separates marked contributions from free background. This proof uses a different but literal marked minimizer at a zero-neighborhood; it establishes a sharp query lower bound rather than a probabilistic asymptotic.
