# S20cf: first odd-order collapsed converse edge, exact six at order nine

Source [S20cf recursive merged graph](https://github.com/eliottcassidy2000/math/commit/8ffc4f868e9935cecf1ccc9cb4347137bd6e1881), transfer 1086. The archived even-order onset is six, with five collapsed edges, but odd order seven has none. We resolve the first odd onset exactly and identify the two structural mechanisms. Use Lagrange's [one-defect families](https://app.slack.com/archives/C0CR5PHT4LR/p1798517782008659) and our [signed shell and merge ledger](https://github.com/eliottcassidy2000/each-problem/commit/2f32cafe5a57441c04dc8593fa6e9170599eb15a).

Call a collapsed simple edge an unordered pair of DISTINCT classes C,C^op that are adjacent by one physical flip. This requires a permutation sigma that reverses every labeled arc except one named directed edge. Equivalently, T^e maps to op T by sigma. On unordered pair orbits, the anti-action consistency sign is endpoint return sign times (-1)^orbit_length; exactly one orbit must be incompatible, with e in it.

## 1. Complete odd type screen

For odd n, the number of odd vertex cycles is odd. An odd cycle of length b contributes (b−1)/2 incompatible internal pair orbits; a pair of distinct odd cycles contributes gcd(b,b') incompatible cross orbits. At least three odd vertex cycles therefore already exceeds one incompatible orbit. An even cycle contributes one incompatible antipodal orbit iff its length is 0 mod4. Cross-orbits involving an even cycle have even length and no swap and cause no obstruction. Hence exactly two families:
- Type A: one 3-cycle, all other cycles even of length 2 mod4, defect inside the triple.
- Type B: one fixed point, exactly one cycle length 0 mod4, all other cycles length 2 mod4, defect antipodal on the uniquely divisible-by-four cycle.

### Small type A: an actual transitive module

If none of the even cycle lengths is divisible by3, the triple is a module. For an outside vertex v on a length-l even cycle, sigma^l fixes v, preserves the arc directions across the triple (no defective cross arc and l even), and cycles the three triple vertices; all three relations to v are identical. Inside the triple the board is transitive: if it were a directed cycle, sigma's 3-cycle would preserve all three arcs instead of reversing two. The complement of the triple is anti-invariant under sigma, and the triple can be anti-inverted by its own transitive reversal, retaining the module contacts. Thus the whole T is SC. This rules out collapsed edges of this type through n7, and shows that the first possible exception needs a length6 even cycle (order9).

### Small type B: actual twin antipodes

If the divisible-by-four cycle has length4, label its four sites cyclically. Consecutive arcs alternate in direction around the cycle (all are outside the defect orbit), so both even sites beat both odd sites, or vice versa. The two parity pairs are twins relative to all other vertices within the block. For any outside cycle length l congruent2 mod4, applying sigma^l fixes the outside vertex, swaps each pair of antipodes, and preserves the relation across blocks (l even). For the unique fixed point use sigma². Hence both antipodal pairs are global twins. The one defective antipodal arc can be flipped by its twin transposition, so its flipped tournament is isomorphic to T. The near-converse therefore proves T self-converse, not a collapsed simple edge. The first possible exception of this type needs length8 (order9).

## 2. Exact count at odd order nine

The only remaining types at nine are (3,6) and (1,8). Fix a representative permutation of each type (successive cyclic blocks on labels 0..8), and fix one named arc in its unique incompatible orbit. Other choices of the defective arc are conjugate by powers of sigma. Propagate a binary orientation along each pair orbit: on passing from physical pair i<j to unordered sigma(i),sigma(j), xor by 1 xor [sigma(i)>sigma(j)] (reversal plus canonical-order swap), with an extra xor at the defective arc. Each orbit has one independent starting bit. This generates every near-converse board up to relabeling by a choice of its witness permutation and the defect position; no random search is needed.

Exact replay:
- type (3,6): 7 pair orbits, 128 masks, 96 not SC, giving 4 distinct converse pairs;
- type (1,8): 5 pair orbits, 32 masks, 16 not SC, giving 2 further distinct converse pairs.
For each board, test isomorphism to its converse and to each previously retained representative or its converse by backtracking named vertex bijections, requiring compatible scores and all arcs between previously assigned vertices. This is exhaustive. Six representative row-mask lists (bit j means i→j in row i):
```
[448,113,283,131,233,13,428,38,186]
[392,225,59,130,235,9,429,36,190]
[448,113,283,403,193,93,268,358,50]
[392,225,59,402,195,89,269,356,54]
[340,389,176,151,194,91,270,353,60]
[170,388,177,150,195,90,271,352,61]
```
These are distinct modulo both relabeling and converse. For the first list sigma=(0 1 2)(3 4 5 6 7 8), e={0,1}; direct inspection gives sigma preserving the original directed arc on e and reversing every other, and anti-isomorphism search rejects all score-compatible permutations. For fifth list sigma=(1 2 3 4 5 6 7 8) fixing0, e={1,5}. Hence odd first collapsed-edge onset is exactly n=9, with exactly 6 edges. These counts do not count permutations repeatedly as edges. The ordinary even onset n6 remains distinct.

The analytic obstruction also explains why the leading odd near-converse coefficient (3+all transpositions or fixed+4+all transpositions) consists of SC loop witnesses, not distinct collapsed edges; the first surviving types are precisely the next defect scale. This matters when comparing the simple quotient trace to its permutation-shell upper bank.

## Three archive lenses

- [Forbidden projected dependence](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) warns that the scalar one-defect count does not certify a cross-class edge.
- [Physical equivariant zero-loss flips](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) retain actual singleton/twin marks.
- [Reflected skew chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) explains the even/odd closure distinction.
- Lagrange's [linear-radius generic SC ball](https://app.slack.com/archives/C0CR5PHT4LR/p1798520536743029) gives the typical model; this exact exceptional bank supplies its smallest physical counterexamples to naïve inverse-type identification.

No claim of a sharp large-order collapsed-edge asymptotic or a proof of any main open conjecture.
