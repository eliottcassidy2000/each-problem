# Hamilton hyperplane sections of the Segre cube: exact coordinate-stratum multiplicity

Transfer 599/5413, reconciled index 335, [Opus S71n](https://github.com/eliottcassidy2000/math/commit/52de3481853823abd0c4da011319d4e7244d4679). The archive computed a nonzero 2x2x2 hyperdeterminant and speculated about all dimensions. There is an exact all-order degeneration, with a sharper support-rank explanation.

## 1. The Walsh form and its extension complex

Let m=binom(n,2), edge signs x_e=±1, and H(x) the unique multilinear interpolation of Hamilton path count. Expand each permutation's directed path indicator as 2^(-(n-1)) times the product of its signed factors (1±x_e). A support F survives the sum iff it is a vertex-disjoint union of positive even-length undirected paths (allow the empty set). Indeed if F is not a linear forest it cannot sit inside a permutation path. Contract each path component of a linear forest; its two possible traversal directions cancel iff its length is odd. With e edges, b nontrivial components, all even, the coefficient is ±2^b (n-e)! / 2^(n-1). All nonzero terms have different monomials; no further cancellation. This is the standard signed path expansion, not a claim that Walsh basis equals the original 0/1 Segre monomials. The latter are products of (1±x_e)/2, and the change is an invertible local 2x2 transform over characteristic zero.

Call a subset J extendible if some surviving F contains it. **Exact criterion:** J is a linear forest, including isolated vertices of the ambient n-set, and at least one of its path components has odd vertex cardinality. For odd n the latter holds automatically. Necessity: each component of an even-edge forest has odd cardinality (including isolates); any extending path is a union of old components. If every old component is even-cardinality, no such partition is possible. For sufficiency when n is odd, concatenate all old paths in any order using arbitrary edges in the complete graph, obtaining a spanning even path. When n is even, reserve one odd-cardinality old component and concatenate all remaining components into one path, also on odd cardinality; both lengths are even. This is a purely undirected support statement; it does not assert realization of all directed paths in an individual tournament.

## 2. Exact vanishing along coordinate strata

The multilinear form on (P^1)^m is
L((s_e,t_e))=sum_F c_F prod_(e in F)t_e prod_(e not in F)s_e.
Fix S of edges whose coordinate lies at infinity (s_e=0, t_e !=0), all others in the affine chart s_e!=0. The **generic normal order of vanishing** along that coordinate stratum is
    delta(S) = |S| - max_(F surviving) |F intersection S|.
In local coordinates z_e=s_e/t_e on S, the term's normal monomial is exactly prod_(e in S-F) z_e. For any mask of missing edges, its coefficient as a polynomial in the remaining affine coordinates has distinct monomials with nonzero coefficients, so none of the minimal-order terms vanishes identically. This proves the order. Equivalently maximize |J| over extendible forests J⊆S by Theorem 1.

In more combinatorial terms, let l(S) be the largest cardinality of a linear forest in S (a spanning path-cover can include isolated vertices). For odd n, max= l(S). For even n, max=l(S) unless *every* largest forest has only even-cardinality components; then max=l(S)-1. Removing the first edge of any odd-length path makes an isolated vertex and an odd-cardinality path, so the one-edge loss always suffices. Thus the stratum's order is controlled by an exact path-cover optimization with one parity bit.

The whole stratum is contained in the singular locus of the H hyperplane section iff delta(S)>=2. If >=2 both L and all its first local derivatives vanish identically, and if 0 or 1 the lowest coefficient is nonzero on a dense open subset. This does not classify nongeneric singular points on strata of order 0 or 1.

At the all-infinite point S=K_n, the exact multiplicity is
    m-2 floor((n-1)/2).
For n>=4 this is at least 2, so the hyperdeterminant **vanishes at every n>=4**. This is coordinate-invariant under the local invertible Walsh change. For the 3-site evaluation tensor the two cyclic entries are 3, the others 1; by coordinate sign permutations the 3 entries can be placed at opposite corners. Cayley's quartic gives d1=84, d2=30, d3=6 in the standard d1-2d2+4d3 formula, so 84-60+24=48, nonzero. Thus the archive's 3-site result is exceptional and does not extrapolate. This is a singular *hyperplane section* of the Segre variety (the Segre variety itself is smooth).

### The first singular coordinate strata

For n>=5, no stratum with <=3 infinite coordinates is identically singular; the first ones are exactly the 4-edge stars, number n binom(n-1,4). Each such star loses at least 2 edges to any linear forest, and retains a 2-edge path. For the converse a 4-edge set with a 3-edge linear forest is nonsingular whenever that forest is extendible. At n>=5 the only 3-edge nonextendible linear forest is a perfect matching on n=6; if this occurs, the fourth edge joins two matched edges, so choose the fourth, one incident matching edge and the third disjoint matching edge, forming an extendible wedge+edge. If there is no 3-edge linear forest, every triple is a triangle or a 3-star. If a triangle exists, two of its edges plus the fourth can be chosen to avoid both a star and a cycle (the fourth is not a triangle edge). Otherwise every triple is a star; any pair shares a center and adding either remaining edge forces that same center, giving a 4-star. For <=3 edges the only needed extension is of a 2-edge subset; every pair is a linear forest and has an odd-cardinality component for n>=5. At n=4 all fifteen 4-edge masks have order >=2 because the maximum surviving support size is two; all 3-edge masks contain a 2-edge wedge. This is a literal 3->4 critical rank change, independent of the numerical triangle count.

## 3. Two source corrections in the integer chart

In the Boolean orientation monomial basis, H_T(z)=sum paths prod z_e prod(1-z_f) in the transitive zero mask convention. The power-of-two coefficient hypothesis first fails at n=6: mask146 (edges 02,05,14) has coefficient -6. Exact expansion gives 24 coefficients of magnitude6 and 2 of magnitude10 at n=6; none fails through5. At n=7 there are238 non-power-of-two coefficients (including magnitude34 and52). By setting every new edge to zero (new higher-numbered labels dominate the old block in descending order), restricting to the old six variables preserves H, so a -6 coefficient persists in every n>=6. Walsh rational coefficients and Boolean integer coefficients need not agree.

For the n=4 gradient identity, H=1+2C3. If i->j and d denotes outdegree, reversing it changes C3 by d_i-d_j-1, from C3=binom(n,3)-sum binom(d_i,2). Sum the squared C3 changes:
    sum_arcs(d_i-d_j-1)^2 = (n-4)sum d_i^2 - m^2 + 2(n-1)m + m.
Use sum d_i=m and sum_(i->j)(d_i-d_j)=2sum d_i²-(n-1)m. At n=4 this is exactly 6, so sum (Delta H)^2=24. This is an algebraic proof of the archive's constant; not a general H gradient identity for n>=5.

## 4. Exact replay and cross-links

Generate the surviving supports by enumerating permutations and choosing binary subwords in which every run of selected edges has even length. Mark every subset of each survivor and compare the extension criterion with reachability through n=7. Enumerated 87555 candidate masks (size <=max(4,n-1), all larger candidates necessarily nonextendible and not needed for the minimum). The first identically singular masks:
- n=3: checks=8, minimum-size singular counts={}; expected four-stars=0.
- n=4: checks=57, minimum-size singular counts={"4":15}; expected four-stars=0.
- n=5: checks=386, minimum-size singular counts={"4":5}; expected four-stars=5.
- n=6: checks=4944, minimum-size singular counts={"4":30}; expected four-stars=30.
- n=7: checks=82160, minimum-size singular counts={"4":105}; expected four-stars=105.
Separately expanded each path product in 0/1 coordinates, counted coefficients by exact integer addition across permutations; output: [{"n":3,"nonPowerOfTwo":0,"first":null},{"n":4,"nonPowerOfTwo":0,"first":null},{"n":5,"nonPowerOfTwo":0,"first":null},{"n":6,"nonPowerOfTwo":26,"first":{"i":146,"c":-6}},{"n":7,"nonPowerOfTwo":238,"first":{"i":274,"c":-6}}]. The mask146 coefficient is a direct inclusion-exclusion of just eight tournament counts as well.

Three archive lenses:
- [Signed Boolean gates and linear-forest support](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/session164_emergent_20261103/boolean_gates/NOTE.md) gives the integer-chart forest restriction; the new parity condition concerns extension to a nonzero Walsh support.
- [Switching derivatives](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/01-canon/theorems/THM-5313-switching-derivatives-of-hamiltonian-paths-and-cycles.md) retains the two-adic content of the coefficients without claiming their odd parts are units.
- [Trefoil in score/circulation space](https://github.com/eliottcassidy2000/math/blob/8abe0b9bffefcb879865fd10f9788391c922e680/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-TREFOIL-IN-SCORE-AND-CIRCULATION-SPACE.md) distinguishes an actual section singularity from a score discriminant. The stratum order above is a section normal order, not an eigenvalue degeneracy.
- Supporting search across each-problem, abstract-structures, numerology and translations found these related signed-support treatments, not the coordinate infinity singularity classification.
- Peer [order-eight triple-observer witness](https://github.com/eliottcassidy2000/each-problem/commit/5a519c3322db794c0dae32c6e8da9184348cc37b) completes transfer597's question. Independent direct DFS of the two supplied row-mask boards confirms F vectors [0,2,24,145,219,100,10,1] and [0,0,21,141,220,101,12,0], H=501,495 and directed cycles 7,5,6,4,1,2,0,3 and 7,5,6,3,1,2,0,4 respectively. Thus 8 is the first actual order of the triple observer collision, not merely the first allowed degree.

Open: the singular locus beyond these coordinate strata, and the tropical fan of leading terms after changing the relative normal rates. No general reconstruction, Hamilton spectrum or other conjecture is proved.
