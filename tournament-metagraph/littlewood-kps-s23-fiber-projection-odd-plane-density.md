# KPS Nov11 S23: exact iterated fiber gluing of cyclic sign tournaments

Archive [THM-5133](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5133-flip-and-spin-kernel-signature-sign-tournaments-of-twisted-algebras-and-the-pg32-extremal-theorems.md) and [PG(4,2) certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s23_flip_spin_kernels_20261111/scripts/cd_pg42.py). Chronological pass 151, actual index5300. The source constructs 71 odd planes in PG(4,2) and gives a complementary-plane lower bound in arbitrary dimension; we iterate and count all rank strata exactly, reaching limiting density 11/30.

## Exact projection composition theorem

Let V=W⊕Q over F2, dim W=w and dim Q=r. On nonzero vectors of Q choose a sign tournament T_Q with every projective line cyclic. For each nonzero q∈Q choose a sign tournament F_q on nonzero vectors of W⊕⟨q⟩, with every line cyclic, all having the same restriction T_W to W. Define T on V nonzero as follows.

* If the two projections are distinct and nonzero, use the arc in T_Q.
* Otherwise both vertices lie in the same W⊕⟨q⟩, and the arc is prescribed by F_q (or T_W if both projections are zero).

This is a literal tournament and all its lines are cyclic: a line has projection rank zero, one or two, and belongs respectively to W, one fiber or three distinct nonzero quotient points forming a line. Say a plane is odd as in THM-5133, i.e. every one of its seven zero-sum four-sets contains an odd number of cyclic triples. Let O(X) denote its odd-plane count.

Classify three-dimensional vector subspaces P by projection rank:

* Rank three: P maps isomorphically to a quotient plane. For each quotient plane there are exactly 2^(3w) linear lift graphs. Their arcs are copied from the quotient, hence odd iff the quotient plane is odd.
* Rank two: choose nonzero w0 in P∩W and independent projected representatives a,b in P. The set {a,a+w0,b,b+w0} is a zero-sum four-set. The two pairs have distinct nonzero projections, so all cross arcs go the same way. Each pair is a directed edge: together they form a transitive four-tournament, an even set. Therefore no rank-two plane can be odd.
* Rank one: P belongs to a unique fiber F_q and is not wholly in W. Its count is O(F_q)−O(T_W).
* Rank zero: exactly the odd planes of T_W.

Thus the **exact** assembly law is

    O(T)=8^w O(T_Q)+Σ_(q≠0) O(F_q)−(2^r−2) O(T_W).

In particular this is not a claim that every arbitrary line-cyclic orientation is such a pullback; it identifies a concrete composable construction and its entire odd-plane profile.

## Explicit infinite family with density 11/30

Start from an octonion/Paley line-cyclic odd PG(2,2), hence O_3=1. For odd n>=5 take w=2, r=n−2. Use identical dimension-three octonion fibers with the same cyclic kernel line, so each O(F_q)=1 and O(T_W)=0. The exact law gives

    O_n=64 O_(n−2)+2^(n−2)−1   (odd n>=5).

For even n>=4 use w=1, r=n−1 and identical directed-triangle fibers; neither W nor any fiber contains a plane, so O_n=8 O_(n−1). Solve the recurrence:

    O_n=11·2^(3n)/5040−2^n/60+1/63  (odd n>=3),
    O_n=11·2^(3n)/5040−2^n/15+8/63 (even n>=4).

These are integers by construction. The exact total number of planes is [n choose 3]_2=(2^n−1)(2^n−2)(2^n−4)/168, so our odd-plane fraction tends to 11/30. The archived Cayley–Dickson formula for even four-sets, 42[n−1 choose 3]_2, gives odd-plane fraction tending to 1/8 (since every nonodd cyclic-line plane has exactly six even four-sets). Our construction hence asymptotically more than doubles that density. At n=4,5 we recover the known 8 and 71. At n=6,7 we construct 568 and 4575, respectively.

These are also the maximal counts obtainable using only this binary assembly recipe with kernel dimensions 1 or 2 and the specified base n=3. To see this, choose the better of 8 O_(n−1) or 64 O_(n−2)+2^(n−2)−1. At odd n>=5 the second exceeds the first by 2^(n−2)−1 since the previous even step was an 8-fold lift. At even n>=6 the first exceeds the second by 6·2^(n−3)−7. Both operations are increasing in the previous count. Induction proves this restricted optimality, not unrestricted extremality.

