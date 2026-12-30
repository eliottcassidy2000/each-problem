# Independent audit: S602 AP Farey covering depth and entropy limit

30 December 2026. Reviewed [the exact AP covering law](https://github.com/eliottcassidy2000/each-problem/commit/b65f4c7461e0a12d22d41d80f2a3171824ff4080). **Pass** for the theorem, with a small numerical precision correction to H∞ below. Prior theorem priority remains with its author. This is an exact law for speeds {1,...,n−1} at threshold1/n. No global entropy minimum is asserted or certified.

## 1. Farey geometry

Each bad arc for speed v is centered at a reduced a/b with b|v, and at each such primitive center the arcs for v=jb are nested with radii 1/(n j b), j=1,...,floor((n−1)/b). There are φ(b) centers modulo1 for b≥1, including φ(1)=1. All endpoints have measure zero.

Lift two distinct centers whose largest arcs overlap to nearby rational representatives a/b,c/d on the real line. Their positive separation is |ad−bc|/(bd). Overlap requires
```
|ad−bc|/(bd) < 1/(nb)+1/(nd)=(b+d)/(nbd)<2/(bd).
```
Thus determinant absolute value is exactly1 and b+d>n. Every reduced rational strictly between the two representatives has denominator at least b+d: the unimodular basis of their numerator/denominator vectors expresses an intermediate primitive vector as a positive integral combination (both coefficients positive by order). Such denominator is excluded. If three centers overlap at one point, lift each to the neighborhood of that point (radii ≤1/n≤1/3) and order them; the extreme pair overlaps and the middle center contradicts this determinant bound. The same lifting works across the circular seam. Thus there are at most two distinct overlapping centers.

If the depth-j (j≥2) arc at a/b overlaps the largest arc at c/d, positive determinant requires n<d/j+b, but jb≤n−1 and d≤n−1 force d/j+b≤2(n−1)/j≤n−1. Contradiction. Thus only first layers at distinct centers overlap. At a between-center overlap, the local covering depth is exactly two; no deeper arc of either center can occur there.

The n circular points 0,t,...,(n−1)t have two neighbors separated by ≤1/n, whose difference uses a specified speed in 1,...,n−1. Coincident points give zero separation. Consequently largest arcs cover up to a finite boundary set, p0=0. This justifies the geometric counting of the union rather than an independence model.

## 2. Exact depth law

Set T_r=2/(nr) Σ_{b≤(n−1)/r} φ(b)/b. This is the total length of r-th nested arcs over all centers. Because first-layer arcs cover the circle and there is no triple center overlap, their pairwise overlap measure is T_1−1. Deeper second-layer arcs are disjoint from all other-center overlaps; for r≥3 only r-th nested arcs contribute. Therefore
```
Pr(D≥1)=1,
Pr(D≥2)=T1−1+T2,
Pr(D≥r)=Tr, r≥3.
```
Taking successive differences yields exactly the source p_r formulas. The derivation uses no asymptotics or assumptions about other banks.

## 3. Independent exact event sweep to n=100

For each v, independently draw its literal bad intervals at centers a/v, a=0,...,v−1. In the common denominator Q=n·lcm(1,...,n−1), their radius is lcm/v and centers are at integer multiples of n·lcm/v. Split circular wraparound intervals at the seam. Add signed endpoint events, sort, and directly integrate exact lengths at each integer depth. Compare the resulting BigInt histogram against the totient formula (computed by brute gcd). This is not an inferred Farey partition.

```js
console.log((()=>{function bgcd(a,b){while(b)[a,b]=[b,a%b];return a}function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function sweep(n){let l=1n;for(let i=1;i<n;i++){let b=BigInt(i);l=l/bgcd(l,b)*b}let Q=BigInt(n)*l,m=new Map([[0n,0],[Q,0]]),add=(x,d)=>m.set(x,(m.get(x)||0)+d),seg=(a,b)=>{add(a,1);add(b,-1)};
for(let v=1;v<n;v++){let r=l/BigInt(v), step=BigInt(n)*r;for(let a=0;a<v;a++){let c=BigInt(a)*step,L=c-r,R=c+r;if(L<0n){seg(0n,R);seg(Q+L,Q)}else if(R>Q){seg(L,Q);seg(0n,R-Q)}else seg(L,R)}}
let event=[...m.entries()].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0),hist=Array(n).fill(0n),prev=0n,d=0;
for(let [x,delta]of event){hist[d]+=x-prev;d+=delta;prev=x}if(d!==0||hist.reduce((a,b)=>a+b)!==Q)throw Error("sum");
let T=Array(n+1).fill(0n);for(let r=1;r<n;r++)for(let b=1;b*r<n;b++){let phi=0;for(let a=1;a<=b;a++)if(gcd(a,b)===1)phi++;T[r]+=2n*BigInt(phi)*l/BigInt(r*b)}
let expected=Array(n).fill(0n);expected[1]=2n*Q-T[1]-T[2];expected[2]=T[1]-Q+T[2]-T[3];for(let r=3;r<n;r++)expected[r]=T[r]-T[r+1];if(hist.some((v,k)=>v!==expected[k]))throw Error("mismatch "+n);
let H=hist.reduce((s,v)=>{let p=Number(v)/Number(Q);return s+(p?-p*Math.log(p):0)},0);return {n,events:event.length,Q:Q.toString(),hist:hist.map(String),H}}
let sample=[],totalEvents=0;for(let n=3;n<=100;n++){let a=sweep(n);totalEvents+=a.events;if([3,4,6,14,20,40,60,80,100].includes(n))sample.push(n<=14?a:{n,H:a.H,events:a.events})}
let c=12/Math.PI**2,q1=2-5*c/4,q2=5*c/4-1-c/9,H=-q1*Math.log(q1)-q2*Math.log(q2),R=1000000;for(let r=3;r<=R;r++){let q=c*(2*r+1)/(r*r*(r+1)*(r+1));H-=q*Math.log(q)}let tail=3*c*(3*(Math.log(R)/(2*R*R)+1/(4*R*R)))/(1);return {totalEvents,sample,q1,q2,H,tail};})());
```

All n=3,...,100 pass, with 330452 distinct endpoint event visits across the sweeps. In particular n=4 gives (2/3,1/6,1/6), n=6 gives (214,106,10,6,24)/360, and n=14 gives the published full histogram over 5045040:
```
2674368,1730032,250250,174174,36036,77220,12870,
10010,8008,6552,5460,4620,55440.
```
Numerical entropies from exact rational histograms (nats) include H20≈1.19323284, H40≈1.23752704, H60≈1.23636157, H80≈1.23926775, H100≈1.24406668. The finite entropy is not claimed monotone in n.

## 4. Totient tail, entropy convergence and numerical precision

The exact identity φ(b)/b=Σ_{d|b} μ(d)/d gives a partial sum X/ζ(2)+O(log(2X)): replacing floors incurs ≤Σ_{d≤X}1/d, the omitted absolutely convergent μ(d)/d² tail contributes O(1) after multiplying by X. Thus T_r=c/r²+O(log(2n/r)/(nr)) uniformly for r<n, c=12/π², with the floor/(n−1) adjustment absorbed in the error. For r≥3 the uniform bound T_r≤2/r² follows simply from φ(b)/b≤1. The limiting probability distribution is exactly
```
q1=2−5c/4, q2=5c/4−1−c/9,
qr=c(1/r²−1/(r+1)²), r≥3.
```
It sums to one by telescoping and the entries are positive. The finite entropy tail is dominated by O(log r/r²) since p_r≤T_r≤2/r²; x log(1/x) increases up to 1/e, and 2/r²<1/e for r≥3. Dominated convergence therefore applies.

The quantitative entropy argument also checks out. Group all limiting r≥n mass at an extra category n so the two laws share an alphabet of n sites. The sum of absolute differences of survival functions is O(log²n/n), from the displayed uniform error and the finite tail at n. Taking differences bounds total variation by the same order. The elementary coupling/conditional-entropy inequality on n sites gives |H(P)−H(Q)|≤h(δ)+δ log(n−1)=O(log³n/n); no infinite-alphabet misuse occurs because grouping was already done. The omitted limiting entropy tail is O(log n/n²), since q_r=O(r^-3). This proves the stated quantitative rate.

**Numerical refinement.** The source's approximate value 1.250295451 is slightly low in its last few digits. Summing the stable formula q_r=c(2r+1)/(r²(r+1)²) through R=10^6 gives H_partial≈1.25029545518458 (ordinary numerical evaluation). For r>R, q_r≤3c/r³<1/e, hence its entropy contribution is at most 9c log(r)/r³ (use 3c>1). The decreasing-integral tail bound is
```
9c∫_R^∞ log(x)/x³ dx
 =9c(log(R)/(2R²)+1/(4R²)) <7.84·10^−11.
```
Thus the numerical limit is H∞≈1.2502954552 nats, consistent with the exact series and refining the original displayed approximation. This is not an assertion that floating enumeration proves an entropy extremum.

**Scope:** exact AP depth law, reciprocal-square survival tail and entropy convergence. The source's exploratory candidate-bank floating census is not needed for this proof and does not establish global AP entropy minimality. No global entropy-minimization or unrestricted Lonely Runner result is asserted.
