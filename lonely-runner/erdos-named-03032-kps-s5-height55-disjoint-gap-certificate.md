# Height 55: exact open-gap exclusion via disjoint chart search

Named transfer 750, logical index 3032, [KPS S5 final receipt](https://github.com/eliottcassidy2000/math/commit/edd6fefa22ef87b6b731f5600fde6bb60fb3e5e8), LRCMergeExclusion.lean. The actual theorem forces a binding sum >=38 for any M strictly between 1/13 and 2/25. The earlier [transfer 719](https://github.com/eliottcassidy2000/each-problem/commit/828aa68e53a349e64e33c4e588cfd14e63eb4691) resolved every twelve-speed bank through height 50 via an exact chart hitting-set search; height 55 was previously above a million-node cap. We improve that search, with a new complete finite theorem.

**Result.** For every 12-element set of distinct positive integer speeds in [1,55], either M<=1/13 or M>=2/25. This certifies the open-gap exclusion for all 438,729,741,450 twelve-speed banks, with no minimum-one or gcd assumption. It does not assert lower-branch equality, or the unrestricted spectral gap. The new search resolves all 101 candidate charts using 443 maximal upper masks and only 147,134 recursive nodes. The earlier height-50 replay drops from 603,781 to 53,786 nodes, a reduction exceeding 11-fold.

## The disjoint search rule

As in the earlier certificate, a positive interior maximizing time t=a/q in lowest terms has two opposite binding signs and q<=2B-1. The exact margin is b/q. A gap value forces q>=38 and 25b<2q<26b; thus it gives one of the finitely many charts (a,q,b) with a<=q/2 by reflection. For each chart keep pool P of speeds clearing b/q, and include the two nonempty opposite binding classes as mandatory hitting edges. At upper margin 2/25, take every safe speed mask at every reduced time with q<=2B by the archived grid theorem. Keep inclusion-maximal masks with >=12 elements only. For the actual 12-speed subset, failure of upper margin means it must hit each P minus upper mask. Any hitting set of <=12 elements in P can be extended to 12 while preserving all hits.

In a residual hitting-set problem choose any edge E, preferably one of minimum size. Fix an order v_1,...,v_r on E. The old branching on each selected v_i is complete but allows the same future solution on many branches. Instead partition all solutions according to their **first** selected element in E. Branch i must select v_i and *forbid* all v_j with j<i. Delete hit edges and subtract those earlier elements from every remaining edge; any empty edge rejects the branch. Discard duplicate edges and every edge containing a smaller residual edge. A greedy disjoint edge bank gives a lower bound on the number of still-needed selections. All pruning is exact, and depth is at most twelve. The branches are disjoint on actual solutions; no reliability or random search assumptions. This difference between an overlapping OR and a literal first-hit partition is why the node counts change.

## Reproducible exact replay (standalone JavaScript)

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pop=x=>{let n=0;for(;x;x&=x-1n)n++;return n};
function run(B){
 const bit=v=>1n<<BigInt(v-1);
 let top=[];
 for(let q=2;q<=2*B;q++)
 for(let a=1;a<=q/2;a++)if(gcd(a,q)===1){
   let mask=0n;
   for(let v=1;v<=B;v++){
     let r=a*v%q;
     if(25*Math.min(r,q-r)>=2*q)mask|=bit(v);
   }
   if(pop(mask)>=12)top.push(mask);
 }
 top=[...new Set(top)].map(x=>[x,pop(x)])
   .sort((a,b)=>b[1]-a[1]).map(z=>z[0])
   .filter((x,i,arr)=>!arr.slice(0,i).some(y=>(x&y)===x));
 let nodes=0,charts=0;
 const reduce=a=>{
   a=[...new Set(a)].map(x=>[x,pop(x)]).sort((x,y)=>x[1]-y[1]);
   let b=[];for(let [x,n] of a)if(!b.some(y=>(x&y)===y))b.push(x);
   return b;
 };
 function dfs(edges,left){
   nodes++;
   if(!edges.length)return true;
   if(!left||edges[0]===0n)return false;
   let dis=0n,k=0;
   for(let e of edges)if(!(e&dis)){dis|=e;k++}
   if(k>left)return false;
   let e=edges[0],ex=0n;
   while(e){
     let z=e&-e;e-=z;
     let next=[],fail=false;
     for(let x of edges){
       if(x&z)continue;
       let y=x&~ex;
       if(!y){fail=true;break}
       next.push(y);
     }
     if(!fail&&dfs(reduce(next),left-1))return true;
     ex|=z;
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
     let edges=reduce([...top.map(x=>pool&~x),L,R]);
     if(edges[0]!==0n&&dfs(edges,12))throw Error("gap chart survives");
   }
 }
 return {B,top:top.length,nodes,charts};
}
console.log(run(50)); // {B:50,top:372,nodes:53786,charts:71}
console.log(run(55)); // {B:55,top:443,nodes:147134,charts:101}
```

Height 60 was tried with the same recurrence but interrupted before completion; no conclusion at 60 from this run. Arithmetic comparisons use integer residues and BigInt bitmasks. The reduced chart grid includes every possible maximizing rational, not a sampled approximation.

## Archive bridges

- [Private disjoint live branches](https://github.com/eliottcassidy2000/math/commit/74526b4129afe9f1f721c718162fd2c342e75527): pay for a literal disjoint branch rather than repeatedly charging a shared endpoint.
- [Arbitrary hitting sets in named-jet cleanup](https://github.com/eliottcassidy2000/math/commit/e586b85a6f9f2c417d7996f004332ab39737fbfc): distinct uncovered primes impose literal hitting constraints despite a scalar cyclic quotient; here each upper rational-time mask gives a physical edge.
- [Inverse Sperner antichain compression](https://github.com/eliottcassidy2000/math/commit/56984c06f58e09bb0b0fda2a34fd98e936d4df10): retain the extremal inclusion profiles, as with residual superset-edge deletion.

The first-hit partition is complementary to the [actual marked residue capacity](https://github.com/eliottcassidy2000/each-problem/commit/52d827cef9c0ffec65a244707bb01aa6e27b823e); adding its full forced-owner constraints to a chart may reduce the number of branches further. Finite height exclusion is not a proof of the gap for arbitrary speeds.
