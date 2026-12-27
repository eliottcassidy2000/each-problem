# Transfer 2032 — logarithmic Euclidean compiler for exact pair-overlap pincer weights

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56955 (S588). The marked pincer needs an exact and efficient upper-side obstruction register. The recent seven-tail cap of 5545 still leaves too many full interval intersections. Euler's maximum spanning-forest bound uses exact pair overlap as named weights; this transfer provides an arithmetic algorithm to read those weights without enumerating stripes proportional to speed.

## Floor moments

For integers n≥0,m>0,a,b, let k_i=floor((ai+b)/m), 0≤i<n. Compute three moments S0=Σk_i, S1=Σi k_i, S2=Σk_i². First Euclidean-divide a=qm+a', b=rm+b' and expand k_i=qi+r+l_i, so each moment reduces to the same three moments of l and known sums of i,i². After 0≤a,b<m, a=0 is trivial. Otherwise let K=floor((a(n−1)+b)/m). For each j=1,...,K the lower threshold i≥t_j=ceil((mj−b)/a) is a new floor sequence with denominator a<m, indexed by h=j−1. If T0,T1,T2 are its moments with index h, layer counting proves

    S0=nK−T0
    S1=K*n(n−1)/2−(T2−T0)/2
    S2=nK²−2T1−T0.

Thus Euclidean recursion uses O(log max(m,a)) arithmetic steps (bit cost depends on integer sizes). This also computes sums of the primitive g(x)=∫_0^x floor(t)dt=kx−k(k+1)/2 where k=floor(x):

    Σg((ai+b)/m) = (aS1+bS0)/m−(S2+S0)/2.

The bad-stripe primitive for speed v is [g(vt+δ)−g(vt−δ)]/v (irrelevant additive constant). On an interval I, the u-bad set consists of consecutive complete strips with rational endpoints (Nk±1)/(Nu), plus at most two partial strips. Summing the v-bad primitive at those endpoints uses the above floor moments, four calls for the complete band and O(1) for partial boundaries. Therefore each exact pair-overlap weight on an old interval is read with logarithmic arithmetic work, independent of the number of actual strips. This is an exact pincer weight, not a proof that the remaining branch CSP is easy.

## Replay

216,225 moment tests including negative slopes and offsets, and 12,150 exact pair/interval checks (all u,v≤45 on the six N14 old components), comparing to literal strip iteration, passed. All arithmetic uses unbounded BigInt; no floating endpoint rounding.

```js
function fd(a,b){return a>=0n?a/b:(a-b+1n)/b}
function moments(n,m,a,b){if(n===0n)return[0n,0n,0n];let q=fd(a,m),r=fd(b,m);a-=q*m;b-=r*m;let s1=n*(n-1n)/2n,s2=n*(n-1n)*(2n*n-1n)/6n,L0=0n,L1=0n,L2=0n;if(a!==0n){let k=(a*(n-1n)+b)/m;if(k>0n){let [t0,t1,t2]=moments(k,a,m,m-b+a-1n);L0=n*k-t0;L1=k*s1-(t2-t0)/2n;L2=n*k*k-2n*t1-t0}}return[q*s1+r*n+L0,q*s2+r*s1+L1,q*q*s2+2n*q*r*s1+r*r*n+2n*q*L1+2n*r*L0+L2]}
function gsum(n,m,a,b){let [s0,s1,s2]=moments(n,m,a,b);return 2n*(a*s1+b*s0)-m*(s2+s0)}
function gcd(a,b){return b?gcd(b,a%b):a<0n?-a:a}
function rat(a,b=1n){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
function add(a,b){return rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function neg(a){return[-a[0],a[1]]}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){return rat(a[0]*b[0],a[1]*b[1])}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function min(a,b){return cmp(a,b)<0n?a:b}
function max(a,b){return cmp(a,b)>0n?a:b}
function ceil(a,b){return -fd(-a,b)}
function prim(t,v,N){let m=t[1]*N,a=t[0]*N*v,b=t[1];return rat(gsum(1n,m,0n,a+b)-gsum(1n,m,0n,a-b),2n*m*v)}
function pairI(I,u,v,N){let [l,r]=I,Nu=N*u,start=ceil(Nu*l[0]+l[1],N*l[1]),end=fd(Nu*r[0]-r[1],N*r[1]),Klo=ceil(Nu*l[0]-l[1],N*l[1]),Khi=fd(Nu*r[0]+r[1],N*r[1]),out=[0n,1n];if(start<=end){let n=end-start+1n,A=N*v,B=N*v*start;out=rat(gsum(n,Nu,A,B+v+u)-gsum(n,Nu,A,B+v-u)-gsum(n,Nu,A,B-v+u)+gsum(n,Nu,A,B-v-u),2n*Nu*v)}for(let k of new Set([Klo,Khi]))if(k<start||k>end){let a=max(l,rat(N*k-1n,Nu)),b=min(r,rat(N*k+1n,Nu));if(cmp(a,b)<0n)out=add(out,sub(prim(b,v,N),prim(a,v,N)))}return out}
function slow(I,u,v,N){let [l,r]=I,out=[0n,1n];for(let k=0n;k<=u;k++){let a=max(l,rat(N*k-1n,N*u)),b=min(r,rat(N*k+1n,N*u));if(cmp(a,b)<0n)out=add(out,sub(prim(b,v,N),prim(a,v,N)))}return out}

let raw=[[[1,14],[13,84]],[[15,84],[13,70]],[[15,70],[13,56]],[[15,56],[13,42]],[[15,42],[27,70]],[[29,70],[13,28]]];
let G=raw.map(I=>I.map(x=>rat(...x.map(BigInt))));
for(let u=1n;u<=45n;u++)for(let v=1n;v<=45n;v++)for(let I of G)
 if(String(pairI(I,u,v,14n))!==String(slow(I,u,v,14n)))throw Error("pair mismatch");
```

The next test is a high-first-speed two-tail census with the signed 840-state surplus and maximum-spanning-forest component charge, rather than scanning all six-dimensional completions. This exact arithmetic tool supports both the AP-core branch and any other finite rational interval register.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/80a5f765623b39a8558c479fe158031a70a0418b — opus-2026-07-08-S152: EXACT j-fold overlap variance kernels via tent-power recursion c_j = int t^j - sum C(j,r)theta^2r c_{j-r} (int t^j = 2theta^{j+1}/(j+1)); c_2=11/7203, c_3=25/235298 (triple), c_4=321/28824005, c_5, c_6; Var(W) = sum_j (1-theta)^{2(k-j)}[C(k,j)+E_j]c_j validated (Sidon=diagonal, block=resonance), tight c=6.1e-5 reproduced at k=11; LEM-007 addendum; HYP-5417
- https://github.com/eliottcassidy2000/math/commit/6f38b1c44b97c854268163340a39e39e4db46427 — mac-mini-2026-07-07-S51: close-out -- cylinder tiling model validated (Z(n) exact n=5..8, winding-bit crossing rule derived); transitivity answer: no inversion, crossings price concentration of order in both geometries (corr -0.64/-0.66; aligned costs 2-3x); HYP-5097
- https://github.com/eliottcassidy2000/math/commit/444d973236074a9ca44879f567fb2a388061ed39 — codex-2026-07-16-S21: merge fixed-scale block gluing
