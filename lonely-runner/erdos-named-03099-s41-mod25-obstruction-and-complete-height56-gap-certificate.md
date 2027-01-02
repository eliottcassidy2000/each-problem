# Named transfer 817: the mod-25 core reduction is false as stated, but gives an exact extra mask bank

Source [KPS S41](https://github.com/eliottcassidy2000/math/commit/9bfbd656ab840b33544fa7ecd4d4e0d43945ce96): reflection, 8000-family sampled scripts/results and the actual [LRCMod25Floor.lean](https://github.com/eliottcassidy2000/math/blob/9bfbd656ab840b33544fa7ecd4d4e0d43945ce96/04-computation/lean/TournamentH7/TournamentH7/LRCMod25Floor.lean) read. The Lean lemma is a sufficient rational-grid certificate, conditional on the residue inequalities. No independent kernel replay. The reflection incorrectly extrapolates from only six failed cases printed by the source script, all carrying a multiple of 25.

## Exact residue classifier and counterexample

For a set of positive integers, a unit numerator c modulo 25 is blocked at clearance 2/25 iff some speed is divisible by 25, or some unit speed lies in the sign class {c^(-1),-c^(-1)}. A nonzero nonunit speed has residue divisible by 5 and cannot be in {0,+/-1}. Thus in the absence of multiples of 25, all unit grid numerators are blocked iff the speeds hit **all ten sign classes**

    {±1},{±2},{±3},{±4},{±6},{±7},{±8},{±9},{±11},{±12} modulo 25.

This is independent of spacing or length of the longest AP. The concrete primitive set

    {1,2,3,4,6,7,8,9,11,12,26,31}

has longest AP length 4 and no multiples of 25 but hits every sign class, so is not mod-25-clearable. In fact its exact M is 1/5, with t=1/5 (checked all reduced rational peak denominators up to 62). Thus it is not a counterexample to the target first-gap absence, only to the proposed sufficient-observer dichotomy. If no labels are divisible by 5, t=1/5 already gives at least 1/5; every actual strict-gap set without a multiple of 25 must also contain at least one nonzero multiple of 5.

## Complete finite strict-gap exclusion for ALL no-multiple-25 sets through height 56

This is a larger class than the eight-term AP census completed at S39. Exploit the mod-25 classifier as ten actual DISJOINT necessary masks. For every hypothetical maximum h=p/q in (1/13,2/25) at height W, reduced q<=2W. Indeed the positive maximum occurs at a kink or opposing-slope intersection of the piecewise-linear clearance, with reduced denominator at most twice the largest speed. Hence possible peak times are a/d, gcd(a,d)=1, 0<a<=d/2, d<=2W and q|d.

At each marked peak, only speeds not divisible by 25 and satisfying ||va/d||>=h are allowed. If any of the ten classes is entirely absent, discard. At any other rational peak candidate time a'/d' (full bank), there must be at least one selected speed with clearance <=h, otherwise the maximum exceeds h. Thus the required set hits both the ten disjoint mod-25 class masks and all other low-clearance masks. Keep antichain-minimal masks only. Exhaustive branching on the first uncovered mask tests all hitting sets of size <=12. If r slots remain and r classes are still unhit, every new label must lie in one of those classes; restrict masks to the union of these unhit classes and branch on the smallest restricted mask. This retains all possible completions and gives a material pruning. If more classes than slots remain, fail. If a hit with fewer than 12 is found, it is permitted to add any labels from the allowed pool; in this replay there were no hits at all.

The finite census used this exact reduction at W=40,48,56. All W=56 targets and counts:

| p/q | marked cases | empty-mask rejection | DFS visits | max nodes/case |
|---|---:|---:|---:|---:|
|3/38|26|12|673973|154993|
|4/51|31|17|885647|169699|
|5/63|17|5|402115|101998|
|5/64|15|4|231002|62191|
|6/77|29|18|233216|52163|
|7/88|19|15|218664|202160|
|7/89|43|33|297356|215420|
|7/90|12|9|29268|25456|
|8/101|48|44|28102|19280|
|8/103|49|47|20343|15137|

No hits and no computational cap reached. Thus every 12-speed set in [1,56] avoiding multiples of 25 either has M<=1/13 or >=2/25 (including imprimitive sets). This does not prove the strict first-gap absence for sets containing 25 or 50, or beyond height56. A preliminary height64 scan with a weaker pruning hit a search cap; no result at W64 is claimed.

## Replay

```js
const W=56,gcd=(a,b)=>b?gcd(b,a%b):a;
const pop=x=>x.toString(2).replace(/0/g,"").length;
let times=[];
for(let d=2;d<=2*W;d++)for(let a=1;a<=d/2;a++)
 if(gcd(a,d)===1)times.push([a,d]);
let V=Array.from({length:W},(_,i)=>i+1).filter(x=>x%25!==0);
const cls=x=>{let r=x%25;return r%5?Math.min(r,25-r):-1};
let marks=[1,2,3,4,6,7,8,9,11,12].map(c=>V.reduce((b,x,i)=>cls(x)===c?b|(1n<<BigInt(i)):b,0n));
const dist=(v,a,d)=>{const r=v*a%d;return Math.min(r,d-r)};
let targets=[];
for(let q=2;q<=2*W;q++)for(let p=1;p<q/2;p++)
 if(13*p>q&&25*p<2*q&&gcd(p,q)===1)targets.push([p,q]);
let results=[];
for(let [p,q] of targets){
 let cases=0,zero=0,nodes=0,max=0,hits=[];
 const bank=times.map(([a,d])=>V.reduce((b,x,i)=>dist(x,a,d)*q<=p*d?b|(1n<<BigInt(i)):b,0n));
 for(const [a,d] of times){
  if(d%q)continue;
  let allow=V.reduce((b,x,i)=>dist(x,a,d)*q>=p*d?b|(1n<<BigInt(i)):b,0n);
  if(pop(allow)<12||marks.some(b=>!(b&allow)))continue;cases++;
  let masks=[...new Set([...bank,...marks].map(b=>b&allow))];
  if(masks.includes(0n)){zero++;continue}
  masks.sort((b,c)=>pop(b)-pop(c));
  let minimal=[];
  for(let b of masks)if(!minimal.some(c=>(b&c)===c))minimal.push(b);
  let nn=0,seen=new Set();
  function dfs(sel,r){
   nn++;if(nn>500000)throw Error("cap");
   if(seen.has(sel))return null;seen.add(sel);
   let free=marks.filter(c=>!(sel&c));
   if(free.length>r)return null;
   let b=minimal.find(c=>!(sel&c));
   if(b===undefined)return sel;if(!r)return null;
   let avail=b;
   if(free.length===r){
    let freeMask=free.reduce((z,c)=>z|c,0n),min=Infinity;
    for(let c of minimal){
     if(sel&c)continue;let v=c&freeMask;if(!v)return null;
     let n=pop(v);if(n<min){min=n;avail=v;if(n===1)break}
    }
   }
   for(let bits=avail;bits;bits&=bits-1n){
    let bit=bits&-bits,z=dfs(sel|bit,r-1);if(z!==null)return z;
   }
   return null;
  }
  let result=dfs(0n,12);nodes+=nn;max=Math.max(max,nn);
  if(result!==null)hits.push({t:[a,d],S:V.filter((_,i)=>result&(1n<<BigInt(i)))});
 }
 results.push({p,q,cases,zero,nodes,max,hits});
}
console.log(results);
if(results.some(x=>x.hits.length))throw Error("gap");
```

## Archive connections

The [joint prime-order phase filter](https://github.com/eliottcassidy2000/each-problem/commit/cfd8626b8d9b217b7a2ead7880f2415c770c7bec) and [exact seven-guard Sierpiński certificate](https://github.com/eliottcassidy2000/each-problem/commit/b9dd875f12846fab480dcf05cc40e1567bf0a73b) have the same finite-banking principle: retaining the actual joint class constraints, not just the count of failures. Here the classes are disjoint and therefore supply an exact cardinality charge. Three distinct archive lenses: [relative addition phase](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c), [rank-conditioned dyadic subfields](https://github.com/eliottcassidy2000/math/commit/12bd0223b3b46109b9fbc50af621aed600aded16), [first exact prime denominator row](https://github.com/eliottcassidy2000/math/commit/319d400bf4be8706c3430c9909439661bbc04080). The remaining step is literal all-height exclusion including multiples of 25; neither a mod-25 unit-grid theorem nor a sample implies unrestricted LRC.
