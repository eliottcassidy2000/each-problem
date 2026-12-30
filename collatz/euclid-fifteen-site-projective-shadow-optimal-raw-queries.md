# Four-atom extension of the heptagon Fano read tariff: from 7 to 15 sites
Follow-up to [seven-site raw-bit theorem](https://github.com/eliottcassidy2000/each-problem/commit/73c8ea812c24f8a41629395f5d0d4e0ceda8a747). A separate research extension of the 128≈125, 1024≈1000 arithmetic theme: all numbers here are exact in the stated binary observer model, not implications from numerical approximations.

For d=4, let the nonzero site vectors v∈F₂⁴ be indexed 1..15, with binary flags b_v. First read the four ordinary integer marginals M=Σb_v v, then query individual flags (not joint margins or norm reads). There are 2^15=32768 boards and 9^4=6561 nominal marginal cells, only **1611 occupied**. The biggest fiber is the central (4,4,4,4), containing **278** boards. The exact optimal fixed raw-bit read counts are 10 for the entire word and 7 for the count O=Σb_v. Adaptive read counts are **9** and **7** respectively. Thus adaptivity saves a full query for the whole board here, unlike d=3 where both need 3.

Fixed-read derivation: a bank of queried sites leaves an unknown set C. It recovers the entire word iff all subset sums of C are distinct; it recovers O iff coincident subset sums always have the same cardinality. Both properties are hereditary. Enumerate increasing subsets, at each step adjoining one vector and comparing the sum-table with its translated table. This exact branch-and-bound gives the following counts by |C|:
- Distinct sums: 1,15,105,430,980,645,0 at sizes 0..6. Largest size 5; e.g. {1,2,5,9,12}. Thus 15−5=10 fixed reads.
- Equal-cardinality sums: 1,15,105,430,1055,1275,620,120,10,0 at sizes 0..9. Largest size 8. The ten maximizing sets are precisely the four affine slices v_i=1 and the six slices v_i+v_j=1, each with eight sites. On each slice the sum of the coefficient vector (one corresponding marginal or two) is exactly O of the unread set. Thus 15−8=7 fixed reads.

Adaptive lower bound for full board: the central fiber's 278>2^8 candidates force nine reads, independent of query order. To prove an upper bound, the exact Boolean recurrence keeps the actual candidate list A and depth r. Return true at singleton; otherwise test every splitting named bit, and return true iff some split has both children solvable at depth r−1. For full recovery, reject immediately if |A|>2^r. Applied to every one of the 1611 fibers at r=9, every answer is true. For O-only, return true when all candidates have equal popcount, omit the cardinality cutoff, and apply the same recurrence to the central fiber: r=3,4,5,6 all false, r=7 true. The fixed seven-query upper bound holds globally, so the O-only adaptive worst-case is 7.

The enumerations are exact finite certificates, not asymptotics. The replay below encodes marginals in radix 16 (no carries because each coordinate is at most 8); all arithmetic is integer. It reproduces the counts and both adaptive claims. Recursion terminates by decreasing depth, and restricting to read bits that split a fiber loses no optimal strategy.

```js
const N=15,Q=1<<N;
const value=Array.from({length:N+1},(_,v)=>
   Array.from({length:4},(_,i)=>((v>>i)&1)*16**i).reduce((a,b)=>a+b,0));
let G=new Map(), pc=new Uint8Array(Q);
for(let m=0;m<Q;m++){
  let k=0;for(let v=1;v<=N;v++)if(m>>(v-1)&1)k+=value[v];
  if(m)pc[m]=pc[m&(m-1)]+1;
  if(!G.has(k))G.set(k,[]);G.get(k).push(m);
}
let central=G.get(4*(1+16+256+4096));
console.log(G.size,Math.max(...[...G.values()].map(a=>a.length)),central.length);
function enumerate(weight){
 let counts={},best=[],n=0;
 function walk(start,C,S){
  let j=C.length;counts[j]=(counts[j]||0)+1;
  if(j>best.length){best=C;n=1;}else if(j===best.length)n++;
  for(let v=start;v<=N;v++){
   let ok=true,R=new Map(S);
   for(let [k,w]of S){
    let s=k+value[v];
    if(R.has(s)&&(!weight||R.get(s)!==w+1)){ok=false;break;}
    R.set(s,w+1);
   }
   if(ok)walk(v+1,[...C,v],R);
  }
 }
 walk(1,[],new Map([[0,0]]));return {counts,best,n};
}
console.log(enumerate(false),enumerate(true));
function can(A,d,weight){
 let memo=new Map();
 function run(A,d){
  if(A.length<=1||weight&&A.every(x=>pc[x]===pc[A[0]]))return true;
  if(!d||!weight&&A.length>2**d)return false;
  let k=d+":"+A.join(",");if(memo.has(k))return memo.get(k);
  let splits=[];
  for(let j=0;j<N;j++){
   let u=[],v=[];for(let x of A)(x>>j&1?v:u).push(x);
   if(u.length&&v.length&&(weight||Math.max(u.length,v.length)<=2**(d-1)))splits.push([u,v]);
  }
  splits.sort((x,y)=>Math.abs(x[0].length-x[1].length)-Math.abs(y[0].length-y[1].length));
  for(let [u,v]of splits){
   if(u.length<v.length)[u,v]=[v,u];
   if(run(u,d-1)&&run(v,d-1)){memo.set(k,true);return true;}
  }
  memo.set(k,false);return false;
 }
 return run(A,d);
}
console.log([...G.values()].every(a=>can(a,9,false)));
console.log([3,4,5,6,7].map(d=>can(central,d,true)));
```

Numerological and structural comparison: the seven-site 128-board Fano shadow occupies 59 of its 5³=125 nominal cells; the fifteen-site 32768-board shadow occupies 1611 of its 9⁴ cells. The tetrahedral raw-read frame of the first case does not scale directly: the larger projective register has genuinely new adaptive information geometry. The supplied Collatz height and voltage marks are also coupled, so exact reconstruction of count or winding never converts this observer into a proof of descent. This is a constrained information-resource calculation, not a model of all actual Collatz trajectories.
