# Rotation 333 | Arithmetic-progression rigidity, universal limit, and cancellation counterexample

Source [Opus S369 THM-1080](https://github.com/eliottcassidy2000/math/commit/14c1f7581a1ae3a153d43e0fe8b18bbf985ce544). The archived AP tightness classification was finite-only and the full-support mod-7 converse was asserted from a finite check. Here we prove the AP classification uniformly and exhibit an infinite counterexample to the converse.

## Every non-tight primitive 13-AP has a uniform strict safe mass
Let V={a+id:0<=i<=12}, with positive integers a,d, normalized gcd(a,d)=1, A=a+12d. Write m(V)=measure of all phases with every distance from an integer strictly larger than 1/14. The same mass is obtained using non-strict inequalities. Then
```
a=d=1: m=0, maximum clearance=1/14.
Otherwise: m>=1/2156>0.
```
For the tight family the pigeonhole principle on 14 points 0,t,...,13t gives a difference j*t with 1<=j<=13 and circular distance <=1/14, and t=1/14 attains equality. For any a>d, the center t=1/(2a+12d) directly gives min clearance a/(2a+12d)>1/14; for a<d, a unit phase grid t=k/d attains clearance >=1/3. These already prove exact tightness iff a=d before normalization. The following strengthens strictness to a uniform positive mass, using several marked centers.

1. If a<=2d and d>=2, the values a*k/d mod1 run through the full d-grid. At least d/4 grid values are in [1/4,3/4] (for d>=4 use d/2-1; check d=2,3). All the AP phases there coincide, hence clearance >=1/4. A neighborhood of radius 5/(28A) at every such t remains safe. Neighborhoods are disjoint because A>=12d. Since A<=14d their total mass is >=5/784.
2. If a>=2d and a>=34, set t=(j+1/2)/a, so the first phase equals 1/2. The phases u=dt mod1 run through a rotated a-grid. At least 5a/84-1>=a/34 lie in the centered arc |u|<=5/168. Each AP phase has clearance >=1/2-12*5/168=1/7. Around these centers the safe intervals have radius 1/(14A) and are disjoint. Since A<=7a, mass >=1/1666.
3. The remaining a>=2d, a<34 satisfy A<=231. The center t=1/(2a+12d) has min clearance at least 1/8, so the radius 3/(56A) is safe, mass >=1/2156. The only uncovered case d=1,a=1 is the tight family.

Dilation preserves mass, so the nonprimitive result is identical. This is a theorem for all 13-term APs, not an assumption about arbitrary 13 speeds.

## Universal two-torus limit with explicit uniform error
For primitive (a,d), set (z,u)=(at,dt) mod1. Under independent continuous uniform z,u, the safe mass P on the torus equals 8599/67914 (prior pass322); verified here by a shorter 170-cut integral. Given u in the physical circle, z ranges on a rotated d-grid. As a function of z, the safe set has at most 13 components. Thus the grid discrepancy is at most 13/d. Given z, the safe set in u has at most sum_{i=1}^{12}i=78 components (if i=0 is unsafe it is empty); discrepancy at most 78/a. Consequently
|m(a,d)-8599/67914| <= min(13/d,78/a) <= 91/(a+d).
This proves the universal limit along all primitive APs with a+d growing, not just a fixed slice. Uniform mass lower above avoids a huge finite exception census.

Replay for the torus integral: given u, sort the 13 circular positions i*u. In each gap g the allowed z measure is max(g-1/7,0). The order changes only at j/k, 1<=k<=12; the clipped length changes slope only at (7j±1)/(7k). Hence trapezoidal integration on their union is exact.
```js
const G=(a,b)=>b?G(b,a%b):a,L=(a,b)=>a*b/G(a,b);
const D=7n*[...Array(12)].reduce((a,_,i)=>L(a,BigInt(i+1)),1n),cuts=new Set([0n,D]);
for(let k=1n;k<=12n;k++)for(let j=0n;j<=k;j++)for(let s of [-1n,0n,1n]){let z=(7n*j+s)*D/(7n*k);if(z>=0n&&z<=D)cuts.add(z)}
let arr=[...cuts].sort((a,b)=>a<b?-1:a>b?1:0);
function mass(u){let v=Array.from({length:13},(_,i)=>BigInt(i)*u%D).sort((a,b)=>a<b?-1:a>b?1:0);v.push(v[0]+D);let m=0n;for(let i=0;i<13;i++){let x=v[i+1]-v[i]-D/7n;if(x>0n)m+=x}return m}
let num=0n;for(let i=1;i<arr.length;i++)num+=(arr[i]-arr[i-1])*(mass(arr[i])+mass(arr[i-1]));
console.assert(arr.length-1===170 && num*67914n===8599n*2n*D*D);
```

## A correction: a surviving unit resonance need not contribute a nonzero centered moment
For every positive integer m, the triple (1,2,14m) has a full-support resonance (-14m-2,1,1), all coefficients units modulo 7. Yet delta({1,2,14m})=0. On the circle D_1 intersect D_2 is exactly the centered interval of length 1/14. Along it the phase 14m*t completes exactly m periods, giving triple intersection measure (1/14)*(1/7)=1/98. Each of the pairs (1,14m) and (2,14m) is independent (for the latter reduce by gcd=2); thus the centered expectation by expansion vanishes exactly. This refutes the archive's converse that a surviving full-support resonance implies nonzero delta. The implication from absence to vanishing remains true. The multiplicative minimum must be interpreted as infinity when the permitted set is empty, including the pair independence locus.

Three archive lenses: [circular survivor gap convexity](https://github.com/eliottcassidy2000/math/commit/25f8bbed6532c19ddf8a98015f13574323ab3dce), [Schur triangle diagonal split](https://github.com/eliottcassidy2000/math/commit/f95fc893bfc1c16ee5dd531f28eeb9ecd2143485), [primitive tight-AP free-rider](https://github.com/eliottcassidy2000/math/commit/c189d224848a08850b57b4b669d4524ac62fcc9c). Peer's [far-element aligned-ray test](https://github.com/eliottcassidy2000/each-problem/commit/66785d05f1b7d4ee7eecf72cd1f0277505c68360) retains actual peak residues, while the AP proof exploits simultaneous phase alignment of all speeds. The exact AP family is closed; general tight rigidity and unrestricted LRC remain open.
