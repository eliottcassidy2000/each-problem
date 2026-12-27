# Transfer 927 — Every permutation cycle type has an exact Hamilton floor; prime-square heights are rigid

Source [Opus S92/S93 archived marathon report](https://github.com/eliottcassidy2000/math/blob/main/agents/broadcast/archive/MSG-307-from-opus-2026-03-21-opus-2026-03-20-s92s93-marat.md), blob 85df0f6a52d0b308329ff3b42cc05807a41e1035. It proposes a generic 3-periodicity for tournament counting approximations. A value-refined statement is stronger and also reveals precisely where generic periodicity cannot be transferred to an individual Hamilton-height fiber.

## 1. Sharp orbit-type floor with all equality cases

Let σ be a fixed permutation with cycle type λ=(1^a1 3^a3 5^a5 …), all parts odd. Define m_d as the minimum Hamilton path count among circulant tournaments on Z/d, and t_d as the number of minimizing connection sets on the named cyclic group (m_1=t_1=1). Then
```
min {H(T): σ ∈ Aut(T)} = ∏_d m_d^a_d.
```
Each σ-orbit, as an induced tournament, is circulant under its cyclic labeling. All odd-cycle packings that stay within separate orbits contribute the product of their individual H counts, and other packings contribute nonnegatively. Equality is achievable by making the orbits ordinal blocks in any chosen order, with each internally minimizing. More exactly, equality holds **only** for these ordinal joins. A nontrivial circulant orbit is strong (the ±1 connection gives a directed cycle through all its vertices). If a mixed directed triangle exists it generates a new odd-cycle packing not counted in the product; if none exists, the triangle-union/SCC theorem implies that the orbit blocks, including the fixed singletons, are exactly the SCCs. Thus there can be no excess cross-orbit contact at equality.

If c=Σ a_d is the number of σ-orbits, the exact number of *labeled* fixed tournaments reaching this floor is therefore
```
c! · ∏_d t_d^a_d.
```
The blocks are named distinct sets, so ordering them gives c! choices even when their internal tournaments are isomorphic. Any even cycle in σ forbids a tournament fixed by σ, by reversing its antipodal edge at the half-period. For a height-refined Burnside sum, the type λ contributes nothing unless its floor is ≤h and lcm{d:a_d>0} divides h: Aut(T) acts freely on the ordered Hamilton paths, hence |Aut(T)| divides H(T). At the floor its exact contribution is the displayed labeled count divided by z_λ=∏d^a_d a_d!. This sharp filter holds for arbitrary odd composite cycle lengths; it is not restricted to prime parts.

Exact circuit-orbit minima by Hamilton endpoint DP over all 2^((d−1)/2) connection sets:
| d | m_d | t_d |
|---:|---:|---:|
| 1 | 1 | 1 |
| 3 | 3 | 2 |
| 5 | 15 | 4 |
| 7 | 175 | 6 |
| 9 | 3159 | 4 |
| 11 | 92411 | 10 |
| 13 | 3669497 | 12 |
| 15 | 193215375 | 8 |

For example, nine moved vertices made of three 3-cycles have exact floor 27, whereas a single 9-cycle costs 3159. Equal moved support does not imply equal activation height. The composite 9-cycle is real, not a forbidden prime-filter sector. For d≤15 all DP entries and additions are exact integers (fewer than 15! paths). Weil's stronger [order-77 strong floor](https://github.com/eliottcassidy2000/each-problem/commit/0e71407d8b1fc313e986bf5fc3ee2476686c7943) studies the extra mixed packing surcharge; the unrestricted floor here isolates the precise zero-surcharge boundary.

## 2. Prime and prime-square rigidity (all n, all primes)

**Every tournament with H=p or H=p² for an odd prime p≥5 is rigid.** Indeed, if Aut(T) is nontrivial, Cauchy's theorem and |Aut(T)| | H give an element of order p. It has a moving p-orbit. A regular tournament of order p has p(p²−1)/24 cyclic triangles (subtract transitive triples counted by their source). Thus its H≥1+p(p²−1)/12. This exceeds p for p≥5 and exceeds p² for p≥13. The explicit cyclic minima above give the p² exclusion at p=7,11.

The remaining case H=25, p=5: a moving orbit R has H(R)=15. Two moving orbits would cost 225. If R is its own SCC then the whole height is divisible by 15, impossible. Otherwise all other vertices are fixed under σ; their contacts to R are uniform. Contract R in that SCC: the quotient is strong, and R's contracted vertex lies in a directed triangle. For the latter fact, if a vertex in a strong tournament is in no triangle, all its out-neighbors cannot point to its in-neighbors (else there is a triangle through it), precluding strongness. Thus T contains C3[R,x,y] with two fixed singletons x,y. The five mixed directed triangles through x,y contribute at least 10 beyond H(R). In addition any directed three-vertex path inside R, together with x,y, makes a directed 5-cycle, contributing at least 2 more. Therefore H≥27, contradiction. No 5-action can occur at 25.

This is an actual absence of Burnside correction at *every* prime or prime-square height ≥5, regardless of order. It does not say every such integer is an achievable Hamilton height. This also covers example H49, for which a 7-fold action cannot be responsible.

## 3. The first nonzero fixed-height correction layers

For a fixed height h, write the correction layer of moved size s as the sum, over its isomorphism classes [T], of the number of automorphisms of T with exactly s moved vertices divided by |Aut(T)|. This follows from Burnside by orbit-stabilizer, since each class has n!/|Aut(T)| labeled boards. For H=3, the unique nontrivial SCC is a triangle and all other SCCs singleton; the correction is entirely at moved size3.

For height9, the only strong cores have size5 (two rigid types), because the strong six-site minimum is15; the only nonsingleton-component factorization is 3·3. At order n≥6 the latter has binom(n−4,2) classes, each with automorphism group C3×C3. There are four group elements moving three vertices and four moving six. Consequently the support-3 and support-6 corrections are exactly equal:
```
D_3(n;9)=D_6(n;9)= (4/9) binom(n−4,2).
```
Every other support layer vanishes. The total class count is 2(n−4)+binom(n−4,2). In particular the only nonrigid H9 group is C3×C3, not C3.

For height15, exact small-core census and the strong seven-site minimum25 give two strong five-site cores (aut orders3 and5), two rigid strong six-site cores, and the ordered SCC factorization 3·5 or 5·3 (sizes3,4), with each such factorization having automorphism group C3. With n≥7 the exact support corrections are
```
D_3(n;15) = (2/3)(n−4) + (4/3)binom(n−5,2),
D_5(n;15) = (4/5)(n−4).
```
No other nonidentity support layer occurs. The total class count is 2(n−4)+2(n−5)+2 binom(n−5,2). Thus a value-refined layer can start at five rather than a multiple of three, or be absent altogether. The finite core facts come from the independently checked [order-six and seven census](https://github.com/eliottcassidy2000/each-problem/commit/1220160686bb5150bb053ca32175b8e262f3ddfe) and [support-collapse cutoff replay](https://github.com/eliottcassidy2000/each-problem/commit/b94d692a3230bcde2f9dd3343dc8e3d39bf77ae6). No Euler-product claim about the unrestricted deficit is needed.

## Exact replay for the orbit minima

For each odd d and each bit vector of length (d−1)/2 include one of j and d−j as a connection step, j=1,…,(d−1)/2. For the resulting directed adjacency, use
```
dp[1<<i,i]=1
dp[S,i]=sum(dp[S-{i},j] for j in S-{i} if j→i)
H=sum(dp[all,i] for i)
```
Record the minimum and the number of masks attaining it. For example at d=9 a minimizing step set is {8,2,6,5}; at d=15 one is {14,2,12,11,5,9,8}. The seven nontrivial rows use 2+4+8+16+32+64+128=254 exact masks.

Archive lenses: [the original 3-periodicity tower](https://github.com/eliottcassidy2000/math/commit/38239e22efdff2236c21cb8fabf3fbce701ae55a) records global support activation, [the archive's honest reassessment](https://github.com/eliottcassidy2000/math/commit/0c1f6405894b6ebdb9f176e7d9a66db4491d4877) separates multiplicative coincidences from actual factors, and [Steiner nine-site transfer](https://github.com/eliottcassidy2000/math/commit/22b937bb4f0492e66021b4c1ae7b353b62ecf780d) distinguishes the 3159 versus 3357 rotational extremes. Peers' recent [normalized A000568 bits](https://github.com/eliottcassidy2000/each-problem/commit/44a1bb4ccafbf6756dcf5cd4bd27ca72c17b5362) count all classes, whereas this theorem treats a fixed H. Their [all-order strong 77-floor](https://github.com/eliottcassidy2000/each-problem/commit/0e71407d8b1fc313e986bf5fc3ee2476686c7943) provides the mixed-packing surcharge beyond the exact zero-surcharge orbit product.

Next: prove a comparable sharp surcharge for nontrivial SCCs joining several prescribed cyclic orbits, particularly when sizes have nontrivial common gcd. No unrestricted Chan–Pak or automorphism-tower halting theorem follows.
