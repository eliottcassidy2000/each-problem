# Transfer 418 — eight-of-twelve core plus five arbitrary extras, exact equality classification

Frozen final-index4129 S128c62: [THM-1081](https://github.com/eliottcassidy2000/math/commit/6d6e3f95329b4a80b203340bdc3844918067d59e), [r4 finite horn](https://github.com/eliottcassidy2000/math/commit/4a085664ef03bbe079e9aa982ed3fa1fcf16fcc8). The archive finished 143,112,134 finite r4 quadruples and explicitly noted that r5's Cartesian cost grows sharply. Our preceding [four-extra theorem](https://github.com/eliottcassidy2000/each-problem/commit/b5a04afb2d3455a7bf9599aa483008122076d803) proved all scales and all arbitrary extras by nested exact tails, not measured scaling. This transfer closes **r=5** with an additional common-core certificate and an actual complete replay.

**Theorem.** A 13-element set of distinct positive integer speeds containing at least eight of {1,...,12} has maximum clearance >=1/14, with equality exactly for {1,...,13} and {1,...,11,13,24}. Every such covering set is strict. Equivalently any eight-of-twelve core plus five arbitrary distinct positive extras outside it is certified. Not all 13-element sets.

**Proof.** If there are at least nine speeds inside {1,...,12}, use the previous all-scale r4 theorem, so assume exactly eight. All five extras are therefore >12, and the initial uniform cutoff [from transfer414](https://github.com/eliottcassidy2000/each-problem/commit/ce7708242788e13ea02b2d47c00038f8df2b697c) is 390. For an actual strict-safe interval of length A/D after a prefix, with j remaining extras (1<=j<=6), let U=j(1+floor((j-1)/(7-j)))D/(7A). The exact worst interval bad fraction is at most 1/j after U; for distinct j>=2, equality can occur at most once, so the union is strictly smaller than the interval. For j=1 require >U. Thus use ceil U, or floor U+1 for one extra, as a strict tail cutoff. Enumerate only the next smallest speed below cutoff, recompute the actual longest component and repeat. Each path stops after at most five extra speeds. No empirical scaling is required.

The new optimization: the same open window I=(1/14,1/13) is safe for all 495 eight-site cores. For each first speed or ordered pair of extras, keep the common safe part of I. If the local cutoff on this common part is <=last+1, all remaining speeds (which exceed last) are certified on this actual shared window for **every core**. Otherwise revert to each core's literal interval set and evaluate the usual recursive cutoff. Caching this exact pair certificate avoids millions of redundant full-core interval intersections. It never substitutes a histogram or assumes independent phases. This method leaves only 8,494 completed cards, all with positive interval (exactly-eight case, so no tight set there); no dead intermediate nodes. The two equality sets from r4 both have at least nine core speeds, and remain the full list.

## Incremental integer replay

Maintain denominator D and open positive-length intervals in integer endpoints. Adding speed w changes grid to lcm(D,14w); intersect with its explicit strict-safe intervals. The largest length is recomputed exactly; discard isolated equality points for this strictness test only. Cutoff arithmetic is BigInt. All interval coordinate arithmetic is exact safe integer (max denominator 4,216,982,449,680<2^53).
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function add(S,v){let D=S.D/gcd(S.D,14*v)*14*v;if(!Number.isSafeInteger(D))throw Error("D");let k=D/S.D,h=D/(14*v),T=14*h,R=[],L=0;for(let [a,b] of S.R){a*=k;b*=k;let i=Math.floor(a/T);for(;i*T+h<b;i++){let l=Math.max(a,i*T+h),r=Math.min(b,i*T+13*h);if(r>l){R.push([l,r]);L=Math.max(L,r-l)}}}return{D,R,L}}
function cut(j,D,L){let a=BigInt(j)*BigInt(1+Math.floor((j-1)/(7-j)))*BigInt(D),b=7n*BigInt(L);return Number(j===1?a/b+1n:(a+b-1n)/b)}
const I={D:182,R:[[13,14]],L:1},first=new Map,pair=new Map;
for(let w=13;w<390;w++)first.set(w,add(I,w));
let tested=[0,0,0,0,0,0],skip=[0,0,0,0,0,0],maxcut=[0,0,0,0,0,390],bad=0,maxD=0,cores=0;
function base(P,next){
 if(P.length===8){cores++;let S={D:14,R:[[0,14]],L:14};for(let v of P)S=add(S,v);
  function rec(S,last,k,C,extras){for(let w=Math.max(last+1,13);w<C;w++){
   let U=null;
   if(k===5)U=first.get(w);
   else if(k===4){let key=extras[0]*10000+w;if(!pair.has(key)){let z=add(first.get(extras[0]),w);pair.set(key,z.L?cut(3,z.D,z.L):Infinity)}
    if(pair.get(key)<=w+1){skip[k]++;continue}}
   if(U?.L&&cut(k-1,U.D,U.L)<=w+1){skip[k]++;continue}
   let t=add(S,w);maxD=Math.max(maxD,t.D);tested[k]++;if(!t.L){bad++;continue}if(k===1)continue;
   let cutoff=cut(k-1,t.D,t.L);maxcut[k-1]=Math.max(maxcut[k-1],cutoff);rec(t,w,k-1,cutoff,[...extras,w]);
  }}
  rec(S,0,5,390,[]);return;
 }
 for(let x=next;x<=12-(8-P.length)+1;x++)base([...P,x],x+1)
}
base([],1);console.log({tested,skip,maxcut,bad,cores,maxD,pairCache:pair.size})
```

Results: remaining extras k=1..5 tested 8494,106594,122444,2037243,186615; common-window pair skip 10,536,790; max cutoffs k1..5 =72,79,265,519,390; 495 cores; 27,782 cached pairs; bad=0. The numeric key is injective on this scanned range (second coordinate <10000). The 8,494 leaf count excludes already-proved r4 representations and already certified common windows; not a count of all distinct speed sets. The recursion is an exact proof of the infinite tail.

Three archive lenses: [S128c62 R-ladder](https://github.com/eliottcassidy2000/math/commit/6d6e3f95329b4a80b203340bdc3844918067d59e), [S128c61 positional Weyl separation](https://github.com/eliottcassidy2000/math/commit/d9e1a6757e7c6e9cf632bfe05f6c27383dde1c29), [fixed band counterexample](https://github.com/eliottcassidy2000/math/commit/846e5e843fdb41df7404abe7d8fcb5703807ec72). The peer's [literal component gluing](https://github.com/eliottcassidy2000/each-problem/commit/2557f5fbf98e913893ed95a4c21d2a7919210305) also keeps actual signed boundaries. Here reusing a physical shared interval, not statistical independence, is what makes the five-extra proof fast. Next try r6 using a stronger aggregate interval certificate, because the initial absolute cutoff rises to936. No global LRC proof.
