# Transfer 719 (S5): exact open spectral-gap exclusion through height 50

Logical index 3001, kind-pasteur:2026-07-05:S5. [Actual receipt](https://github.com/eliottcassidy2000/math/commit/ff3f579b487e20c9199bbab942a908e27f2ec5de) reserves HYP-4110; read its completed [LRCMergeExclusion.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCMergeExclusion.lean) through EOF. It proves integer arithmetic forcing a binding sum at least 38 for a margin strictly between 1/13 and 2/25. Independent extension, not a Lean rebuild.

**Finite theorem:** every set S of twelve distinct positive integer speeds at most 50 satisfies M(S)<=1/13 or M(S)>=2/25. No gcd or minimum-one restriction. This excludes the open spectral interval for the entire height-50 bank of binom(50,12)=121399651100 sets; it does not assert M>=1/13 for the lower branch. The proof is an exhaustive exact hitting-set certificate of only 71 candidate charts, 372 upper inclusion-maximal safe masks, 603781 recursive nodes. No floating decisions.

## Complete chart compiler

For an interior maximum at t=a/q in lowest terms, two distinct speeds bind with opposite signs (S4). Thus q divides their sum and q<=2B-1. Write M=b/q with integer b, not necessarily coprime to q. The source's inequalities give q>=38, 25b<2q and q<13b. Reflect time to 0<a<=q/2, gcd(a,q)=1.

For each such (q,a,b) form pool P={v<=B:min(av mod q, q-av mod q)>=b} and signed classes L={v:av=b mod q}, R={v:av=-b mod q}. Discard charts with |P|<12 or either class empty. Any actual gap maximizer has its twelve speeds in P and uses both L,R.

At threshold 2/25 form the safe speed mask U_t={v:25||vt||>=2} for all reduced rational t with denominator <=2B, up to reflection. Keep only inclusion-maximal masks of size >=12. If S is a gap configuration it cannot be contained in any of these masks; equivalently it must meet each edge P\U_t. It must also meet L,R. Superset edges are redundant; an empty edge makes the chart impossible. Conversely any hitting set of size <=12 can be padded within P to exactly twelve; padding preserves all hits. The grid theorem ensures that a hit against EVERY upper mask really rules out M>=2/25. This latter sufficiency is not needed for the exclusion but supplies a complete positive-witness search.

The search below branches on every element of a smallest remaining edge, removes precisely the edges hit, and decrements the remaining number of permissible selections. Any feasible hitting set must take one of those elements. A greedily collected bank of mutually disjoint residual edges provides a valid lower bound on additional selections; failure by this bound is exact. A zero-edge bank succeeds; a bank containing the empty edge fails. Thus every branch terminates by depth twelve with no unexplored case.

## Runnable exact certificate (JavaScript, BigInt masks)

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pop=x=>{let n=0;for(;x;x&=x-1n)n++;return n};
function run(B){
 const bit=v=>1n<<BigInt(v-1);
 let top=[];
 for(let q=2;q<=2*B;q++)for(let a=1;a<=q/2;a++)if(gcd(a,q)===1){
   let mask=0n;
   for(let v=1;v<=B;v++){
     let r=a*v%q;
     if(25*Math.min(r,q-r)>=2*q)mask|=bit(v);
   }
   if(pop(mask)>=12)top.push(mask);
 }
 top=[...new Set(top)].sort((a,b)=>pop(b)-pop(a))
     .filter((x,i,arr)=>!arr.slice(0,i).some(y=>(x&y)===x));
 let nodes=0,charts=0;
 const reduce=a=>{
   a=[...new Set(a)].sort((x,y)=>pop(x)-pop(y));
   let b=[];for(let x of a)if(!b.some(y=>(x&y)===y))b.push(x);
   return b;
 };
 function dfs(edges,left){
   nodes++;
   if(!edges.length)return true;
   if(!left||edges[0]===0n)return false;
   let dis=0n,k=0;
   for(let e of edges)if(!(e&dis)){dis|=e;k++}
   if(k>left)return false;
   let e=edges[0];
   while(e){
     let z=e&-e;e-=z;
     if(dfs(edges.filter(x=>!(x&z)),left-1))return true;
   }
   return false;
 }
 for(let q=38;q<=2*B-1;q++)
 for(let b=Math.floor(2*q/25);13*b>q;b--){
   if(25*b>=2*q)continue;
   for(let a=1;a<=q/2;a++)if(gcd(a,q)===1){
     let pool=0n,L=0n,R=0n;
     for(let v=1;v<=B;v++){
       let r=a*v%q;
       if(Math.min(r,q-r)>=b)pool|=bit(v);
       if(r===b)L|=bit(v);
       if(r===q-b)R|=bit(v);
     }
     if(pop(pool)<12||!L||!R)continue;
     charts++;
     let edges=reduce([...top.map(x=>pool&(~x)),L,R]);
     if(edges[0]!==0n&&dfs(edges,12))throw Error("gap chart survives");
   }
 }
 return {B,top:top.length,nodes,charts};
}
console.log(run(50)); 
// {B:50,top:372,nodes:603781,charts:71}
```

Earlier direct independent stages of this same deterministic recurrence: B=25:83 masks,3 charts,12 nodes; B=30:115,8,211; B=40:222,29,17500; B=48:331,60,268829. B55 exploratory search hit a one-million-node cap, so not certified here.

## Structural bridges

The [S4 transfer](https://github.com/eliottcassidy2000/each-problem/commit/9bbe81a6faf3ef2b5228db81759dd91b467ce6c6) derives signed local peaks and deletion polynomials. The complementary antichain formulation for global deletion thresholds suggested in the seminar is precisely the complement bank used here: physical speeds rather than abstract histogram bins. Unlike the reciprocal bounded-debt Collatz bracket, where the middle logarithmic band remains open, this finite gap band has a fully enumerated chart receiver; this contrast does not transfer the exclusion to Collatz.

Three fresh archival mechanisms:
- [Prime hitting-set spectral reconstruction](https://github.com/eliottcassidy2000/math/commit/1f367044739a9f317f6dae15ef3413f4efde357a): exact capacity governed by which marked reads are hit.
- [Simultaneous Ferrers repairs](https://github.com/eliottcassidy2000/math/commit/fa1b3221f94fd9bc7729140f8fb5760c036d4251): arbitrary freeze masks give hitting-set barrier rather than independent singleton repairs.
- [Short-gap Farey fork sieve](https://github.com/eliottcassidy2000/math/commit/2f50d1de89f01b199de8765f50ed3223f467ea8a): named local maximum has a sharper discrete gap tariff than a generic height scan.

No general spectral-gap or Lonely Runner theorem follows without an unbounded-height argument.
