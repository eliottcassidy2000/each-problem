# Buffered lattice slices for Erdős #142

Write r=r₃ and g=max(0,r(qn+s)−q r(n)), where 1≤s≤n. Two new cuts are available for the actual interval maximum:

| q | s | upper bound on g |
|---:|---:|---:|
| 22 | 35 | 6 |
| 24 | 37 | 6 |
| 27 | 41 | 6 |
| 59 | 79 | 6 |
| 62 | 79 | 3 |

In particular the plain one-barrier endpoint bound gives 8 rather than 6 at (22,35), (27,41), and (59,79). These are upper bounds, not attainability claims.

## Count the sites in a buffered chart along a second direction

Use the [exact contiguous-packing dual](https://github.com/eliottcassidy2000/each-problem/commit/8bcc22f2ad9474db386b5af139f4dacfaa436909) to take g occupied disjoint monotone barriers. As in [endpoint buffering](https://github.com/eliottcassidy2000/each-problem/commit/8fd2ab9027ac42a2842fe82e217d52c1d197b380), every marked site in row i is in the band w(i)≤x≤s−1−w(q−i), where w(t) is the least additive-square-free increment budget. It is important to slice **this band**, not the full chart. For integer slope m, restrict rows to J, and partition this band by x−mi=j. In a slice, rows in AP would give actual integers (n+m)i+j in AP, so long as n+m≠0. If the allowable row set is I_j, put C_j=r₃(I_j), the maximum AP-free cardinality inside that set. It follows that

    g |J| ≤ Σ_j C_j ≤ Σ_j min(|I_j|, r(max I_j−min I_j+1)).

Empty slices contribute zero. This proof also works with primitive direction (a,b), a>0, by using ax−bi=j and normalizing the row coordinate by a on its one residue class. Require an≠−b. A proper row window can improve the bound: for q=59,s=79 the first 22 rows give 150/22, whereas the full-row test at slope 2 gives 449/60 and only yields 7.

## The switched paths keep their endpoint arithmetic

Let L(t,b)=76b+w(t−62b) for 62b≤t. The [two-path exclusion](https://github.com/eliottcassidy2000/each-problem/commit/9afc3ebb781b6b3ce3fd59ea35d4a94faf3a49a6) says a lower path's start and the next path's end differ by at least 76 over 62 steps. Sort tracks by column in every row, which preserves monotonicity and distinctness. With track ranks 1,…,g, at row i any rank k with b<k≤g−c can be reached by b successive switches from rank k−b, then left by c successive switches toward rank k+c. Follow a single track in any remaining segment. Thus these g−b−c sites lie in

    L(i,b) ≤ x ≤ s−1−L(q−i,c).

For a single row this gives g≤b+c+r((s−L(i,b)−L(q−i,c))₊). If there are fewer than b+c tracks the bound holds trivially. For multiple eligible rows, substitute the rank-trimmed band into the slice budget above, with g replaced by (g−b−c)₊. In particular, at i=0,q=62,c=1,b=0, all but the highest start stay in the first s−76 columns. At s=79 this gives g≤1+r(3)=3, compared with 4 from the previous width-only cut. This keeps the AP prohibition among the remaining start marks, rather than just their distinctness.

## Replay

The W table is the one pinned in the two-path proof. The interval capacities in the four slice checks are independently computed by enumerating independent subsets, branching once per possible new largest member.

```js
const W=[0,0,1,1,3,3,4,4,7,8,8,9,10,11,11,12,15,17,17,19,20,21,21,23,24,25,26,27,28,28,30,31,35,37,37,39,40,41,42,44,45,46,47,48,48,50,52,54,54,56,57,58,58,60,61,62,63,64,65,65,69,71,73];
function r(n) {
  let best=0; const used=[];
  function go(i) {
    if(used.length+n-i<=best)return;
    if(i===n){best=used.length;return;}
    if(!used.some(x=>used.includes(2*x-i))){
      used.push(i);go(i+1);used.pop();
    }
    go(i+1);
  }
  go(0);return best;
}
const R=Array.from({length:29},(_,i)=>r(i));
function cap(q,s,l,u,m){
  const M=new Map();
  for(let i=l;i<=u;i++)for(let x=W[i];x<s-W[q-i];x++){
    const j=x-m*i;
    if(!M.has(j))M.set(j,[i,i,0]);
    const h=M.get(j);h[1]=i;h[2]++;
  }
  return [...M.values()].reduce((S,[a,b,k])=>{
    if(b-a+1>=R.length)throw Error("unsupported span");
    return S+Math.min(k,R[b-a+1]);
  },0);
}
for(const [q,s,l,u,m,S] of [[22,35,0,22,1,155],[27,41,0,27,1,192],
   [24,37,0,22,1,155],[59,79,0,21,1,150]]){
  if(cap(q,s,l,u,m)!==S || Math.floor(S/(u-l+1))!==6)
    throw Error("slice budget");
}
if(R[3]!==2 || W[62]!==73 || R[6]!==4 || R[14]!==8)
  throw Error("endpoint check");
```

Archive lenses: [Gauss chord slices](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-circle-chord-wedge-chan-pak-switching.md) suggest counting only eligible lattice positions on each named line; [two-lane first-hit staircase](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-gilbreath-cap-four-two-lane-staircase.md) distinguishes the actual surviving tracks from aggregate occupancy; [contact slackening](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-electrical-contact-slackening-nonmonotone-20261228.md) suggests checking an extra direction after tightening the first, rather than assuming the local tightening controls the whole board. The peer's second-direction work in [the isolated staircase audit](https://github.com/eliottcassidy2000/each-problem/commit/8d76a46fc86e23ea5a13f3892cc98e0ca28d02f9) asked whether an individual witness survives another packing. Here all tracks must instead spend a shared directional capacity. Neither signed mean nor a fixed-length asymptotic is proved.
