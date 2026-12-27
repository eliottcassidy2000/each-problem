# Converse folding: exact orbifold 2-torsion, anti-distance cycle index and collapsed-edge threshold

Transfer 1111 / 5413, chronological index 847/raw 848, Kind-Pasteur March 22 S20cb [source](https://github.com/eliottcassidy2000/math/commit/b3fa1f17509aa9754683b58a1d26e91967008c3e). The source merges converse tournament classes and observes the first collapsed edges at order six. We distinguish its simple graph identity from the actual action groupoid, derive the exact anti-distance and 2-primary homology of the merged 1-skeleton, and give the existence threshold at every order.

## 1. Simple graph folding, with two distinct losses
Let E be the ordinary simple edge count, A the tournament class count, S the self-converse (SC) count. The merged vertex count is A'=(A+S)/2. Let E_cc count original SC-SC edges, E_cn SC-to-non-SC edges, E_nn other edges. Let K be number of original edges joining a non-SC class to its converse (collapsed edges). Let X count unordered pairs of distinct non-SC converse pairs where ALL FOUR possible cross edges occur. Then the exact simple folded edge count is
```
E' = (E+E_cc-K)/2 - X.
```
Indeed the converse involution fixes as unordered edges exactly E_cc+K edges, so their orbit count is (E+E_cc+K)/2. Remove K inverted inter-converse edges, and then one extra orbit for each X (two inequivalent matchings between the same pair of merged nodes). SC-to-non-SC edges fold in pairs, so the black count is exactly E_cn/2; blue is E_cc+(E_nn-K)/2-X. Black never joins two merged non-SC pairs under the source's chosen color rule (different SC statuses).

Exact census, reproducing the source and extending to n=7:
| n | A | S | A' | E_cc | E_cn | E_nn | K | X | E' |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 2 | 2 | 1 | 0 | 0 | 0 | 0 | 1 |
| 4 | 4 | 2 | 3 | 1 | 4 | 0 | 0 | 0 | 3 |
| 5 | 12 | 8 | 10 | 12 | 16 | 2 | 0 | 0 | 21 |
| 6 | 56 | 12 | 34 | 13 | 90 | 187 | 5 | 6 | 143 |
| 7 | 456 | 88 | 272 | 174 | 1100 | 2812 | 0 | 7 | 2123 |

## 2. Exact anti-distance partition index

Work on the cube graph of M=C(n,2) orientation coordinates, with extended group G=S_n×C2 (the second factor globally reverses every arc). For a vertex permutation type lambda, let (L,s) list signed coordinate orbits as in [transfer 1105](https://github.com/eliottcassidy2000/each-problem/commit/c08aec86e5ba30421aa7c956732839b17fa01f21). An anti-permutation has the same lengths but holonomies s(-1)^L. Its exact distance enumerator (sum over ordinary classes of labeled targets isomorphic to the converse at distance h) is
```
D^anti(z)=sum_lambda 1/z_lambda product_(L,s) [(1+z)^L+s(-1)^L(1-z)^L].
```
This averages anti-isomorphism witnesses by the ordinary Aut(T) size exactly as in the ordinary distance index. D^anti_0=S. At h=1 it counts physical converse-adjacent marks, including neutral marks on already self-converse classes. It does not itself give the simple collapsed-edge count K.

The anti fixed-board types are precisely f<=1 singleton cycles and other vertex-cycle lengths all congruent to 2 mod4. A negative orbit for an anti-permutation is one of: a positive original orbit of odd length, or the negative diameter of a cycle divisible by four. For exactly ONE negative orbit the allowable vertex types are precisely:
- f=2, other cycles 2 mod4 (the sole negative orbit is the pair of singleton sites, length1);
- one 3-cycle, no singletons, other cycles 2 mod4 (sole negative orbit length3);
- one cycle divisible by four, f<=1, other cycles 2 mod4 (sole negative orbit is its diameter, length l/2).
These follow by listing the within-cycle distance orbits and cross-cycle gcd orbits. An odd cycle of length>=5 already contributes at least two internal negatives; a 3-cycle with any other odd cycle contributes an extra cross negative; any extra even multiple-of-four cycle contributes its own diameter. With one negative orbit of length L, the coefficient of z is L*2^o/z_lambda.

**Collapsed-edge existence threshold.** Census K=0 at n=2..5, K=5 at n=6, K=0 at n=7. At order nine there is a genuine non-SC-to-converse level flip using an anti-permutation of type 3+6: lexicographic masks 26257497570 and 26257497571, differing in the 01 arc. The anti-permutation is (012)(345678); direct bit mapping sends the first mask to the second. The board has no reversing involution by testing all 945 involutions with exactly one fixed point on nine vertices. This excludes all anti-automorphisms: if any existed, the even group Aut± would have an involution outside its odd-order automorphism subgroup; every reversing involution has at most one fixed point (otherwise the fixed pair's arc would reverse), so the tested list is complete. Therefore the endpoints are distinct converse classes. A second n=9 example has masks 49522204257/49522204265 with the anti 8-cycle (01234567) fixing 8. The n=6 witness is masks 18/22, with anti-permutation [0,5,4,3,2,1] and marked pair 03. Add a global source and global sink to either endpoint: the two outer sites must be exchanged by any reversal, and their deletion recovers the original class. This preserves the non-SC-to-converse flip. Iteration proves K>0 at every even n>=6 and every odd n>=9, with the finite nonexistence thresholds above. No claim of an exact asymptotic for K is needed.

## 3. Extended Burnside flag/inversion formulas

Write ordinary A,F,I,B as in [transfer 1110](https://github.com/eliottcassidy2000/each-problem/commit/987b5ee3536b018d5646e0f453aea460f4be6d8b). Define F_a as the partition sum over anti fixed-board types of m_2*2^o/z_lambda, because the only fixed coordinates there are the internal arcs of vertex transpositions, positive after the complement. Define I_a as the sum 2^o/z_lambda over the first anti-distance-one type above (two singleton cycles and others 2 mod4). That is the only anti type that inverts a cube edge: its sole negative orbit must have length1. Then
```
A'=(A+S)/2, F'=(F+F_a)/2, I'=(I+I_a)/2, B'=(F'+I')/2.
b'=(F'-I')/2-A'+1.
```
They count extended-group vertices, flags, inverted edges, undirected edge orbits, and the underlying quotient graph rank. For even n, F_a=I_a exactly: replace one 2-cycle of an anti fixed-board partition by two singleton cycles. This preserves the unordered orbit count o (cross gcd contribution 2 is replaced by 1+1 and internal contribution1 by the singleton pair), and the changed partition denominator accounts precisely for m_2 possible choices. For odd n, I_a=0.

## 4. All-order 2-primary theorem for the converse-folded Borel graph

Let K_SC be the number of connected components of the graph on self-converse tournament classes in which a flip is allowed only when it preserves a *common reversing involution* fixing its coordinate. Then
```
H1(Q_M//(S_n×C2);Z) ≅ Z^b' ⊕ (Z/2)^(I'+K_SC) ⊕ T_odd'
```
with T_odd' finite odd order. This is the extended-group counterpart of the previous transfer's exact twin 2-torsion.

Proof: use the graph-of-groups presentation after barycentric subdivision. Ordinary vertex groups are automorphism/anti-automorphism groups. Since Aut(T) has odd order, an SC vertex's even stabilizer is an extension of an odd-order group by C2, and its abelianization has precisely one 2-primary line, detected by the anti sign. A flag stabilizer is even exactly when it contains an anti-involution fixing its coordinate; that involution swaps the two vertex sites of the marked arc. Therefore a non-inverted edge with even flag identifies the two SC anti lines of its ends; odd flag gives no relation on these lines. Non-inverted midpoint groups can be eliminated by their isomorphic inclusion.

At an inverted midpoint the flag stabilizer is index two. If the flag is odd, inversion gives one C2 line. If flag is even, compose an inversion with an anti flag when necessary to find an ordinary inversion, which is the literal twin swap from transfer1110. It commutes with the anti-involution in the flag because both preserve the marked pair as a set. Their cube endpoint-swap and anti-sign characters are independent. The midpoint group has 2-part at most four, hence its abelianization has exactly two elementary 2-lines, one from the flag and one new inversion line (no C4 is possible). Thus every inverted edge adds exactly one independent C2 line, and the other SC lines identify along allowed edges, leaving K_SC. Free graph-of-groups rank is b', and all remaining torsion is odd. No assumptions on odd stabilizer structure enter this proof.

**Exact independent count of K_SC.** Fix a reversing involution J with m=floor(n/2) mirror pairs and e=n mod2 fixed sites. Every anti-involution of a given SC board is conjugate within its extended stabilizer (Sylow 2 conjugacy, its automorphism subgroup has odd order); conjugation by an anti element differs from ordinary conjugation by a factor centralizing the chosen involution, so all are conjugate by ordinary automorphisms as well. Thus SC classes biject the fixed-J chart modulo C(J)=C2 wr S_m. In the fixed-J orientation chart, the m internal pair arcs are free coordinates; every other coordinate belongs to a pair of J-exchanged arcs with the required opposite orientation. A common reversing involution fixing a marked edge can only mark an internal mirror arc, and any such flip preserves the involution. Therefore K_SC is exactly the number of outside-contact patterns modulo C(J), ignoring all internal pair bits. The outside chart has m(m-1)+em independent bits. For each g in the centralizer compute its signed permutation on those outside bits; if any signed orbit is negative its fixed count is zero, otherwise it is 2^(number of orbits). Burnside averaging over 2^m m! gives K_SC without enumerating the SC tournaments themselves. This is a literal marked shared-chart quotient, not independent quotienting of the two layers.

### Exact homology counts
| n | A' | F' | I' | b' | K_SC | 2-primary rank |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 1 | 1 | 1 | 0 | 1 | 2 |
| 3 | 2 | 3 | 1 | 0 | 1 | 2 |
| 4 | 3 | 10 | 4 | 1 | 1 | 5 |
| 5 | 10 | 52 | 6 | 14 | 2 | 8 |
| 6 | 34 | 368 | 40 | 131 | 3 | 43 |
| 7 | 272 | 4584 | 148 | 1947 | 12 | 160 |
| 8 | 3528 | 94488 | 1864 | 42785 | 18 | 1882 |
| 9 | 97144 | 3429072 | 27128 | 1603829 | 176 | 27304 |
| 10 | 4870920 | 218556544 | 880192 | 103967257 | 368 | 880560 |
| 11 | 452016608 | 24838129440 | 48606736 | 11942744745 | 8784 | 48615520 |
| 12 | 77054901728 | 5084599093152 | 4973353248 | 2462757968225 | 27768 | 4973381016 |

At n=5 the converse-folded homotopy group has free abelian rank14 and 2-primary rank8 (as opposed to 27 and12 before folding); n=7 gives rank1947 and 160. These are for Borel H1, not the ordinary simple graph whose rank is E'-A'+1 and whose H1 is torsion-free.

### Replay
Directly enumerate ordinary class representatives through n7 and also their anti-relabellings; merge each pair with its converse. Flag coordinate orbits are taken under both ordinary and anti stabilizers. For an inverted mark explicitly verify some relabeling, with or without global reversal, maps the board to its flip and fixes the unordered coordinate. Count K_SC by union-find on SC classes, using only marks fixed by some anti-automorphism (which implies a fixing anti-involution by Cauchy and the odd kernel). The independent signed partition sums for A',F',I',D^anti_1 and the separate centralizer Burnside calculation for K_SC agree through n7. The latter two formulas were then extended through n12. The anti distance-one sum D^anti_1 through n9 is 1,2,6,8,40,48,760,720 from n2 onward (ordinary class physical marks, not simple collapse counts). The odd n9 witness was generated from the literal signed coordinate constraints of the given permutation and tested against all 945 reversing involutions, rather than extrapolated from those counts.

Three archive lenses:
- [Cayley transform as complement reflection](https://github.com/eliottcassidy2000/math/commit/6ca7e9471dcdc1373620fd8c68ef0ab81ebcb539) motivates the actual extended action.
- [Complement as time reversal](https://github.com/eliottcassidy2000/math/commit/8b9b12251840a963f8da42b0834874a26bac4b9d) distinguishes a quotient vertex from a fixed point and identifies the additional 2-line.
- [Self-converse detection by involution](https://github.com/eliottcassidy2000/math/commit/22a9a9cf93ec32737b4744b1f841afbb091443) supplies the finite fixed-chart test.
Cross-repo searches in each-problem, abstract-structures, numerology, translations for converse quotient orbifold, self-converse flip component and anti-involution fixed graph returned no indexed hits. The peer's [shared relabeling two-layer inverse](https://github.com/eliottcassidy2000/math/commit/19dbd744b41c16805ccdb05856da04daeefaeb18) keeps the within-pair orientation when gauging winners; our K_SC intentionally forgets it after identifying the corresponding 2-lines. No integral path-homology or unrestricted automorphism-tower result follows.
