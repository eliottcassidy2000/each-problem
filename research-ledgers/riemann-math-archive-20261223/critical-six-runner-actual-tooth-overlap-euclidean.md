# Actual two-tooth overlap at 1/12 by a Euclidean compiler

This answers the overlap step in the [six-replacement capacity ledger](https://github.com/eliottcassidy2000/each-problem/blob/1a2fed4a8482a197dde8803ac67b2ffdea3c9220/research-ledgers/riemann-math-archive-20261223/493-klein-S313e-six-small-joint-interval-capacity-bank.md). On a rational physical interval I and at h=p/q<1/2, the overlap of the bad sets of two given integer speeds a,b can be computed by one-dimensional Euclidean moment recursion, without enumerating either speed's teeth. It costs O(log(qa)) integer arithmetic operations per physical interval (we can take a≤b; this is an operation count, not constant-size bit cost).

## Euclidean moments and clipped residue sums

For f_i=⌊(A i+B)/m⌋, 0≤i<n, compute the three moments (Σ f_i, Σ i f_i, Σ f_i²). Normalize A=mA₀+A₁ and B=mB₀+B₁ by ordinary floor division. Expand the moments after adding A₀i+B₀. With 0≤A₁,B₁<m and A₁>0, let Y=f_(n−1) for the normalized problem. Level j≥1 first appears at g_(j−1)=⌊(m(j−1)+m−B₁+A₁−1)/A₁⌋. Thus the normalized moments are respectively
```
 nY−Σg,    Y n(n−1)/2−(Σg²−Σg)/2,    nY²−2Σi g_i−Σg .
```
The recursion swaps to modulus A₁<m and stops on a constant sequence or empty level bank.

For x_i=Ai+B, r_i=x_i−mf_i, D_i=1[r_i≥z], compare g_i=⌊(x_i+m−z)/m⌋ to f_i, so D_i=g_i−f_i and
```
Σ(r_i−z)_+ = A Σi D_i + (B−z)Σ D_i − (m/2)Σ(g_i²−f_i²−D_i).
```
Consequently the three moments evaluate the sum of the primitive
`F(x)=2z floor(x/m)+min(r,z)+max(0,r−(m−z))`
over any integer arithmetic progression of endpoint numerators.

## Literal overlap and the four-tail capacity

For each complete a-tooth centered at j/a inside I, integrate the b-tooth indicator between (qj−p)/(qa) and (qj+p)/(qa). At either endpoint use z=pa,m=qa and the b-scaled integer numerator b(qj±p); divide the primitive difference by m b. Complete teeth are consecutive in j, so the two endpoint sums use the moment recursion. Evaluate at most two partially clipped teeth separately by their rational endpoints. This exactly computes the overlap.

At h=1/12 and for a marked union W of m disjoint intervals, let T=|W| and b_v be the bad mass there. The four later distinct speeds exceed b and therefore have combined mass at most
`(2/3)T+(5m/36) Σ_{j=1}^4 1/(b+j)`
by the period-primitive bound. Hence the necessary capacity test subtracts the exact overlap from b_a+b_b before adding this suffix allowance. It remains valid at critical density; alternatively substitute the tighter distinct top-four suffix bound from the earlier ledger when available. No assertion of sufficiency is made.

**Checked finite probe, not a census.** For all 924 six-small bases, use the longest live interval (ties by increasing left endpoint) and their full live union at 1/12. Try a∈{13,27,41,63,97,127,173,257,389,503}, b∈{128,193,257,389,503,769,1031,2053}, a<b, giving 61,908 base-labelled pairs. Exactly 54,181 pass the two summed-mass tests. With the same four-tail upper bounds but actual two-tooth overlap, only 27,523 pass. Thus the physical joint deficit rejects 26,658 additional sampled pairs. This is not an upper bound on the number of survivors across the full six-small bank. Separately the formula agrees with direct sums on 18,000 bounded floor-moment/primitive instances and with direct rational tooth intersections on 2,400 intervals.

Replay details for the probe: use the grid Q=332640 for the initial W. For each retained small speed v, intersect W with [(12k+1)/(12v),(12k+11)/(12v)], then interpret the resulting integer endpoints divided by Q. Single bad mass uses the same F primitive with m=12Q,z=Q at x=12 v times the endpoint's grid integer, divided by 12Qv. Compare each test with exact rational arithmetic; either marked window may reject.

```js
const overlap=(()=>{const one=1n,zero=0n,two=2n,six=6n;
function floor(x,m){let q=x/m;if(x%m<0n)q--;return q;}
const ceil=(x,m)=>-floor(-x,m);
function mom(n,a,b,m){
 if(n<=0n)return [0n,0n,0n];
 const A=floor(a,m),B=floor(b,m),a0=a-A*m,b0=b-B*m;
 let f=0n,ix=0n,q=0n;
 const X=n*(n-1n)/2n,XX=n*(n-1n)*(2n*n-1n)/6n;
 if(a0>0n){const Y=(a0*(n-1n)+b0)/m;if(Y>0n){const [s,t,u]=mom(Y,m,m-b0+a0-1n,a0);f=n*Y-s;ix=X*Y-(u-s)/2n;q=n*Y*Y-2n*t-s;}}
 return [f+A*X+B*n,ix+A*XX+B*X,q+2n*A*ix+2n*B*f+A*A*XX+2n*A*B*X+B*B*n];
}
function psum(n,a,b,m,z){
 const [f,ix,w]=mom(n,a,b,m),X=n*(n-1n)/2n,R=a*X+b*n-m*f;
 function above(c){const [F,I,W]=mom(n,a,b+m-c,m),dn=F-f;
 return a*(I-ix)+(b-c)*dn-m*(W-w-dn)/2n;}
 return 2n*z*f+R-above(z)+above(m-z);
}
function gcd(a,b){if(a<0n)a=-a;while(b){let c=a%b;a=b;b=c;}return a;}
function frac(n,d){let g=gcd(n,d);return [n/g,d/g];}
const add=([a,b],[c,d])=>frac(a*d+c*b,b*d),sub=([a,b],[c,d])=>frac(a*d-c*b,b*d),near=(x,y)=>x[0]*y[1]-y[0]*x[1],min=(x,y)=>near(x,y)<=0n?x:y,max=(x,y)=>near(x,y)>=0n?x:y;
function collide([l,r],a,b,p,q){
 const ll=l[1]*q, lu=l[0]*a*q, rr=r[1]*q, ru=r[0]*a*q;
 const first=ceil(lu+p*l[1],ll), last=floor(ru-p*r[1],rr);
 let n=last>=first?last-first+1n:0n,m=q*a,z=p*a;
 const sb=b*q,B=sb*first;
 let ans=frac(psum(n,sb,B+b*p,m,z)-psum(n,sb,B-b*p,m,z),m*b);
 const partial=[ceil(lu-p*l[1],ll), floor(ru+p*r[1],rr)];
 function primitive(t){const mm=t[1]*q;return frac(psum(1n,0n,b*t[0]*q,mm,p*t[1]),mm*b);}
 for(const j of new Set(partial)){
   if(first<=j&&j<=last)continue;
   const low=max(l,[j*q-p,q*a]),up=min(r,[j*q+p,q*a]);
   if(near(up,low)>0n)ans=add(ans,sub(primitive(up),primitive(low)));
 }
 return ans;
}
return {mom,psum,collide,frac,add,sub,near,min,max,floor,ceil};
})();
```

Three archive lenses: [threshold equality versus ambient norm](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/agents/broadcast/MSG-1000-from-opus-2026-06-06-opus-s699-trienerment-disproo.md) motivates preserving actual contacts rather than inferring them from a gauge; [the gcd-ledger consumer](https://github.com/eliottcassidy2000/math/blob/2e2a3ce16babce7b154b87232d4a9185471e0201/agents/broadcast/MSG-1998-from-kind-pasteur-2026-07-09-kps-s117-lean-ified-the-c1-un.md) separates the exact counted blocker from its covering consequence; [the odd-cycle overlap ledger](https://github.com/eliottcassidy2000/math/blob/dae9301dddd537b13fd25467470d0aaea9b95155/04-computation/why_seven_s92o.py) contrasts a necessary marginal count with a contact-sensitive obstruction. The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) makes the same distinction. Next test: run the combined exact overlap and distinct suffix ledger on all first pairs as bounded by the critical first-speed result. The overlap software does not yet carry that full run.
