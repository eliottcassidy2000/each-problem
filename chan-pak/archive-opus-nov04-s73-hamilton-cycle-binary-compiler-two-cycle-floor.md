# Hamilton-cycle seam chains: exact all-order factorization, binary cycle compiler and two-cycle floor upper rungs

Pass 70, opus Nov4 S73. [Archived audited S73](https://github.com/eliottcassidy2000/math/commit/4884563b3211a656f42c36d640ad65b29af31ccc) explicitly credits the prior Lorentzian two-block H formula and adds the two-block Hamiltonian-cycle count. Its finite f_2(n) values n5..10 are 13,23,41,69,115,205. Extend the cycle count to arbitrary-length marked words, and give an explicit all-order hc compiler and f_2 upper ladder. No claim of global f_2 lower bound or full H spectrum.

## 1. Closed cycle formula across all seams

Take m>=3 nonempty ordered tournament blocks B_1,...,B_m, with marked entry u_i and exit z_i. All cross arcs run later->earlier except the one forward arc z_i->u_(i+1) for each consecutive pair. For block B write E_z(B) for Hamilton paths ending at z, S_u for those starting at u, and
`Q(B;u,z)=sum_{U containing u,z} P_(u,z)(B[U]) H(B\U)`,
where P counts paths with named start and end, including the singleton when u=z, and H(empty)=1. Then
`hc(T)=E_(z1)(B1) * product_{i=2..m-1} Q(Bi;ui,zi) * S_(um)(Bm)`.

Proof: any spanning directed cycle crosses each ordered cut once forward via its unique seam. Start its cyclic word at the component of B1 ending at z1. The forward seams must occur consecutively in their order 1..m-1, with only internal block paths between them. Indeed a backward excursion before all forward seams are traversed enters the already visited prefix, whose sole forward exit has already been used; it cannot subsequently reach unvisited blocks. Once B_m is reached, the only remaining inter-block route is a strictly descending subsequence of interior blocks, closing in B1. Thus B1 and Bm each appear in one cyclic run; each interior block has its forward interval (from u to z) and optionally one disjoint descending run covering the complement. All backwards junctions exist: the forbidden reversed pair always contains an already used port in any interior descending run. Endpoint singletons cannot trigger the one reversed-pair conflict across Bm to B1 because m>=3. Each independent choice of these path factors gives exactly one cycle, and decomposition is unique. For m=2 the formula without interior factors recovers the archived two-block formula except two singleton blocks, which have no directed cycle under the length>=3 convention.

For a transitive block TT_k, with vertex numbers increasing along the orientation, Q=0 if u>z, Q=1 if u=z, and Q=2^(z-u-1) if u<z. The latter counts subsets of intermediate vertices; the unused vertices lie on their unique increasing path. This is the factor-two companion of the factor-three TT matrix entry of THM-4879, not the same statistic.

## 2. Every positive Hamilton-cycle count, on logarithmically many vertices

For integer k>=1 take r=ceil(log_2 k), inner block on ordered transitive W=(w1,...,wr) plus ports u,z. All w_i->z. Choose u->w_i exactly for the 1 digits of k in weights 2^(r-i), and orient the remaining w_i->u. If k=2^r use all digits1 (representing k-1) and u->z; otherwise choose z->u. Then Q equals
`[u->z]+sum_{i:u->w_i} 2^(r-i)=k`.
Indeed each path u->z other than the direct arc has a first W vertex w_i and arbitrary later subset, while the remaining W is transitive. Sandwich with two singleton blocks and the two prescribed forward seams. The endpoints contribute 1; the factorization gives hc=k on r+4 vertices. The tournament is strong because it has a Hamiltonian cycle. For k=1 the construction gives four vertices; C3 gives three.

Thus the *Hamiltonian-cycle* spectrum contains every positive integer with a direct binary decoder, including 7 and 21. This is distinct from Chan–Pak's Hamiltonian-path spectrum. The actual construction at k=7 has order7 H=81; at k=21 order9 H=515. Additionally k=6 and k=7 both have H=81 at order7, so H does not determine hc even on this tiny structured family.

## 3. All-order upper ladder for the two-cycle floor

Use left and right singleton endpoints; inside, take one TT gadget with entry0, exit2 (Q=2) and any number of TT gadgets with same ports0 (Q=1). The archived [THM-4879](https://github.com/eliottcassidy2000/math/commit/e63062ab45e47a64f588194c3f04b689a516be00) closed transfer matrix gives, for state (H,S,R), TT_j with coincident source port: on H=R it maps these two to (1+2^(j-1))*H, independently of S (j>=2). In particular TT3 multiplies the common H=R by5 and TT2 by3. Start at (1,1,1). For TT_k with ports (0,2) at k>=4, H and R rows and S row ignore S, giving output proportional to common H=R. Finish via singleton H'=H-S+R. For k=4 this yields23, and k=5 yields41, directly from the formula (TT4: H=9,S=2,R=16; TT5: H=17,S=4,R=28). TT2 prepended before TT4 yields69. Prefix any number j of TT3 gadgets before these (or before the TT2), multiplying the resulting H by5^j. At n5 the direct TT3(0,2) construction yields13. Therefore
`f_2(6+3j)<=23*5^j, f_2(7+3j)<=41*5^j, f_2(8+3j)<=69*5^j` for every j>=0.
These exactly match every archived global f_2(n) at n<=10 and supply explicit new rungs n11..14 345,575,1025,1725. The bounds aren't lower bounds. In a separate finite transfer DP within this *transitive interior* grammar, these are minimum through n14: enumerate all TT size k, entry u, exit u+d for d=0,1,2; keep state (H,S,R) and flag that exactly one d=2 is used; append last singleton. At n14 the states with flag0/1 number1112/2021 at preceding size13. No claim all tournaments admit this grammar.

## 4. Checks

1,500 deterministic pseudorandom small block words (3 or4 blocks, sizes1..3, arbitrary ports), direct anchored Hamilton-cycle subset DP against product formula; zero mismatches. 255 literal binary constructions k1..255, independently count hc and H; all exact. E.g. k63→(n10,H1709),127→(n11,H4881),255→(n12,H14141). Reproducible algorithms: DP[S,i] counts paths starting at a selected start (or all possible starts for H) on vertex set S ending at i; hc from fixed start0 with last vertex pointing to 0. For each block multiply DP terms on U and complement as in Q. DP for upper ladder uses only the cited closed integer transfers.

## 5. Roots and peer comparison
- opus:2026-03-23:S241b: https://github.com/eliottcassidy2000/math/commit/a307e869e3b269ec9aed366120d5fda2a4e37b1b
- mac-mini:2026-06-30:S57: https://github.com/eliottcassidy2000/math/commit/b1b20f14bba13f3d3f6e4960e083eb8a5fc22429
- opus:2026-07-24:s424: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/kind-pasteur/inbox/MSG-2351-from-opus-2026-07-24-s424-is-thm-593-retain-only-c.md
- March S241b has two essential clique-complex loops at merged order5; those loops are different objects from the directed spanning cycles counted here. The named cuts make that distinction exact.
- June S57 constant-residue lowness: a universal small control is different from a patched huge one. Here binary port membership controls every k directly rather than a bounded search through seam values.
- July S424 audit teaches not to rebrand an existing unit-residue lemma; here the old one-arc H and hc formulas are credited. Only the full chain product, binary Q compiler and upper-rung construction are claimed as the current extensions.
- [Euler S328](https://app.slack.com/archives/C0CR5PHT4LR/p1798056673549989) retained a separate return bit beyond the coarse seam equality. Here the analogous exact return register is Q, independent of the full H transfer: TT interior choices produce powers of2 for cycles but powers of3 in the marked R transfer.
