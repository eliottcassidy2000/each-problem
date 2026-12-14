# Marked degree-nine centers: the distinct support and repeat-matching shadow ledger

Let v be a maximum-degree-nine vertex. Write I for its free neighbors (the isolates in the link), T for the other t link vertices and u for the number of outsiders that avoid all of I. Let the exterior shadow be the union of the other outsiders, and let L be the number of contacts from T to those u usable outsiders. Define the nonnegative loss ℓ=8t−2e(T)−L; equivalently it is the total ambient degree deficit in T plus the number of contacts from T into the shadow. These counts are in the original host.

**Proved by exact small integer reduction.** The following lower bounds on u suffice for a safe ten-set. Safe means containing no ambient maximal clique of size at least two. No bound on total free edges or on other marked vertices is imposed. Column headings specify lower bounds on ℓ.

| t | ℓ≥0 | ℓ≥1 | ℓ≥2 |
|---:|---:|---:|---:|
|2|7|6|6|
|3|10|9|9|
|4|14|14|13|
|5|17|17|16|
|6|22|21|21|
|7|26|26|25|
|8|31|30|30|
|9|34|34|33|

For t=0 an outsider missing all isolates extends the link; t=1 is impossible. At order forty, the mark-independent allowed shadows for four, five, six and seven free neighbors improve to **13,16,20,23** respectively, versus **12,15,19,22** in the [all-contact baseline](https://github.com/eliottcassidy2000/math/blob/6267fa76167fdc44c29fe34e271d4cc95c8b48e5/research/erdos151_touched_center_all_contact_shadow_20261214.md). At order forty one free **leaf** suffices if any other link site has positive degree deficit, with no restriction on the other marks. With three free neighbors a shadow of size nine is allowed if there is one unit of loss. With two free neighbors a shadow of size five is allowed if there are two units of loss. These are sufficient witnesses, not sharpness claims.

## Contact separation

Assume no safe ten-set. The link itself is safe because its cliques extend by v. Every usable outsider spends at least two contacts, unless it has exactly one contact and that edge is free. Call these one-contact outsiders simple mates. At most one simple mate is available at any particular parent: two such outsiders would replace the parent, and every new clique would extend by it. Write w for the number of simple parents and x=t−w. After charging the w mates, the number Z of exact two-contact outsiders satisfies Z≥3u−2w−L. In particular L≥2u−w.

Let a,b,c count link edges within the simple set, across the partition, and within the nonsimple set. Put h,q,r for exact-two outsiders whose parents are simple–simple, mixed, and nonsimple–nonsimple. The [all-contact wedge lemma](https://github.com/eliottcassidy2000/math/blob/21ac6008c7335220c75159946f144d2636a5d1cb/research/hadamard_erdos151_unmarked_center_order44_20261214.md) applies with the isolates retained: all selected outsiders avoid them, so they make no new cliques. Thus the simple-support chart has no triangle or K(2,3) and obeys the [exact small ceilings](https://github.com/eliottcassidy2000/math/blob/28b23cb6d5426edfa5b1ea06eab275eb6fdd9606/research/erdos151_touched_center_shadow_exact_support_ceiling_20261214.md), namely 0,0,1,2,4,5,7,9,12,14.

Three additional constraints preserve actual support positions:

1. An exact-two pair that is a link edge supports no outsider if it has a simple parent a: omit a, add its mate and the outsider, and every new clique extends by a. Therefore h≤binom(w,2)−a and q≤wx−b. Such a mixed pair supports at most one outsider even when its parents are not adjacent, by the same common extender with two outsiders and a simple mate replacing both parents.
2. A pair with no simple parent supports at most two outsiders: three of them would replace the pair and every new clique would extend by either omitted parent. If it is a link edge it supports at most one, since two could replace just one parent and every new clique would extend by that parent. Two doubled pairs cannot share a parent: omit their three parents, add their four outsiders, and every new clique extends by the common omitted parent. Thus the doubled supports form a matching, disjoint from all c link edges.
3. Separate the contacts before applying the counts. On the simple side the w simple mates have already spent one slot each, so 2h+q≤7w−2a−b. On the nonsimple side q+2r≤8x−2c−b. The total available L is at most 8t−2(a+b+c)−ℓ. Finally 2a+b≥w and 2c+b≥x since the link on T has no isolates.

These inequalities give the replay below; there is no host-graph census. They are monotone when more usable outsiders exist (one can also just work with a subset). At t=8,u=30,ℓ=0, the only residual budget has e=4 and w=4; the link is a matching split two edges on each side, the simple supports form a square and every mixed pair occurs. At t=6,u=21,ℓ=0 the corresponding single row has a three-edge matching, four simple parents forming a support square, and every mixed pair. These are residual contact charts, not shown realizable.

```js
const C=n=>n*(n-1)/2, U=[0,0,1,2,4,5,7,9,12,14];
function residual(t,u,loss=0){
 const R=[];
 for(let e=Math.ceil(t/2);e<=C(t);e++)for(let w=0;w<=Math.min(t,u);w++){
  const x=t-w,L=8*t-2*e-loss,T=Math.max(0,3*u-2*w-L);
  if(L<2*u-w)continue;
  for(let a=0;a<=Math.min(e,C(w));a++)for(let b=0;b<=Math.min(e-a,w*x);b++){
   const c=e-a-b;
   if(c>C(x)||2*a+b<w||2*c+b<x)continue;
   const S=7*w-2*a-b,X=8*x-2*c-b;
   for(let h=0;h<=Math.min(U[w],C(w)-a,Math.floor(S/2));h++)
    for(let q=0;q<=Math.min(w*x-b,S-2*h,X);q++){
    const g=Math.min(C(x)+Math.min(Math.floor(x/2),C(x)-c),Math.floor((X-q)/2));
    if(h+q+g>=T)R.push([e,w,a,b,c,h,q,g,T]);
   }
  }
 }
 return R;
}

const target=[
 [2,7,6,6],[3,10,9,9],[4,14,14,13],[5,17,17,16],
 [6,22,21,21],[7,26,26,25],[8,31,30,30],[9,34,34,33]
];
for(const [t,...v] of target)for(let loss=0;loss<v.length;loss++)
 if(residual(t,v[loss],loss).length||!residual(t,v[loss]-1,loss).length)
  throw Error([t,v[loss],loss]);
if(JSON.stringify(residual(8,30))!=="[[4,4,2,0,2,4,16,6,26]]")
 throw Error("one leaf row");
if(JSON.stringify(residual(6,21))!=="[[3,4,2,0,1,4,8,1,13]]")
 throw Error("three leaf row");
```
