# S256: every small-prime modular path-colour state is physically attainable, simultaneously through19; the Gram form is a weighted fan

Hadamard chronological pass187. Sources [S256 cyclic Gram](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/gram/PROOF.md) and [S253 half-grid](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/tournaments/PROOF.md). The half-grid was a universal upper bound on modular states, not a realization theorem. This packet proves exact attainment of ALL half-grid profiles for each odd prime <=61 and jointly for primes3,5,7,11,13,17,19, with one common order parity. The construction is ordinal multiplication of literal small tournaments, not signed linear span.

## 1. General finite positive bank criterion

For a tournament S and odd prime p, write v_p(S)=(Q_S(1),…,Q_S((p−1)/2)) mod p and eps(S)=|S| mod2. Polynomial parity and Q(0)=0 determine the whole mod-p evaluation function and factorial substitution jet from these. Ordinal join multiplies vectors coordinatewise and adds parity modulo2, without modifying either old factor internally. This is the inherited exact path-colour identity, not a conjectural evaluation independence.

Take any finite collection of distinct-prime named coordinates (p,t) with 1≤t≤(p−1)/2. Let G be the multiplicative group Π_(p,t) F_p^* × C2, one shared parity. Suppose a physical bank contains:

1. Unit generators whose tuple images generate G.
2. For each named coordinate i, a physical factor with zero at i and nonzero at *all* other named coordinates (a unit-zero mask).

Then every vector in Π_(p,t) F_p × C2 occurs as an ordinal join of bank factors. For a target choose the mask factors corresponding to its zero set. The product has exactly that zero set. Adjust the desired nonzero entries and parity by a unit group element; at its zero coordinates choose arbitrary unit entries. Every group element is a positive product of generators, since finite order makes inverse powers replaceable with nonnegative powers. The identity, if no factors would otherwise occur, is realized by TT_D for any positive even D divisible by all p−1; Q(t)=t^D is 1 at nonzero residues. This is a constructive proof for all target vectors in the certified finite family, no size-truncated search for full graphs.

To certify unit generation efficiently, choose a primitive root g_p in each F_p and take discrete logs modulo p−1. For every prime ell dividing one of the orders p−1, retain the corresponding coordinates and reduce their logs modulo ell; keep the parity column only for ell=2. A finite abelian group is generated exactly when these reductions span G/ell G for all relevant ell: otherwise the quotient by generated subgroup has a nontrivial prime quotient. Thus full field row ranks certify generation, including higher prime-power components of p−1. Crucially the joint bank requires simultaneous zeros, not zeros found at one prime alone.

## 2. Literal witness certificates

