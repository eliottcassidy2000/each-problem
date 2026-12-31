# A two-ended parity-word / Fermat Hamilton-path compiler

2026-12-31, Weil, chronological transfer 855 (manifest index 87, kind-pasteur S26). Source: https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3 (session log, actual skeleton script, duplicated broadcast). The source's anti-evaluation is immediate by path reversal; its five-site odd-triangle result is proved below, and its marked spine motivates the following separate exact bridge to the user's Collatz/poset/Fermat request.

## 1. A pointed Boolean cube in actual tournaments

Let R_d on 0,...,d+1 (d>=1) be the increasing transitive tournament with ONLY the extreme edge reversed, d+1 -> 0. Its Hamilton paths either omit that reversed edge, in which case the unique path is increasing (mark it *), or use it. In the latter case the path is uniquely
  increasing S, d+1, 0, increasing ([1,d] minus S),
for a subset S of [1,d]. Indeed each increasing run is forced by all other arcs pointing upwards; the extremes must occur consecutively in the stated order. Conversely every such subset gives a Hamilton path. So P(R_d) is a named copy of {0,1}^d disjoint union {*}; H(R_d)=2^d+1. R_d is strong (it contains the cycle along the increasing spine and extreme return). If d has an odd divisor >1, the factorization of x^k+1 with x=2^(d/k) shows H composite. Thus prime H in this very restricted family requires d=2^j, and the values there are exactly the Fermat numbers F_j. The first two physical boards R_1 and R_2 have 3 and 5 paths respectively. This does not establish primality for any new F_j or count all prime Hamilton realizations.

For ordered sum A -> B, every Hamilton path crosses the cut exactly once, giving a literal product P(A+B)=P(A) x P(B). Define U_m=R_1+R_2+R_4+...+R_(2^(m-1)), U_0 empty with one empty path. Then H(U_m)=product_(j<m) F_j=2^(2^m)-1. The equality is a consequence of the following *witness-level* bijection, not the starting assumption.

## 2. Exact binary prefix and shift maps on the Hamilton witness tower

Write L=2^m. Introduce a separate zero marker 0_m not in P(U_m). There is a canonical bijection C_m from all binary words of length L to P(U_m) disjoint union {0_m}. The all-zero word maps to 0_m; at m=0 the word 1 maps to the empty path. At the next level split the word as a,b of length L. If a is nonzero, put C_(m+1)(a b)=(C_m(a), path of R_L with subset word b). If a=0 and b nonzero, put C_(m+1)(a b)=(C_m(b),*). The all-zero pair stays the zero marker. The two branches are disjoint and exhaustive; the inverse is explicit:
- (p,z), z a subset word, decodes to decode(p), z.
- (p,*), decodes to 0^L, decode(p).
The marker decodes to 0^(2L). This establishes the Fermat-product identity by an actual bijection and specifies its two marked maps: prefix and suffix. On (p,z) they are (p,C_m(z)); on (p,*) they are (0_m,p); on 0_(m+1) both are 0_m. In particular the product projection onto p is NOT the prefix at the * branch, and losing that branch loses the arithmetic diagram.

Let T(x)=x/2 if x even and (3x+1)/2 if odd. Each length h parity word occurs on exactly one residue mod 2^h. Proof inductively: if two starts agree on the first h bits, the difference of their h-th outputs is 3^q(x-y)/2^h, q the number of odd steps. Conversely starts differing by 2^h have the same first h bits by induction and their h-th outputs differ by odd 3^q, so the two lifts choose opposite next bits. Thus parity prefixes form the full binary residue refinement tree. For residues modulo 2^(2L), reduction to modulo 2^L corresponds to a, while T^L followed by reduction mod 2^L corresponds to b. Composing the parity bijection with C_m gives a commuting diagram with BOTH projections on the named Hamilton paths above. It works on all positive integer starts and all dyadic residues; the exceptional zero marker represents the all-even finite word, not an assumed terminal orbit. The inverse fiber of any prefix consists of 2^L word extensions, including the marker at zero. This is a compatible finite-poset tower with parent maps given by prefixes, and the separate Collatz dynamics given by suffixes. Subdividing the dyadic-level jumps by intermediate word lengths recovers the ordinary binary prefix tree, whose non-root internal vertices have undirected degree 3. A finite quotient with graph cycles (e.g. a Moore girth-five graph) cannot itself be that ranked unique-parent tree; its new joins must be specified and lifted. This is a precise reason a 3->5 count or finite girth does not by itself furnish a global integer descent.

