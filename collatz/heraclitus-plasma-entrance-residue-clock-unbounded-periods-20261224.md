# Plasma entrance rates: exact period quotient, unbounded arithmetic clocks, and quantitative period averaging

Read the pinned [entrance_rates.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/entrance_rates.tex) L1–1213 EOF. The main rate D(h) and its Diophantine iff are already in the source. Here extend its final theorem entrance_level_mass and the example c=q=13 producing period four. The source's residue and renewal estimates are used as stated, not a claim of integer descent.

Write T_c(x)=x/2 for even x and (3x+c)/2 for odd x, c odd >=−1 prime to 3. For first-entrance label y in finite A let R_t(a;q) be the sum of 1/x of starts in date t, residue a mod q; R_t total. The source proves R_t→gamma_y=(ln(4/3)/2) δ_y, finite variation sum|R_(t+1)−R_t|, and absolutely summable errors between R_t(a;q) and the distribution of total mass R_t uniformly supported on a mod g ∈2^t H, g=gcd(c,q), H={3^i y mod g:i>=0}.

## 1. Exact period for every target and modulus

Put d=gcd(y,g), m=g/d. Then y/d is a unit mod m and the reduced H is precisely its coset of the cyclic subgroup <3> in (Z/m)^×. Let
     
    L = ord_( (Z/m)^× / <3> )(2),
     
with L=1 if m=1. The supports for 2^t H cycle through exactly L disjoint cosets before repeating. If δ_y>0, each limiting phase vector has the same strictly positive mass; thus the exact number of distinct limit vectors and their least temporal period are L, not merely a divisor of a group exponent or the multiplicative order modulo g. If δ_y=0 all limits are zero, so no phase distinction remains. This is precisely equality of named residue supports, not an assumption that the original path has a cycle.

## 2. Unbounded literal periods in the signed family

For odd j>=3 choose
     
    c=q=m_j=(3^j−1)/2.
     
This is odd and coprime to 3. Since 3^(j−1)<m_j, the residues 3^i for 0<=i<j are represented by their literal powers and ord_(m_j)(3)=j. If 0<r<log₂ m_j then 2^r<m_j too. Congruence 2^r ≡ 3^i modulo m_j would force equality as positive integers, impossible for r>0. Consequently
     
    L_j >= ceil(log₂ m_j) ~ j log₂3.
     
For each fixed such c, the source's large initial-interval failure bound (entrance_level_tight) implies that for sufficiently large M the failure density for A=[1,M] is smaller than φ(c)/c. All starts prime to c remain units under both steps, since 2 and 3 are units modulo c. Therefore at least one unit label y in A has δ_y>0: the mass of unit starts entering A is positive, and finite labels partition the mass. Apply §1 with m=c to get L_j distinct positive-mass limiting residue vectors. This proves the temporal periods of the genuine positive generalized Collatz first-entry reciprocal weights are unbounded. The original c=1 has no such g-register; this is not a cycle counterexample for c=1.

Exact integer phase checks by repeated multiplication of 2 mod m until membership in the j-element group <3>:
- j=3, m=13: actual subgroup quotient order 4; elementary lower bound 4
- j=5, m=121: actual subgroup quotient order 22; elementary lower bound 7
- j=7, m=1093: actual subgroup quotient order 52; elementary lower bound 11
- j=9, m=9841: actual subgroup quotient order 252; elementary lower bound 14
- j=11, m=88573: actual subgroup quotient order 3850; elementary lower bound 17
- j=13, m=797161: actual subgroup quotient order 30660; elementary lower bound 20
- j=15, m=7174453: actual subgroup quotient order 25080; elementary lower bound 23

## 3. Finite-window averaging has a sharp support dictionary and inverse-length error

Fix y,q with δ_y>0 and a date progression t=t0+d0 j, j=0,...,N−1 with integer step d0>=1 and t0 sufficiently large. Let L'=L/gcd(L,d0), the exact orbit length of the progression. Aggregate the vectors R_t(a;q) over this progression and normalize by the aggregate total mass. The limit as N→∞ is the uniform distribution on residues a whose reduced class lies in the union of the L' disjoint cosets represented by those progression dates. Unlike simply using a marginal at one t, this recovers exactly the group coset quotient reduced by the sampling step. Moreover the error in first norm is O_{c,q,y,d0}(1/N), uniformly for sufficiently large t0.

Proof: write each vector as R_t U_t + E_t, where U_t is the unit uniform vector on the source's named support. The source says sum_t ||E_t||_1<∞ for fixed q. The periodic sequence U_(t0+d0 j) has mean U_bar over its L' terms, and the partial sums of U_j−U_bar have first norm <=2L'. Also R_t has finite total variation, so along any increasing progression the variation is no larger than the whole. Summation by parts bounds ||sum_j R_t(U_t−U_bar)||_1 by 2L' (sup_t R_t + sum_t|R_(t+1)−R_t|), independent of N and t0. Add summable errors and divide by sum_j R_t, which is >=N gamma_y/2 for t0 large. This proves inverse-length convergence without assuming sum|R_t−gamma_y|<∞. In particular step1 sees the <2,3> orbit, whereas step L preserves exactly the original phase.

The above first norm is a finite residue-window metric and not the source's total-variation entrance law at growing R. The support period itself is exact, the convergence constant is not uniform in c or q.

Historical transfer: [signed modular clock capacity](https://github.com/eliottcassidy2000/each-problem/commit/ce433708e836318e613b1663a755027d16ecdb9e) separates literal changing state from affine phase; [Klein's proper-divisor tensor kernel](https://github.com/eliottcassidy2000/each-problem/commit/625cc74bdff7e1d6cdb3f5a821d54fb5fccf025b) separates joint residue information; [Lagrange's all-finite-place rational center construction](https://github.com/eliottcassidy2000/math/commit/557756b61b6fc1af5223a29de7e7ae618f4bce54) controls primes>=5 for rational cycles, whereas here generalized *integer first entries* have a concrete nontrivial quotient phase. The old mod19 rail and mod11/23/31 aliases are numerically related but not equivalent to these cosets. No convergence proof for either c=1 or all c follows.
