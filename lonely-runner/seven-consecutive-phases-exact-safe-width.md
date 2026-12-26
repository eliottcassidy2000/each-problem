# Seven consecutive phases: exact lower-tail and mean safe width

Take r distinct speeds m,m+d,...,m+(r-1)d, with positive integer d, and margin 1/(2r). On the shared fast phase, write tau=dt mod 1. Its conditional safe fraction G_r(tau) is sum over the r circular gaps between 0,tau,...,(r-1)tau of (gap−1/r)_+. This separates the positional question from the [uniform seven-wall mass certificate](https://github.com/eliottcassidy2000/each-problem/commit/7b60c9c5515b10b6b61f83237fd712e675edd6a5).

The zeros of G_r are exactly a/r for gcd(a,r)=1: equality of all gaps is required. Let s be the inverse of a modulo r in 1,...,r−1. For |delta|<1/(r(r−1)), order does not change from a/r, and the gaps at a/r+delta are 1/r+s delta (r−s times) and 1/r−(r−s) delta (s times). Hence G_r=s(r−s)|delta|. The *individual* good components are also explicit: for positive delta there are r−s of width s delta; for negative delta there are s of width (r−s)|delta|.

For 0≤eta<1/[r(r+1)], the small-mass set cannot lie elsewhere. If G_r≤eta, all sorted points are within eta of their corresponding regular grid point: each partial sum of gap deviations has absolute value at most the sum of positive deviations. In particular tau is within eta of a/r for some a. If a=0, the first two sorted points already violate distinct grid positions; more uniformly, if gcd(a,r)>1, take j=r/gcd(a,r)<r. The phase j tau is within j eta of zero, whereas its sorted rank is nonzero (a repeated point would force G_r≥1/r), so it is at least 1/r−eta from zero. This is a contradiction. Every eta window therefore lies in the displayed linear regimes. For uniform tau the exact small-mass law is
```
  P(G_r <= eta) = 2 eta * sum_(1<=s<r, gcd(s,r)=1) 1/[s(r-s)].
```

At r=7 the linear lower tail actually survives up to eta=2/21 inclusive, with P(G_7≤eta)=7eta/5. The exact full-phase mean is 73/245. The following 420-cell replay proves both. On each cell the sorted order is constant in its interior, and all crossings of a gap with 1/7 have denominator dividing 420 (a gap is an integer multiple of tau plus an integer). Therefore G is affine on each cell. The replay checks all slope changes of its distribution below 2/21 using exact integer numerators.

For fixed d and m→∞ the actual safe mass on [0,1] tends to this mean with error O(r²d/m): freeze tau on each interval of length 1/m so the fast phase makes a full turn. Each of the r bad arcs moves by at most (r−1)d/m and the possible changes are confined to the swept endpoints, giving total error of that order. The same estimate applies when comparing the Riemann sum of frozen masses with the integral. This does not give a common fixed close pair, and does not address arbitrary seven-speed packets.

```js
const D=420,r=7;
const y=Array.from({length:D+1},(_,u)=>{
  const a=Array.from({length:r},(_,j)=>j*u%D).sort((a,b)=>a-b);
  a.push(D);return a.slice(0,r).reduce((s,x,j)=>s+Math.max(0,a[j+1]-x-D/r),0);
});
const num=y.slice(0,D).reduce((s,x,i)=>s+x+y[i+1],0);
if(245*num!==73*2*D*D)throw Error("mean");
let Q=1n;const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let i=0;i<D;i++){const d=BigInt(Math.abs(y[i+1]-y[i]));if(!d)throw Error("atom");Q=Q*d/gcd(Q,d);}
const jump=Array(D+1).fill(0n);
for(let i=0;i<D;i++){
  const l=Math.min(y[i],y[i+1]),h=Math.max(y[i],y[i+1]),w=Q/BigInt(h-l);
  jump[l]+=w;jump[h]-=w;
}
if(5n*jump[0]!==7n*Q||jump.slice(1,40).some(x=>x!==0n)||5n*jump[40]!==6n*Q)throw Error("lower tail");
console.log({cells:D,mean:"73/245",firstKink:"2/21",initialSlope:"7/5"});
```
