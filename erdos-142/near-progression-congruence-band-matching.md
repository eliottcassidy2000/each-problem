# Literal near-progressions with prescribed growing-modulus defects

Let A be an actual near-maximum 3-AP-free set in [0,N), with d=R(N)/N, deficit delta, and good-shell parameters M and E=delta+eta+2^(-h). We use the [simultaneous partition estimate](https://github.com/eliottcassidy2000/each-problem/commit/ab45caca8ca6d88677e8e9534e4beaf0826f594b), as in the [original three-strip band](https://github.com/eliottcassidy2000/each-problem/commit/5caf4845800461d4193d70e1e422ee96adb6c0a9), and the fixed-k Dirichlet path extension. Fix k>=3. Take k disjoint intervals of length W whose left endpoints form an arithmetic progression. Assume EN=o(W), w=o(W), and **qM=o(w)**. For each chosen vector b in (Z/q)^(k-2), count literal occupied tuples with every consecutive defect x_i-2x_(i+1)+x_(i+2) in [w,2w) and congruent to b_i modulo q.

The count, uniformly in b and in the named intervals, is
```
(1/(k-1)+o(1)) d^k W^2 (w/q)^(k-2).
```
Each individual congruence vector also supports (1+o(1))dW physically vertex-disjoint tuples. Its minimum vertex deletion cost is (1+o(1))dW. The matchings for different b are separate statements, not simultaneous disjointness across b.

## Keep the full marked residues

The second-difference map modulo q is surjective for every q, not just primes: given the first two residues, forward recursion determines the rest for any assigned defect vector. Even after fixing a residue at any one site, there are exactly q compatible full tuples. Indeed all solutions differ by an affine sequence r+s i, and for each of the q slopes s there is a unique intercept making the specified site match. This is why the two endpoint determinant k-1 does not introduce an extra congruence penalty when q and k-1 have common factors: the endpoints here are not prescribed.

Choose a bin width ell with qM<<ell<<w. Partition each strip into comparable interval bins of width ell; split each bin into all q residues, giving arithmetic progression cells of length O(ell/q). Let Q be the number of bins in a strip, so Q~W/ell. Summing over this one marked partition, the total occupancy error is O_k(d[EN+qQM]), and every cell has O_k(d ell/q) points. These are the good-shell upper bound per progression plus the total near-maximality deficit, not a separate lower bound for each cell.

For a fixed bin in a fixed role, the number of bin tuples meeting the defect slabs is O_k(Q(1+w/ell)^(k-2)). Choose an adjacent coordinate bin as the one remaining free variable and use the triangular forward/backward recurrence, allowing O(1+w/ell) choices at every new coordinate. For a fixed *residue cell* each such bin tuple has exactly q compatible residue assignments by the previous calculation. Replacing one factor at a time by its baseline d times the cell length therefore costs in total
```
O_k( d^(k-1) (ell/q)^(k-1) Q(1+w/ell)^(k-2) q )
  * O_k( d [EN+qQM] ).
```
The ratio of this error to d^k W^2 (w/q)^(k-2) is O_k((EN+qQM)/W)=o(1). Thus the count doesn't require pretending the physical cells are independently sampled.

The baseline for each bin tuple is q^2 times the product of its k bin lengths divided by q^k, up to relative O_k(q/ell): each cell length differs from the bin width divided by q by at most one. Changing the boundaries of the slabs by O_k(ell+1) handles upper and lower staircases, costing relative O_k(ell/w). For almost all endpoint pairs in [0,W)^2 (outside an O_k(w)-collar), the preimage of the defect box is inside the strip cube; the affine interpolation line has O_k(w) perturbation. The interior variables map to the defects by the tridiagonal Dirichlet matrix with diagonal -2 and off-diagonal 1, absolute determinant k-1 (successive minors obey D_j=2D_(j-1)-D_(j-2)). The volume is therefore (1/(k-1)+o(1)) W^2 w^(k-2). This completes the count.

## Literal matching for each congruence vector

For each i choose c_i congruent to b_i mod q nearest 3w/2. Since q=o(w), these c_i lie well inside the band. Use the fixed translations s_1=s_2=0 and s_i-2s_(i+1)+s_(i+2)=c_i. They are O_k(w), so a common interval shortened by O_k(w) and its k translates still fit. Bin this common interval at width ell; split by residue q in the common *untranslated* coordinates. In each matching cell take the minimum of the k physical occupancies and join that many tuples. Their translated defects have the required residues and differ from c_i by O(ell), hence stay in the band. The total baseline is d(W-O_k(w)); the aggregate error O_k(d[EN+qQM]) is o(dW). The roles are physically disjoint strips, and deleting any one strip is a matching upper bound for the covering cost. At q=1 this recovers the plain band law. The argument does not reach a single prescribed literal defect: it needs qM=o(w). Neither signed arithmetic mean in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) is settled.

Archive lenses: [weighted forbidden-slot Laplacian moments](https://github.com/eliottcassidy2000/math/commit/cb99c84f245e189409f236c7c3f626d460df69c0) compares a literal finite operator with its scalar spectrum; here the path determinant gives volume while free slope determines exact modular fibers. [Forbidden-rectangle compression](https://github.com/eliottcassidy2000/math/commit/d908f49d314dc23dc8a7b555cbb92e5b517e03b9) retains named cells when taking products; here the product telescoping must preserve each residue. [Basel period-carrier packets](https://github.com/eliottcassidy2000/math/blob/f93477091486c02ba244ce88eb2148f7fa92d459/05-knowledge/hypotheses/HYP-2229-basel-pi-family-carrier.md) distinguishes disjoint packets and aggregate moments; here near-perfect matchings are stronger than a volume computation and require a separate translate-and-match construction.