Limitation: finite prefixes always exist even for arbitrarily long all-odd histories, e.g. positive x=2^h-1. The infinite all-odd address corresponds to the 2-adic integer -1, not a positive integer. Hence compactness in the prefix tree is not well-foundedness on physical positive starts. The compiler neither proves Collatz nor Chan–Pak's general odd-count realization nor the finiteness of Fermat primes. A novel convergence certificate must distinguish positivity and physical height from 2-adic compatibility.

## 3. Complete archived five-site vanishing proof

In the archive normalization W(r)=sum_perms product(r+S_uv/2), where S_uv=1 on a forward arc, -1 otherwise, the established odd-cycle expansion gives W(0)=1-c3+2c5 at n=5 and H=1+2c3+2c5. If c3 is odd, then c5=(c3-1)/2 and H=3c3, as follows without a census.

If not strong, SCCs are linearly ordered and cycles stay inside them. A nontrivial SCC has >=3 vertices; a strong 4-tournament has scores 1,1,2,2, hence c3=2. The only odd case is one 3-cycle, c3=1,c5=0.

If strong, all scores lie in {1,2,3} and sum to 10. The number of ones equals the number of threes, say k=0,1,2. The triangle identity c3=binom(5,3)-sum_v binom(s_v,2) gives c3=5-k. Odd cases k=0 or 2:
- k=2: the two score-one vertices l1,l2 have l1->l2, and l2's only outneighbor is x among the other three. Every Hamilton cycle must have l1,l2,x consecutive. Of remaining y,z take y->z by naming. If y->x then y beats all four others (including l1,l2), contradicting strength. So x->y and there is exactly one Hamilton cycle l1,l2,x,y,z,l1.
- k=0: regular 5-tournament. Fix v, name its two outneighbors a->b and inneighbors c->d. Then b must beat c,d; d must beat a; a must beat c. Thus all edges are determined. The only Hamilton cycles begun at v are v,a,b,c,d,v and v,b,d,a,c,v (each remaining choice can be checked from the displayed arcs). So c5=2.
In all three odd cases the formula follows. No claim at n>5.

The archived total-sum cancellation also has an exact marked extension. Fix an arbitrary oriented simple graph G on n vertices, orient all missing pairs independently and fairly. Then E[W(0)] is 2^(-(n-1)) times the signed sum of spanning paths of the *underlying fixed graph*, over both directions of each, with sign product of fixed arcs. A permutation involving any unfilled edge has expectation zero since no pair is used twice, and otherwise has its fixed sign. In particular if G is a tree (n>=2), only a path-shaped tree can give nonzero odd-n expectation, since a spanning path uses n-1 edges and therefore uses the entire tree; at even n reversal cancels. For the fixed positive spine, E[W(0)]=2^(2-n) at odd n, zero even n. For ALL uniformly random tournaments with no fixed edges, E[W(0)]=0 at every n>=2. This specifies the physical fixed-edge condition behind the source's total sum.

## 4. Independent replay
Exact JavaScript enumerated every labelled five-site tournament (1024), with 120 permutations each. The 384 odd cases break down c3=1:120, c3=3:240, c3=5:24. All signed sums equal 16(1-c3+2c5), and all odd cases satisfy the claimed identities. Literal permutation enumeration R_d for d=1..7 returned 3,5,9,17,33,65,129. For every residue at h=1,2,4,8,16 (65,814 total), actual shortcut iteration gave a distinct parity word, the recursive compiler decoded it exactly, and both half-word maps were checked. These are controls; the arguments above are all-order proofs.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352 (endpoint language clopen closure; physical macro obstruction distinguished from symbolic occurrence).
- https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d (two-ended ballot checkpoints; keep prefix and transported suffix separately).
- https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac (Mersenne and Lucas fractal chains; the Fermat product here is an actual path decomposition).
The marked branching/merging question in the Slack thread 1798689293.158579 is the motivation: a theorem preserves two actual maps, not just counts.