The global upper bound from THM-5133 PG(3,2) still gives O(T)/[n choose3]_2<=8/15 by double-counting odd planes through 4-dimensional subspaces. In dimension five the optimum remains between 71 and 82. No stronger overall extremal upper bound is claimed.

## Runnable literal construction & direct recount

```js
const buildLines=n=>{
 let s=new Set;
 for(let a=1;a<2**n;a++)for(let b=a+1;b<2**n;b++)
   s.add([a,b,a^b].sort((x,y)=>x-y).join(","));
 return [...s].map(x=>x.split(",").map(Number));
};
const planes=n=>{
 let s=new Set,N=2**n;
 for(let a=1;a<N;a++)for(let b=a+1;b<N;b++)for(let c=b+1;c<N;c++)
   if(a^b^c)s.add([a,b,c,a^b,a^c,b^c,a^b^c].sort((x,y)=>x-y).join(","));
 return [...s].map(x=>x.split(",").map(Number));
};
const cyc=(A,a,b,c)=>+(A[a][b]===A[b][c]&&A[b][c]===A[c][a]);
const odd=(A,p)=>{
 for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){
  let a=p[i],b=p[j],c=p[k],d=a^b^c;if(d<=c||!p.includes(d))continue;
  if(!(cyc(A,a,b,c)^cyc(A,a,b,d)^cyc(A,a,c,d)^cyc(A,b,c,d)))return false;
 }return true;
};
const paley=Array.from({length:8},()=>Array(8).fill(0));
// In lexicographic line order exactly the fourth line is reversed.
buildLines(3).forEach(([a,b,c],i)=>{
 let v=1-(8>>i&1);paley[a][b]=paley[b][c]=paley[c][a]=v;
 paley[b][a]=paley[c][b]=paley[a][c]=1-v;
});
if(!odd(paley,[1,2,3,4,5,6,7]))throw Error("seed");
const cyc3=Array.from({length:4},()=>Array(4).fill(0));
cyc3[1][2]=cyc3[2][3]=cyc3[3][1]=1;
const boards={3:paley};
for(let n=4;n<=7;n++){
 let w=n%2===0?1:2,q=boards[n-w],F=w===1?cyc3:paley,S=1<<w,N=1<<n;
 const A=Array.from({length:N},()=>Array(N).fill(0));
 for(let a=1;a<N;a++)for(let b=a+1;b<N;b++){
  let i=a>>w,j=b>>w,aa=a%S,bb=b%S;
  let v=i&&j&&i!==j?q[i][j]:F[aa+(i?S:0)][bb+(j?S:0)];
  A[a][b]=v;A[b][a]=1-v;
 }
 boards[n]=A;let L=buildLines(n),P=planes(n);
 const o=P.filter(p=>odd(A,p)).length,lc=L.filter(l=>cyc(A,...l)).length;
 if(lc!==L.length||o!==[8,71,568,4575][n-4])throw Error("recount");
 console.log(n,L.length,P.length,o,6*(P.length-o));
}
```

Direct output (dimension, all cyclic lines, planes, odd, even four-sets): (4,35,15,8,42), (5,155,155,71,504), (6,651,1395,568,4962), (7,2667,11811,4575,43416). Total 13,376 planes and 3,508 line tests at n=4..7, plus base. The all-order proof does not depend on searching orientations.

## Structural dictionary

THM-5133 flip/spin determinant signature has a different carrier from the GF2 projected algebra. The 2^w rank of the kernel controls the multiplicative 8^w lift count, while the fiber agreement supplies an exact additive correction. S248's recursive ternary stabilizer reconstruction preserves module structure; S247's marked window gluing distinguishes exact compatible local states from merely overlapping scalars. Riemann's [S168 mixed Cayley–Dickson sign kernel](https://github.com/eliottcassidy2000/each-problem/commit/ffed9c2127e75128a9db06085e2af59e42ca3e0f) shows a different all-level doubling structure: our optimum is over this restricted sign-tournament gluing grammar, not over Cayley–Dickson group actions or all sign patterns. The rank-two hostile explicitly identifies information lost by base projection. Chan–Pak, the full PG extremum and Fermat questions remain open.
