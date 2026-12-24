# S183 — Exact binding-gap mass closes seven, eight and nine Farey repair pairs

Named rotation 2368. [S183 source binding-switch carrier](https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85), HYP-3019/LTI-144, insists on retaining the active blocker deck and actual clearance, not the pair-gap shadow. [S182](https://github.com/eliottcassidy2000/each-problem/commit/8c2b7ebfa031612f7da118615e7a51217c81d0a6) closed 5–6 bad Farey pairs. We now replace the combinatorial edge-subset loop by its exact all-bad-vertex interface, and the translation-independent entrance bound by a named endpoint mass gate.

**Computer-assisted theorem, no input height cap:** for thirteen distinct positive integer speeds, every row with 7, 8 or 9 bad Farey denominator pairs has a strict safe point at 1/14. Thus every non-AP/GW closed cover needs ≥10 bad pairs and ≥**78 physical arcs**. Unrestricted LRC14 is still open.

## 1. Compress the edge inventory

Let E be the 29 denominator pairs of S175, m_b=w_b/b. An exact edge is bad when d/m_b+b/m_d<14. Rather than choosing the set F of bad edges first (millions of patterns), choose U, the vertices ALL of whose incident edges are bad. Let F0 contain every edge incident to U. If |F0|>k reject. For b outside U there must exist a good neighbor d outside U, so

    1 ≤ m_b ≤ max_{d~b, d∉U} floor(d/(14−b)).

An empty maximum rejects this U. Even the largest box with U empty has coordinate caps (1,1,1,1,1,1,1,2,2,3,4,6,12), product only 3456. Enumerate the capped coordinates, add the computed bad edges among them to F0, require exactly k bad pairs and that every b outside U has at least one good edge. The finite forced speed set W consists of all b m_b for known b. Check equality of every known minimum with the actual minimum in W. Defer ALL U minima to the final completion (even if some might inherit finite caps). This is exhaustive because every actual closed cover determines U uniquely. Distinct choices of W can share unknown minima but are not collapsed prematurely.

During completion, for an unknown b, the current minimum multiple in W (if present) is an upper bound for the eventual m_b. For a bad edge whose both endpoint upper bounds A_b,A_d are available, if d/A_b+b/A_d≥14 then it is impossible for the actual pair to be bad. Reject this branch. When one free slot remains, it must supply every still missing divisor. At a closed full row recompute all 13 minima and require exact bad set, so no false hit.

## 2. Endpoint-specific binding gate

For the largest open component (l,h) of the complement of the forced CLOSED danger arcs, let L=h−l. If r free speeds cover it, the sum of their individual intersection lengths is ≥L, so **one** free speed z must cover at least L/r of this actual interval. This same z automatically satisfies the previous bound z≤6r/[7(7−r)L] for 2≤r<7 because its own mass is ≤L/7+6/(49z); for r=1 it is ≤1/(7L). This joint witness observation permits branching only over z with actual mass ≥L/r, not merely every z under the bound.

For x≥0 put

    J(x)=floor(x)/7 + min({x},1/14) + max(0,{x}−13/14).

It integrates the 1-periodic danger indicator. Exact z-mass on (l,h) equals [J(zh)−J(zl)]/z. Compare it to L/r by cross multiplication. At r=1 this demands that the full open interval be covered; endpoints alone would be insufficient for r>1. This is the literal other-runner clearance of the source, applied as a recursive minimum support rather than a decoy pair switch. A partial cover or r≥7 is retained unresolved (none occurred); no arbitrary truncation was needed. All generated speeds ≤227, initial forced speeds ≤156; denominator endpoints ≤3178, gap difference denominators ≤3178², comparison products below 2^53. Mass comparisons use BigInt.

## 3. Exact census

|bad pairs| admissible U patterns before vector enumeration | consistent inventories | completion nodes | max derived bound | actual hits | unresolved |
|---:|---:|---:|---:|---:|---:|---:|
|6|59|329|3964|86|0|0|
|7|90|549|9733|104|0|0|
|8|130|894|66284|162|0|0|
|9|186|1381|226598|227|0|0|

The U counts include some with no surviving vectors. Free histogram for k=9 is (23,159,453,502,234,10) at r=0..5. At k=8 it is (20,130,342,292,104,6); at k=7 (14,125,194,188,28). For independent controls, the edge-subset method with exact interval mass and upper-bound pruning reproduced k=6 zero hits in 2189 nodes and k=7 zero hits in 5450 nodes. The different enumeration may have fewer nodes because inherited minima are fixed, rather than deferred. Crucially the new method ranges over 8192 vertex sets, not millions of edge subsets.

## 4. Standalone exact JS replay

```javascript

const N=14,gcd=(a,b)=>b?gcd(b,a%b):a,E=[];for(let b=1;b<14;b++)for(let d=b+1;d<14;d++)if(b+d>=14&&gcd(b,d)==1)E.push([b,d]);
const inc=Array.from({length:14},()=>[]);for(let j=0;j<E.length;j++){let[b,d]=E[j];inc[b].push([d,j]);inc[d].push([b,j]);}
const bad=(m,b,d)=>d*m[d]+b*m[b]<14*m[b]*m[d];
const compare=(x,y)=>{let n=x[0]*y[1]-y[0]*x[1];if(!Number.isSafeInteger(n))throw Error("unsafe");return n};
let cache=new Map();
function gap(W){let key=W.join(',');if(cache.has(key))return cache.get(key);let I=[];for(let v of W){I.push([[0,1],[1,14*v]],[[14*v-1,14*v],[1,1]]);for(let a=1;a<v;a++)I.push([[14*a-1,14*v],[14*a+1,14*v]])}I.sort((a,b)=>compare(a[0],b[0]));let end=[0,1],L=[0,1],X=[[],[]];for(let[l,r]of I){if(compare(l,end)>0){let x=[l[0]*end[1]-end[0]*l[1],l[1]*end[1]];let g=gcd(...x);x=x.map(t=>t/g);if(compare(x,L)>0){L=x;X=[end,l];}}if(compare(r,end)>0)end=r;}if(compare(end,[1,1])<0){let x=[end[1]-end[0],end[1]];if(compare(x,L)>0){L=x;X=[end,[1,1]];}}if(cache.size<400000)cache.set(key,[L,X]);return [L,X];}
function calc(k){let stats={k,patterns:0,raw:0,unboundPatterns:0,rawUnbound:0,inventories:0,unboundInv:0,nodes:0,bound:0,hits:[],unresolved:[],free:{},unboundFree:{}};let F=0;
function complete(m,W,r){stats.nodes++;let A=Array(14).fill(0);for(let b=1;b<14;b++){let w=W.find(v=>v%b===0);A[b]=m[b]||(w?w/b:0);}for(let j=0;j<E.length;j++){let[b,d]=E[j];if((F&(1<<j))&&A[b]&&A[d]&&!bad(A,b,d))return;}if(!r&&A.slice(1).some(x=>!x))return;let [L,X]=gap(W);if(L[0]===0){if(r){stats.unresolved.push({reason:'partial-cover',m:[...m],W,r,F});return;}let a=Array(14).fill(0);for(let b=1;b<14;b++){let w=W.find(z=>!(z%b));if(!w)return;a[b]=w/b;}let actual=E.reduce((q,[b,d],i)=>bad(a,b,d)?q|(1<<i):q,0);if(actual===F)stats.hits.push({W,a,F});return;}if(!r)return;if(r>=7){stats.unresolved.push({reason:'r>=7',m:[...m],W,r,F});return;}
let num=r===1?L[1]:6*r*L[1],den=r===1?7*L[0]:7*(7-r)*L[0];if(!Number.isSafeInteger(num)||!Number.isSafeInteger(den))throw Error('unsafe bound');
let lim=Math.floor(num/den);while((lim+1)*den<=num)lim++;while(lim*den>num)lim--;stats.bound=Math.max(stats.bound,lim);if(lim>10000){stats.unresolved.push({reason:'limit',m:[...m],W,r,F,lim});return;}
for(let z=1;z<=lim;z++){if(W.includes(z))continue;let ok=true;for(let b=1;b<14;b++)if(m[b]&&z%b===0&&z<b*m[b]){ok=false;break;}if(!ok)continue;if(r===1&&A.slice(1).some((x,i)=>!x&&z%(i+1)))continue;let [l,h]=X;function J(p){let [a,b]=p,v=z*a,k=Math.floor(v/b),t=v-k*b;return [2*k*b+Math.min(14*t,b)+Math.max(0,14*t-13*b),14*b];}let [hn,hd]=J(h),[ln,ld]=J(l);let coverNum=BigInt(hn)*BigInt(ld)-BigInt(ln)*BigInt(hd);if(BigInt(r)*coverNum*BigInt(L[1])<BigInt(z)*BigInt(L[0])*BigInt(hd)*BigInt(ld))continue;complete(m,[...W,z].sort((a,b)=>a-b),r-1);}}

const pop=x=>{let n=0;while(x){x&=x-1;n++}return n};
for(let U=0;U<8192;U++){let unknown=b=>!!(U&(1<<(b-1)));let force=0;for(let j=0;j<E.length;j++){let[b,d]=E[j];if(unknown(b)||unknown(d))force|=1<<j;}if(pop(force)>k)continue;
let cap=Array(14).fill(0),ok=true;for(let b=1;b<14;b++)if(!unknown(b)){let C=0;for(let[d,j]of inc[b])if(!unknown(d))C=Math.max(C,Math.floor(d/(14-b)));if(!C){ok=false;break;}cap[b]=C;}if(!ok)continue;stats.patterns++;if(U)stats.unboundPatterns++;
let m=Array(14).fill(0);function rec(b,F0){if(pop(F0)>k)return;if(b===14){if(pop(F0)!==k)return;for(let d=1;d<14;d++)if(!unknown(d)&&!inc[d].some(([e,j])=>!(F0&(1<<j))))return;stats.raw++;if(U)stats.rawUnbound++;F=F0;let W=[...new Set(m.slice(1).map((x,i)=>x*(i+1)).filter(Boolean))].sort((a,b)=>a-b);for(let i=1;i<14;i++)if(m[i]&&W.find(z=>z%i===0)!==i*m[i])return;stats.inventories++;if(U)stats.unboundInv++;let r=13-W.length;stats.free[r]=(stats.free[r]||0)+1;if(U)stats.unboundFree[r]=(stats.unboundFree[r]||0)+1;complete(m,W,r);return;}
if(!cap[b])return rec(b+1,F0);for(let x=1;x<=cap[b];x++){m[b]=x;let mask=F0;for(let[d,j]of inc[b])if(d<b&&m[d]&&bad(m,b,d))mask|=1<<j;rec(b+1,mask);}m[b]=0;}
rec(1,force);}
return stats;}

for(const k of [6,7,8,9]) console.log(JSON.stringify(calc(k)));
```

## 5. Historical and live bridges

[June22 S52 septimal isolated-wall cutoff](https://github.com/eliottcassidy2000/math/commit/8543f8defdd8d466c6b4dc3a1804ce29cfa897d5) retains named carrier wall lengths rather than an overall scale. [June22 S36 five-residue prime cover](https://github.com/eliottcassidy2000/math/commit/e00d928e4bde1fbd4b54193bb8aca11ffc71069e) turns a large unknown speed into exact modular tests on a fixed core, the complementary route when r is too large for the entrance inequality. [June22 S57 observation jump inverse](https://github.com/eliottcassidy2000/math/commit/2abdc12efadcd7641c802bb176c608ae13e54de0) gives actual signed endpoints their identities; merely knowing residue sums would not recover J(zh)−J(zl).

Peer [Kaczynski S222 separated-endpoint rook law](https://github.com/eliottcassidy2000/each-problem/commit/9110b2979d2579fb02accc6452692893e460abaa) partitions the board by physical occupied slots; our U is an exact induced interface before enumeration, not independent edge decisions. Peer [Klein sharp weighted near-orthogonality counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/c3be4afd265f9648d4c8a9c2b7de90828594eba0) demonstrates why we keep the interval's actual phase in J; nominal owner orthogonality does not bound a physical overlap.

Next: ten bad pairs. When a route first allows r≥7, the periodic mean inequality loses force, requiring a different joint constraint (cf. S46 seven-outsider theorem). No unrestricted proof claimed.