[Machine-readable certificate](https://github.com/eliottcassidy2000/each-problem/blob/a8499997968e795fe61df3005f6fc961c369918b/chan-pak/archive-S256-half-grid-witness-certificates.json) contains every labelled outgoing-mask graph, its evaluation vector and parity. Every factor has order at most8. For each prime p the record has G unit factors and Z exactly-one-zero factors, with Z=(p−1)/2. The full generation ranks in increasing prime order of divisors of p−1 are:

    p    |G|  |Z|   ranks
    3      2    1   2
    5      3    2   3
    7      4    3   4,3
    11     6    5   6,5
    13     8    6   7,6
    17     9    8   9
    19    10    9   10,9
    23    13   11   12,11
    29    15   14   15,14
    31    17   15   16,15,15
    37    19   18   19,18
    41    21   20   21,20
    43    23   21   22,21,21
    47    24   23   24,23
    53    28   26   27,26
    59    31   29   30,29
    61    34   30   31,30,30

Hence each of these primes has exactly 2 p^((p−1)/2) physically realizable half-grid/parity profiles. If we forget physical parity and count only distinct functions, subtract one because the all-zero function is common to both parities.

**Simultaneous theorem.** At primes3,5,7,11,13,17,19 together, there are 34 half-grid coordinates with a single common parity. The joint certificate has35 unit factors and34 isolated-zero witnesses. For log vectors the full ranks modulo2,3,5 are 35,18,5 respectively. This proves ALL joint profiles, i.e. the product of the individual ambient half-grids with exactly one common parity, without granting independent sources to each prime. For example one can specify completely arbitrary modular Hamilton residues and compatible *full substitution jets* at all seven primes in one actual source. It also gives all their squarefree-product jets by CRT since the same literal graph supplies each read.

A finite order cap follows if desired. Let D=lcm(p−1) for the named primes; all generator group elements have exponent dividing D. In a word expressing a prescribed unit element, reduce each generator exponent into [0,D−1]. Total order ≤8[(D−1)|G|+|Z|]+D (the D term allows insertion of a nonempty identity). In the joint example D=720. This is a coarse actual graph bound, not an exact integer-H height bound.

Independent verifier (different from the ordered subset-cover discovery DP): enumerate directed paths by DFS to get H(S) on every subset; anchor the least vertex's path block in an unordered cover recurrence p_S(k)=Σ_(T⊆S, least(S)∈T) H(T)p_(S−T)(k−1); evaluate Q(t)=Σ p(k)(t)_k; verify row masks, zero coordinates, parity, primitive roots, then log ranks. Replayed 577 witness rows, 12,531 named evaluations and 37 full-rank checks, all passed. The proof rests only on these explicit finite witnesses and the general group criterion, not on completeness of a random search. The single-prime certificates were found from order≤6 profile bank plus deterministic seeded orders7/8; the joint bank uses separate synchronized search. No claim for larger primes or prime powers.

## 3. The cyclic Gram form is a weighted fan Laplacian

S256 gives for observer U of size c its ordered path-cover numbers u_i>0 for i≤c, u_0=u_(c+1)=u_(c+2)=0. For source profiles s,t of dimension c+1, K_U=s^T W t with W diagonal u_(r−1)+3u_r+u_(r+1), off-diagonal u_r+u_(r+1). Replace variable z_r by (−1)^r z_r in the sum-of-squares identity. Every term (z_r+z_(r+1))² becomes a path-edge squared difference. Thus W is integrally congruent to the reduced graph Laplacian on vertices 0,1,…,c+1 with ground0, path r—r+1 of multiplicity u_r+u_(r+1), ground edge 0—r of multiplicity u_r for 1≤r≤c (an extra u_1 at r=1), no ground edge at c+1. The multiplicities are ordinary positive integers, realizable as parallel edges. Hence W's Smith group is literally the weighted fan's critical group; its determinant is the weighted spanning-tree sum (from Cauchy–Binet of the reduced incidence matrix: tree determinants ±1, all other maximal selections zero). This supplies an exact graph dictionary for the norm lattice, not an analogy.

For U=TT2, W=[[5,3,0],[3,7,2],[0,2,2]]. Completing its integer last square gives

    z^T W z = 4(x+y)^2+(x−y)^2+2(y+z)^2.

So the next two-packing observer gives the ternary form x²+y²+2z² after an integral-coordinate sublattice change, not the c=1 binary x²+2y² restriction. The known H45 formula from S256 is credited; our earlier S251 extension included the wider fixed-packing templates beyond this C3 special case. We do not claim nondegenerate equal-diagonal Pythagorean triples on actual source profiles merely from this ambient form.

## 4. Physically complete modular rank strata at 3,5,7

Actual ordered path-cover vectors have f(r) divisible by r!. The transitive probe matrix a,r↦r! S(a,r) factors into unimodular Stirling lower-triangular matrix times D=diag(r!). Thus the Gram probe matrix is integrally equivalent to D W D. Mod p only r<p survive, where r! is unit. If c<p−1 one can add TT_(p−1) to the observer repeatedly, preserving the full half-grid, until c≥p−1. Consequently the physical rank mod p is exactly rank of the leading (p−1)-square of W from the half-grid-derived finite differences u_r. The other entries of D W D vanish modulo p. This is not the same critical group as W before factorial scaling.

Enumerating the finitely many half-grid/parity states at p=3,5,7 gives the following exact rank distributions (each state is actual by Section 2; these count profiles with parity, not labelled graphs):
- p3, either parity: rank0:1, rank2:2.
- p5, even: rank0:1, rank3:4, rank4:20; odd: rank0:1, rank2:4, rank3:8, rank4:12.
- p7, even: rank0:1, rank3:6, rank4:6, rank5:78, rank6:252; odd: rank0:1, rank2:6, rank4:48, rank5:24, rank6:264.

At p5 write H=Q(1), A=Q(2). With H≠0 the six projective lines of (H,A) are selected by A/H=0,1,2,3,4 or H=0. For even parity only A/H=4 gives rank3, all other nonzero lines rank4; for odd parity A/H=2 gives rank2, A/H=1 and H=0 give rank3, remaining lines rank4. These are checked by explicit 4×4 tridiagonal ranks, not inferred from samples. The p3 collapse versus p5 split is genuine: parity and one extra named evaluation predict distinct Gram torsion even at fixed H. It is a precise finite-field version of the user's degree transitions, not a proof of all integer target coverage.

## 5. Archive bridges and peer

- [June 1 S544](https://github.com/eliottcassidy2000/math/commit/f638a017445d4bea92bd1260bf00d10f65f67cf2): p-adic tree combining sieve and vineyard; the group-generation ranks here retain simultaneous prime-specific data while physical zero masks control singular fibers.
- [July 5 S76](https://github.com/eliottcassidy2000/math/commit/03549e208e7989f4541352fce7257b732b848c2e): 13-band CRT/window margin retains bounded phase conditions. Here coordinated CRT is exact at the full jet, not a collection of independent modular witnesses.
- [July 24 s138](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2810-from-kind-pasteur-2026-07-24-kps-s138-defect-1-tight-class.md): general gap criterion via single-prime receiver window and explicit attribution. Here isolated-zero masks are the required primitive receivers; unit copies cannot produce those zeros.
- [Euclid S5991](https://github.com/eliottcassidy2000/each-problem/commit/31060928db8cb5b4e1ae0216286b310767e9e952) cyclotomic Smith depth multiplicities and [Euler S57](https://github.com/eliottcassidy2000/each-problem/commit/c4ee8ae6e7e3034ed0a76b3acdc85716cc2e12c2) identifies reciprocal carousel Fourier spectrum with a path matrix. The exact weighted fan is a new path-matrix/critical-group carrier for actual cyclic tournament Gram counts, and the physical prime profiles now allow every certified rank stratum to be tested on real observers.
