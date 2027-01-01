# Transfer 701, S46: exact size and top-tail of the dilated AP free-rider bank

Logical index 2983, mac-mini:2026-07-04:S46 [source receipt](https://github.com/eliottcassidy2000/math/commit/0184c1b687c31f15b1e1a687b1f79826aab9319f). Actual [dilation-aware script](https://github.com/eliottcassidy2000/math/blob/0184c1b687c31f15b1e1a687b1f79826aab9319f/04-computation/compressed_floor_dilated_macmini_20260704.py) read. Its random/grid screen and selective exact evaluations are evidence, not a proof of a global compressed floor. S45's unqualified 7/89 is false: the first proved compressed three-replacement result (transfer 700) concerns a literal ten-speed undilated core and is unaffected. The [full one-stranger formula](https://github.com/eliottcassidy2000/each-problem/commit/e6e71510a8a1792e12084da12546c0de3e0780d2) and [covering/dilation classification](https://github.com/eliottcassidy2000/each-problem/commit/5abadca5657f38200fe0a7215aae1b4f2f26c0c0) already settle the specific AP core, including the primitive gate. The new invariant here is the entire surviving top multiplicity and exact first-order local safety mass.

Let q>=3 be prime, d>=2, X a positive outsider coprime to d, and V=d{1,...,q−1} union {X}. Put m=ceil(d/q). The exact maximum is 1/q, and its full set of maximizing times consists of a/(qd), 0<=a<qd, q does not divide a and d<= Xa mod(qd) <=(q−1)d. This follows from the AP core's q evenly spaced gap extremizers. There are:
```
(q−1)(d−2m+1)   if q divides X,
(q−3)d+2m       if q does not divide X.
```
Both counts are positive. For the first case q does not divide d by coprimality. Here q|X, each safe residue of (X/q)a mod d in [m,d−m] has q preimages in a mod qd, of which exactly q−1 are q-units. In the second case multiplication by X permutes mod qd; there are (q−2)d+1 integers in the permitted interval, of which d−2m+1 are multiples of q. Subtraction proves the formula; no assumption that q is coprime to d is needed. For a fixed a0 in 1,...,q−1, the number N(a0) of surviving peaks in the residue class a≡a0 mod q is
```
d−2m+1                                                         if q|X,
floor(((q−1)d-r)/q)−ceil((d-r)/q)+1, r=X a0 mod q                 otherwise.
```
The first uses literal CRT. The second counts exactly the safe phase residues r modulo q, using invertibility of X. These are more discriminating than the pooled optimizer count.

## Exact near-top safety mass

Let h_q=1/q, W=max(d(q−1),X). At a peak a/(qd), write u=a_0^{-1} mod q (1<=u<=q−1). When the outsider has strict margin, the left and right descending slope magnitudes are d u and d(q−u), respectively. If the outsider binds, it replaces the relevant one of these slopes by its maximum with X. There are exactly two outsider-binding peaks iff q∤X and q∤d; otherwise none. Indeed residue d or (q−1)d must have a preimage with q∤a: when q∤X, the preimages are unique and permissible exactly when q∤d. When q|X, a binding residue would require q|d, impossible.

For 0<epsilon<1/(8W^2), the Lebesgue mass of the closed near-top set {t: min_v||v t||>=h_q−epsilon} is EXACTLY epsilon times
```
K = (1/d) sum_{a0=1}^{q−1} N(a0) [1/u + 1/(q−u)] − J
J = 2[1/(d u0)−1/max(d u0,X)] if q∤X and q∤d,
    0 otherwise,
u0 = (X d^{-1}) mod q in the first case.
```
To see the sign, at the peak with Xa≡d mod qd the outsider's phase is +1/q, so its left descending slope is X; the other peak is its reflection and has the same correction. The mutual slopes of the AP core are read from its active inverse speed residues. To justify the small epsilon band globally, all breakpoints of a min-of-tents graph have denominator <=2W (apex or crossings, including same-sign crossings), with integer numerator. All distinct breakpoint times differ by >=1/(4W^2), and different local peak heights (also rational, denominator <=2W) differ by >=1/(4W^2). The minimum of the tents has nonzero slopes on its affine pieces, so each high component contains a peak and no lower local maximum can contribute for this epsilon. Its boundary crossing lies within epsilon of its peak along the first descending affine piece. The integral on each component is exactly its two linear intervals, proving the formula. This retains the actual height X even when its residue class is unchanged, whereas pure unit/argmax incidence misses that boundary slope.

For fixed prime q and arbitrary outsider heights, as d grows through admissible primitive dilations the coefficient has uniform limit
```
K = 2(1−2/q) H_(q−1) + O_q(1/d).
```
In fact N(a0)=d(1−2/q)+O(1) uniformly, and 0<=J<=2/d. The count of top peaks grows linearly in d; their total first-excess mass slope remains bounded because each individual collar shrinks as 1/d.

Example from S46: q=13,d=157,X=18382 (13 divides X); there are 12*(157−26+1)=1584 top peaks, not merely the first found safe numerator 14. For d=3,X=182 there are 24 surviving peaks and 12 killed peaks on the same compressed primitive board. In particular t=1/13 kills the outsider although the board is compressed; the 13x ratio is NOT a universal integer/noninteger line at base optima. It distinguishes a dispatch hypothesis, not the phase of every optimizer.

## Exact finite checks

83,971 primitive (q,d,X) rows for q=3,5,7,11,13,17,19,d=2..70 and X up to 4qd with the indicated stride, comparing all marked time counts, each class count and the two boundary cases; 140,440 binding peaks counted.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let checked=0,bound=0;
for(let q of [3,5,7,11,13,17,19])for(let d=2;d<=70;d++)
for(let X=1;X<=4*q*d;X+=Math.max(1,Math.floor(d/5))){
 if(gcd(X,d)!==1)continue;let N=q*d,V=Array(q).fill(0),bind=[];
 for(let a=1;a<N;a++)if(a%q){let r=a*X%N;if(r>=d&&r<=N-d){
 V[a%q]++;if(r===d||r===N-d)bind.push([a,r])}}
 let m=Math.ceil(d/q),pred=X%q?(q-3)*d+2*m:(q-1)*(d-2*m+1);
 if(V.reduce((a,b)=>a+b,0)!==pred||bind.length!==(X%q&&d%q?2:0))throw "counts";
 for(let a=1;a<q;a++){let r=X*a%q,f=X%q?
 Math.floor(((q-1)*d-r)/q)-Math.ceil((d-r)/q)+1:d-2*m+1;
 if(V[a]!==f)throw "row";}
 checked++;bound+=bind.length;
}
if(checked!==83971||bound!==140440)throw [checked,bound];
```

Links: [S40 active-shore slopes](https://github.com/eliottcassidy2000/each-problem/commit/d492833e9773738102560872a7a75e21c12ded46) provides the general small-tail viewpoint; the peer's [reflected sum histogram loses the physical anchor](https://github.com/eliottcassidy2000/each-problem/commit/9e72834c810a7eea77a05a4f6dda0cd0952b70c6) is complementary, since two exceptional binding peaks depend on the actual height. Three archive lenses: source S46 [adversarial dilation script and log](https://github.com/eliottcassidy2000/math/commit/0184c1b687c31f15b1e1a687b1f79826aab9319f), [phase frame missing coordinate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lonely-runner-as-chebyshev-equioscillation.md), and [unit-index nullspace](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3260-lrc14-unit-equioscillation-nullspace.md). This is specific to the dilated full AP with one primitive outsider; no general hcomp or LRC proof.
