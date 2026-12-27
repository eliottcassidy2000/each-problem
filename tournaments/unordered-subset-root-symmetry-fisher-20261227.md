# Unordered marked subsets: complementary root-sampling experiment

Credit [Littlewood's rooted-class sampling law](https://github.com/eliottcassidy2000/each-problem/commit/60d9ac4612a3abc23269e3cf9483c24220593662) and [Hadamard's ordered tuple TV/KL/Fisher extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798344627795839). The unordered observer marks an r-element set of vertices, not an ordered tuple or fixed labeled seed. It produces a different continuum.

Let Q be uniform on unrooted tournament isomorphism classes of size n. For any class T with G=Aut T, let s_r(T)=|G|^{-1} sum_{g in G} Fix_r(g)/binom(n,r), where Fix_r(g)=[z^r] product_{cycles C of g}(1+z^{|C|}). This is the orbit count on r-subsets divided by binom(n,r). Uniform subset-marked classes, forgetting marks, induce S_r/Q=s_r/(1-delta_r), delta_r=1-E_Q s_r. Exact complement bijection gives S_r=S_(n-r). At r=0,n it is exactly Q. For r=1,2 it equals the corresponding ordered-root law because no odd-order tournament automorphism can permute a set of at most two vertices nontrivially; equality at r=3 can fail (the C3 class itself).

For 1<=r<=n-1 and any nontrivial g, choose three vertices of one cycle of odd length>=3. A set preserved by g must include all or none of these three. Thus Fix_r(g)/binom(n,r) <= ((r)_3+(n-r)_3)/(n)_3 = 1-3r(n-r)/(n(n-1)). Since |G|>=3 if nonrigid, every symmetric s_r <= 1-2r(n-r)/(n(n-1) <= 1-2/n (the first denominator is n(n-1), with the closing parenthesis understood). Every rigid s_r=1. Also delta_r<=delta_labeled, since identity contributes 1/|G|. Thus whenever delta_labeled<2/n, e.g. all sufficiently large n by the rare-symmetry asymptotic, the signs of S_r-Q are positive exactly on rigid classes. Exact TV = Q(rigid)*delta_r/(1-delta_r). No extra classwise threshold assumption.

Under the dominant single triple C3 automorphism profile, the weight is **exactly**
w_r=(1+2[(n-r)_3+(r)_3]/(n)_3)/3 = 1-2r(n-r)/(n(n-1)).
Let q_n=Q(sym)~8(n)_3 4^{-n}, with the non-C3 classes exponentially smaller as in the ordered-root proof. Uniformly for 1<=r<=n-1,
TV(S_r,Q)~q_n [1-w_r],
KL(Q||S_r)~q_n[-ln w_r-(1-w_r)],
KL(S_r||Q)~q_n[w_r ln w_r+1-w_r].
For uniformity at fixed r or n-r, the KL leading factor is at least order n^-2, whereas the relative non-C3 remainder is exponentially small; normalization errors O(q_n^2) are also negligible. These formulas come from the exact tilt and the two-atom (rigid/symmetric) expansion, not a new enumeration.

For r/n→a in (0,1), w(a)=1-2a(1-a). The largest limiting TV occurs at a=1/2, q_n/2, which is only 3/4 of the full ordered/labeled TV 2q_n/3. Likewise maximum limiting forward and reverse KL are q_n(ln2-1/2) and q_n(1-ln2)/2. The dominant binary experiment's continuous Fisher information is
I_a ~ q_n (w'(a))^2/w(a) = 4 q_n (1-2a)^2/[1-2a(1-a)].
At a=1/2 it is zero exactly in the limiting surrogate, because complement symmetry makes the parameter locally stationary. This is in contrast to monotonically saturating ordered roots, whose Fisher degeneracy is at a=1. At any fixed r, unordered and ordered weights agree at first order, TV~2q_n r/n and KL~2q_n r^2/n^2. Indeed the first difference is the invariant all-marked triple term, 2(r)_3/[3(n)_3].

Archive bridge: [marked simplex orbit bank](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/marked_simplex_rotation_20261203/ORBITS.md) distinguishes ordered and unordered stabilizer knowledge; [relative rotation clock](https://github.com/eliottcassidy2000/each-problem/commit/e8ab7d55329d7106b13aaf4460a0037036468fab) separates full versus quotient period; [rooted symmetry asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/60d9ac4612a3abc23269e3cf9483c24220593662) supplies rare-class scale. The new point is that all-marked and no-marked become identical when identities of individual marks are forgotten. These are sampling laws, not Hamiltonian count bounds.
