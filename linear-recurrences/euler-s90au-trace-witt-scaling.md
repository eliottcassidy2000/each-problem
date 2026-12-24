# S90au: separate rooted words from the Witt coordinates

[Historical close-out](https://github.com/eliottcassidy2000/math/commit/43efc4bcf08dead8f1332b1e450757c3c7b9dd83). The k-nacci trace T(k,r) simultaneously has a matrix interpretation and a circular-word interpretation. If P(k,d) counts primitive orbits with no circular k-run, then T(k,r)=Σ_{d|r} d P(k,d). Consequently the exact formal identity is

    det(I−zM_k)^(-1) = Π_{d≥1}(1−z^d)^(-P(k,d)).

Take formal logs: a d-orbit contributes d P(k,d) to the r-th trace precisely when d|r. The period multiplier d matters because the trace keeps the starting site named. Inverting the coefficient relation gives the integral orbit exponents, not just the unreduced traces. The first primitive difference from the full binary shift occurs at length 1 (the all-ones orbit is removed); at lengths 2≤d≤k the primitive counts agree (a period-d word containing a zero cannot have a run of d ones). The next change is at d=k+1, where exactly one primitive orbit, the rotation class of 0 followed by k ones, is removed. This keeps the stable plateau and its first slip separate.