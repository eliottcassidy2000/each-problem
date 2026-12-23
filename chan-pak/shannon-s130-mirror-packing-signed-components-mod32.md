# S130 — All-depth mirror packing via signed parity components; mod 16 and 32

Read-only source [S130 Hamiltonian proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session130_blue_black_theorems_20261031/hamiltonian/PROOFS.md). Credit its modulo-eight theorem and the inherited Grinberg–Stanley odd-cycle formula (Irving–Omar v3 Corollary 20, [primary source](https://arxiv.org/html/2412.10572v3)). We retain the actual cycle orbits and derive a complete signed-constraint compression, then compute the next two bits with physical counterexamples to weaker banks.

## 1. Orbit-packing compiler valid at every modulus

Let rho be an involutory anti-automorphism of a tournament. A cycle means a literal directed odd cycle, modulo cyclic rotation, not a support class. Mirror is reverse(rho(C)). Fixed odd cycles all contain the unique fixed vertex (if any), so at most one can be selected in a packing. Nonfixed cycles form two-element orbits O_i=(C_i^0,C_i^1), with arbitrary sign gauge.

Select disjoint orbit-index sets S,D and at most one fixed cycle f. S will supply exactly ONE of its cycles; D supplies BOTH. Reject if the selected double cycles and f are not mutually vertex-disjoint; reject if a singleton orbit does not have both of its cycles disjoint from that compulsory bank. Checking either representative against the invariant bank suffices.

For i,j in S define R_ij⊆F2 by declaring 0 allowed iff C_i^0 and C_j^0 are disjoint, 1 allowed iff C_i^0 and C_j^1 are disjoint. The simultaneous flip symmetry means allowed sign pairs are precisely x_i+x_j∈R_ij. If R is empty reject; if R is full impose no edge; if R is singleton put an edge with that XOR label. This is a signed graph of forced relations. Reject exactly when one cycle has nonzero XOR label sum (equivalently a union-find parity conflict). Otherwise each connected component, including isolated vertices, has one independent sign bit. Hence if s=|S|, d=|D|, e=0 or 1 records the fixed cycle, and c counts components of the forced graph, the exact number of physical packings of this orbit type is 2^c.

By the odd-cycle collection formula, the full Hamiltonian count H is the sum over accepted (S,D,f) of

    2^(s+2d+e+c).

The independence polynomial with separate variables for each odd length is equally exact: replace the factor 2^{s+2d+e} by the product of the corresponding marked length variables, retaining 2^c. Thus this compression is a genuinely equivalent enumeration for H, not a heuristic binary summary. It does not reconstruct blue fixed paths, as the archived order-five counterexample already shows.

At precision mod 2^r, only banks with s+2d+e+c<r matter. This is an adaptive read: all individual cycle names and pairwise compatibility remain available, but only orbit-bank sizes that can affect the requested bit are evaluated. The proof works with an arbitrary involutive conflict graph if the fixed-cycle bank is replaced by any independent fixed subset.

One can build the entire signed constraint graph from the **vertex-pair register**, not only from pairwise comparisons. For each cycle record which rho-pairs are empty, full, or single, and for singles the chosen side. A full pair conflicts with any other occupied pair, an occupied fixed center conflicts with another center, and two singles sharing a pair force opposite physical occupancy. When the same two orbit variables use several pairs, inconsistent required XORs create the empty relation immediately. This is precisely a signed incidence/hypergraph construction. Reversing an orbit's gauge flips its incident labels but cannot change consistency or component count.

## 2. Explicit next two binary digits

Notation inherited: q counts fixed odd cycles, i counts intersecting mirror pairs, j counts disjoint mirror pairs. Define:
- F_i = number of (fixed cycle, intersecting mirror orbit) choices disjoint in both physical signs.
- B = number of (fixed cycle, disjoint mirror orbit) choices disjoint in both signs.
- P = number of unordered distinct nonfixed orbit pairs with EXACTLY ONE allowed parity (forced relation).
- U = number of unordered distinct INTERSECTING mirror orbit pairs with BOTH allowed parities. The adjective applies to each orbit internally; their cross relations are all compatible.
- T = number of unordered triples of nonfixed orbits for which every relation is nonempty, the forced graph is connected, and its XOR labels are consistent.
- V = number of (fixed cycle, one of the P forced pairs) choices with the fixed cycle disjoint from the four individual cycles.

Then universally

    H ≡ 1+2q+4i+8(j+F_i+P)                         mod 16,
    H ≡ 1+2q+4i+8(j+F_i+P)+16(B+U+T+V)            mod 32.

At even order q,F_i,B,V vanish. Thus the fourth bit detects forced mirror relations; the fifth sees both internally intersecting orbits with full mutual compatibility and connected consistent three-orbit systems.

**Proof.** For r=5 the exponent<5 budget gives the following complete enumeration:

(s,d,e,c)=(0,0,0,0):1;
(0,0,1,0):2q;
(0,1,0,0):4j;
(1,0,0,1):4(i+j);
(0,1,1,0):8B;
(1,0,1,1):8(F_i+B);
(2,0,0,1):8P;
(0,2,0,0):16 double-double compatible banks;
(1,1,0,1):16 single-double compatible banks;
(2,0,0,2):16 full parity compatible banks;
(2,0,1,1):16V;
(3,0,0,1):16T.

In the three 16-weight pair-bank terms (double-double, single-double, full parity), fix a cross-compatible pair of orbits with both parities permitted. Write u,v∈{0,1} for their internal disjointness bits. Its total multiplicity is 1+u+v+uv=(1+u)(1+v), odd exactly when u=v=0. No forced-parity pair can supply a double. Thus those three counts reduce mod2 to U. Combining the 4 and 8 terms gives the displayed formula. Mod16 then follows by dropping the final bracket. Every discarded term is divisible by32, not assumed small in magnitude.

## 3. Physical witnesses

Use vertex order 0,...,n−1 and mandatory Hamilton spine 0→1→...→n−1. rho sends i to n−1−i. Enumerate lexicographically all free upper-triangle pairs (i,j) with j>=i+2 and (i,j) no later lexicographically than (n−1−j,n−1−i). For each free pair use one mask bit, starting at bit zero; bit1 means i→j, bit0 means j→i; propagate to its reflected pair. This is an exact metagraph tiling coordinate gauge.

- n=7 masks 2 and 7: H=61 and69. Both q=6,i=8,j=1,F_i=0. P=1 versus2. Hence even the *full one-orbit counts*, plus F_i, do not recover H mod16.
- n=8 masks 573 and705: H=217 and233. Both q=0,i=30,j=4,F_i=0,P=8,B=V=T=0. U=0 versus1. Thus the full mod16 register fails to recover mod32 even with matching forced-pair count, and one physical two-orbit relation supplies the missing bit.

The second witness is not a necessity theorem for the triple T term alone. A triple requires at least nine physical vertices; individual cycles can be longer than three at larger orders.

## 4. Replay and archive integrations

1,622 actual blue presentations tested against independent subset Hamilton-path DP: every mask for n=3..7 (2,4,16,64,512); deterministic samples n8=512, n9=n10=256 (duplicates permitted). Sampling masks generated sequentially via x→1664525x+1013904223 mod2^32 from x=123456 and reduced mod2^k, k=12,16,20 respectively. The literal odd cycles are enumerated by DFS with smallest vertex fixed first, then reflected by reverse(rho(word)) and rotated to least vertex. Compute P,U by the two support-disjointness tests, T by all triples with nonempty parities and at least two forced edges (if three edges, their XOR must be zero); for n<=10 only triangle orbits can contribute T. Independently H by dp[M,j]=sum_{i∈M−j:i→j}dp[M−j,i], singleton base1. All mod32 formulas pass. The all-order proof above does not depend on these controls.

Three archive splices:
- S124 two-path-cover weighted circulation: the center insertion observer can be upgraded mod16/mod32 by subtracting the respective charge banks with all cycles avoiding the center. This distinguishes a marked incidence change from scalar equality.
- S130 integral even/odd cycle-lattice splitting: independent sign components produce an exact dyadic weight, rather than treating a rational invariant/anti-invariant split as an integral splitting.
- S128 Möbius Ferrers conductor: higher precision requires named grades; here the next two grades have explicit physical obstructions if one keeps only the coarser observer. The mechanisms differ: Smith divisibility versus packing multiplicity.

Peer [S176 two global heads decode triangle tape](https://github.com/eliottcassidy2000/each-problem/commit/ded9c388784d2f34931fb9b6503f90c0aeb0dfee) retains physical marked high-bit information. Here a parity-labelled orbit graph rather than an added head retains the necessary mirror constraints, with precisely identified finite precision. Also peer Opus S89's componentwise skew-parity path-forest expansion exhibits a parallel exact per-component acceptance condition, on a different carrier.

Scope: exact H and finite dyadic precision from the full orbit-conflict register. No general Chan–Pak coverage, blue fibre classifier, or absolute shtuka claim.
