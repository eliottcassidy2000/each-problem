# Three independent nontransitive-exterior growing modules and a four-count dyadic rail

2026-12-25. Independent follow-up to [Cauchy's one-module rail](https://github.com/eliottcassidy2000/each-problem/commit/7b577fd0a421e193c5c10b9eb42a11d67816ae46) and [concurrent two-module construction](https://github.com/eliottcassidy2000/each-problem/commit/4613370c33f5e9ee5473c54fd4761a0c95430a11). I independently reproduced its exact table and verified 50 physical DP cases m,k<=5. The following third module is a genuinely new extension on the same seven-site founder.

Take the lower-count founder with outneighbors
    0: 1,6
    1: 2,3,4,5
    2: 0
    3: 0,2,5,6
    4: 0,2,3
    5: 0,2,4
    6: 1,2,4,5.
Flip 6->5 to 5->6. Inflate 2,3,4 by nonempty transitive tournaments of sizes m,k,l independently. The three-module subquotient is the transitive 4->3->2, so in each run between the four singleton vertices 0,1,5,6, each module occurs at most once. Each module therefore has at most five distinct maximal visits, regardless of the physical sizes. The exterior base {0,1,2,3,4} is strong; each apex has both in- and out-neighbors in it, so both inflated boards and their exterior bases are strong.

Let P_j(s) be the number of ordered partitions of the s sites into j nonempty sets; each set has its unique transitive path. Thus P_j(s)=j! S(s,j), with P_1=1, P_2=2^s-2, P_3=3^s-3*2^s+3, P_4=4^s-4*3^s+6*2^s-4.

Group the quotient paths by module visit counts p,q,r. In the lower board the only nonzero slices are the following matrices, rows q=1..4 and columns r=1..4:
    p=1: [[89,89,24,0],[91,161,90,12],[24,90,90,24],[0,12,24,12]]
    p=2: [[44,44,12,0],[44,78,44,6],[12,44,44,12],[0,6,12,6]]
All other cells in the full 5*5*5 grid vanish. In the upper board the sole difference is (p,q,r)=(1,1,1), which grows from 89 to 91. Therefore the Hamilton difference is exactly 2 for *every* triple m,k,l>=1 (more generally, for arbitrary inserted tournaments X,Y,Z, the difference is 2H(X)H(Y)H(Z)). No interpolation assumptions enter this certificate: the cap follows from the acyclic module subquotient, and the path-count recursion below checks the full bounded visit grid.

The lower count can be written
    H(m,k,l)=2^m V(k)^T B V(l) + V(k)^T D V(l),
where V(s)=(1,2^s,3^s,4^s)^T,
    B=[[24,-28,8,0],[-28,66,-40,6],[8,-40,44,-12],[0,6,-12,6]],
    D=[[7,-9,2,0],[-7,11,-4,0],[2,-4,2,0],[0,0,0,0]].
In the visit basis B comes from the p=2 slice and D from p=1 minus twice p=2. Expand P_j to obtain these two integer matrices.

**A second independent operation: transpose the growing shore sizes.** B is symmetric and D-D^T has only entries -2 at (1,2) and +2 at (2,1) using 1-based matrix indices. Thus
    H(m,k,l)-H(m,l,k)=2(2^k-2^l)
independently of m. At (k,l)=(1,2),(2,1), the lower counts are 132*2^m+3 and 132*2^m+7. Together with the apex-edge flips this gives all four consecutive odd integers
    132*2^m+3, 132*2^m+5, 132*2^m+7, 132*2^m+9
for every m>=1, by strong tournaments on m+7 sites. For m=1 these are 267,269,271,273. This beats the fixed-gap pair in breadth while still being a sparse parametric construction. The three-variable family has O(log^3 X) parameters below X: the nonnegative visit basis has coefficients for two visits on each module separately, so each size is O(log X). It is not yet an absolute selector for Chan–Pak.

## Replay

The following directly generates all quotient counts (both boards):
```js
const rows=[[1,6],[2,3,4,5],[0],[0,2,5,6],[0,2,3],[0,2,4],[1,2,4,5]];
const A=rows.map(r=>Array.from({length:7},(_,i)=>r.includes(i)));
function count(p,q,r,flip) {
 A[5][6]=!!flip; A[6][5]=!flip;
 let rem=[1,1,p,q,r,1,1], memo=new Map;
 function rec(prev,left){
  if(!left)return 1;
  let key=rem.reduce((s,d)=>s*6+d,prev+1);
  if(memo.has(key))return memo.get(key);
  let z=0;
  for(let i=0;i<7;i++)if(rem[i]&&(prev<0||A[prev][i])){
    rem[i]--;z+=rec(i,left-1);rem[i]++;
  }
  memo.set(key,z);return z;
 }
 return rec(-1,4+p+q+r);
}
for(let p=1;p<=5;p++)for(let q=1;q<=5;q++)for(let r=1;r<=5;r++){
 let x=count(p,q,r,0),y=count(p,q,r,1);
 if(y-x!==(p===1&&q===1&&r===1?2:0))throw Error([p,q,r,x,y]);
 if(x)console.log([p,q,r,x]);
}
```

The two-module search first tried opposite sole in/out-neighbor caps; no qualifying constant-gap boards under that specific cap were found through n=8. Relaxing the second cap to two incoming singletons found this founder at n=7. The third-module check tests each of 0,1,4, with only 4 preserving the constant response; 0 and 1 have nonzero repeated-visit response. This is not a census for unrestricted multi-module boards.

Archive lenses: [physical endpoint rather than aggregate](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [joint score margins](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [three distinct binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977). The new skew part is a literal two-coordinate response, like the physical joint register in the overlap kernel, while the growing symmetric bank cannot read the swap. A fourth independent module or an inductive substitution that preserves the response is still open.
