# S7060 — two-step integral prime-axis memory on the divisible rank ladder

Source [prime_cycle_surfaces_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_cycle_surfaces_20261207), especially HOMOLOGY, DIMENSIONS, BRANCHED-CLOCKS, PHASE-AXES, SPECTRAL-162, SHELLS, SUPPORTS and README. Source package contains 15 Markdown notes and 7 replay scripts; this session focuses on the listed core lattice/surface notes, not a complete audit of every smooth-structure assertion. Atlas: [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md). 

## Exact integral recurrence and prime support

Let P_0 be a free integral lattice with h_0^M_0=1. Set M_i=q_i M_{i-1}, q_i a positive integer, M_i≥2, and P_i=P_{i-1} tensor I_{M_i}, where I_s is the zero-sum lattice of s cyclic sites and h_i diagonal rotation. Let r_i=rank P_i, f_i=rank P_i^{h_i}. Define two finite actual groups:
 T_i=tors(P_i/(h_i-1)P_i), B_i=P_i^{h_i}/N_{M_i}P_i.
Then
 r_i=(M_i−1)r_{i−1}, f_i=r_{i−1}−f_{i−1}, B_i ≅ T_{i−1}.
To compute T_i, pad the invariant-factor list of B_{i−1} with leading 1s to length f_{i−1} and multiply *every* entry by q_i. Drop unit entries to read T_i. In particular for i≥2,
 T_i = q_i times the padded list of T_{i−2}, of length f_{i−1}.
This is exact Smith data, not merely prime valuations. The formula follows from the source norm lemma but is iterated here through arbitrarily many rungs. Its two-step alternating memory is genuinely necessary.

Proof: I_m is Z[t]/(1+⋯+t^{m−1}) as a cyclic module. Taking diagonal coinvariants substitutes t=h^{-1}, so the coinvariant group equals P/N_mP. Since h^{M_{i−1}}=1, N_{M_i}=q_i N_{M_{i−1}} on P_{i−1}; image lies in the saturated invariant lattice. The finite quotient of that invariant lattice is the torsion subgroup, and scaling the integral Smith form multiplies each of its f_{i−1} nonzero entries. The free rank of P_i coinvariants is r_{i−1}−f_{i−1}, equal to f_i over Q by finite order. For the norm defect use the equivariant sequence
 0→P tensor I_m→P tensor Z[C_m]→P→0.
The middle term untwists to an ordinary cyclic permutation lattice. Its norm identifies coinvariants and invariants; the induced map to P^h is N_m, while the coinvariant map to P_h is the quotient. Thus the left invariant lattice corresponds to ker(N_m:P→P), and its norm image to (h−1)P. Their quotient is the torsion kernel of N_m:P_h→P^h. This gives B_i=T_{i−1}. Every step preserves the actual period hypothesis.

For an individual prime p the maximal p-exponent of T_i (zero for a trivial group) is the sum of v_p(q_j) for j≡i mod 2 down to the seeded rung, plus that seed's maximal exponent, provided f_{j−1}>0. The exact multiplicities follow by padding with leading units at each step. Thus if the q_i are distinct fresh primes and all f_{i−1}>0, each new prime is visible at its own rung and every second rung thereafter, but is absent in the intervening T register. It remains in B at those intervening rungs. In the paired register (T_i,B_i) all earlier fresh primes are retained. A period-only observer, or a single-rung torsion observer, cannot replace the pair. This parallels [Cauchy's neutral-profile/Smith excess forest transfer](https://github.com/eliottcassidy2000/each-problem/commit/4eed409bba19e6a191ecae794778390abeff132f): named information missing from a finite-order read survives in a separate structural register, though those forests have different boundary maps.

## Explicit new rungs after the archived 36

For P_0=I_2 tensor I_3 tensor I_6 tensor I_18 tensor I_36, M_0=36, the source has r_0=5950, f_0=162, T_0=(Z/2)^8, B_0=(Z/3)^2. Append d=36q, q≥1:
 f_1=5788, T_1=(Z/q)^160 ⊕ (Z/(3q))^2, B_1=(Z/2)^8.
Append 36qr, r≥1:
 f_2=5950(36q−1)−5788, T_2=(Z/r)^5780 ⊕ (Z/(2r))^8, B_2=T_1.
For doubling q=r=2, f_2=416662. At the third doubling (288) the torsion factors are (Z/2)^416500 ⊕ (Z/4)^160 ⊕ (Z/12)^2. At 72 there are 162 nontrivial torsion factors and at 144 there are 5788. The 3-primary pair disappears at 144 and returns at 288. No arbitrary large matrix Smith computation is needed.

By the same classical Brieskorn–Pham Milnor link identification in HOMOLOGY.md, these are the actual integral middle-link groups Z^{f_i} ⊕ T_i for the specified degree tuples. All these extensions keep positive middle Betti number (f_i>0 and f_i<r_i by induction since M_i≥36), so they do not become homotopy spheres. The topology does not prove positive-integer Collatz descent or Fermat-prime finiteness.

## Independent exact tests
20 direct integer Smith/norm transitions from full cyclic matrices (basis e_j−e_last) across seeds (2,2), (2,3), (3,3), (2,4) and divisible lists ending in 2,4,6,8,12,18, ranks up to 170. For each step directly formed h on tensor lattice and independently compared Smith nonunits of I−h_new with N_m(h_old), nullity with r_old−rank N_m, and Smith nonunits of N_m(h_new) with old I−h. All agree. Examples: (2,3,6,12) new matrix rank 110, torsion (2,2); (2,4,4,8) rank 63, torsion (2,2), norm defect (2); (2,3,6,18), rank 170, torsion (3,3), norm defect trivial. These tests cover small actual integer blocks; the large groups above follow by proof.

## Further routes
The phase-axis threefold quotient in BRANCHED-CLOCKS shows that omitted labels and prime-primary torsion can move in opposite directions. The paired invariant suggests tracking both before and after a synchronized quotient rather than summing Betti numbers. A nondivisible next rank is a distinct case: N_m is not a scalar multiple of the old norm. Need classify that case and separate the geometric link from integer dynamical data.

Three pinned archive lenses (SESSION-LOG at 6cb892f2cb39cf37057a0d2aaa992a4e45574c3f): L9431–9441 corrected path-norm necessity vs existence; L43610–43620 shifted rooted-perspective loss; L70217–70227 two different finite automata on Moser/fibbinary carriers. Each motivates keeping the lost register, not an arithmetic equivalence.
