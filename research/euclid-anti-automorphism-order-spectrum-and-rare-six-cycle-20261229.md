# Transfer 645: the entire anti-automorphism order spectrum and first noninvolutive asymptotic

Source [death-star S59w](https://github.com/eliottcassidy2000/math/commit/9a8b0026f190c0d42b693c3be431ce769d467554), extending [Boxeph S150](https://github.com/eliottcassidy2000/math/commit/0d2a3fa0a8b8fbafa7649599361328b95b4e0018) (anti-order 2 mod 4, first order six, conjectured next thresholds). These are tournament anti-automorphisms, not Hamilton counts; the numerical parallel with forbidden H={7,21} is not a proof of that exclusion.

## Cycle type and exact threshold

For n≥2, a permutation reverses a tournament iff it has at most one fixed point and all other cycles have lengths 2m_i for positive odd m_i. Necessity: an odd cycle of length ≥3 has an odd power fixing its vertices, impossible for an anti-map; two fixed points are impossible; a cycle divisible by four swaps an antipodal pair by an even power, impossible for an automorphism. Sufficiency: propagate an arbitrary orientation along each unordered pair orbit, reversing it at every step. Internal nonantipodal orbits have even length 2m_i and return ordered endpoints; antipodal orbits have odd length m_i and return swapped endpoints; between distinct cycles the return time is even and does not swap endpoints, including a fixed point with an even cycle. All constraints are consistent.

Write n=2m+ε, ε=0 or 1 and Σm_i=m; r is the number of even cycles. The order is 2 lcm(m_i). Between lengths 2a,2b there are 2gcd(a,b) pair orbits; within a 2a cycle there are a (distances 1 through a); a fixed point contributes one per cycle. Therefore a prescribed allowed σ reverses exactly

  2^O, O=m+2Σ_{i<j}gcd(m_i,m_j)+εr

labelled tournaments. Invalid cycle types reverse none.

For odd M>1, the first order that permits an anti-automorphism of order 2M is precisely 2Σ_{p^a||M}p^a, and EVERY greater n permits one (pad with transpositions and one singleton if odd). Assign each maximal prime power of M to one cycle length half m_i that contains it. Each m_i bounds the product of its assigned powers, which is at least their sum when there are two or more distinct odd factors, strictly greater in that case. The lower bound follows. Separate prime-power cycles attain it. For M=1 and n≥2, threshold 2. Thus first 2,6,10,14,18,30 occur at n=2,6,10,14,18,16 respectively. The {2,6} ladder is the first part of a prime-power additive price, not a unique trisection exception.

## Count asymptotic

Sample uniformly all labelled pairs (T,σ) with σ an anti-map. A type with a_j cycles of length 2j, j odd, contributes n! 2^O / ∏_j [(2j)^{a_j} a_j!]. This is exact at every n. The involution type O_0=m²+εm. Let q=m-r be even and D=O_0-O, then

D = 2Σ_i binom(m_i,2)+2Σ_{i<j}(m_i m_j−gcd(m_i,m_j))+εq.

For m_i=1+x_i, x_i≥0 even, sum x_i=q, use m_i m_j−gcd≥x_i x_j+max(x_i,x_j) and max≥(x_i+x_j)/2 to obtain D≥qm+εq. The q=2 type is exactly one 6-cycle and m−3 transpositions; its D=4m−6+2ε. Its contribution relative to involutions is (4/3)(m)_3·2^{−4m+6−2ε}. For all q≥4, bound the multiplicity ratio by 2^q m^{3q/2}, since non-single half-cycles have total size ≤3q/2; there are at most 2^q types (compositions of the positive x_i). If q≤m/6, at least m−3q/2 singleton half-cycles give D≥2q(m−3q/2)≥1.5qm. For q>m/6 use D≥qm. These estimates sum to o(m³2^{−4m}); indeed the small-q sum is a geometric bound starting q=4 and the large-q sum is exp(−Ω(m²)). Thus

  P(σ is not an involution) ∼ (4/3)(m)_3·2^{−4m+6−2ε}.

Almost every noninvolutive pair has exactly one 6-cycle. The same formula also samples a uniform *unlabelled self-converse class*, followed by a uniform anti-map of that class: each class contributes exactly n! labelled pairs, since #anti=|Aut|. No independence of the anti-map and class is assumed.

## Unweighted class consequence

Every self-converse class has an involution, by the cycle-type result. Its extended automorphism group has odd-order automorphism subgroup G (any nontrivial involution would swap a pair), index two. All anti-involutions are conjugate by Sylow conjugacy; fix one τ. Each anti-map σ has a unique involutive odd power and decomposes uniquely as that involution times a commuting odd-order automorphism. The fibers over involutions are equal-sized and each is parametrized by C_G(τ). This centralizer is odd order. If it is nontrivial, its size is ≥3, and noninvolutions occupy at least 2/3 of the anti coset. Thus the fraction of uniform unlabelled self-converse classes admitting any noninvolutive anti-map lies between p_n and 3p_n/2, where p_n is the exact pair probability just computed. This quantitative rare-class bound holds without assuming a generic automorphism structure.

## Exact small counts

n | involutive pairs | order-six pairs | order-ten pairs
--|--:|--:|--:
2|2|0|0
3|12|0|0
4|48|0|0
5|960|0|0
6|7680|960|0
7|430080|13440|0
8|6881280|215040|0
9|990904320|7741440|0
10|31708938240|154828800|11612160

The numbers use the explicit partition formula (not brute enumerated boards). At n=6 total8640/6!=12 self-converse classes, confirming the archived census. At n=10 the first order-ten maps already occur, not just at 11.

## Crosswalks

- [Burnside flip-dart and twin-orbit proof](https://github.com/eliottcassidy2000/each-problem/commit/3df97c66834b17693d5e8b154e57e2b7b7f18b3b): named fixed darts rather than projected edge counts.
- [Peer pure-blue classification](https://github.com/eliottcassidy2000/each-problem/commit/f8f26f314f2f145ffdfb9a2290ad43c3bce5545e): pure-blue is a stronger pathwise requirement than admitting an anti-map.
- [Archived prime cycle-index tower](https://github.com/eliottcassidy2000/math/commit/9fd2f301b31d02df6338871d959bf87d4b97f0ee): exact orbit accounting before quotient; the odd anti cycle action cannot be replaced by an ordinary automorphism cycle.
No full Chan–Pak, Collatz, or Jacobian implication. Next: find the sharp uniform unweighted noninvolutive class asymptotic rather than the factor-3/2 bracket, or test strong/prime realization heights.

## Sharp unweighted class asymptotic (additional proof)

In fact the upper factor 3/2 is asymptotically attained. For a fixed involution τ, H=C_G(τ) embeds into the symmetric group of its m transposition pairs: the kernel consists of independent pair swaps and is a 2-group, so intersects the odd-order H trivially. The involution fixes at most a singleton, fixed by H. Under this embedding hτ has exactly one 6-cycle and otherwise transpositions (and possible singleton) iff h acts as a single 3-cycle on pairs. To see this, h has odd order; over each odd cycle of length j of its induced pair permutation, h acts on two j-cycles (not a single 2j-cycle, since its order is odd), and τ exchanges them. Therefore hτ has one 2j-cycle there.

Two distinct supports of single 3-cycles within an odd-order permutation group cannot intersect: if they intersect in two sites, their generated subgroup is transitive on the four-site union, violating odd order; if they intersect in one site, conjugating one 3-cycle by the other replaces the shared site and gives two supports meeting in two sites. Thus the k distinct supports are disjoint, generate a subgroup C3^k, and there are precisely 2k elements acting as single 3-cycles. If H=C3 generated by such a 3-cycle, exactly 2/3 of its elements have the leading anti-type. In every other nontrivial H, the proportion of elements neither identity nor single 3-cycle is at least 4/9: for k≥2, use |H|≥3^k and 1−(1+2k)/3^k≥4/9; for k=1 and |H|>3, Lagrange and odd order imply |H|≥9, giving ≥2/3; for k=0 every nonidentity is a non-leading type. The pair asymptotic proves the overall non-leading probability o(p_n), so all such exceptional classes are an o(p_n) fraction of classes. Therefore if s_n is the fraction of uniform unlabelled self-converse classes admitting a noninvolutive anti-map,

  s_n ∼ (3/2)p_n ∼ 2(m)_3·2^{−4m+6−2ε}.

This proves the desired unweighted leading constant and shows the centralizer of an anti-involution is a single cyclic order-three group in asymptotically almost all classes admitting noninvolutive anti-maps. It does not assert that the whole automorphism group is C3.
