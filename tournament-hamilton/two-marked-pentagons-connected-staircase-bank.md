# Two marked staircase pentagons have a finite connected bank

In a paired staircase T_n, let a pack contain arbitrary directed triangles (weight x), exactly two directed pentagons (unlabeled within the pack), and no longer cycles. The generating function over pair indices is
```
 exp(u+xu²+x²u³/6) · (P_1(u,x)^2/2 + P_2(u,x)),
```
where P_1 is the [one marked pentagon component polynomial](https://github.com/eliottcassidy2000/each-problem/commit/4a7f33d21a653e8e49c5aa780a9af01630a344e5). The connected two-pentagon polynomial P_2 has these nonzero entries; an entry (n,j,c) contributes c u^n x^j/n!:
```
 (5,0,21) (6,0,150) (7,0,210) (7,1,742) (8,1,2352)
 (8,2,1088) (9,2,11232) (10,3,26760) (11,4,26610).
```
For two distinguishable pentagon marks multiply by 2.

## Connectivity, and why eleven is enough

Take connected components in the graph of cycle pair-support intersections. A triangle has one doubled pair, which cannot be used by a second cycle, and one singleton pair, which can touch at most one other cycle. Thus a triangle cannot connect two pentagons. The pentagons are in one component exactly when they share at least one pair index, using opposite vertices there. At every unshared singleton port, at most one triangle can attach via a fresh doubled pair. It has no remaining ports. If the pentagons use s_1,s_2∈{3,4} pair indices and share d≥1, their union has s_1+s_2−d indices and at most (2s_1−5)+(2s_2−5)−2d available ports. Therefore the connected component uses at most 3(s_1+s_2)−10−3d≤11 indices, with at most four attached triangles.

An attachment from a fresh doubled index i to a port j uses the odd vertex at j exactly when j<i, and the even vertex exactly when j>i. This is the unique directed triangle compatible with the port. The resulting eligibility matching computes labelled component counts without enumerating unrelated triangle packs. The component on an ordered subset of labels is identical to the staircase on that size; the usual binomial label selection therefore gives the exponential product.

More generally, for m connected pentagons the pentagon overlap multigraph has at least m−1 shared indices and no index shared by three cycles. The same count bounds the entire component, including attachments, by 4m+3 indices. So each fixed pentagon coefficient of the connected generating series is a finite bank (a stronger bound is available if the actual overlap graph has extra edges).

## Exact replay

```js
for(let n=5;n<=11;n++){
 const C=new Map();
 function edge(a,b){return (a&1)==(b&1)?(a>>1)<(b>>1):(a>>1)==(b>>1)?Boolean(a&1):!(a&1);}
 function go(a,m,k,u){
  if(k===5){if(edge(u,a))C.set(m,(C.get(m)??0)+1);return;}
  for(let b=a+1;b<2*n;b++)if(!(m>>b&1)&&edge(u,b))go(a,m|(1<<b),k+1,b);
 }
 for(let a=0;a<2*n;a++)go(a,1<<a,1,a);
 const all=[...C].map(([m,num])=>{
  let p=0; for(let i=0;i<n;i++)if((m>>(2*i))&3)p|=1<<i;
  return {m,num,p};
 });
 const tab=Array(5).fill(0);
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
  const a=all[i],b=all[j]; if((a.m&b.m)||!(a.p&b.p))continue;
  const m=a.m|b.m, free=[],port=[];
  for(let d=0;d<n;d++){
   const v=(m>>(2*d))&3; if(!v)free.push(d);else if(v!==3)port.push([d,v===1?1:0]);
  }
  if(free.length>port.length)continue;
  function match(k,used){
   if(k===free.length)return 1;
   let z=0,d=free[k];for(let t=0;t<port.length;t++){
    const [s,w]=port[t]; if(!(used>>t&1)&&w===+(s<d))z+=match(k+1,used|1<<t);
   }return z;
  }
  tab[free.length]+=a.num*b.num*match(0,0);
 }
 console.log(n,tab);
}
```
Different cycles on the same support are retained by their multiplicity. The smallest vertex fixes rotation. Taking only i<j is legitimate because two cycles on the same support cannot be vertex-disjoint.

## Connected probability

At x=1, sample uniformly among packs with exactly two pentagons. A fixed polynomial marker u^j in front of the triangle EGF asymptotically multiplies its nth coefficient by r^j, where r∼(2n)^(1/3), by the [coefficient saddle](https://github.com/eliottcassidy2000/each-problem/commit/0327ea70c3f866355780085ba87c7b76876019cc) (equivalently compare coefficients n−j and n for fixed j). The top degrees of the connected and separate markers are 11 and 14, with coefficients 26610/11! and 1/(2·140²). Therefore the probability that the pentagons belong to one component, equivalently share a pair index, is asymptotic to **31045/(2376 n)**. This is in the exactly-two model, not the full odd-cycle gas or an all-order root-location result.

Archive analogues: [balanced edit components](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/two-edit-balanced-components-exact-clock.md) retain a relation per connected component; [shared square clocks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/attachment_lattices_square_sum_20261023/square_sum/SHARED_CLOCKS.md) retain named ports; [collision capacity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/kaczynski_erdos151_collision_port_capacity_matching_rigidity_20261212.md) turns an actual port budget into a matching rather than multiplying independent marginals.
