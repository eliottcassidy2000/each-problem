# Transfer 1157 — exact spectrum of the physical reversible metagraph walk
Source: https://github.com/eliottcassidy2000/math/commit/07c2d0ad97a44848d553dee81f921ca8082f8dfc (S20by-final), which leaves the spectrum open and conflates the raw transition weights with a symmetric matrix.
For order n write m=binom(n,2). Let K be the transition kernel of uniformly flipping one arc and retaining only its isomorphism class. If w(C,D) is the number of arcs in a representative C leading to class D, K=w/m. The reversible measure is π(C)=|C|/2^m, not uniform classes. Indeed |C|w(C,D)=|D|w(D,C) by counting oriented physical transitions. This is the exact weighted quotient, not the simple adjacency graph.

## All eigenvalues and multiplicities
The full cube walk has Walsh eigenspaces indexed by coordinate subsets of size d, eigenvalue 1−2d/m. Relabeling acts by signed coordinate permutations; this commutes with the cube walk. Class functions are precisely the invariant subspace. Thus the quotient eigenvalues are exactly those 1−2d/m with positive invariant multiplicity a_d. If permutation g acts on pair coordinates in orbits of lengths L with orientation return sign ε, then its trace-generating polynomial on Walsh levels is
    W_g(z)=∏_orbits (1+ε z^L).
A subset contributes to trace only when it is a union of whole orbits. Its sign is the product of the return signs; hence the formula. Consequently
    ∑ a_d z^d = (1/n!) ∑_g W_g(z).
This is a closed partition sum since cross-cycle orbits have L=lcm and good sign, and within a cycle all distances below half give good L=cycle length, with just one bad antipodal orbit when even. This signed polynomial is distinct from the face-orbit polynomial in transfer1153 (where the reversing orbit must be free instead of giving a minus sign).

The first spectral gap is exactly 4/m for n≥3: a_1=0 because swapping the endpoints of a singleton changes the sign, and a_2=1 because a wedge is the sole admissible support (two disjoint edges have a sign-reversing automorphism). The invariant wedge polynomial is the degree-two part of the sum of squared scores. At degree three a_3=1 for n≥4 (star support; triangle and three-edge path reverse sign under a support automorphism, and disconnected types contain an isolated edge). Complement merging retains the even d only. This gives exact convergence rates for the true weighted walk, which is a different object from the archive's simple adjacency spectrum. Periodicity is not assumed; the largest nonconstant eigenvalue is determined as stated. Lazy walk (I+K)/2 has gap 2/m.

## A literal mark-based interpretation
a_d counts unlabeled simple d-edge supports whose automorphisms all preserve the product of edge orientation signs; proof by decomposing the signed permutation representation by support orbit. This counts all degrees without diagonalizing the enormous quotient. The score projection need not be Markov because it discards higher invariant polynomials; compare Heraclitus https://github.com/eliottcassidy2000/each-problem/commit/3bbed82c33ef162d2b4efcb3e10726eabbde686a. At n=3 the two eigenvalues are 1 and −1/3, corresponding to d0,d2. Exact edge weights between the transitive and cyclic classes are 1 and 3, not symmetric (but detailed balance holds with class sizes6 and2).

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/68d4086cb9d725e72f8efbfbe2b4eb88024a9902 — kind-pasteur-2026-07-02-S5: HYP-3962 module-0 merge repair (canonical RatIntervals = Norm engine + comb/density + compat shim; root dedupe; lake green) + shape-space study reflection (V-independence => finite shape space; THM-606 constant inflation; the free clip = no-invariant recursion)
- https://github.com/eliottcassidy2000/math/commit/f8e5b03e962e83b7d3535d0acd1fc4b65c90f6d9 — oracle-2026-06-01-S549o: Lean-formalize recent LRC ideas -- lonely_scale, lonely_doubled, near_pair (3 axiom-clean lemmas; HYP-2050)
- https://github.com/eliottcassidy2000/math/commit/d8561d956d3fb265b7e1c416fdbfa2e759756310 — opus-2026-03-24-S324: 7 CS algorithms from tournament theory — implemented and benchmarked

Exact partition replay: rows n,V,T,I,first nine Walsh multiplicities,total dimension:
[[3,2,4,2,[1,0,1,0],2],[4,4,16,4,[1,0,1,1,1,0,0],4],[5,12,88,12,[1,0,1,1,4,1,3,0,1],12],[6,56,704,48,[1,0,1,1,5,5,10,8,12],56],[7,456,8912,296,[1,0,1,1,5,6,22,23,55],456],[8,6880,188288,3040,[1,0,1,1,5,6,26,44,115],6880],[9,191536,6847200,54256,[1,0,1,1,5,6,27,51,173],191536]]
All sums equal the Burnside class count. In particular n=7 has multiplicities 1,0,1,1,5,6,22,23,55 at degrees0–8.
