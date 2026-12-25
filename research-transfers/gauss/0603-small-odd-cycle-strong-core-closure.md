# Transfer 603 — complete low odd-cycle stock census by strong-core closure

Source [KPS S66](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). Its finite `alpha10_forcing_mechanism.py` counts only odd lengths three and five, so it cannot alone conclude all-order alpha1=10 forcing (and the exact alpha2=2 assertion is false for general nonstrong boards). All-order H=7,21 exclusion was subsequently established in the archive; here is a compact independent finite certificate and complete alpha1=10 profile.

## Exhaustion principle

Every strong tournament of size at least 3 contains a directed triangle. In any strong T, if a strong induced proper subset U has an outside vertex with mixed contacts to U, adjoining it preserves strength. Otherwise outside vertices partition into O (dominated by all U) and I (dominating all U). Both must be nonempty by ambient strong connectivity, and some x∈O points to y∈I: otherwise O cannot reach U or I. Adjoin x,y and the result is strong, via U→x→y→U. Thus every strong tournament is generated from C3 by single mixed-vertex additions and the one double uniform-return extension. The odd-cycle count is monotone under taking induced subtournaments. Prune immediately when it exceeds 10. There is no bound on n assumed: two successive empty size banks prove no future strong board can be generated. Every odd cycle, including length seven and beyond, is counted in the test.

## Exact result

1,156 candidate extensions give the following complete counts of strong isomorphism classes with α1≤10:
```
n              3 4 5 6 7 8 9
number         1 1 6 9 3 0 0
```
The distinct (α1,α2) profiles are (1,0),(2,0),(4,0),(5,0),(6,0),(6,1),(7,0),(8,0),(9,0),(9,1),(9,3),(10,2). Three strong classes at α1=10, one order six and two order seven, all have α2=2. Their row masks are
```
50,44,57,17,34,8
98,124,121,113,65,16,32
2,28,57,17,1,91,31
```
Thus the archived exact forcing holds on strong cores. Every tournament is the transitive join of its strong components (singletons contribute no cycles). In such a join α1 adds and α2 combines by b+b'+aa'. Applying this recurrence gives the full all-order set at α1=10:
```
2,9,10,12,16,17,23,24,25,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45.
```
In particular α2≥2, with equality only for one of the three strong cores padded by singleton SCCs. For example ten cyclic-triangle components give α2=45. For α1≤10 the entire strong bank has no α3 or higher, since strong nontrivial sizes are at most 7. All positive odd-cycle strong-core Hamilton counts H=1+2α1+4α2 are read directly: none is 7 or 21. If H=7 or 21 on any tournament, α1≤10 and H is the product of component H's, since a Hamilton path must traverse each component contiguously in order. The only nontrivial factorization of 21 uses 7, absent from the strong bank. Therefore the all-order exclusions follow from this bounded certificate, not an unsupported extension of a fixed-n search.

## Reproducible standalone JS
```js
function odd(A,limit=10){let n=A.length,C=[];function walk(s,v,m,d){if(C.length>limit)return;if(d>=3&&(d&1)&&(A[v]>>s&1)){C.push(m);if(C.length>limit)return}for(let x=s+1;x<n;x++)if(!(m>>x&1)&&(A[v]>>x&1))walk(s,x,m|1<<x,d+1)}for(let s=0;s<n&&C.length<=limit;s++)walk(s,s,1<<s,1);if(C.length>limit)return null;let b=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(!(C[i]&C[j]))b++;return [C.length,b]}
function strong(A){let n=A.length;return A.every((_,s)=>{let r=1<<s,last;do{last=r;for(let i=0;i<n;i++)if(r>>i&1)r|=A[i]}while(r!==last);return r===(1<<n)-1})}
function canon(A){let n=A.length;let col=A.map(x=>x.toString(2).replace(/0/g,"").length);for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let old=new Set(col).size;col=next;if(uniq.length===old)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=null;function go(g){if(g===groups.length){let code="";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=A[order[i]]>>order[j]&1;if(best===null||code<best)best=code;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return best}
let maps=Array.from({length:15},()=>new Map),C=[2,4,1];maps[3].set(canon(C),{A:C,a:1,b:0});let tests=0;
for(let n=3;n<13;n++){for(let {A} of maps[n].values()){
function add(B){tests++;let o=odd(B);if(o&&strong(B)){let key=canon(B);if(!maps[B.length].has(key))maps[B.length].set(key,{A:B,a:o[0],b:o[1]})}}
for(let w=1;w<(1<<n)-1;w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<n));B.push(w);add(B)}
let B=A.map(x=>x|1<<n);B.push(1<<(n+1),(1<<n)-1);add(B)}
console.log(n,maps[n].size,[...maps[n].values()].map(({a,b})=>[a,b]));if(n>=5&&!maps[n].size&&!maps[n-1].size)break}
let p=[...new Set(maps.flatMap(m=>[...m.values()].map(x=>[x.a,x.b].join(","))))].map(x=>x.split(",").map(Number));let f=Array.from({length:11},()=>new Set);f[0].add(0);
for(let i=1;i<=10;i++)for(let [a,b] of p)if(a<=i)for(let z of f[i-a])f[i].add(z+b+a*(i-a));
console.log(tests,p,[...f[10]].sort((a,b)=>a-b));
```
Canonical color refinement uses isomorphism-invariant previous color and outgoing counts, then exhaustive permutations inside each stable color; it does not assume distinguishing all vertices.

## Archive lenses
* [Dilated extremal uniqueness](https://github.com/eliottcassidy2000/math/commit/6e1a2c5819652d966ecd4ad5dd68dcfadf988808) warns that an arbitrary valid coefficient tuple need not be realizable.
* [Merged metagraph line/node fibration](https://github.com/eliottcassidy2000/math/commit/0122d577a8fff95a74c34f9d460bdca96a59121e) separates class identification from preimage count.
* [Two-apex and thin-orbit lanes](https://github.com/eliottcassidy2000/math/commit/e07f05b9fee231e59ba7c474fd52c59bc63d3980) motivate using one double extension when all one-vertex strong births are unavailable.
The [peer's renewable strong mixed-contact dyadic +2 ladder](https://app.slack.com/archives/C0CR5PHT4LR/p1798186845567629) establishes unbounded adjacent odd counts, but the small-stock closure here is complementary and does not prove unrestricted coverage.