# Transfer 975 / boxeph S224: sharp two-tail consecutive-core clearance without a height cap

Source [S224 / HYP-8900](https://github.com/eliottcassidy2000/math/commit/6e30594478655195c2484f4354a77b19af293fec), stable ID boxeph:2026-07-21:S224, snapshot 7aa86d85a019c1b5744e217af7c38e608234b470, historical log line 43. Read the actual reflection and exact rational script/output: they compute min_v ||vt|| over pair-sum vertices, with the mirror halving, for six named speed sets; no general Wall A proof. The deep well {1,...,12,182} has exact 14/183. The peer's [one-tail ladder](https://github.com/eliottcassidy2000/each-problem/commit/bc703046) proves it for all multipliers and classifies free slots. We extend to two arbitrary multiples of a common core clock, with unique extremizer and no cutoff in the speeds.

## Theorem

For n>=3, and distinct positive integers k<l, let

    S={1,...,n-1,nk,nl}, Q=n²+n+1, h=n/Q.

Then M(S)>=h, and equality holds **if and only if** (k,l)=(1,n+1). In that case S={1,...,n,n(n+1)} and the only maximizing times mod 1 are h and 1-h. Scaling all speeds by an integer does not change M. In particular h>1/(n+2), the expected Lonely Runner threshold for n+1 speeds. For n=13, the worst two-tail set on the 12-core is {1,...,13,182}, with h=13/183; this is different from the archived one-tail 14/183. It is an exact all-height result on this class, not on unrestricted replacements or Wall A.

### 1. A literal single-interval sufficient register

Take t=(1-y)/n on the left of 1/n. For 0<=t<=1/n the core clearance is exactly t: each core speed j satisfies t<=jt<=1-t. Put A=(n+1)/Q. At 0<=y<=A the core clearance is >=h, strictly greater when y<A. The two added clearances are ||ky|| and ||ly|| (because nk t=k(1-y)). Thus we just need y in [0,A] with both distances >=h. We will find a point in the interior with both distances >h except at the claimed extremizer. Note A/h=1+1/n, and h<1/4.

A single speed l has open strict-bad intervals of length 2h/l, separated by good intervals. Any open interval of length strictly greater than 2h/l therefore contains a point with ||ly||>h. This is a literal clearance interval, not an independence approximation.

### 2. All pairs k>=2

The first strict-good interval of k intersected with (0,A) is

    (h/k, min((1-h)/k,A)).

If l>=4 its length exceeds 2h/l. Indeed (1-2h)/k>2h/k>=2h/l and A-h/k=h(1+1/n-1/k)>h/2>=2h/l. Apply the single-speed interval observation; the resulting point has all three clearances strictly above h. The remaining pair (2,3) is handled at y=h/2 and then moving slightly right: ||3y||=3h/2>h and 3h/2<1-h, while h/2<A. Thus every pair with k>=2 is strictly better than the lower bound.

### 3. k=1

Here the interval is [h,A], of length h/n=1/Q.

- If 2<=l<=n, then lh lies strictly between h and 1-h: lh<=nh=1-A<1-h. Move a little right of h to make the k-clearance strict too.
- If l=n+1, at y=A, lA=1+h. This gives equality in the local bound and will be the global equality case.
- If n+2<=l<=2n-1, at y=A we have 1+h<lA<2-h, since (2n-1)(n+1)=2n²+n-1<2Q-n. Move slightly left.
- If l=2n, at y=h we have lh=2-2A, and h<2A<1-h for n>=3 (the last inequality is n²-2n-1>0). Move slightly right.
- If l>=2n+1, the open interval (h,A) has length h/n>2h/l and gives the required strict point.

This exhausts the entire infinite multiplier range. There is no extra residue or covering assumption.

### 4. Exact global upper bound and all maximizers at the exceptional pair

For S={1,...,n,n(n+1)}, use the actual Farey order-n tents. Between neighbors a/b<c/d, the consecutive-core clearance is min(bt-a,c-dt). Proof: the two endpoint integer vectors form a unimodular basis. Any other vector (p,j), 1<=j<=n, cannot have both basis coefficients positive (b+d>n), nor both nonpositive; opposite-sign coefficients give an absolute error at least the smaller endpoint error. Endpoint multiples also obey the bound. The maximum of a tent is 1/(b+d), at (a+c)/(b+d).

Since h>1/(n+2), any h-safe point lies in a tent with b+d=n+1, centered at u=(a+c)/(n+1). The tent slopes have magnitude b and d, at least one, so |t-u|<=1/(n+1)-h=1/[(n+1)Q]. Since n(n+1)u is integral, the last speed has clearance <=n(n+1)|t-u|<=h. The point t=h gives all clearances >=h, so the upper bound is attained. Equality requires |t-u| at the maximum possible offset, hence the relevant side slope is 1. The only denominator-one endpoints of the Farey sequence are 0/1 and 1/1, specifying just the two reflected times h,1-h.

### 5. Exact computational replay

For all n=3..30, 1<=k<l<=60, check local feasibility and strictness at all rational interval boundaries and midpoints, using D=Q*k*l. Boundaries for m in {k,l} are y=(j±h)/m, integral multiples of 1/D; clearances at midpoints are integer comparisons modulo 2D. All 49,560 cases pass, 49,532 strictly and exactly 28 exceptional pairs. Independently scan all pair-sum denominators for the 28 exceptional global sets; each gives the claimed h.

This theorem uses the exact interval classification, rather than finite tests as evidence for its unbounded quantifier.

## Connections
- [THM-772 folded unit-grid divisor transfer](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-772-folded-unit-grid-divisor-transfer.md): the shared dilation produces a genuine common phase y instead of separately resampled tails.
- [THM-1283 terminal endpoint and gcd tax](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1283-terminal-endpoint-transfer-and-gcd-tax.md): price the named protruding component, rather than the total danger measure. Here a whole k-safe interval longer than one l-tooth forces a witness.
- [LRC14 finite-endpoint feasibility](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc14-finite-endpoint-feasibility-codex.md): a fixed denominator grid can miss a safe time; the literal interval proof precedes the lattice check.
- Peer [three-prime pinch obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7b74599b405aefdd8b591c5046e45f5357822d8c) highlights that pairwise nonempty CRT projections need not give a shared primitive numerator. Our theorem instead preserves a common continuous y; it does not assume a primitive-grid witness.

One next question: what is the exact lower envelope for **three** multiple tails? The obvious nested minimizer would be {1,...,n+1,(n+1)(n+2)}, but its last two added speeds need not both be multiples of n; the fixed-clock class must be kept separate from recursively expanded cores.
