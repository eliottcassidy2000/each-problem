# Every positive seven-cycle count has a strong O(k^(1/7))-site realization

Extend the peer's [strong five-cycle compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798393579393429) to the next odd length, where a simple fixed additive weight is no longer enough. We use a residue compiler at a lower scale, keeping the three-cycle overhead exactly. This is an actual strong tournament construction, not a Hamilton-count or Pollock conjecture claim.

Write c_j(T) for the number of directed simple cycles of length j modulo cyclic rotation. For any tournament A of order n, let C3[A,x,y] be the cyclic join of A and two singleton ports. It is strong. Each cycle crossing the A boundary uses both singleton ports, one increasing-in-path run in A, and for a 7-cycle this run is a Hamilton path on a 5-subset of A. The odd-cycle packing identity H(U)=Σ_P 2^|P| on a 5-subset has only the empty pack, triangles and pentagons. Therefore
c7(out)=c7(A)+Σ_{|U|=5}H(A[U])
=binom(n,5)+c7(A)+2c5(A)+2 B_n c3(A),  B_n=binom(n−3,2).
Under ordinal joins, all three cycle counts are additive; ordinal singleton padding does not change them.

Define V(A)=c7(A)+2c5(A), W_n(A)=V(A)+2 B_n c3(A). We need an ordinal join on exactly n sites with W_n=K=k−binom(n,5). The atoms are:
- one-return transitive board on 5 sites (reverse first-last edge): V=2;
- one-return board on 7 sites: c7=1,c5=binom(5,3)=10, so V=21;
- directed triangle: V=0,c3=1, hence W_n=2B_n;
- D_t=C3[L_t,L_t,L_t] for three transitive t-shores. For j=3,5,7 the one-wrap choices have one nonempty increasing run on each shore. Longer cycles may make multiple wraps, so use only the following growth fact: the one-wrap choices with sizes 3,2,2 supply Ω(t⁷) seven-cycles, the elementary total upper bound is O(t⁷), and all c_j(D_t) are polynomials in the binomial basis with nonnegative integer coefficients: choose the j-site shore occupancy, then count cycles on that induced three-shore type. Thus for t≥7, V(D_t)=Θ(t⁷), c3(D_t)=t³, and W_n(D_t)≥c t⁷; ratios W_n(D_(t+1))/W_n(D_t) and V(D_(t+1))/V(D_t) are bounded by an absolute constant, uniformly in n. No incorrect one-wrap-only c7 identity is needed.

**Lemma 1 (small residue compiler).** Every integer r≥20 is V(A_r) for an ordinal join using O(r^(1/7)) sites. Indeed 2 and 21 give every r≥20. For r large choose the largest t≥7 with V(D_t)≤r−20, subtract, and repeat until no such t. The bounded growth ratio subtracts a fixed fraction of r−20 each time when feasible; since t≤C r^(1/7), summing geometrically gives O(r^(1/7)), with the final bounded residue filled by the two small atoms.

**Lemma 2 (reserve compiler at fixed n).** Choose n=ceil(C k^(1/7)) with a universal sufficiently large C. For all sufficiently large k, K>0, K~k. Fix small constant δ=1/100 and reserve R=ceil(δ n³). While possible choose largest t≥7 with W_n(D_t)≤K_remaining−R and subtract it. As above the surplus above R shrinks by a fixed fraction, the total vertex count of dense atoms is O(k^(1/7)) with constant independent of n, and the final surplus above R is <W_n(D_7)=O(n²). Choose C large enough that dense atoms occupy at most n/2 sites. The remaining target L lies in [R,R+O(n²)].

Choose integer r in [20,2B_n+19] with r≡L mod2B_n. Use Lemma 1 to build a residue board A_r of O(n^(2/7)) sites. Its V is r and its c3 is O(n^(6/7)) by the trivial cube bound. Hence its W_n=r+2B_n c3=O(n^(20/7))=o(n³), strictly below L for large n. The remaining nonnegative target is divisible by 2B_n; fill it with that many triangle atoms, costing 3(L−W_n)/(2B_n)≤(3δ+o(1))n sites since 2B_n~n². All atoms fit within n, and ordinal singleton padding reaches exactly n.

The final two-port cyclic wrap has exactly k seven-cycles and O(k^(1/7)) sites. For finitely many small positive k below the threshold, use the standard strong increasing-chain/backward-chords board on k+6 vertices, which has exactly one simple cycle per consecutive interval of each length≥3; hence exactly k seven-cycles. Enlarging the universal constant covers this finite range. The exponent is optimal because every N-site tournament has O(N⁷) seven-cycles.

The key new ingredient beyond the five-cycle construction is the lower-scale residue compiler: the c3 overhead is O(n²) per triangle, but the independent V-residue costs only o(n³) while the final triangle bank fits linearly. This is an all-positive-k result for length 7, not a theorem for arbitrary odd length.

Independent finite replay: enumerate directed simple cycles with their least-labelled vertex fixed at the start, traversing unused vertices until the target length and testing the closing arc. For all 530 ordinary tournament representatives of orders 3 through 7, the literal expanded C3[A,x,y] seven-cycle count equals the primitive formula above. The all-order compiler uses the identity, not extrapolation from this replay.
