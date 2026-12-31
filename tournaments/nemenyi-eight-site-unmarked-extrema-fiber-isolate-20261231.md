# An eight-vertex isolated class in the unmarked extrema deletion fiber

## Statement

Take two cyclic triples L={2,3,4}, H={5,6,7}, with H->L, L->{s,t}->H, and s->t, s=0,t=1. The inner six-vertex tournament C has score multiset {1,1,1,4,4,4}. Consider the induced graph on unlabeled 8-vertex tournaments admitting a pair (maximum-score vertex, minimum-score vertex) whose deletion leaves a tournament isomorphic to C. Edges are single literal arc reversals up to isomorphism; discard loops. Even when the extrema marks may be selected afresh after a flip, the displayed tournament is an isolated vertex of this graph. The graph has another vertex: put an ordinary source above C and ordinary sink below C.

This strengthens the marked fixed-card obstruction in [S200 transfer](https://github.com/eliottcassidy2000/each-problem/commit/df148c7cce7d66f305e324b625741ac98c43d483) from [archived S200](https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80). It does not prove that every larger-order unmarked fiber is disconnected.

## Proof (finite, exact)

The original score list in label order is (4,3,3,3,3,4,4,4). The necessary score condition for the six-card after choosing max p and min q is that d_i-A_ip-A_iq, i outside {p,q}, sorts to 111444. Recompute this condition for each of the 28 possible flips, allowing every current max/min pair. Only s->t can reverse and pass the test. Its candidate card uses max t, min s, with six-card still C; swapping the twins s,t gives the original tournament. Thus every permissible single flip is a loop. The ordinary source/sink extension of C belongs to the same fiber but has scores 7 and 0, so is not isomorphic. The score condition need not in general identify C: here it is a necessary screen and the only hit is explicitly checked.

The following self-contained replay provides all 28 checks without requiring graph canonicalization. Rotating L and H independently divides the flips into eight orbit families; representative unordered pairs 01,20,21,05,15,52,23,56 have sizes 1,3,3,3,3,9,3,3 and hit flags 1,0,0,0,0,0,0,0.

```js
const n=8,L=[2,3,4],H=[5,6,7],S=[0,1];
let a=Array.from({length:n},()=>Array(n).fill(0));
const arc=(i,j)=>{a[i][j]=1;a[j][i]=0};
arc(0,1);
for(const x of [L,H])for(let i=0;i<3;i++)arc(x[i],x[(i+1)%3]);
for(const h of H)for(const l of L)arc(h,l);
for(const s of S){for(const l of L)arc(l,s);for(const h of H)arc(s,h)}
function hits(){
 const d=a.map(r=>r.reduce((s,x)=>s+x,0)),hi=Math.max(...d),lo=Math.min(...d), hit=[];
 for(let p=0;p<n;p++)for(let q=0;q<n;q++)
  if(p!==q&&d[p]===hi&&d[q]===lo){
   const v=[];for(let i=0;i<n;i++)if(i!==p&&i!==q)v.push(d[i]-a[i][p]-a[i][q]);
   if(v.sort((x,y)=>x-y).join()==="1,1,1,4,4,4")hit.push([p,q]);
  }
 return {d,hit};
}
const orig=hits(),good=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 const b=a[i][j];arc(b?j:i,b?i:j);const r=hits();
 if(r.hit.length)good.push({i,j,...r});arc(b?i:j,b?j:i);
}
if(JSON.stringify(orig.hit)!=="[[0,1]]"||good.length!==1||
 good[0].i!==0||good[0].j!==1||JSON.stringify(good[0].hit)!=="[[1,0]]")
 throw Error("unexpected edge");
```

## Separate relaxation

If the inner card is allowed to change as well as the mark, an escape exists immediately. For any l in L reverse l->s. Then s increases to 5, l decreases to 2, and the extrema are now s,l, not s,t. Extremum reselection alone in the fixed inner isomorphism class is not this relaxation. The invariant is a fixed induced-card register, not the scores by themselves.

Related mechanisms: [zero inclusion despite nonzero Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9), [three-far peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L983-L995), [native marked transfer audit](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6). The [peer's marked extrema fiber analysis](https://github.com/eliottcassidy2000/each-problem/commit/b38e4196a289b9f224a7c1a8ab8099dd0d716642) similarly distinguishes a particular fiber from global metagraph connectivity.
