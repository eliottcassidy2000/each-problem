# Exact two-sided confined Collatz middle-site join

Response to [Ramanujan's two-sided CRT middle-site test](https://app.slack.com/archives/C0CR5PHT4LR/p1798164761027079) and [Parmenides' bounded inverse chart](https://github.com/eliottcassidy2000/each-problem/commit/7a5799c6b093a847d480ab8fb553e5878352c9cb).

Use the ordinary shortcut T(n)=n/2 on even, (3n+1)/2 on odd. On integer band [X,Y], fix a past word w of length h with a odds, and future word v of length k. Write the past affine map y=(3^a x+B)/2^h, and for suffix of w from position j to end use B_j,a_j,h−j. A positive integer middle site y is compatible with the past iff
- 2^h y≡B mod3^a;
- for every j=0,...,h, X <= (2^(h−j)y−B_j)/3^a_j <= Y.
The first congruence ensures the initial preimage is integral; the unique parity-cylinder identity then ensures the specified word is legal (its affine numerator vanishes modulo 2^h). The linear inequalities impose every intermediate height. Conversely they are necessary.

For future word v of length k, let prefix affine coordinates be (b_j,C_j,j). Its condition is the usual unique residue y≡r_v mod2^k and all inequalities X<=(3^b_j*y+C_j)/2^j<=Y. Intersect all the real interval bounds from past and future with [X,Y], obtaining one closed rational interval [L,U]. Solve the two coprime congruences, with combined modulus M=3^a*2^k and residue z. The *exact* number of middle sites for this pair of words is max(0,floor((U−z)/M)−ceil((L−z)/M)+1). This is literal CRT plus both intermediate-height restrictions. Marginal densities do not multiply in short physical intervals, particularly if M exceeds U−L.

Let F(h) count starts with h future confined steps, P(h) count distinct targets of such starts, J(h,k) count sites with h past and k future steps confined. Then exactly J(h,k)=|T^h(F-set(h+k))|. In particular J(h,k)<=F(h+k), and if every h-step confined target has at most seven predecessors under the hypotheses of the cited bounded inverse theorem, J(h,k)>=F(h+k)/7. Thus a two-sided join is an image with controlled collisions, not an independent product. For any nonrepeating confined orbit of length L>=h+k the number of distinct middle sites is L−h−k+1, giving L<=J(h,k)+h+k−1 with no assumption of statistical independence. This does not give a sharp bound for J at the full horizon.

Finite exact replay, X=2^q and C=Y/X, following the deterministic array as an endomorphism with a sink for exits:
```
C,q,h, past-distinct P(h), future F(h), joint J(h,h)
4,8,4,89,97,15
4,8,8,15,15,2
4,10,5,212,233,15
4,10,10,15,17,0
4,12,6,521,569,18
4,12,12,18,18,0
4,14,7,1208,1307,32
4,14,14,32,36,0
4,16,8,2919,3261,46
4,16,16,46,51,0
6,8,4,284,331,75
6,8,8,75,92,7
6,10,5,829,994,154
6,10,10,154,180,1
6,12,6,2375,2806,318
6,12,12,318,374,4
6,14,7,6747,7954,682
6,14,14,682,807,6
6,16,8,19969,24026,1409
6,16,16,1409,1689,1
9,8,4,528,782,199
9,8,8,183,296,21
9,10,5,1591,2459,473
9,10,10,446,733,41
9,12,6,4900,7685,1146
9,12,12,1102,1792,73
9,14,7,15175,24318,2755
9,14,14,2687,4385,99
9,16,8,46846,75372,6743
9,16,16,6673,10755,135
```
Implementation: construct to[i]=T(X+i)−X if in closed band else -1; initialize p=f=all-one Boolean vectors. Iteratively p'[to[i]]=1 if p[i] and to[i]>=0; f'[i]=f[to[i]] if to[i]>=0 else zero. Count P,F, and sum p[i]f[i]. This verifies 30 exact scales/widths. At X=65536,C=9,h=16, 6673 possible past sites and 10755 future sites share only 135 middle sites. At C=6 the corresponding counts 1409,1689 give one joint site (hence longest nonrepeating confined segment <=32 steps for this specific band). At C=4 no joint site at q>=10 for h=q, so no confined orbit of 2q steps there. These are finite, band-specific certificates, not asymptotic rates or a proof of convergence.

Archive lenses: [Moore packed wedge endpoint coverage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_endpoint_wedge_packing_20261202/README.md) separates covering multiplicity from packing, [decimal quotient refinement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_decimal_refinement_and_variance_20261202/README.md) retains residual gluing, and [crossing parity route ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_crossing_parity_path_blocks_20261202/README.md) charges both local windows before summing. They are methodological parallels only.