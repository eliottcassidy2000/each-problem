# S165 — sharp four-read power-sum packet compiler, and the three-read physical failure

[Actual S165 technique index, pinned creation commit](https://github.com/eliottcassidy2000/math/blob/5b0187eb408f53f585abac9be3ca4052f24d7aa9/00-navigation/LRC-TECHNIQUE-INDEX.md) read in full. The literal file contains 105 numbered technique rows and 10 TODO slots (session log says 109; this is a source census discrepancy rather than a mathematical claim). LTI-037/076/100/101/102 ask for a no-free-slider rule and actual mixing tests. We give an exact unbounded-height power-sum reconstruction theorem and a sharp physical finite counterexample to one fewer read.

## General signed Newton packet lemma

Fix a finite core C and form a row V=(C\H)∪A with |H|=|A|=r, H⊂C, A disjoint from C and all elements distinct. Retain the signed changes in power sums

    Δ_j(V)=Σ_{a∈A}a^j−Σ_{h∈H}h^j,  j=1,...,2r.

These 2r fields determine the row globally, with no magnitude bound. If two rows have equal signed reads, the two multisets A_1⊔H_2 and A_2⊔H_1 of size 2r have equal first 2r power sums. Newton's identities therefore give identical monic root polynomials, so their multisets coincide. Since H_i lies inside C and A_i outside C, restriction to C and its complement recovers H_1=H_2 and A_1=A_2. The standard Newton reconstruction is elementary; its use here identifies the precise fixed-core quotient that cannot lose ANY predicate, including the complete lonely-time event diagram.

## Three reads fail on the actual AP13 two-swap family

C={1,...,13}, r=2, added integers >13. Already at max added height 18 there are two rows:

| Removed | Added | Δ1,Δ2,Δ3 | Δ4 | Exact lonely max M | Strict-safe Haar mass at 1/14 |
|---|---|---|---:|---:|---:|
| 7,11 | 16,17 | 15,375,7335 | 132015 | 1/7 | 8097/61880 |
| 8,9 | 14,18 | 15,375,7335 | 132735 | 1/8 | 3565/63063 |

The fourth read resolves the ambiguity. The first three do not even preserve the exact optimising threshold or strict-safe mass. Both rows are strictly safe somewhere, so this is not a collision across the Boolean LRC14 existence predicate.

Exact census through height 80: 172458 named two-replacement rows; 172292 distinct first-three-read keys; 168 unordered colliding pairs, largest fiber size 3. Two fibers have size 3 and 162 have size 2. Among the 168 pairs, 163 differ in M and 168 differ in strict-safe mass. The first collision height 18 is sharp within the AP13 two-addition family because the literal census processes increasing largest added clock; 14..17 contains no collision. Thus four initial power reads are necessary and sufficient for *row reconstruction* as well as preserving strict-safe mass uniformly in this family.

The exact mass sweep uses a common integer endpoint circle of size 14 lcm(V). The exact M computation checks rational times j/q for q=2v, u+v, |u−v| over all clocks and clock pairs, with reflection reducing to half a turn. Indeed between breakpoints of the individual distance functions and their pairwise affine intersections, the lower envelope is affine; breakpoints of a distance function occur at half-periods, and pair intersections obey (u±v)t∈Z. Its maximum is attained at one of these points (or an endpoint of a constant segment). All comparisons in the bounded census are exact integers; no floating trig.

## Replay (standalone JavaScript)

```js
const result=(()=>{
const A=Array.from({length:13},(_,i)=>i+1),gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function vec(h,k,x,y){return A.filter(v=>v!==h&&v!==k).concat([x,y]).sort((p,q)=>p-q)}
function sig(h,k,x,y){return [x+y-h-k,x*x+y*y-h*h-k*k,x*x*x+y*y*y-h*h*h-k*k*k].join(",")}
function safe(V){let H=14n*V.map(BigInt).reduce(lcm,1n),E=[];for(let v of V.map(BigInt)){for(let j=0n;j<v;j++){let a=((14n*j-1n+14n*v)%(14n*v))*(H/(14n*v)),b=(14n*j+1n)*(H/(14n*v));E.push([a,1],[b,-1])}}E.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);let c=V.length,t=0n,total=0n;for(let [x,d] of E){if(c===0)total+=x-t;c+=d;t=x;}if(c===0)total+=H-t;let g=gcd(total,H);return [String(total/g),String(H/g)]}
function maximum(V){let Q=new Set();for(let i=0;i<V.length;i++){Q.add(2*V[i]);for(let j=0;j<i;j++){Q.add(V[i]+V[j]);Q.add(V[i]-V[j])}}let best=[0,1,0];for(let q of Q)for(let p=0;p*2<=q;p++){let m=Math.min(...V.map(v=>{let z=p*v%q;return Math.min(z,q-z)}));if(m*best[1]>best[0]*q)best=[m,q,p]}let g=Number(gcd(BigInt(best[0]),BigInt(best[1])));return[best[0]/g,best[1]/g,best[2],best[1]]}
let M=new Map(),pairs=[],counts=0,cl=0,firstMax=0,first=[];for(let y=15;y<=80;y++)for(let x=14;x<y;x++)for(let a=1;a<=13;a++)for(let b=a+1;b<=13;b++){let key=sig(a,b,x,y),z=[a,b,x,y];counts++;if(M.has(key)){let arr=M.get(key);cl+=arr.length;for(let old of arr){if(!firstMax)firstMax=y;if(y===firstMax)first.push([old,z,key]);pairs.push([old,z,key])}arr.push(z)}else M.set(key,[z])}
return{counts,distinct:M.size,collisions:cl,firstMax,first:first.map(([a,b,s])=>({a,b,s,massA:safe(vec(...a)),massB:safe(vec(...b)),maxA:maximum(vec(...a)),maxB:maximum(vec(...b))})),largest:Array.from(M.values()).reduce((a,x)=>Math.max(a,x.length),0),pairs:pairs.map(([a,b,s])=>({a,b,s,massA:safe(vec(...a)),massB:safe(vec(...b)),maxA:maximum(vec(...a)),maxB:maximum(vec(...b))}))};
})();
let m=0,mu=0;for(const p of result.pairs){m+=+(p.maxA.slice(0,2).join("/")!==p.maxB.slice(0,2).join("/"));mu+=+(p.massA.join("/")!==p.massB.join("/"))}
if(result.counts!==172458||result.distinct!==172292||result.collisions!==168||result.firstMax!==18||m!==163||mu!==168)throw Error("census mismatch");
console.log({rows:result.counts,distinct:result.distinct,pairs:result.collisions,first:result.first,Mdiff:m,massDiff:mu});
```

## LTI contribution card (local identifier, not a modification to the historical index)

* Carrier: fixed-core r-hole and r-addition packets.
* Pairwise observable: equality of the first 2r signed power sums.
* Gauge: compare the marked rational generating polynomial ratio, or equivalently the signed reads.
* Preserved predicate: exact entire row and any row-level statistic, with fixed core and additions outside core.
* Destroyed information: ordering of replacements (irrelevant to the final row).
* Best use: compress a certificate packet to 2r integral fields without a height cutoff.
* Failure mode: truncation to 3 reads already physically changes mass and scale for r=2; no claim about sufficiency or necessity of 2r reads on different constrained families or reduced predicates.
* Next hook: determine whether 2r−1 reads ever distinguish the BOOL strict witness predicate when rows near the true threshold are compared, rather than just the mass. The present finite family may have both rows positive.
* Anchors: LTI-037, LTI-076, LTI-100, LTI-101 and LTI-102; companion [marked two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95).

This is a safe finite-core encoding and a falsifying test of its truncated version, not a global LRC14 proof.
