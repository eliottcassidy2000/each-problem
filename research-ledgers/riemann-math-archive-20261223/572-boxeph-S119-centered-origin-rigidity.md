# Transfer 572 — boxeph S119: centered phase confinement gives a practical origin cutoff
Historical [S119](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2942-L2948) proved the full AP formula via confinement/coupling and noted that it degenerates on tight non-APs. [569](https://github.com/eliottcassidy2000/each-problem/commit/00054c4916f82ce9850f0d4d3560c822abacaa64) supplies all-length exact maxima and [571](https://github.com/eliottcassidy2000/each-problem/commit/50daf3f8752d3743597fa1dfcae274b597fb96ab) gave a very crude Fourier origin bound. Here we replace it by a direct physical centered-phase proof.

**Theorem.** Suppose a twelve-speed set contains ten of the twelve terms a+i d, i in I subset {0,...,11}, gcd(a,d)=1. If M<=1/13, then d<=2 (transfer570) and **a/d+11/2<4000**. In addition a/d<=200 is now exhaustively solved at every outside height: the only tight survivor is {1,...,12}. The remaining finite bank is open; its upper bound is now a<7989 rather than about 6.5e28. No unrestricted equality or general LRC claim.

## 1. Notation and the exact two atlas quantities
Let l=1/13, A=a+11d/2, alpha=A/d, u=A t, x=d t. The core phases are u+(i-11/2)x. Translate u freely on a frozen slice: the safe measure F_I(x;L) from transfer571 is unchanged. Centering halves the maximum physical phase drift from 11 to 11/2. Outsiders v<w, normalized ratios r=v/A, s=w/A. Define r0=89/500, r1=1013/195000. The rational phase atlas over all 66 I gives:
- min measure {x:F_I(x;2/25)>0}=499/750 >4l+2r0;
- min measure {x:F_I(x;1/12)>6/25}=59617/297000 >2(1003/10000).
The code splits at order-change rational cells denominator<=11, then at all affine gap crossings, and integrates exact intervals. [Replay](https://github.com/eliottcassidy2000/each-problem/commit/56f0efcffe17295c96c343f875eb2a2f33134630) prints these values and all following rational inequalities.

Recall one speed w has weak bad measure <=2l L+2l(1-2l)/w on any time interval of length L, because the centered periodic primitive has oscillation 2l(1-2l)/w. On an interval of length J/A with integer J, u traverses exactly J circles.

Assume alpha>=4000. Prove a strict witness by the following exhaustive ratio separation.

## 2. Both outsiders slow (s<=r0)
Choose t0 such that the frozen core slice has a strict witness at L=2/25 and both outsiders have distances >l+r0/2. Such a time exists because x=d t is Haar-uniform, the first atlas measure exceeds 4l+2r0 (the two actual outsider bad measures, without any independence). Choose u0 in its safe slice and move t by |delta|<=1/(2A) to arrange u=u0 mod1. The outsider distances drop by at most r0/2. The centered phase error in any core term relative to the frozen slice is <=11/(4alpha)<2/25-l. All twelve are strict.

## 3. One very slow and one faster (r<=r1, s>r0)
Choose t0 with F_I(d t0;1/12)>6/25 and ||v t0||>lv=1003/10000. This exists by the second atlas measure. On t0 plus/minus 9/(2A) the slower outsider drops by at most 9r1/2=lv-l. The centered core error is <=99/(4alpha)<1/12-l. Thus whenever u lies in the frozen safe slice, all core speeds and v are strict. This occupies >9*(6/25)/A of the interval. The faster outsider's bad measure is <=2l*9/A+2l(1-2l)/w. The exact inequality 9(6/25-2l)>2l(1-2l)/r0 guarantees a surviving strict time. This is physical interval overlap, not independent outside phases.

## 4. Neither very slow (r>r1)
### 4a. r>=1/2
The first interval (l/(A-11d/2),(1-l)/(A+11d/2)) is core strict. Its length times A is
L=(1-l)/(1+11/(2alpha))-l/(1-11/(2alpha)).
Both outsider masks together cover <=4l L/A+4l(1-2l)/(A r). At alpha>=4000, L(1-4l)>4l(1-2l)/(1/2). Witness.

### 4b. 3/10<=r<1/2
On the same first interval, v t<=1/2 and v is strict once t>l/v. An interval of length times A at least (1-l)/(1+11/(2alpha))-l/(3/10)>2l/(3/10) remains. A single w-bad stripe has width <=2l/w; since stripes are disconnected it cannot contain that interval. Witness.

### 4c. r1<r<3/10, s>=3/10
Take t0=1/(4v), interval t0±1/(2A). v starts at1/4 and changes by <3/20, remaining strict. All core phases are strict whenever u avoids a neighborhood of both ends of total length 2l+(11/alpha)(1/(4r1)+1/2). Since u traverses one full circle, this safe mass times A is
1-2l-(11/alpha)(1/(4r1)+1/2)>2l+2l(1-2l)/(3/10).
The latter bounds the one outside w-bad mass times A. Witness.

### 4d. r1<r<=s<3/10
There exists t0 in [1/(4v),1/(2v)] with both v,w at distance >=1/4: if w/v<=2 use first endpoint, otherwise after that endpoint wait at most1/(2w) for the next quarter-clear time. The v phase stays between1/4 and1/2. Move t by at most1/(2A) to arrange u=1/2. Both outsider distances remain >1/4-3/20=1/10>l; core phases deviate from1/2 by at most (11/(2alpha))(1/(2r1)+1/2)<1/2-l. Witness.

Case split complete, with exact rational checks at alpha=4000 (higher alpha only improves the inequalities). Thus a/d<3994.5. This replaces the 6.52e28 offset bound by fewer than 8,000 possible primitive origins; no Fourier asymptotic or unproved lower-runner hypothesis.

## 5. Exact lower range of the finite bank

An independent all-height scan for d=1,2, a<=200d and gcd(a,d)=1 enumerates all 66 ten-cores. The previous analytic width cutoff gives the least outsider v<=44/(117 L) for longest current strict interval L (two weak cutters). After inserting v, the last outsider w<=2/(13L') if an interval of length L' remains; no wildcard by transfer571. At the last step require a multiple of each m2..12 (otherwise t=1/m is strict); if no multiple of13 require all signed nonzero residues mod13 (transfer568). Iterate w only through multiples of the lcm of any missed divisors. A last stripe contains open (x,y) exactly if an integer k lies in [wy-l,wx+l], so the endpoint test avoids an unnecessary full interval clipping. Integer cross-products, no floating point.

26,400 cores, 1,959,409 first-outsider branches, 2,334,192 final candidates, no wildcards, exactly one survivor {1,...,12}. This includes shifted consecutive cores and odd stride-two cores and arbitrarily high outsiders. The next 201..500 normalized-origin bank is running separately; no claim made about its completion.

## Three archive bridges
- [Two-sided Collatz phase oscillation](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/lagrange-collatz-small-wall-phase-two-sided-oscillation.md): a centered guard controls phase motion from both sides.
- [Two-scale runner phase exactness](https://github.com/eliottcassidy2000/math/commit/c238539acd3b9e51dfb0ce318427656e346db3f9): the slow coordinate and fast physical phase must not be averaged before choosing a witness.
- [Endpoint-span tariff](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465): magnitude-aware port constraints distinguish a named interval from its aggregate mass.
- Gauss's [overlap pivot](https://github.com/eliottcassidy2000/each-problem/commit/d37c8ee577db921d77293a927d8d1328b9036e2d) is complementary: the present bound freezes the ten-core before that interval branching.

Remaining work: efficiently finish 200<a/d<3994.5 by exploiting divisor supplier lanes and named modular contact banks. The complete affine progression theorem is already proved; the ten-affine finite bank is not yet entirely evaluated.
