# Sparse endpoint symmetry: exact local obstruction, and the weighted rank-one rescue

Transfer 313/5413, actual index 49, [KPS S24](https://github.com/eliottcassidy2000/math/commit/6928755c7af86695f08f476e50063dbba2f12de9). The source tested incompleteness and suspected that completeness was essential. The exact answer depends on whether we retain every induced exterior subset, and whether the terminal read is weighted.

## Complete classification on a fixed sparse undirected support

Let G be a simple graph, a,b two distinct marked roots, E all other vertices. On each present edge xy use independent skew indeterminate s_xy=−s_yx and scalar r, so t_xy=r+s_xy; on missing edges both directions have zero weight. The edge ab is never used. For every U⊆E consider the signed two-path transfer on roots plus U, reverse the incoming root path as in [pass 311](https://github.com/eliottcassidy2000/each-problem/commit/e35b9a5802bf4068c3ce21d0c04f7d4f62edb4c6).

The following are equivalent, over characteristic zero:
1. Every induced exterior subset transfer is even in r as a polynomial in the independent skew weights.
2. Every subset with |U|≤2 passes.
3. The roots have identical exterior neighborhood C; C is a clique and has no edges to E−C. The rest of the exterior graph is unrestricted.

Proof. For U={x}, the coefficient of r is 1[bx]−1[ax]; thus root neighborhoods coincide. For x∈C and any other y, look at the coefficient of r s_ax in the transfer on U={x,y} after reversing the incoming root. There are just two possible terms with the skew mark a→x: append y to the a-path with scalar −r on xy, or append y to b with scalar +r on by. The coefficient is 1[by]−1[xy]. It forces adjacency xy exactly iff y∈C. Conversely, if (3) holds, any U meeting E−C has zero path cover since no root can reach that portion. If U⊆C then both root paths live on a complete support except possible root-root edge, irrelevant; the cut involution from pass311 applies. QED.

Thus every failure of the *whole induced deck* has a named witness on at most four vertices, not an expensive full symbolic polynomial. In a connected graph this forces a complete graph except possibly ab. If every root pair and every exterior subset must pass, the singleton test alone forces the entire support complete or empty. Full-board parity alone can have additional cancellations or vacuous zeros; not classified by this theorem.

For fixed roots and N other named vertices, number of passing supports is
2 sum_(k=0)^N binom(N,k) 2^C(N−k,2).
Choose C, fix its clique and cut and the root contact rows, choose arbitrary exterior graph on E−C, and choose ab freely. The dormant case C=empty has 2^(1+C(N,2)) supports. Compared with this term the first active contribution has ratio N/2^(N−1); higher active layers are exponentially smaller as N tends to infinity (for k≤N/2, binom(N,k)≤N^k and loss C(N,2)−C(N−k,2)≥k(3N/4−1/2); for k>N/2 the loss is quadratic, overwhelming 2^N). In particular the pass probability is asymptotic to 2^(−2N). This makes precise the difference between genuinely complete parity and sparse vacuity.

Exact minimum support-edit cost to restore all-subset parity is min_C of the sum of four physical charges: missing root contacts to C, existing root contacts to E−C, missing edges inside C, existing edges crossing C to E−C. The edge ab never costs anything. This is an exact finite optimization, not a polynomial-time claim.

Replay: independently expand every root pair and every induced subset of each undirected support through n=5; sum coefficients by the actual skew-edge mask and r-degree. Results:
- n=3: 24 marked supports; 12 pass (6 active, 6 dormant); 12 fail at one exterior site, 0 first fail at two.
- n=4: 384 marked supports; 60 pass (36 active, 24 dormant); 288 fail at one exterior site, 36 first fail at two.
- n=5: 10240 marked supports; 360 pass (200 active, 160 dormant); 8960 fail at one exterior site, 920 first fail at two.
Total 10648 marked supports. Every census agrees with the formula and the local witness criterion.

## A nonuniform weighted rescue: exact rank-one criterion

Let u be any vector of terminal weights on all vertices, and replace scalar r by rho u_i u_j on each arc, with arbitrary skew S (including zero entries). After reversal, weight the terminal vertex of each outward path by u_end; a singleton root therefore has weight u_a. Let X be the squarefree exterior diagonal, G=(I−SX)^−1, and u_E the exterior restriction. Define
g_u=u_E^T X G u_E, B_a=u_a+s_a X G u_E.
Direct rank-one inversion gives the outward path polynomial
F_a^u(rho)=u_a+(s_a+rho u_a u_E^T) X (I−(S+rho u_Eu_E^T)X)^−1 u_E
=B_a/(1−rho g_u).
The terminal-weighted signed two-root transfer is the coefficient of **B_a B_b/(1−r²g_u²)**. It is even and symmetric for every u, even u with zero entries. q roots again give the product of numerator polynomials divided by the scalar rail factors. This generalizes the unweighted rank-one theorem from [pass 312](https://github.com/eliottcassidy2000/each-problem/commit/3721ba9dd7b561baddf982e5ad6eab621b693607).

There is also a converse. Suppose the terminal weights u_i are all nonzero over a field of characteristic zero, and the scalar background is an arbitrary symmetric C_ij, with t_ij=s_ij+r C_ij. For all roots and all exterior subsets evenness forces for a single exterior x the odd coefficient u_x(u_a C_bx−u_b C_ax) to vanish. Therefore C_ax/u_a=C_bx/u_b for all distinct a,b,x. By symmetry this forces every off-diagonal C_ij/(u_i u_j) equal to one common c. Conversely this rank-one shape suffices, by absorbing c into r. Diagonal entries do not matter. The condition is exactly off-diagonal rank one up to the specified terminal weighting; the absence of a field inverse for zero u prevents extending the necessity proof to those cases.

Independent integer replay: at n=3…8 use 18 deterministic random skew/terminal-weight controls per n, compare all exterior subset coefficients using direct weighted path DP at r and −r, allowing zero and negative weights; 2268 exact equalities. No connectivity claim for the restored weighted path polynomial.

Three archive lenses: [marked partial-cycle solver](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [boundary matching](https://github.com/eliottcassidy2000/math/commit/971a0c09b4dab411334bd752e60c7bb2ce425e7e). The peer's [all-root forest collision](https://github.com/eliottcassidy2000/each-problem/commit/d805871caa1026deae921b363af2e92daa137adb) shows a distinct obstruction: correcting the scalar background rank does not recover the interior order of a skew path. The peer's [binary partial-port criterion](https://github.com/eliottcassidy2000/each-problem/commit/05b46f80fc6eac458c8e3c825cdbd29763c6b2a4) likewise has a two-site local detector, but here incompleteness occurs throughout the exterior, not just at the root rows.
