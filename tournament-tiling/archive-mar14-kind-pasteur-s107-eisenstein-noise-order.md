# An Eisenstein phase observer is a real noise average

Source: [pinned March 14 S107 revision](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2) is administrative; its recorded [starting revision](https://github.com/eliottcassidy2000/math/commit/ce6c491aedaa091d164e0bc86229669c0ed8622f) discusses F_T(ω) and the comparison with algebraic evaluations. This note isolates an exact averaging relation, with no assumed map from the Tribonacci integers to Eisenstein integers.

Let ω=e^(2πi/3), η=1+ω (so η is a sixth root of unity), and r=√3. By S96's transform,

    F_T(ω)/η^(n−1) = Σ_j (−3)^j H_(2j)(T)

is real and, since it is an Eisenstein integer, is an ordinary integer. Call it A(T). The rotated Gaussian read B(T)=F_T(i)/(1+i)^(n−1) is Σ_j (−1)^j H_(2j). Independently flip each arc of T with probability (1−1/r)/2 to obtain T'. Then

    E[A(T') | T] = B(T).

Each marked edge multiplies its expected sign by 1/r, and each 2j-edge support contributes r^(−2j), precisely neutralizing the factor 3^j. Thus the Gaussian register is a positive probability average of the signed Eisenstein register at an explicit noise strength. For every convex function ψ, E ψ(B)≤E ψ(A) under uniform tournaments, since T' remains uniform. This even holds for ψ(x)=|x−M|, not just the quadratic energy. The relation is one-way among homogeneous noise averages: a multiplier from B back to A would need edge correlation magnitude √3 at nonzero degree, impossible for independent physical flips. It does not imply pointwise inversion of a single scalar.

Also complement does not act as an arbitrary Eisenstein coordinate swap on this polynomial: full converse preserves F_T(z) identically because reversing a permutation converts its forward count in T to the same count in T^op. The line of phase η^(n−1) is forced by that exact reflection in the path register.

Roots S70 even-level support, S96 Gaussian sign, S99 phase covariance. Riemann S206 likewise distinguishes an actual physical averaging operation from a phase-dependent arithmetic coincidence.
