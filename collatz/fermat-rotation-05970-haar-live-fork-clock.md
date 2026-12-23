# S5970 — Exact 3-adic Haar clock on the live Collatz fork skeleton

**Status:** proved for a specified Haar ensemble; not an assertion about integer-root frequencies, universal descent, or the actual fixed positive root. Rotation pass 35 of 7425, base 1268, 2026-11-16. Source: [TOWER_TREE](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/residues_monoid_tower_tree_20261116/TOWER_TREE.md), THM-5259. Read alongside README, MONOID, RESIDUES, PORTMOVE.

Let the six live fork classes mod 27 be in order (2,8,20,26,11,17). At each fork choose the ray or the odd branch by an independent fair bit. Initially take the root uniformly in one specified 3-adic residue class. Ray lengths R=(2,4,2,4,2,4); branch lengths B=(2,3,2,1,4,1). The maps are r_i(n)=2^R_i n and b_i(n)=2^(B_i-1)(2n-1)/3; these are contracted inverse shortcut edges.

## Exact finite-state law
The ray rotates the six classes by one. The branch leads uniformly to A=(2,20,11) from sources 2,8,11,17 and B'=(8,26,17) from sources 20,26. Indeed n=i+27t, t mod 3; the new residue is an affine bijection of the three available t values onto the indicated triple. The remaining 3-adic digits are Haar uniform after conditioning on the entire past phase and branch history: ray multiplication is a unit, branch consumes exactly one ternary digit and induces a unit affine bijection on the remaining tail. This induction proves the Markov property, without independent resampling of hidden digits. The transition matrix, scaled by 6, is
```
1 3 1 0 1 0
1 0 4 0 1 0
0 1 0 4 0 1
0 1 0 1 3 1
1 0 1 0 1 3
4 0 1 0 1 0
```
It is irreducible and aperiodic. Its stationary vector is pi=(5,4,5,4,5,4)/27. Proof: outgoing branch mass into A is a/2, equally divided; a=pi0+pi1+pi4+pi5. Thus pi_i=pi_(i-1)/2 + a/6 for even i, or (1-a)/6 for odd i. Iterating twice yields constant pi on each parity; hence a=2/3 and the two equations give 5/27,4/27. On row vectors the branch contribution lies in the two-dimensional parity-constant subspace, which ray rotation preserves. Restricted there the eigenvalues are 1 and -1/2; quotient eigenvalues are zeta_6^j/2 for j=1,2,4,5. All distinct, so exponential mixing O(2^-t), with every nonstationary eigenmode exactly modulus 1/2.

## Clock tariff and fluctuation
Stationary ray mean 26/9, branch mean 20/9. Edge length distribution on 1,2,3,4 is (8,25,4,17)/54; mean 23/9. In the long run the expected literal shortcut work per branch is 46/9 (almost sure ratio by the ergodic theorem and fair branch frequency). This exact clock separates the contracted tree depth from the actual shortcut count.

For the accumulated literal length L_t, the asymptotic variance per contracted step is exactly 233/243, and (L_t-23t/9)/sqrt(t) converges in law to N(0,233/243). To verify, let P=M/6 above, g_i=(R_i+B_i)/2 and h=(-55,128,-73,29,44,-52)/189. Direct multiplication gives (I-P)h=g-23/9 and pi h=0. If reward r is R_i or B_i, then r-23/9+h_j-h_i is a bounded martingale increment with conditional mean zero. Its stationary second moment is
```
sum_i pi_i [ (R_i-23/9+h_(i+1)-h_i)^2/2
            + sum_(j in branch triple_i) (B_i-23/9+h_j-h_i)^2/6 ]
= 5548662 / 5786802 = 233/243.
```
For any initial phase, ergodicity gives convergence of the averaged conditional variances, boundedness gives Lindeberg, and the bounded telescoping difference of h does not affect the CLT. Exact checks: all 18 branch lifts, six ray targets, six Poisson equations and integer variance numerator. No real-height claim follows: 3-adic Haar roots are not distributed positive integer seeds. In particular this ensemble has a formal log linear multiplier but supplies neither an integer counterexample nor a prime-adjacency certificate.

## Transfer
- Source mod-12 shoelace arrow span grows two rows per three labels: ordinal row and literal step are different clocks.
- Source 3/1/28 residue-class split and exact sterile-fork contraction illustrate the need to retain the named ternary phase, not simply count binary choices.
- Archived moving-root P107 and 33 converse-type census likewise distinguish carrying a rooted label from averaging away its phase.
- [Hadamard S5890](https://github.com/eliottcassidy2000/each-problem/commit/dc8b6683923a321783968ae753f355c97a622277) establishes finite reverse reachability guards; this clock gives an exact distribution only for a Haar initial tail, complementary rather than an integer realization theorem. [Hardy S221](https://github.com/eliottcassidy2000/each-problem/commit/3d1fc84cac64531e2bccabce23667d10a607ab1e) shows area-vs-depth in the actual Rule184 tree; here edge lengths and contracted depth similarly differ, but conditioning produces a non-iid renewal clock.
