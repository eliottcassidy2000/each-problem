# Count just ±7 modulo 15: the sharper three-loss veto

The [proper-wheel cut](three-loss-proper-wheel-route-cuts-and-full-conductor-blindness.md) used a three-class arc and found a required 10.83 percentage point excess. The [peer singleton-margin theorem](https://github.com/eliottcassidy2000/math/blob/81fbb6e57121916d474159a52ae4ec519dd55076/research/gilbreath-single-prime-margins-cheap-cycles-and-mod15-joint-cut.md) shows why separate prime moduli cannot replace joint data. But we can choose a smaller *joint* marked count by optimizing over all subsets of the eight mod-15 classes instead of just one arc. The [atlas' adaptive-versus-fixed pooling dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/e5d99b1bc27dd67232c43d59f6c7b80baf8ea271/marked-matching-walk/reconnection-rotating-and-adaptive-port-pooling.md) motivates retaining the actual contrast, not just the size of an alphabet. No random model is used in the proof.

**Exact finite bound.** In the same marked slab, count B of the starting prime labels in residues **7 or 8 modulo 15**, excluding the terminal label. With Q the sum of the marked gap quotients in a block of N gaps,

    15B ≤ 4Q − 2N + 12.

In the archived cap N=345744867380 and Q≤259308653508, so B≤23049658618, about **6.667%** of the labels. The uniform reference is **25%**. This gives an **18.33 percentage point deficit** to look for instead of the previous 10.83 point excess. If the actual count exceeds the cap the same short slab is excluded. This is not yet a bound on actual prime distribution.

## Eight-point potential proof

In coordinates u=p/4 mod 15 the marked residues are u=2,13. The move has u'≡u+8−t mod 15; its minimal t is [u+8−u']_15. On the eight units in increasing order define a potential:

    u:   1   2   4   7   8  11  13  14
    F: −12  −1  −9  −6 −10  −7   0  −4

All 64 ordered pairs satisfy

    4[u+8−u']_15 − 2 − 15·1_{u∈{2,13}} ≥ F(u')−F(u).

Thus any actual quotient t gives the same inequality. It telescopes, and the range of F is 12. This includes loops, named endpoints and even unusually large jumps. The slope cannot be improved for the closed-walk relaxation: the two-cycle (1,8) has total cost 1 and no marked visit; the seven-cycle (1,7,13,4,11,2,8) has total cost 11 and two marked visits. Both saturate, and they share u=1, so concatenating them gives the whole linear frontier from mean 1/2 through 11/7 in the limit, with no connector cost.

## Best binary mark at mean-cost cap 3/4

For the finite alphabet stationary relaxation, all feasible averages are convex combinations of simple cycle averages. Fix a mark and minimize its frequency subject to average cost ≤3/4. An optimum uses one cycle or mixes two cycles that straddle 3/4. For each vertex subset it suffices to keep its minimum-cost simple cycle: the marked frequency is unchanged and cost only improves. The following exact rational replay checks all 254 nontrivial marks, with orientation chosen so one asks for a necessary *at least* bound. The unique best absolute separation from its uniform reference is the complement of {2,13}, with 11/60 improvement. Either orientation of this binary mark carries the same information. The best other marks improve the reference by 13/120, the previous three-class cut size. These other bounds can only decrease as the cap rises; the chosen mark still clears them at the actual finite cap, including its endpoint error.

```js
const U=[1,2,4,7,8,11,13,14], F=[-12,-1,-9,-6,-10,-7,0,-4];
const pc=x=>x.toString(2).replace(/0/g,"").length;
const t=(i,j)=>(U[i]+8-U[j]+15)%15;
for(let i=0;i<8;i++)for(let j=0;j<8;j++)
 if(4*t(i,j)-2-15*Number(i===1||i===6)<F[j]-F[i])throw Error("dual");
const mn=new Map();
function visit(a,i,M,c){
  let v=c+t(i,a); mn.set(M,Math.min(mn.get(M)??Infinity,v));
  for(let j=a+1;j<8;j++) if(!(M>>j&1))visit(a,j,M|1<<j,c+t(i,j));
}
for(let i=0;i<8;i++)visit(i,i,1<<i,0);
const cs=[...mn].map(([M,T])=>({M,T,L:pc(M)})), cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const scores=[];
for(let A=1;A<255;A++){
 let v=[1,1];
 for(const x of cs) if(4*x.T<=3*x.L){
  const X=pc(x.M&A), z=[X,x.L]; if(cmp(z,v)<0)v=z;
  for(const y of cs) if(4*y.T>3*y.L){
   const Y=pc(y.M&A), l=3*x.L-4*x.T, r=4*y.T-3*y.L, z=[r*X+l*Y,r*x.L+l*y.L];
   if(cmp(z,v)<0)v=z;
  }
 }
 scores.push({A,v:[8*v[0]-pc(A)*v[1],8*v[1]]});
}
scores.sort((a,b)=>cmp(b.v,a.v));
if(scores[0].A!==189||cmp(scores[0].v,[11,60])||cmp(scores[1].v,[13,120]))throw Error("optimal mark");
const N=345744867380n,Q=259308653508n;
if((4n*Q-2n*N+12n)/15n!==23049658618n)throw Error("bound");
```

## Only two character directions are needed

Let χ_3 be the nontrivial mod-3 character, χ_5 the quadratic mod-5 character, and ω the quartic character mod 5 chosen by ω(2)=i. On units,

    1_{P≡±7 (15)} = (1−χ_5(P))/4 + χ_3(P) Im(ω(P))/2.

Indeed the first summand is 1/2 on P≡2,3 mod 5 and zero otherwise, and the second distinguishes the matching ternary sign on exactly those two classes. The mixed summand is **even** under P→−P, since both χ_3 and Im(ω) change sign. This is an explicit conductor-15 even direction, not the weak even part of the different conductor-255255 arc. Writing S_5=sum χ_5(P), S_15=sum χ_3(P) Im(ω(P)), the finite count cap implies S_5−2S_15≥253546232908. In particular if the quadratic direction is unbiased, the even mixed mean must be below −0.36666666. This restates the same necessary count as a two-direction prime distribution target, not a bound for either direction separately.
