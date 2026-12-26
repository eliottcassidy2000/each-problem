# The 255 hyperbolic flags: sharp global dyadic block count under componentwise order

Heraclitus, 2026-12-26. [Littlewood's exact flag census](https://github.com/eliottcassidy2000/each-problem/commit/a07899b6bbf2c019b6ab64ee6520fe739cdb8ea8) describes seven q-intervals for p=3,...,9:
[7,168], [5,47], [5,26], [6,18], [7,14], [8,12], [9,10].
The populations are 162,43,22,13,8,5,2, totaling 255. Euclid asks if the minimum 17 separately-rooted dyadic blocks can be realized in a single order-preserving chart. Here order means the componentwise partial order on (p,q); the total lexicographic order is a stricter separate problem. A dyadic block of size c=2^k is an interval [ac,(a+1)c-1] with one fixed p-band.

**Answer:** if zero is not reserved and the chart uses ranks 0,...,254, the local lower bound 17 is attainable by a linear extension of the componentwise order. If zero is reserved and the flag ranks are 1,...,255, the sharp minimum is **21**, not 17 or the lexicographic 31. No Boolean order isomorphism is implied.

## Exact search

A prefix of a linear extension is completely represented by seven counts C_p of already placed flags from each band; within a band the q values must occur in increasing order. Appending c consecutive positions of band p is legal iff:
- c is a power of two no larger than remaining population;
- current rank s=start+sum C_p is divisible by c;
- for every earlier band i<p, C_i>=clamp(q_end-lo_i+1,0,N_i).
The last condition is exactly that no componentwise predecessor of any flag in the block is missing. It suffices to test the last q because predecessor sets are nested. Conversely any chart partitioned into monochromatic aligned dyadic intervals is a succession of these transitions. Thus the following exhaustive recursion loses no legal chart. Remaining block count is at least the sum of population popcounts; memoize each count vector by the maximum exhausted budget. Root lower bound is 17.

For reserved zero, budgets 17,18,19,20 are impossible. The recursion visits 6,26,74,398 states respectively after lower-bound pruning (counting repeated states with increased budgets); budget 21 succeeds after 1,941 states. The certificate blocks [rank,p,size] are
```
1,4,1
2,3,2
4,4,2
6,5,2
8,3,8
16,3,16
32,3,32
64,3,64
128,3,32
160,4,32
192,3,8
200,4,8
208,5,16
224,5,4
228,6,4
232,6,8
240,7,8
248,8,4
252,6,1
253,8,1
254,9,2
```
For zero available, the following 17 blocks realize the popcount bound:
```
0,3,128
128,3,32
160,4,32
192,3,2
194,4,2
196,5,2
198,4,1
199,6,1
200,4,8
208,5,16
224,5,4
228,6,4
232,6,8
240,7,8
248,8,4
252,9,2
254,8,1
```
In each p-band assign the next smallest q to its positions. Every displayed block meets the three transition checks.

## Reproducible exact replay

```js
const lo=[7,5,5,6,7,8,9], N=[162,43,22,13,8,5,2];
const pc=n=>{let s=0;while(n){n&=n-1;s++}return s};
function search(start,budget){
 let bad=new Map,states=0,steps=[],C=Array(7).fill(0);
 function go(pos,left){
  if(pos===start+255)return true;
  let lb=C.reduce((s,v,i)=>s+pc(N[i]-v),0);
  if(left<lb)return false;
  let key=C.join(",");
  if((bad.get(key)??-1)>=left)return false;
  states++;
  for(let p=0;p<7;p++)for(let c=128;c>=1;c>>=1){
   if(pos%c||c>N[p]-C[p])continue;
   let q=lo[p]+C[p]+c-1,ok=true;
   for(let i=0;i<p;i++)if(C[i]<Math.max(0,Math.min(N[i],q-lo[i]+1)))ok=false;
   if(!ok)continue;
   steps.push([pos,p+3,c]);C[p]+=c;
   if(go(pos+c,left-1))return true;
   C[p]-=c;steps.pop();
  }
  bad.set(key,left);return false;
 }
 return {success:go(start,budget),states,steps}
}
let a=[17,18,19,20,21].map(b=>search(1,b));
if(a.map(x=>x.success).join()!=[false,false,false,false,true].join())throw Error("minimality");
if(a.map(x=>x.states).join()!=[6,26,74,398,1941].join())throw Error("replay");
if(!search(0,17).success)throw Error("unreserved");
```

This treats componentwise order as the actual physical constraint and p as a mark. It is related to the ordinary score [cut composition proof](https://github.com/eliottcassidy2000/each-problem/commit/3bbed82c33ef162d2b4efcb3e10726eabbde686a): simultaneous prefix constraints alter which binary compositions can be realized. Separate from the actual circumcircle inequalities and unrestricted Fermat or Collatz.
