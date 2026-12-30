# Joint excess register: universal Collatz terminal bound below 3.756, and below 1.36 for odd multipliers at least 5

The earlier [multi-rail bound](https://github.com/eliottcassidy2000/each-problem/commit/7e31b16a13e5d9c1022c2af99ea5decca3adb412) independently capped each total excess. This note removes a further loss: the maxima for different excesses do **not** generally occur at the same terminal residue. For all r, signs, and odd multipliers p≥3, formal independent geometric halving cylinders satisfy
    p_r(y)<3.756·2^(−r);
if p≥5, the constant is <1.36.
This is neither deterministic convergence nor the named stationary-ghost extremum.

## One weighted machine simultaneously sees every excess ≤E

The forward affine numerator for sign s=±1 and total cost K=r+e is s times the power sum from [fixed-excess carry](https://github.com/eliottcassidy2000/each-problem/commit/146e5a1b96bd4718a902b8d839c14a54875295f0), modulo p^r. Multiplication by the unit p−2 gives
    Σ_h 2^(h−1) p^(r−s_h) 2^s_h ≡ 2^(r+e) (1+s(p−2)y) mod p^r.
Here s_h are extra-unit positions and h=1,…,e. Divide by 2^r and rescale by 2^(E−e). The right side is now the **same** integral p-adic residue 2^E(1+s(p−2)y) for *all* e≤E. Reading from the last site, if a extras have already been placed choose x≤E−a. Its contribution has scaled weight W=2^(E−a)−2^(E−a−x), regardless of the eventual number e. This is the crucial joint observer.

Read one canonical base-p/2 residue digit d in {0,…,p−1} at each backwards step. For each weighted state (a,c) advance if p|(c+W−d), to (a+x,2(c+W−d)/p). Distinct transitions adding into one state add their counts. A sequence of r canonical digits represents exactly one residue mod p^r by the same iterative congruence/division check used in the pair machine; every residue has a unique digit sequence. After r steps **every** state contributes, with normalized mass weight 2^(−a); we need not insist a=E. Thus the machine's weighted-state-vector closure computes not only the maximum count at excess E but also the greatest simultaneous mass of all costs 0,…,E in units of 2^(−r), for every depth. The carry is bounded by 2(2^E−1)/(p−2); counts for each a are bounded by the fixed-cost inverse endpoint window (for each a, the factor 2^(E−a) is invertible mod p^r). Therefore the reachable weighted-vector set is finite. Enumeration terminates on genuine closure, not a depth cap.

For E=12 at p=3, the full closure has 707,648 vector states, exact largest count at excess 12 is 31, and the exact **joint normalized mass** across excesses 0,…,12 is 5922/4096. Independently the E=11 machine matched the 165,996 states and excess count 21 in the prior peer computation.

For all p≥5, only multipliers dividing some 2^d−1 with 1≤d≤E can have multiple low-cost words across 0,…,E: otherwise ord_p(2)>E, and all their k≤E+1≤ord_p(2) make the successive inverse valuation uniquely determined by the residue mod p. This argument works for composite p as well. For E=12 the 38 candidate p≥5 are exhausted; 16,640 weighted-vector states across them. The maximum joint normalized mass is 4681/4096 (at p=7). Outside the finite list it is ≤1. The all-p≥5 individual-excess caps through 12 are
    1,1,1,1,1,1,2,2,2,3,4,4,5.
At p=3 the exact caps through 12 are
    1,1,1,1,2,2,4,5,7,11,15,21,31.
These are all-depth weighted finite-state results.

## Exact code for weighted closure
The compact encoding stores each vector as sorted triples (a,c,integer weight) in a UTF-16 string. No loss occurs: E≤12 implies carry <8192 and fixed-cost multiplicity ≤2^12, all within 16 bits. Values are nonnegative because the selected digit is the residue of c+W and we start at zero. The included cap is a resource guard; any returned full=false is not a certificate.

```js
function fast(e,p,cap=2e6){let w=Array.from({length:e+1},(_,i)=>2**i),B=2**(e+1),s=String.fromCharCode(0,0,1),Q=[s],seen=new Set(Q),max=0,joint=0;for(let st of Q){let score=0,weight=0,next=new Map;for(let i=0;i<st.length;i+=3){let a=st.charCodeAt(i),c=st.charCodeAt(i+1),n=st.charCodeAt(i+2);if(a===e)score+=n;weight+=n*2**(e-a);for(let x=0;x<=e-a;x++){let u=c+w[e-a]-w[e-a-x],d=u%p,id=(a+x)*B+2*(u-d)/p,m=next.get(d);if(!m){m=new Map;next.set(d,m)}m.set(id,(m.get(id)||0)+n)}}if(score>max)max=score;if(weight>joint)joint=weight;for(let m of next.values()){let a=[];for(let [id,n] of [...m.entries()].sort((x,y)=>x[0]-y[0])){if(n>=65536)throw Error("weight");a.push(Math.floor(id/B),id%B,n)}let key=String.fromCharCode(...a);if(!seen.has(key)){seen.add(key);Q.push(key);if(seen.size>=cap)return{e,p,max,joint,states:seen.size,full:false}}}}return{e,p,max,joint,states:seen.size,full:true}}
let caps3=[],caps5=[];
for(let e=0;e<=12;e++){
 let a=fast(e,3);if(!a.full)throw Error("partial");caps3.push(a.max);
 let ps=new Set;for(let d=1;d<=e;d++){let m=2**d-1;for(let p=5;p<=m;p+=2)if(m%p===0)ps.add(p)}
 let max=1,joint=2**e,states=0;
 for(let p of ps){let r=fast(e,p);if(!r.full)throw Error("partial");max=Math.max(max,r.max);joint=Math.max(joint,r.joint);states+=r.states}
 caps5.push(max);console.log(e,a.max,a.joint,a.states,max,joint,states)
}
if(caps3.join()!=="1,1,1,1,2,2,4,5,7,11,15,21,31" || caps5.join()!=="1,1,1,1,1,1,2,2,2,3,4,4,5")throw Error("bad caps")
```

## Recursive high-excess bank with distinct p regimes
Use prior prefix/suffix bound with unsigned endpoint width divided by p−2. For p≥P, high-prefix window fraction is bounded by
    W_P=[(2/P)^h+2^(−L)(1−(2/P)^h)]/(P−2).
Use the default count ceil(2^(j−1)/(P−2)), from odd endpoints. The low-prefix terms are the products of previously established capacities and the minimum of the suffix composition count and its previously established capacity (except e=0, where use compositions only). This term also bounds every length less than h. Thus we can recursively compute a universal B_j for every j≤160, with no length restriction.

```js
function run(p,bc){let J=160,V=bc.map(BigInt),C=Array.from({length:2*J+1},()=>Array(2*J+1).fill(0n));for(let n=0;n<C.length;n++){C[n][0]=C[n][n]=1n;for(let k=1;k<n;k++)C[n][k]=C[n-1][k-1]+C[n-1][k]}const Q=Array.from({length:J+3},(_,i)=>1n<<BigInt(i)),R=Array.from({length:Math.ceil(J/2)+1},(_,i)=>BigInt(p)**BigInt(i));for(let j=V.length;j<=J;j++){let best=(Q[j-1]+BigInt(p-3))/BigInt(p-2);for(let h=1;h<=Math.ceil(j/2);h++){let low=0n;for(let L=1;L<=j;L++){let e=L-1,n=C[j-e+h-1][h-1];if(e>0&&V[j-e]<n)n=V[j-e];low+=V[e]*n;let D=BigInt(p-2)*R[h]*Q[L],N=Q[j-1]*(Q[h]*Q[L]+R[h]-Q[h]),v=N/D+1n+low;if(v<best)best=v}}V.push(best)}let sum=V.reduce((s,x,j)=>s+x*Q[J-j],0n);return {p,sum:String(sum),norm:Number(sum)/2**160,values:V.map(String)}}
let a=run(3,[1,1,1,1,2,2,4,5,7,11,15,21,31]),b=run(5,[1,1,1,1,1,1,2,2,2,3,4,4,5]);
function combined(b,w){let low=b.values.slice(0,13).reduce((a,x,j)=>a+BigInt(x)*(1n<<BigInt(160-j)),0n);return BigInt(b.sum)-low+BigInt(w)*(1n<<148n)}
const A=combined(a,5922),B=combined(b,4681),S=1n<<160n;
console.log(String(A),String(B));
if(!(A*100000n<375169n*S&&B*100000n<135587n*S))throw Error("partial bound");
```
The exact joint-plus-tail-through-160 numerators over 2^160 are
    p=3: 5483086573963795644205603303874614994617368201172   (<3.75169)
    p≥5: 1981605941895688357707915518188815089653369900124   (<1.35587).
For all j≥161 use the elementary tail from the previous bound:
    12(2/3)^20+4·2^-40+2^-160+13(12/13)^161 <0.00365.
Therefore coefficients are <3.75534 and <1.35952, respectively. The independent sum of low-excess maxima would have charged 2.245361… at p=3 and 2.036376… at p≥5; the true fixed common residue costs only 5922/4096 and 4681/4096. The different positive/negative signs produce the same congruence after the explicit affine coordinate change.

Three archive roots: [inverse-budget entropy](https://github.com/eliottcassidy2000/math/commit/5b262fab246d4d8ba12cfe464156ed2080afd503) keeps the joint budget, [golden all-radix minimality](https://github.com/eliottcassidy2000/proven-conjectures/commit/55053b0e30db1a4637cdfe1851fd346435594212) reads exact carry classes rather than a sample of integers, and [shared phase Ferrers model](https://github.com/eliottcassidy2000/each-problem/commit/c683f0edac6edf5d15ea7b1eb929d3211384d852) separates a simultaneous witness from the individual scalar bounds. The same distinction is the useful link to arithmetic tensor geometry's marked joint registers.
