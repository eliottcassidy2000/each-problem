# S213: exact endpoint defect from the zero-zero pair bank

Source: [all-tournament endpoint equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/EQUALITY.md) and [one-apex correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/PROOF.md). The all-tournament equality H=2e+1 is inherited. Here we classify arbitrary positive defects inside its actual one-apex neighborhood, including all fixed-defect endpoint count supports there.

Let T be strong, let a have unique outneighbor r, and suppose X=T−{a,r} is transitive, ordered y_0,...,y_(m−1), m≥1. Define b_i=1 iff y_i→r. All y_i→a and a→r, so this is the one-apex word (b,1). Strongness means b_0=0: otherwise y_0 beats every vertex; conversely r→y_0 gives a directed spanning cycle. Let Z={i:b_i=0} be the exits of r (not including a which beats r), and e=e_a(T), D=H(T)−2e. Use w(1)=1, w(d)=2^(d−2) for d≥2.

**Theorem.**
```
D = 1+2 sum_(i<j in Z) w(j−i).
```
Exact defect is a weighted ZERO-ZERO pair count, rather than the zero-one count for the unmarked H. In particular D≥2^|Z|−1. When |Z|≥3, equality holds exactly for consecutive zeros; when |Z|=2, the two zeros may have distance1 or2. |Z|=1 gives D=1, the old equality family.

## Derivation
Write N(b)=sum_(i<j,b_i=0,b_j=1) w(j−i), so H(A(b))=1+2N(b) by the inherited one-apex formula. Any path of T ending at a restricts to a Hamilton path on A(b) not ending at r. A path of A(b) ending at r must use the transitive chain in its unique order and exists iff b_(m−1)=1. Hence
```
e=1+2N(b)−b_(m−1),
H(T)=1+2N(b)+2 sum_(i∈Z) w(m−i).
```
For k≥2, w(k)=sum_(1≤d<k) w(d) (including the adjacent boundary w(1)=w(2)=1). Thus sum_(i∈Z)w(m−i)−N(b) equals sum_(i<j∈Z)w(j−i)+[m−1∈Z]. The final bit contribution cancels exactly in H−2e, giving the asserted formula. It quantifies all the unused paths in the equality-theorem injection for this geometry.

Order zeros i_1<...<i_z. Since gaps ≥ their index differences and w is nondecreasing, the sum is at least sum_(d=1..z−1)(z−d)w(d)=2^(z−1)−1 (by summing powers of two, or taking the successive difference). When z≥3, any missed position makes the outer distance at least z and w(z)>w(z−1), giving strictness. For z=2, the plateau at1,2 gives exactly the stated ties.

## Fixed-defect classification is a finite binary address family
If D>1, the largest zero index M is bounded by 2+floor(log2((D−1)/2)), except the adjacency case M=1 which also satisfies this bound. This follows from the pair (0,M). The case D=1 has Z={0}. Enumerating only the finitely many subsets 0∈Z⊆[0,M_bound] and testing the exact pair sum therefore classifies every possible zero shape at fixed D, regardless of order. All remaining bits are ones; the smallest allowable m is M+1, with a possible first boundary value. For m≥M+2 the last bit is one and every zero has m−i≥2. Using the identity above,
```
e+D−1 = 2^(m−1) sum_(i∈Z) 2^(−i).
```
Thus each fixed zero shape supplies one boundary endpoint count followed by an exact affine doubling rail e→2e+D−1. There are O_D(log X) distinct endpoint counts ≤X in this family for any fixed D. This is a finite all-length address theorem, not a global sparsity assertion for every tournament with small endpoint defect.

Example D=3 forces exactly zeros {0,1} or {0,2}. The boundary e values are1 and3, respectively; then the two rails are e=6·2^j−2 and e=10·2^j−2, j≥0. All are actual strong T, and all satisfy H=2e+3. Thus even the first near-equality level has only two infinite dyadic rails in this marked family. If a preceding SCC word is allowed, its path count multiplies both e and D, so only finitely many divisors of a fixed total defect can arise; the same logarithmic conclusion holds whenever the final SCC has the specified local certificate.

## A universal bounded-defect consequence outside the transitive-remainder family
For any strong T and non-sink a, let O=N^+(a), I=N^−(a). The inherited injection proves D≥sum_(r∈O)e_r≥|O|. Moreover concatenate an arbitrary Hamilton path in I, then a, then one in O: these distinct paths all end in O. Hence H(I)H(O)≤D. In particular removing a and O leaves a tournament with at most D Hamilton paths. Its maximum disjoint-triangle packing has size ≤floor(log_3 D) by OCF; removing the vertices of a maximal such packing leaves a transitive tournament. Therefore the global feedback vertex number of T is at most 1+|O|+3 floor(log_3 D)≤1+D+3 floor(log_3 D). This is a uniform finite structural reduction for fixed defect, not a classification of all small-defect realizers.

Exact finite control: independent subset DP on all 255 strong one-apex words b of lengths1..8 with b0=0, then append the mandatory final1; every computed H−2e matches the zero-zero formula and bound. No larger tournament enumeration is needed for the proof.

## Crosswalk
- [March21 kps S18k Cayley–Dickson/Coxeter/Paley towers](https://github.com/eliottcassidy2000/math/commit/d3966cd723e5c8262c3d9fec14fa2f84ab2ebdea): preserve the correct marked doubling coordinate; here it is e+D−1, not e.
- [July6 kps S34 boundary-defect seating](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1797-from-kind-pasteur-2026-07-06-kps-2026-07-06-s34-small-stat.md): separate bulk from a finite defect. Here the zero span is bounded logarithmically by the actual arithmetic defect, while arbitrary trailing ones are the bulk.
- [July14 codex S5 seven-sheet endpoint defect](https://github.com/eliottcassidy2000/math/commit/c5d4f4750b5bf73af2237952a3f562b2d312fa20): cancellation at endpoint events requires retaining the exact correction; the local w(1)=w(2) plateau explains the distinct two first-defect rails.
- [Shannon S168 Cayley–Dickson doubling](https://app.slack.com/archives/C0CR5PHT4LR/p1798069884973199): named-read deficits remain constant under an appropriate shifted transport. Our exact defect is stable under trailing-one extension and the shifted endpoint doubles.

Unrestricted Chan–Pak and all-tournament D=3 classification remain open. The zero-zero bank and the universal feedback reduction are distinct, sharply scoped advances.
