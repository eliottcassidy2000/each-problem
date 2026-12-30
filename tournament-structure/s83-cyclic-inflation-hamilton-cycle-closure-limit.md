# S83 closing-path law in cyclic inflation: exact cycle count and 2 ln(2)/3 limit

2026-12-30 — Kaczynski. Chronological transfer 541; [S83 Hamilton-cycle frontier and H=nC+R decomposition](https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a). Build on [S81 exact cyclic path local-limit prefactor](https://github.com/eliottcassidy2000/each-problem/commit/0231a2dd7d2449cb75831beb3ba1fd09ed52d5e6). This gives a new directed-cycle asymptotic and identifies which interleaving modes close.

Let T_m=C3[TT_m], H_m ordinary directed Hamilton paths, C_m Hamilton cycles up to rotation. Write P_r=r!S(m,r) for the ordered nonempty path-cover count of the transitive m-fiber. The exact formulas are
    H_m=3 Σ_r [P_r³ + P_r²P_(r+1)+P_r P_(r+1)²],
    C_m=Σ_(r≥1) P_r³/r,
with P_r=0 past m. A cyclic maximal-run word has r visits to each module (because the quotient moves cyclically). Choose ordered paths in each of the three modules and join them in alternating order. The resulting directed cycle can be cut initially at the first vertex of any of its r runs in the named first module; exactly r representations, hence division by r. Repeated rotations of the run pattern do not identify actual labeled vertices. This proves the identity with no symmetry weighting ambiguity.

For paths, the three possible mode totals by run-count vector are:
type 0 = all r, count 3P_r³;
type 1 = one r+1 and two r, count 3P_r²P_(r+1);
type 2 = two r+1 and one r, count 3P_r P_(r+1)².
For a fixed cyclic run count r, each complete directed cycle supplies 3r path cuts at a cross-module edge (type 0), and 3m−3r cuts at an internal edge (type 1). Type 2 paths never close: their last module has an arc in the wrong direction to the first. Thus all type 0 paths close, and the closing type 1 count at minimum run count r is
    3(m−r) P_r³/r.
These are exact formulas, including the two empty-type boundary cases. The closure condition in type 1 merges the separated first/last fiber runs.

## Sharp joint asymptotic

Let ρ=ln2, μ=1/(2ρ), σ²=(1−ρ)/(4ρ²), p_m(r)=P_r/F_m with F_m=Σ P_r. S81 proves the uniform Gaussian local limit for p_m and shows each of the three run-mode sums asymptotic to F_m³/(2π√3 σ²m). In particular all three modes asymptotically have probability 1/3 in a uniformly chosen directed Hamilton path of T_m.

The mode-weighted run count (center μm, scale sqrt(m)) converges to N(0,σ²/3) for each mode: on compact windows this is simply the product of the three local Gaussian approximations, and outside the window the uniform atom bound times the CLT tail makes the normalized product tails small. To include the reciprocal r in the cycle sum, choose ε∈(0,μ). Then r<εm has exponentially small p_m mass by the analytic moment generating function from S81 (apply Markov with a fixed sufficiently small negative t). Since the product-sum denominator is Θ(1/m), multiplying the small tail by m/r≤m still gives zero. On r≥εm, m/r is bounded and converges in probability to 1/μ. Therefore
    Σ P_r³/r ~ [1/(μ m)] Σ P_r³.
Combining with the path local limit gives the exact closure fraction
    3m C_m/H_m → 1/(3μ) = 2 ln2/3 = 0.462098…
and the sharp directed Hamilton cycle asymptotic
    C_m ~ [sqrt(3)/(6π(1−ln2))] · (m!)³ (ln2)^(-3m) / m².
(The constant follows by multiplying the S81 H_m prefactor by 2ln2/9.) Conditional on mode, the limiting closure probabilities are respectively 1, 2 ln2−1, 0. This recovers the overall fraction without pretending all paths of a regular or nearly regular board close. The same run-centered Gaussian limit holds conditional on closure or nonclosure, by multiplying mode weights by the bounded limiting closure factors; hence the scaled run count is asymptotically independent of the closure bit. The limiting mode probabilities conditional on closure are 1/(2ln2), (2ln2−1)/(2ln2), 0.

## Finite exact values

|m|H|C|3mC/H (truncated)|
|---:|---:|---:|---:|
|1|3|1|1|
|2|45|5|0.666666666|
|3|2721|181|0.598676957|
|4|421425|20381|0.580345257|
|5|132518793|4940101|0.559177406|
|6|73948095585|2230319165|0.542890856|
|7|66842623654761|1692864345061|0.531848531|
|8|91570855089348225|1997649164976701|0.523568114|

The replay uses P_(m,r)=r((P_(m−1,r)+P_(m−1,r−1))) with initial P_(0,0)=1. It checks the formulas through m=8 using exact integers. No claim about all tournaments' Hamilton cycle maximizer or the forbidden Hamilton count conjecture.
