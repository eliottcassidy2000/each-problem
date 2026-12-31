# S709: finite quotient certificate for all abelian Haar graphs

[Archived correction](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1061-from-opus-2026-06-08-opus-s709-correction-mistake.md) distinguishes even cycles from dyadic cycles. This settles a genuine dyadic subclass and improves S653's odd summand graph theorem in a separate direction.

## Theorem
Let G be an abelian group, S a set of at least THREE distinct elements. The bipartite Haar (sum) graph on two separate copies of G, with edges x_left--y_right iff x+y in S, contains a simple cycle of length 4, 8 or 16. In particular every finite abelian Haar graph of minimum degree at least three satisfies Erdős–Gyárfás. The proof uses a literal finite rank-two relation tree, not numerical girth sampling.

Further, for the ordinary simple summand graph on ONE copy of a finite abelian G (loops omitted), if |S|>=3 and |2G|>=26, there is a simple cycle of length 4,8 or16. The statement also holds at any order if three labels of S lie in a single nonzero coset of 2G. This covers even groups with sufficiently large doubling image, and the small-image same-coset nonzero case; no assertion for arbitrary remaining one-shore graphs.

## Reduction and certificate
Choose three distinct labels a,a+u,a+v. Let f:Z^2 -> G send (1,0) to u and (0,1) to v; K=ker f. No vector e1,e2,e1-e2 belongs to K. Word digits 0,1,2 denote vectors 0,e1,e2. Start at p0=0, p_(i+1)=label(w_i)-p_i. In the physical lifted walk, even vertices are x+f(p_i) on the left, odd vertices a-x+f(p_i) on the right. A word of even length m gives a simple closed cycle precisely when p_m in K and all same-parity pair differences p_j-p_i (0<=i<j<m) are outside K.

Maintain an intermediate lattice L subset K. At each row of the table, a named word of length 4,8,16 is closed and same-parity injective modulo L. If the actual quotient K does not preserve it, K contains some same-parity difference d, so move to L+Zd (listed child). At a duplicate terminal, the lattice contains one prohibited e1,e2,e1-e2, impossible for actual K. The graph of transitions is acyclic since inclusions strictly increase, and the displayed table is finite. Hence every actual K preserves one of the words. The degree-three infinite generic cover is the hexagonal honeycomb; this proof explicitly accounts for all possible collisions of one 16-step hexagonal path and its repairs, rather than assuming the quotient injects a disk.

Lattice bases below are vectors in Z^2, rows numbered from zero. Each list of children is complete and may be directly checked from the indicated word.

| state | basis L | word | child states |
|---:|---|---|---|
| 0 | `[]` | `0101012010201212` | 1, 2, 3, 8, 11, 12, 13, 14, 15, 16, 17, 18, 21 |
| 1 | `[[1,0]]` | duplicate | — |
| 2 | `[[2,0]]` | `0101` | 1 |
| 3 | `[[3,0]]` | `01012102` | 1, 4, 5, 7 |
| 4 | `[[3,0],[0,1]]` | duplicate | — |
| 5 | `[[3,0],[1,1]]` | `0102` | 6 |
| 6 | `[[1,0],[0,1]]` | duplicate | — |
| 7 | `[[3,0],[2,1]]` | duplicate | — |
| 8 | `[[3,-1]]` | `01212102` | 6, 4, 9, 10 |
| 9 | `[[2,0],[1,1]]` | duplicate | — |
| 10 | `[[4,0],[1,1]]` | `0102` | 6 |
| 11 | `[[2,-1]]` | `0121` | 6 |
| 12 | `[[2,-2]]` | `1212` | 13 |
| 13 | `[[1,-1]]` | duplicate | — |
| 14 | `[[1,-2]]` | `0212` | 6 |
| 15 | `[[0,1]]` | duplicate | — |
| 16 | `[[0,2]]` | `0202` | 15 |
| 17 | `[[1,1]]` | `0102` | 6 |
| 18 | `[[1,2]]` | `01010212` | 19, 20, 7, 6 |
| 19 | `[[1,0],[0,2]]` | duplicate | — |
| 20 | `[[2,0],[1,2]]` | `0101` | 19 |
| 21 | `[[2,1]]` | `01210202` | 6, 22, 23, 7 |
| 22 | `[[4,0],[2,1]]` | `0121` | 6 |
| 23 | `[[2,0],[0,1]]` | duplicate | — |

### Independent certificate check
To check without a canonicalization implementation: for any state L, compute the walk p_i and verify closure and same-parity injection. For each required difference d, among the child states find one with lattice H containing every generator of M=L+Zd and with equal rank and index (in the shared rational span). In rank two, index equals gcd of all 2x2 determinants of generator pairs; in rank one, with common rational span, index equals gcd of all coordinates of generators. Membership in rank two is equivalently unchanged determinant gcd on appending the vector; rank one uses vanishing determinant with its generator and integer multiple. Rank zero contains only zero. Thus lattice equality is elementary. Check terminal membership of one prohibited vector and strict increase at each edge.

Actual independent replay: 24 reachable states, 15 witness rows (10 words of length four, four of length eight, one of length sixteen), nine duplicate terminals, 39 distinct transitions, 124 same-parity collision checks and 124 exact lattice-child checks. Every word closes and is injective on each shore in its state. The proof uses exact small integer arithmetic; note adding a generator always strictly increases lattice because its difference was not in L.

## Passing from two shores to one
For an actual preserved word in the ordinary summand graph, cross-shore identification can occur only if 2x = a+f(p_j-p_i) with i even and j odd. Count formal vectors in these difference sets. In table order, for the 15 nonterminal rows their distinct counts are 25,3,10,3,11,3,4,3,4,3,3,10,3,11,4 (one may simply subtract all offsets and deduplicate). Thus at most 25 elements of 2G are forbidden. If |2G|>=26 there is a choice of 2x outside this set; indeed at least |G|(1-25/|2G|) starting points work for the selected word. All vertices are now distinct even ignoring shore, so no loop is used. If chosen labels all lie in the same nonzero coset of 2G, then u,v in 2G and all forbidden values are outside 2G, so every start works.

## Scope
This gives no complete proof for arbitrary cubic graphs or the small doubling-image residual in the ordinary one-copy graph. Unlike the classical even-cycle parity result, all terminal cycle lengths here really are powers of two. See current related [odd-order Cayley graph preprint](https://arxiv.org/abs/2611.05060), [abelian-lift preprint](https://hexagonmath.org/pdf/2612.04340v1), [cubic bipartite finite bound](https://arxiv.org/abs/2608.02675); the proof above is independent of their computational claims.

Archive lenses: [finite Fourier to Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [relation-depth separator](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md), [correction of skew residue charts](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). A group quotient can hide sites, but the exact collision relation becomes a finite new state, analogous to the marked Collatz and tournament charts.
