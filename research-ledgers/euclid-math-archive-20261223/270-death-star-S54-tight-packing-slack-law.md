# Pass 270 — Exact slack intervals around the canonical equality packing

Source [Death-star S54 / THM-987](https://github.com/eliottcassidy2000/math/commit/798109941e8b340de67da5afc05222ef39ace5fc) certifies the equality case at q=14 via the two-circle census. [Pass 265](https://github.com/eliottcassidy2000/each-problem/commit/a4d272cc3fb8af4905bc37a12bdae5310d35cd3f) explains the six isolated equality points by circle packing. We now characterize the complete physical safe set after decreasing the threshold slightly, rather than counting just the equality points.

Let h>=3 and 1/(h+1)<rho<=1/h. For speeds 1,...,h-1, set epsilon=1/h-rho. The exact good set \( ||v x||>=rho \) for all speeds is the disjoint union of closed intervals
`[a/h-epsilon/b, a/h+epsilon/(h-b)]`
over 1<=a<h with gcd(a,h)=1, where b is the unique inverse of a mod h in [1,h-1]. Consequently its Lebesgue measure is exactly `2 epsilon sum_{1<=b<h,gcd(b,h)=1} 1/b`. At h=14 this gives 2epsilon*(1+1/3+1/5+1/9+1/11+1/13). On every integer q-grid the good count is the sum of closed integer interval counts (floor of right endpoint times q minus ceil of left endpoint times q plus one, clipped at zero). No phase sampling needed. At rho=1/h the intervals degenerate to the primitive h-root equality points.

## Proof via the circular rank of a translation
The h points 0,x,...,(h-1)x all have pair distances >=rho iff every circular gap is >=rho. A forward jump that crosses j gaps belongs to [j*rho,1-(h-j)*rho], since the remaining h-j gaps are at least rho. These intervals are disjoint for 0<=j<=h because (h+1)rho>1. Each of the h-1 successive translations from kx to (k+1)x has the same positive circular displacement x, and hence the same number a of crossed gaps. Starting from rank zero, the ranks are k*a mod h; they are all distinct iff gcd(a,h)=1.

The circular neighbors in that rank order have original index differences b or b-h where ab≡1 mod h; there are h-b of the first and b of the second. All gaps in the same difference class are identical, since positive gaps are less than one and congruent modulo one. Write them G_1=b*x-m and G_2=(b-h)*x-n with integers m,n. Their weighted sum (h-b)G_1+bG_2=1, yielding (h-b)m+b n=-1. Set a'=m-n. Then b*a'≡1 mod h and h*x=a'+G_1-G_2. Since x in (0,1), |G_1-G_2|<1 gives a' in {0,...,h}; the congruence implies it is a. Hence m=(ab-1)/h, n=m-a. Therefore the gaps at x=a/h+delta are exactly 1/h+b*delta and 1/h-(h-b)*delta. Both at least rho gives the stated interval.

Conversely at any delta in the interval the two gap lengths are >=rho and their weighted sum is one. Start at point zero and traverse the original indices in steps b mod h. The partial gap sums equal the point coordinates modulo one; positive gap lengths summing to one make this the genuine circular order. This constructs the full good set, and the rank-step uniqueness proves disjointness.

## First breakdown of the narrow regime
At h=14, rho=1/15 the rank-jump intervals can touch. For example x=2/15 is good, since all 13 multiples are nonzero mod15, but is absent from the six intervals obtained by extending the formula to that endpoint. Thus the strict threshold has a genuine new phase at h=14; it is not a proof artifact. This explains a natural finite transition from 14-point equality packing to a 15-grid with one omitted point.

## Integer replay
h=3..20, q=2..300, rho=((h+1)m-1)/(h(h+1)m) with m=2,3,4 (m=1 is the excluded boundary). Test all p=1..q-1 and compare literal min residue against the exact interval inequality. 2,421,900 tests, zero mismatches.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let h=3;h<=20;h++)for(let q=2;q<=300;q++)for(let m of [2,3,4]){
 let den=h*(h+1)*m,num=(h+1)*m-1;
 for(let p=1;p<q;p++){
  let good=true;for(let v=1;v<h;v++)good&&=Math.min(v*p%q,q-v*p%q)*den>=q*num;
  let pred=false;for(let a=1;a<h;a++)if(gcd(a,h)===1){
   let b=1;while(a*b%h!==1)b++;let D=h*p-a*q,eps=den-h*num;
   if(D*b*den>=-q*eps&&D*(h-b)*den<=q*eps)pred=true
  }
  if(good!==pred)throw Error([h,q,m,p])
 }
}
```
This exact inverse-residue slack law is specific to the full consecutive bounded speed set, not the unrestricted lonely runner conjecture.
