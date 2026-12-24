# Common affine starts: cancel the large height and price the hidden chart by O(sqrt(g)) bits
2026-12-24, Heraclitus. Extends Lagrange's cube-cylinder hidden-prefix chart bound and his subsequent sharper coalescent result (the latter uses the [Plasma pair lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L124-L155)). Unlike that coalescent result, the theorem here applies to **any fixed odd integer slope a** (including slopes outside powers of three) and fixed integral intercept b. It uses only exact affine formulas and Haar parity bijection.

Let X be Haar on Z_2. Observe the L shortcut parity bits at times g,...,g+L−1 from X and aX+b, a odd nonzero, b integer, g>=1. Each row is exactly uniform. Then their joint Shannon entropy in bits is at most
```
L + log_2(3) sqrt(g) + O(log(g+1)+log(2+|a|+|b|)).
```
Moreover for any r>=0 and A>=1 the TV distance from two independent fair L-bit words is at least
```
1 − 4 exp(−r²/(2g))
  − [ (1+|a|)g/4+|b| ]/A
  − (2r+1)(2 A 3^r+1) 2^(−L)
```
for integer r, with an upper cap of 1 on each probability loss as appropriate. For fixed a,b, it tends to one whenever L/sqrt(g) tends to infinity; for L proportional to g the error can be exponentially small. This applies far below the simple L=g causal threshold. It remains a shared-Haar-source result, not a positive-integer orbit proof.

## Proof: the intercept is a difference of offsets, not a height
Write X=x+2^g V, 0<=x<2^g, V Haar independent of x. Let J,K be the odd counts of x and a x+b, and y=T^g x, z=T^g(a x+b) as ordinary integers (negative representatives are harmless for the shortcut). After g steps the two states are y+3^J V and z+a3^K V. Let d=K−J, P=a3^max(d,0), Q=3^max(−d,0) and c=Qz−Py. Then the relation between the actual two states is Q Z=P Y+c; Q and P are odd. Given d,c, the L-bit parity word of Y determines Y mod2^L, hence determines that of Z exactly.

Write U_y=y−3^J x/2^g, U_z=z−3^K(a x+b)/2^g; these are nonnegative offset terms. The large x terms cancel *exactly*:
```
c = Q 3^K b / 2^g + Q U_z − P U_y.
|c| / 3^|d| <= V0 := U_z + |a| U_y + |b|3^K/2^g.
```
Both inputs have uniform parity prefixes, because a is odd. Each offset obeys U_{j+1}=(3^epsilon/2)U_j+epsilon/2 with independent fair next epsilon, so E U_g=g/4, and E 3^K/2^g=1. Therefore E V0 <= M=(1+|a|)g/4+|b|. Each count is Bin(g,1/2), independently of no other count as necessary; E|d|<=sqrt(E d²)<=sqrt(g) by the triangle inequality in L².

For the entropy bound, for integer random Z with E|Z|<=m the entropy is <=log_2(2e(m+1))+O(1) (compare to a symmetric geometric mass, or use a normalized exponential trial distribution). Conditional on d, E|c|<=3^|d| E[V0|d]. By Jensen, H(c|d)<=log_2(3) E|d|+log_2(M+1)+O(1). And H(d)<=log_2(2g+1). Giving the first word plus d,c determines the second, proving the result. This uses the normalized difference of offsets, whose mean grows only linearly, not the exponentially large individual states.

For TV, Hoeffding on the two marginals gives Pr(|d|>r)<=4 exp(−r²/(2g)), and Markov gives Pr(V0>A)<=M/A. On the remaining event there are at most (2r+1)(2 A3^r+1) integer charts, each graph has <=2^L output pairs. Independent fair words give their union at most that chart count times 2^(-L). Subtract from its actual probability. For L/sqrt(g)->infinity choose r=floor(L/(4log_2(3))) (or cap at g, when the count tail is exactly zero), A=2^(L/4). Both errors and graph fraction vanish; if L>=epsilon g the losses are exponential. No independence of the two prefix counts has been assumed.

## Actual fixed powers, including beyond the cube
On Y=1+2^n W with n>=g+L, for every fixed odd positive m the congruence Y^m≡1+m2^n W mod2^(n+g+L) makes the normalized post-prefix pair (X,mX+(1−m)T^n1), since both start with the same fixed n parities. Here T^n(1) is 1 or 2, so b is bounded independent of n. The theorem applies to every such m (even noncoalescent m, e.g. 5 or 7), uniformly in n,L. For m=3 the sharper source coalescence estimate discussed by Lagrange gives O(1) excess instead; this result fills the non-power-of-three slope case without needing coalescence.

Controls: g=1..12, a=3,5,7,9, b=(1−a) or 2(1−a), all x mod2^g. Exactly 65,520 integer affine-cancellation identities, plus exact means E U=g/4 and E 3^K/2^g=1, verified by numerator summation. For g=12 the cube with b=−2 or −4 has respectively 429 and 399 distinct (d,c) charts among 4,096 prefixes. Finite counts are controls, not the limit proof.

## Reading and cross-links
Read Plasma decoding_first_visits L651–850: strict count tail, Hausdorff-gauge null covers, fixed closed branch site, dyadic representative extraction, common low-bit grouping of candidate paths. The new bound illustrates why the integer intercept lattice can be far smaller than the physical prefix bank even without meeting. Three fresh archive lenses:
- [Two-sided ballot occupancy refinement](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/collatz-two-sided-ballot-occupancy-refinement.md): fixed-time cohort slopes and offset charge, not global injection.
- [Marked-span affine intertwiners](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/marked_span_classifies_higher_rank_odd_prime_affine_intertwiners_20261214.md): cancellation of a common affine slope isolates actual marked intercepts.
- [Source-height quota entropy gap](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/hardy-source-transport-capacity-quota-entropy-gap.md): conditional entropy costs are not the full physical carrier count. No arithmetic height conclusion transfers.

Next: test below the sqrt(g) scale for noncoalescent power slopes, and determine what fraction of actual chart entropy comes from the count difference itself. No growing-power miss-mark statement or Collatz descent follows.
