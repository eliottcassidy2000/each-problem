# S23 — Graph Lefschetz number differs from the fixed-class trace

Transfer 320/5399, named index 2602, [mac-mini S23](https://github.com/eliottcassidy2000/math/commit/23f528d6de3e3ff0308597fda0eb7a8090063eab). The archival HYP-3561 analogizes counting, measure and Euler obstruction; the actual graph index requires a second register. We obtain its exact all-order parity law and an elementary counterexample to modulus-only topology of the runner safe set.

## 1. Carriers and the three orbit counts

Take the labelled arc-flip cube graph (vertices are all tournaments, edges one flip). Subdivide each edge at its midpoint. Quotient this subdivided graph by relabeling S_n, retaining orbit multiplicities; this is a finite graph with two vertex types (tournaments and partial tournaments missing one unordered pair). Its edges are orbits of half-edges, or equivalently a tournament with a marked unordered pair. The converse involution R commutes with relabeling, acts cellularly and preserves vertex types, so it cannot invert any half-edge.

Let A count R-fixed tournament classes, M count fixed midpoint classes, F count fixed half-edge classes. Then the genuine graph Lefschetz number is L=A+M−F. Equivalently it is the Euler characteristic of the fixed subgraph: on an interval whose endpoints and types stay fixed, the cellular action fixes the whole interval. This differs from the archival trace A=SC(n) on the discrete class set. Since the quotient graph is connected, L=1−tr(R|H_1 over Q). No directed-path homology or simple merged graph is being substituted.

Put n=2s+ε, ε∈{0,1}. Run over all odd-part partitions p=(m_1,...,m_q) of s, including empty if s=0; let t count its parts equal to 1. Write
\[
 c(p)=s+2\sum_{i<j}\gcd(m_i,m_j)+\varepsilon q,\qquad
 z(p)=\prod_{h\ odd}(2h)^{a_h}a_h!,
\]
where a_h counts parts h. Set B=Σ_p t 2^{c(p)}/z(p). Then exactly
\[
 A=\sum_p 2^{c(p)}/z(p),\quad F=B,\quad
 M=\begin{cases}B&n\text{ even},\\B/2&n\text{ odd}.\end{cases}
\]
In particular
\[
 L=\begin{cases}SC(n)&n\text{ even},\\SC(n)-B/2&n\text{ odd}.\end{cases}
\]

Proof. Twisted Burnside: for any finite G-set on which R commutes, the fixed orbit count is |G|^-1 Σ_σ |Fix(Rσ)|, by tracing the averaging projector times R. For a permutation σ, an orbit of unordered arc labels of length l and orientation transport sign s_c permits Rσ-fixed bits iff s_c(−1)^l=+1; call this orbit good. All others are bad. Vertex cycles of σ of odd length≥3 create bad internal orbits of that odd length. An even cycle of length 2h has antipodal internal orbit length h with orientation sign −1; it is good iff h is odd. All other internal orbits have length 2h and sign +. Cross orbits between distinct cycles have length lcm of their lengths and transport sign +. Consequently all orbits good iff σ has at most one fixed point and all remaining cycles have length 2h, h odd. These types correspond precisely to odd-part partitions p. Their number of unordered edge orbits is c(p): h internal orbits on a 2h-cycle, 2gcd(h,j) cross orbits for each pair, and one cross orbit per cycle if there is a fixed point. Their class fraction is 1/z(p). A full fixed bit assignment has 2^c possibilities, and a marked unordered pair must be a singleton orbit, exactly one of the t two-cycles. This gives A and F.

For midpoint fixed points the missing pair is a singleton orbit, with no bit constraint. Thus one can remove a good singleton when all orbits good (contribution t 2^(c−1)), or the unique bad singleton, provided there are no other bad orbits. The latter types have exactly two fixed points and other cycles 2h with h odd. This follows from the same obstruction checks: an odd nontrivial cycle or a length divisible by 4 gives a bad orbit of length≥2, and three fixed points give at least three bad singleton pairs. The latter family exists only for even n. Splitting one 2-cycle from an all-good even type into two fixed points leaves c unchanged, including the cross orbit counts, while dividing its centralizer order z by t. Its contribution is t 2^(c−1)/z, exactly the remaining half of B. This proves the formulas without replacing fixed edges by vertex trace.

## 2. All odd orders: the index turns negative at seven

For odd n=2s+1, the exact result is L>0 at n=1,3; L=0 at n=5; L<0 at every odd n≥7. Indeed for the all-unit partition p0, c0=s²+s, z0=2^s s!, t=s. Let r=s−q≥2 for every other partition. Since 2 gcd(a,b)≤a+b, c(p)≤qs+q; deficit c0−c≥r(s+1). Also s−t≤3r/2 by m≤3(m−1)/2 for odd m≥3. Thus z0/z≤(2s)^(3r/2). The number of partition types at fixed r is at most 2^r, by forgetting the unit parts and composing the positive excesses. The total relative mass of other types is bounded by Σ_{r≥2}x^r, x=2(2s)^(3/2)2^(-s) (dropping the additional r in the exponent). For s≥8, x≤1/2 and decreases, so nonleading mass at most half the dominant mass. Therefore B/A≥s/(1+1/2)>2, giving L<0. For s=3..7 the displayed exact sums give L=−40,−2720,−419424,−190894464,−279242908800 respectively. At s=0,1,2 calculate directly. The same estimate gives B/A=s+O(s^4 2^-2s), hence L/A=1−(n−1)/4+O(s^4 2^-2s) on odd orders. At n=5 an actual zero graph index coexists with eight self-converse vertices; nonvanishing is sufficient, not necessary, for fixed points.

Direct independent orbit enumeration of the subdivided cube for n=2..5 (including all partial boards and marked edges) gives (A,M,F,L):
(1,1,1,1), (2,1,2,1), (2,4,4,2), (8,8,16,0).
Type formula gives at n=6,7,8,9,10,11 respectively L=12,−40,176,−2720,8784,−419424 and checked integral counts through n=35.

## 3. LRC comparison: a true but set-dependent index

For a finite distinct positive speed set V and h>0, the closed safe set L_h={t∈R/Z: min_v ||vt||≥h} is a finite union of closed intervals and points, disjoint from t=0. Its ordinary Euler characteristic equals its number of nonempty connected components, so positivity is equivalent to nonemptiness even at zero Lebesgue measure. This is an exact Euler certificate once the physical set is determined, not an independent congruence-only obstruction.

In fact let V_k={1,2+6k}, h=1/3, k≥0. All V_k have identical speed residues mod 6, are primitive, and have identical cardinality. Put b=2+6k. In the required interval [1/3,2/3], intersections with b-safe intervals [ (j+1/3)/b,(j+2/3)/b] occur exactly for ceil((b−2)/3)≤j≤floor((2b−1)/3), giving χ(L_h)=2k+2. Exactly two components are isolated endpoints, with the other 2k intervals of length 1/(3b), so Lebesgue measure is 2k/(3b). Therefore the topology varies without bound at a fixed modulus, while the isolated-point register stays constant. At k=0 the floor vanishes but χ=2. An ordinary nerve of the *whole danger sets by speed* is always a full simplex since every danger set contains 0; it cannot compute this Euler characteristic without component/refinement marks.

More generally the zeros of the clearance function partition the circle into rational gaps. On each gap, choose consecutive zeros a_v,b_v of each speed enclosing the gap. Its safe portion is exactly [max_v(a_v+h/v),min_w(b_w−h/w)] when nonempty. The unique gap peak is min_{v,w}(b_w−a_v)/(1/v+1/w). Hence no positive-threshold component splits as h increases; isolated point counts occur at gap peaks themselves. This is a finite physical certificate, not proof of a uniform lonely time.

## 4. Archive and peer links

- [THM-587 antipodal signed cycle index](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-587-per-level-signed-cycle-index-antipodal-euler-number.md): the discrete SC trace now differs from the physical graph index by a marked incidence register.
- [Level-five modular Euler character](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/level-five-modular-euler-character-tournament-converse.md): the Bass–Serre graph has a legitimate edge correction; the new graph index actually vanishes at five.
- [First obstruction cocycle generation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-first-obstruction-cocycle-generation-codex-s259.md): equal residues do not retain the physical Euler payload, witnessed by the explicit two-speed sequence.
- Peer [single-flip isomorphism shell](https://github.com/eliottcassidy2000/each-problem/commit/ab4ee0120b553d462929045b4faadad78770b02e): distinguishing neutral flip witnesses from ordinary fixed-class count is a related physical mark; our result retains half-edge orbits, not only vertex classes.

Neither index gives an unconditional uniform Lonely Runner or Chan–Pak theorem. The new topological question is the homotopy type of the fixed *graph*, particularly the odd-order fixed subgraph with negative Euler characteristic.
