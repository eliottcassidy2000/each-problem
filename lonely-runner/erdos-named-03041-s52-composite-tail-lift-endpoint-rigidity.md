# Transfer 759 — mac-mini S52: composite-modulus correction and endpoint rigidity of the tail ladder
Logical 3041, mac-mini:2026-07-05:S52. [Actual source commit](https://github.com/eliottcassidy2000/math/commit/d09d46dbfd13e2de3b7de00f1dbd08f888b7a3cd), THM-621 and hypothesis read. It correctly repairs S51's physical rows and establishes the prime-13 ladder from six rational witnesses; it parks a general-n analogue (with an off-by-one base notation in the conjectural line). The intended base is {1,...,n−1}, as in the actual n=13 example. S51 transfer already classified the n=13 minima. This transfer extends the tail parameters to **all composite and prime n**, using the [earlier all-height single AP replacement theorem](https://github.com/eliottcassidy2000/each-problem/commit/47ebed7ac501b52bc526d026dc36f6ba4164981f).

## Full tail residue ladder
Let n≥4, ceil(n/2)≤r≤n−1, s=n−r, g=gcd(n,r)=gcd(s,r), and
 J=min{j≥s:gcd(j,r)=1}.
For W_k={1,...,n−1} minus {r}, plus {r+nk}, k≥1, the missing-divisor sieve through n−1 survives exactly when r divides nk, i.e. k=(r/g)ℓ with ℓ≥1. Indeed only r itself in that sieve can lose its last base multiple: any divisor m of r smaller than r has multiple m itself still present; for m≠r the base retains m. On this tail domain r is the unique base multiple of r.

The exact maximum follows from the prior tail theorem:
 - k not a multiple of r/g: M=1/r;
 - k=(r/g)ℓ: put h=1+(n/g)ℓ, so w=hr. Then M=h/(hr+J).
Here clipping to 1/n is unnecessary: hs≥(1+n/g)s≥s+n>n−1≥J. Thus the minimum at fixed r is uniquely at ℓ=1 (the expression increases strictly in h), and is always below 1/r.

The fourteen-fold analogue w=(n+1)r is a genuine lift k=r whether or not n is prime. It has M=(n+1)/[(n+1)r+J], equal to the naive (n+1)/[n(r+1)] precisely when gcd(n,r)=1, otherwise strictly less. The very first composite correction is n=4,r=2: W_r={1,3,10}, M=5/13, not 5/12. Also the first sieve survivor is lower than the (n+1)r row when g>1; its height is r(1+n/g), not (n+1)r.

## New result: endpoint uniqueness across ALL tail lifts, even composite n
The absolute minimum of M over the whole tail bank r,k is exactly (n+1)/n², uniquely at r=n−1,k=n−1, i.e. {1,...,n−2,n²−1}. No primality required. At the endpoint g=1,J=1, h=n+1 and denominator n².

Proof for every other tail r: s≥2. It suffices to prove
 J/(1+n/g)≤s−1,
since r+J/(1+n/g)≤n−1<n²/(n+1). We have J≤n−1 and in fact J≤r−1 if s<r (r−1 coprime), while if s=r, J=r+1. If g<s, then J/(1+n/g)<g≤s−1. In the remaining g=s case, s divides r and n.
 - If s=r (n=2r), J=r+1, h=3, so J/h=(s+1)/3≤s−1 for s≥2.
 - Otherwise s<r. If n≤2s², J≤r−1, so J/(1+n/s)≤(r−1)s/(n+s)=s−s(2s+1)/(n+s)≤s−1.
 - If n>2s², there is a coprime integer j in [s,r/2]: for odd r choose (r−1)/2; for r≡0 mod4 choose r/2−1; for r≡2 mod4 choose r/2−2 (odd, with gcd dividing 4). In the last case the bound n>2s² ensures r/2−2≥s (for s=2 the first such r≡2 mod4 is 10; for s≥3 the inequality is stronger). Then J/(1+n/s)≤(r/2)s/(n+s)<s/2≤s−1.
This disposes all other r. Non-surviving lifts have M=1/r≥1/(n−1)>(n+1)/n². The endpoint has strictly increasing surviving-height margin after ℓ=1, and no tie. This result concerns the tail single-lift bank, not all early holes, all multi-lifts, arbitrary covering families, or the LRC spectrum.

## Named time versus value
For any tail survivor with h as above, let D=w+J and choose the unique a∈{1,...,r−1} with aJ≡−1 mod r. The prior exact petal formula shows all maximizing times, modulo reflection and period one, are t=(aD+1)/(rD). Indeed the declining core branch intersects the first rising outsider branch, and its margin strictly decreases as the representative slope j increases; the unique minimal j=J determines a. The numerator b=(aD+1)/r is integral with gcd(b,D)=1, since gcd(aD+1,D)=1. Thus the actual minimizing lift's maximum-time denominator is D, not the possibly reduced value denominator D/gcd(h,D). Moreover a time equal to the value h/D exists iff J=1: in the positive direction aD+1=rh=w<D is impossible; in the reflected direction (r−a)D−1=w forces r−a=1 and J=D−w=1. The endpoint r=n−1 has J=1 and hence self-referential t*=M on its whole surviving ladder, not just at n=13 or the minimal height. Other tail holes never have this signature.

## Exact check
For every n=4..1000 and ceil(n/2)≤r<n (249,998 rows), compare first survivor's rational margin with the proposed minimum, and separately verify the named coprime witness and its actual residue clearances on smaller rows. This confirms the theorem's target without a general prime assumption.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let rows=0;
for(let n=4;n<=1000;n++)for(let r=Math.ceil(n/2);r<n;r++){
 let g=gcd(n,r),J=n-r;while(gcd(J,r)!==1)J++;
 let h=1+n/g,w=h*r,D=w+J;
 let cmp=h*n*n-(n+1)*D;
 if(cmp<0||cmp===0&&r!==n-1)throw Error('floor');
 if(n<=100){
  let a=1;while((a*J+1)%r)a++;
  let b=(a*D+1)/r;if(gcd(b,D)!==1)throw Error('den');
  let min=D;for(let v=1;v<n;v++)if(v!==r){let z=v*b%D;min=Math.min(min,z,D-z)}
  let z=w*b%D;min=Math.min(min,z,D-z);if(min!==h)throw Error('witness');
 }
 rows++;
}
if(rows!==249998)throw Error('count');
```

## Three lenses
[THM-621 exact source](https://github.com/eliottcassidy2000/math/blob/d09d46dbfd13e2de3b7de00f1dbd08f888b7a3cd/01-canon/theorems/THM-621-fourteen-fold-ladder-law.md), and [the all-order single-replacement theorem](https://github.com/eliottcassidy2000/each-problem/commit/bbe5f6863f2ad6152b11663f0ffd9a7ee648cd3d) distinguish the integer sieve from the actual optimizing branch. The [archived deep-hiding theorem](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-610-covering-deep-hiding-dichotomy.md) distinguishes reduced time denominator and residue height. The peer 7-site frame's nonpeeling phenomenon is analogous only in the bookkeeping sense: divisible stride and actual carrier are separate marks. No assertion relating these spectra to physical HN configurations.
