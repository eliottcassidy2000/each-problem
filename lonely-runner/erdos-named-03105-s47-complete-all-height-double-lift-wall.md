# Transfer 823 — all 66 double-lift shapes: exact continuous wall census

Source [S47 actual receipt](https://github.com/eliottcassidy2000/math/commit/6e489380cd013acd26c05765b8e99c340cb9e18e), logical 3105, raw manifest 3131. The source enumerates 66 named pairs i,j lifted by 13a,13b with a,b<=25, then incorrectly extrapolates uniform low-denominator clearing to every height. Its general small-modulus Lean lemma is correct, as a consequence of using time 1/q when all speeds avoid zero modulo q; no independent Lean replay is claimed. [Transfer 822](https://github.com/eliottcassidy2000/each-problem/commit/319bb0fdb78499426b8a02aa5dec4c7d22dc4f3c) explicitly refutes the static-grid extrapolation even when both lifts are positive. But one can close the actual continuous two-lift problem, with a much smaller exact finite sweep than the original bounded-height experiment.

**Theorem.** Start from {1,...,12}. Replace exactly two speeds i<j by i+13a,j+13b, where a,b are arbitrary positive integers. Among all 66 shapes at ALL heights, exactly one row has M<=2/25:
    {1,2,3,5,7,8,9,10,11,12,17,19}.
It is the (i,j)=(4,6), (a,b)=(1,1) row, with exact M=2/25, witnessed at t=6/25. Hence no positive double lift enters the open gap: this is a full proof for this restricted family. The single-positive-lift family has no row with M<=2/25 (six eligible checks). The no-lift AP has M=1/13.

## A longest-live-component certificate

Put theta=2/25 and beta=2theta=4/25. For an open strict-live interval I=(u,v) of length ell (all known clocks have distance >theta throughout I), any additional speed w has bad set {t:||wt||<=theta} on I of measure at most
    beta ell + beta(1-beta)/w.
Indeed for the 1-periodic bad indicator minus its mean beta, the centered primitive rises by beta(1-beta) over a bad interval and decreases by the same amount over a good interval; its oscillation is exactly beta(1-beta). Apply the primitive at the scaled interval endpoints. Endpoint inclusions do not affect length.

If r clocks still have to kill I, at least one covers length >=ell/r. Since beta r<1 for r=1,2, one of them satisfies
    w <= r beta(1-beta)/[(1-r beta)ell] = 84r/[25(25-4r)ell].
Use the longest exact live interval to price that clock. There is no requirement that this be the smallest missing speed, hence branch on both named lift positions. This is the direct real-interval analogue of [Littlewood's six-replacement heavy pivot](https://github.com/eliottcassidy2000/each-problem/commit/83790ebfbcb30546d6efd110f920105f3edc7a6c), now restricted to the 13-lift geometry. It is a bound on the actual continuous optimum search, not on the denominators of a fixed witness bank.

For each i<j, intersect the ten retained speeds' strict good intervals on [0,1/2]. In a cell where the scaled height is between integers h and h+1, its good interval is ((25h+2)/(25w),(25h+23)/(25w)). Clip by exact rational endpoints. If the full board has M<=theta, there are no positive-width strict-live intervals: strictness at the boundary of [0,1/2] would also imply a positive-width interval. Each retained ten-speed bank is nonempty. Enumerate both possible first lifted positions through the pivot cap; after fixing the first, clip and apply the r=1 cap. An early-empty bank would create an infinite family and must not be silently discarded: no such bank occurred.

Exact BigInt replay: the maximum first cap is 56, second cap 44. There are 109 first-slot candidates and 43 second-slot candidates, with zero early-empty banks. A single complete row has no strict-live interval. Its time 6/25 supplies equality. The single-lift replay has maximum cap44 and six candidate checks, no survivors. All numerical arithmetic in the replay is exact integer arithmetic; duplicate branches are deduplicated by the actual sorted speed list.

```js
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],
      min=(a,b)=>cmp(a,b)<0n?a:b,max=(a,b)=>cmp(a,b)>0n?a:b;
function clip(B,v){
 let out=[];for(const [a,b] of B){
  let j0=v*a[0]/a[1],j1=v*b[0]/b[1];
  for(let j=j0;j<=j1;j++){
   let x=max(a,[25n*j+2n,25n*v]),y=min(b,[25n*j+23n,25n*v]);
   if(cmp(x,y)<0n)out.push([x,y])
  }
 }return out
}
function cap(B,r){
 let z=[0n,1n];for(const [a,b] of B){
  const d=[b[0]*a[1]-a[0]*b[1],a[1]*b[1]];
  if(cmp(d,z)>0n)z=d
 }
 return 84n*r*z[1]/(25n*(25n-4n*r)*z[0])
}
let low=new Set(),early=0,probes=[0,0],caps=[0n,0n];
const AP=Array.from({length:12},(_,k)=>BigInt(k+1));
for(let i=1n;i<=12n;i++)for(let j=i+1n;j<=12n;j++){
 let base=AP.filter(k=>k!==i&&k!==j),B=[[[0n,1n],[1n,2n]]];
 for(let v of base)B=clip(B,v);if(!B.length)throw Error("empty base");
 let c1=cap(B,2n);if(c1>caps[0])caps[0]=c1;
 for(const [x,y] of [[i,j],[j,i]])for(let w=x+13n;w<=c1;w+=13n){
  probes[0]++;let D=clip(B,w);if(!D.length){early++;continue}
  let c2=cap(D,1n);if(c2>caps[1])caps[1]=c2;
  for(let z=y+13n;z<=c2;z+=13n){
   probes[1]++;
   if(!clip(D,z).length)low.add([...base,w,z].sort((a,b)=>a<b?-1:a>b?1:0).join(","))
  }
 }
}
const witness="1,2,3,5,7,8,9,10,11,12,17,19";
if(early||low.size!==1||!low.has(witness)||probes.join(",")!=="109,43"||caps.join(",")!=="56,44")throw Error("double replay");
if(Math.min(...witness.split(",").map(Number).map(v=>Math.min(v*6%25,25-v*6%25)))!==2)throw Error("witness");
let singles=0;
for(const i of AP){
 let B=[[[0n,1n],[1n,2n]]];for(const v of AP)if(v!==i)B=clip(B,v);
 if(!B.length)throw Error("single empty base");
 const C=cap(B,1n);
 for(let w=i+13n;w<=C;w+=13n){singles++;if(!clip(B,w).length)throw Error("single survivor")}
}
if(singles!==6)throw Error("single count");
```

Three archive lenses: [one-sided overlap modulus](https://github.com/eliottcassidy2000/math/commit/476d846f89d7de3db0942eb86258582da710f367) treats local interval size as an exact price; [moving entropy deadline](https://github.com/eliottcassidy2000/math/commit/a59f1469643077faec9e53b117d033eab99e8874) preserves the adaptive endpoint rather than fixed cutoff; [Hurwitz local involution vs commuting lift](https://github.com/eliottcassidy2000/math/commit/c60cec02f66181ff40d9cfd320d221412215f7e1) warns that one-coordinate success cannot replace joint compatibility. The correct replacement for the source's impossible uniform grid bound is exact height-uniform interval branching. This fully closes the source's r<=2 positive lift gap at the stated wall, not all slopes or the unrestricted Lonely Runner conjecture.
