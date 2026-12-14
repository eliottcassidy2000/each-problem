# One touched degree-eleven neighbor is allowed

**Proved.** Let G have maximum degree 11 and order at least 60, and let v be a degree-eleven vertex incident to no free edge, with at most one degree-eleven neighbor incident to a free edge. Here a free edge is one in no triangle. Then there is a twelve-set containing no ambient maximal clique of size at least two. This extends the [one-touched-parent theorem at d≥12](https://github.com/eliottcassidy2000/math/blob/1114d8127f9c30a1fd22786950734e89317679ac/research/erdos151_one_touched_parent_high_degree_20261214.md) by one degree.

Use its notation S, u, e, D, w, A, t, k: S is N(v), u the number outside N[v], e the number of link edges, D the ambient degree deficit summed over S, w the simple mates, A the usable mates, t the exceptional outsiders with at least three contacts, and k the ordinary outsiders. A simple mate has one contact, which is free. A usable mate has one free contact and at most one nonfree contact. Two usable mates cannot share a parent in a counterexample. Here u=48+i and e=6+j with i,j≥0, because v is unmarked. At most D+1 parents of free crossing edges exist. A deficient such parent has free crossing capacity at most 8, and the sole possibly touched full-degree parent at most 9.

## Ledger and exact replay

The incidence supply is L=110−2e−D. The ordinary clean outsiders assign injectively to link edges disjoint from the w simple parents, so there are at most C=min(e−ceil(w/2),binom(11−w,2)) such outsiders. As in the degree-variable proof,
```
k <= 2+w-D-t-2(i+j)+C,
D+t+2(i+j) <= 2+w,
A <= min(11,D+1,u-k-t).
```
There are at least h=2(u−k)−A−t crossing free edges, so h≤min(L−2k,8min(11,D+1)+1). The simple-support graph has at least
```
m = u−k−w−t−[8min(11−w,D+1−w)+1]
```
distinct edges: nonsimple parents have at most the bracketed capacity, including the nonsimple usable mates that already consume A−w slots. Each support forces a free edge between its two simple mates, so the simple-support graph is triangle-free. It cannot contain K_(2,3), by the [six-support exchange](https://github.com/eliottcassidy2000/math/blob/a6a61e61ebff60381fecf95a7b7e45f2dd28b7a7/research/erdos151_degree_nine_no_touch_uncapped_20261214.md). Thus its length-two walks with distinct endpoints number at most two per nonedge and zero per edge, counting each endpoint pair once. For M edges this gives Σ binom(deg,2)≤2(binom(w,2)−M), whereas fixing degree sum 2M gives a lower bound by balancing degrees. Both bounds permit testing at the lower bound m, either by monotonicity or by taking, when m>0, an m-edge subgraph. Mantel also applies.

```js
const rows=[];
for(let i=0;i<=1;i++)for(let j=0;j<=1-i;j++)
for(let w=0;w<=11;w++)for(let D=Math.max(0,w-1);D<=w+2-2*(i+j);D++)
for(let t=0;t<=2+w-D-2*(i+j);t++){
 const u=48+i,e=6+j,x=11-w,L=110-2*e-D;
 const C=Math.min(e-Math.ceil(w/2),x*(x-1)/2);
 for(let k=0;k<=Math.min(u-w-t,2+w-D-t-2*(i+j)+C);k++)
 for(let A=w;A<=Math.min(11,D+1,u-k-t);A++){
  const h=2*(u-k)-A-t;
  if(h>L-2*k||h>8*Math.min(11,D+1)+1)continue;
  const m=u-k-w-t-8*Math.min(x,D+1-w)-1;
  if(m>Math.floor(w*w/4))continue;
  if(m>0&&Array.from({length:w},(_,r)=>Math.floor((2*m+r)/w))
    .reduce((z,d)=>z+d*(d-1)/2,0)>w*(w-1)-2*m)continue;
  rows.push([i,j,w,D,t,k,A,m]);
 }
}
if(JSON.stringify(rows)!==JSON.stringify([8,9,10,11].map(A=>[0,0,8,10,0,2,A,13])))
 throw Error("ledger");
```
The loop bounds i+j≤1 follow from D≥w−1 and the displayed contact inequality; no large-order branch is omitted.

## The last rows force the path inside the nonsimple side

In all four rows, u=48, e=6, D=10, w=8, t=0, k=2. The eleven-vertex link consists of a three-vertex path and four disjoint edges. The inequality for k requires C≥2, hence the three nonsimple parents support at least two link edges (in fact exactly two: the only two-edge connected subgraph on three sites is the path). Their center has link degree two. The bracket in the estimate for m granted each nonsimple parent the maximum possible exterior capacity *as a leaf*. Reduce that bracket by one: whether the path center is deficient or is the single touched full-degree parent, it already spends two, not one, contacts in the link. If the center has no free contacts at all, it uses strictly less than its assigned cap anyway, and the same saving applies. Thus m≥14 instead of 13.

But on eight parents, 14 support edges force at least 36 length-two endpoint pairs counted with multiplicity (four degrees three and four degrees four). There are at most 2(28−14)=28 in a triangle-free K_(2,3)-free graph. Contradiction.

This uses the clean outsiders twice: first to restrict the contact count, then to force the only nonleaf site into the very part to which the free-capacity upper bound was assigned. No global edge cap is assumed.
