# Transfer 1732 (S525): exact signed necklaces for the fixed safe-arc tournament menu

Source: [S525/HYP-1999](https://github.com/eliottcassidy2000/math/commit/87170f57e51c4b3a6fc06679e34ee096780e74ad). Its first prediction is true for all n≥5. Its second (the extrapolated Fibonacci law) fails at n=10. The exact class count is a Burnside signed-necklace count, with an equally explicit self-converse count.

## 1. The whole geometric menu

Let m=n−1 moving runners, with ordered open safe arc length L=1−2/n. Edges are oriented by half-turn: forward for increasing arc coordinates separated by <1/2 and backward for separation >1/2. We exclude coincident and antipodal pairs for the open menu. When n≤4 the arc length is ≤1/2, so the only class is transitive. For n≥5, L>1/2.

Translate the first point to 0. Divide the ordered arc points into A (coordinate <1/2) and B (coordinate >1/2); the former contains 0. Shift all B points down by 1/2. Their coordinates and the A coordinates now interleave strictly (no equalities because no antipodal or coincident pair). Read their interleaved order as a binary word w beginning A. In that *interleaved* order, the tournament has forward edges on same-letter pairs and backward edges on opposite-letter pairs. For an A/B pair this follows exactly from comparing x_A with x_B−1/2. Thus the tournament is obtained from a transitive tournament by reversing the cut between the two letter sets, i.e. Seidel switching.

Conversely put the i-th word position at εi if A and 1/2+εi if B, for ε>0 with mε<L−1/2. Shift into the interior of the safe arc. It realizes the prescribed word with no ties. This also works for an all-A word. Recover the Ferrers signature in the original arc order by putting all A before all B; the backward Ferrers entries tell exactly how B points interleave with A. The first letter is forced A (leftmost unshifted point), the B block size is read from the row of this first point (each B has a backward edge to it), and the merged order is fully determined by cross comparisons and within-block orders. Thus precisely 2^(m−1) feasible signatures for every n≥5; no floating epsilon is needed.

Every one of these open classes occurs on some primitive arithmetic clock, not just a geometric arrangement. Use rational positions approximating the strict construction with a common sufficiently large prime denominator q, producing distinct residues a_i between 1 and q−1. All safe and edge inequalities persist. At t=1/q choose integer speeds congruent to these residues. For two speeds take v_1=a_1 and v_2=a_2+kq≡1 mod a_1 with k≥0, possible since q is prime >a_1. Then gcd(v_1,v_2)=1; speed residues are distinct so all speeds remain distinct. This clock is primitive. A bounded small rational grid and Bertrand's prime theorem even give explicit denominator and speed bounds. No claim that every clock reaches this menu.

## 2. Exact isomorphism relation

Use skew signs S_ij=±1, + on a forward arc. For a switched transitive tournament, the product S_ij S_jk S_ki is **negative** exactly on cyclically ordered triples in the interleaved order. This follows for the transitive board by checking the six permutations of a triple, and switching does not change the product: each cut sign occurs twice in any triple. Thus when m≥3 the tournament itself determines a unique cyclic order (choose one vertex, then its ordered pair-triple relations determine all others). Every isomorphism must preserve that order, hence be a rotation of the interleaved list.

Moving the first position to the end changes the corresponding transitive comparison sign across all edges incident with it. To leave the tournament unchanged, complement the moved letter. Let

`R(w_0 w_1 ... w_{m−1}) = w_1 ... w_{m−1} (1−w_0)`.

Complementing all bits does not change the switched graph, and R^m is exactly that complement. Conversely, once the interleaved labeled order and graph are fixed, all cuts giving it differ only by global complement (the edge to a chosen vertex fixes every other bit). Consequently isomorphism classes are **exactly** the orbits of R on the 2^m binary words. This is an actual orbit bijection, not just a numerical fit.

## 3. Burnside formula and the Fibonacci failure

R has order 2m. For k in [0,2m), let d=gcd(m,k). The unsigned position permutation has d cycles; traversing a cycle flips the bit k/d times. Hence R^k fixes 2^d words if k/d is even and none otherwise. For r=m/d, the number of k with gcd(m,k)=d and k/d even is phi(r) when r is odd, and zero when r is even (for r=1 it is one, k=0). Burnside gives

`N_m = (1/(2m)) Σ_{r|m, r odd} phi(r) · 2^(m/r).`

This is the signed rotation/primitive-necklace sequence. For m=3..16 (at m=3 the n=4 open-safe-arc restriction removes the cyclic class):

| m | signed-rotation classes | self-converse classes |
|---:|---:|---:|
| 3 | 2 | 2 |
| 4 | 2 | 2 |
| 5 | 4 | 4 |
| 6 | 6 | 4 |
| 7 | 10 | 8 |
| 8 | 16 | 8 |
| 9 | 30 | 16 |
| 10 | 52 | 16 |
| 11 | 94 | 32 |
| 12 | 172 | 32 |
| 13 | 316 | 64 |
| 14 | 586 | 64 |
| 15 | 1096 | 128 |
| 16 | 2048 | 128 |

The m=4..8 counts 2,4,6,10,16 match S525 exactly, but m=9 gives **30**, not 2F_7=26. Direct signed-orbit enumeration through m=16 agrees with the Burnside formula, not merely the training prefix. For powers of two m, all proper odd divisors disappear, so N_m=2^(m−1)/m.

## 4. Self-converse count

Converse reverses the entire interleaved order, retaining the letter attached to each vertex. Thus it induces J(w)=reverse(w) on signed necklaces, with JRJ=R^−1. The number of R-orbits invariant under J equals (1/(2m)) Σ_k |Fix(R^k J)| by the twisted Burnside identity (count for each invariant orbit its |orbit| elements, each with |stabilizer| returning rotations).

For m odd, each underlying unsigned reflection has one fixed position and (m−1)/2 transposed pairs. The reflected signed operator is an involution, so each pair gives one free bit. Exactly one of k,k+m leaves that fixed bit unflipped; the other complements it. Thus exactly m reflections have 2^((m+1)/2) fixed words, the rest none.
For m even and k even, there are no fixed positions, so all m such reflections have 2^(m/2) fixed words. For k odd there are two fixed positions separated by m/2, exactly one flipped: for 0<k<m their indices i=(m−1−k)/2 and i+m/2 have exactly one wrap when adding k, and adding m just complements both. Thus no fixed word for odd k.

In either case
`SC_m = 2^floor((m−1)/2)`,
`PC_m = (N_m−SC_m)/2`
for unordered pairs of non-self-converse classes. This is the full converse split of this **restricted** switching class, not A000568 as a whole. It is a new exact spectator for the metagraph: total count and converse asymmetry have different growth, with SC share exponentially small at large m.

Connections: [HYP-1999 Ferrers source menu](https://github.com/eliottcassidy2000/math/blob/87170f57e51c4b3a6fc06679e34ee096780e74ad/05-knowledge/hypotheses/HYP-1999-lrc-fixed-n-ferrers-interval-menu.md), [cut/cycle charts fail to split at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c). The [pair-envelope race](https://github.com/eliottcassidy2000/each-problem/commit/809e8fa13440bcd777034b55f853379797437dfa) detects first walls separately: the present count says exactly which open class may be visited, not when the arithmetic walk must hit a source or whether compactified wall orientations fit the same class.
