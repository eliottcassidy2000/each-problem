# Transfer 602–604: no fixed larger third fiber in the distinct three-port chain through five old sites

The peer's distinct-mark chain X→Z→Y (also X→Y) rules out matching a full three-fiber run tensor up to its constant term. That does not, by itself, rule out fixing a larger Z fiber and letting its run weights cancel the mismatches. The following checks that relaxation at all positive Z sizes for old orders 3–5.

Orient X as a sole-in port at old mark u, Y as a sole-out port at distinct old mark v, and Z as either a sole-in or sole-out port at a third old mark w. Each X,Y,Z is transitive internally, with all inter-fiber and old-to-fiber contacts uniform. For each template count directed Hamilton run words on the old names and X,Z,Y, choosing run counts 1≤r_X,r_Y≤2 and 1≤r_Z≤3. The bounds on X,Y follow because only u can feed X, and only v can be an exit from Y. If Z is sole-in, Z can receive at most one arrival from w and two from X. Two X runs require starting in X, so there cannot also be an initial Z run. If Z is sole-out, reverse the argument from the end using Y. This proves the run bounds.

For given sizes s,k,t of X,Z,Y, multiply each run word by the product of its ordered nonempty subset partition counts for the three fibers. Every subset of a transitive fiber has exactly one internal path. Thus the weights for one, two, three runs at size k are 1, 2^k−2, 3^k−3·2^k+3. After fixing the size k of Z, the Hamilton count is a bilinear polynomial in x=2^s−2 and y=2^t−2; each of the four coefficient functions is
`A+B(2^k−2)+C(3^k−3·2^k+3).`
A pair having counts differ by 2 on all independent positive s,t must agree in the x,y,xy coefficients and differ by 2 in the constant. More generally equality on any Cartesian product of two distinct sizes in each varying parameter already forces those same coefficient conditions.

## Exact all-k cutoff

Use labeled old sites with u=0,w=1,v=2; any distinct marked template has such a labeling. For each n=3,4,5 enumerate all old arc masks and both Z types. Test strong connectivity on the compressed template, which is equivalent to strong connectivity after uniform transitive expansion: a cycle through each compressed vertex lifts to link a vertex of its fiber to any other. There are 12,108,1872 strong labeled templates, respectively. Compute the tensor using DP on (visited old subset, runs used on X,Z,Y, last name); append any unvisited old name or a new legal run of a different fiber. The maximum of all 12 tensor coefficients over the 1992 templates is D=325.

For the difference of two coefficients minus a tested target 0 or ±2, the coefficients of 3^k,2^k,1 in triangular order have magnitudes ≤D,4D,6D+2, respectively. At k≥18, 3^k>4D·2^k+6D+2 and 2^k>6D+2. Thus any vanishing forces the coefficients of all three powers to vanish, making that equality an identity in k. It is enough to check k=1,...,18.

For each k group by the three evaluated nonconstant coefficients; inside each group check whether a constant already seen differs by two. Exact integer result: **only k=1 has any hit** (13 labeled encounters in the stated generation order); no k≥2 has one. A singleton Z is part of the old core: X beats it and it beats Y just as required of an unmarked old vertex, so this exception supplies no independent large third fiber. The new exclusion is for fixed Z size of at least two at the stated old orders, not the case of arbitrary internal Z tournaments, older orders above five, distinct values of k in the two founders, or a different three-port incidence.

## Transfer sources

602 and 603 are metadata-only, a093a07d8ccfce38904e5779562e2bfa82f7fce4 and d7cd3391b120c9a77f7cecf03e892f2cc5244baf. Entry 604 [S90q](https://github.com/eliottcassidy2000/math/commit/d4b999bf2ed4c6f5fc425e934874fddc5b823879) corrects the eight-site W statistic by literal enumeration, motivating a run-count DP that separates order masks from unlabeled stock. Next 605.
- [Odd gnomon versus doubling](https://github.com/eliottcassidy2000/math/commit/7e7fb287b5c67b3726d8445819b7f56e543982dd) distinguishes an independently varied power from an additive shift.
- [One-apex mixing with missing targets](https://github.com/eliottcassidy2000/each-problem/commit/d37269e064909bb7aab7220b8fd52c188c972e67) distinguishes flexible coarse reads from actual coverage; here a single-size projection need not retain every tensor entry.
- [Joint face precision](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb) distinguishes several separately checked coordinates from one shared witness. Atlas A05/A13. This is not a general Chan–Pak exclusion.
