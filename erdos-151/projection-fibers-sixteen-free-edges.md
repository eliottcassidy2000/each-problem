# Projection fibers: sixteen arbitrary free edges at order forty

**Proved.** Let a finite simple graph have maximum degree nine and at least forty vertices. If at most sixteen of its edges lie in no triangle, it has a ten-vertex set containing no ambient maximal clique of size at least two. With no degree-nine vertex incident to a free edge, twenty-five suffice. The proofs give exchanges, not necessarily whole-neighborhood extensions. This extends the [fifteen-edge exchange](https://github.com/eliottcassidy2000/math/blob/f52c9838d2730ca7e983b19c98c83562f0ca41c0/research/ramanujan_erdos151_fourteen_arbitrary_free_edges_order40_swap_20261214.md#addendum-fifteen-arbitrary-free-edges-suffice); the unrestricted [Erdős #151](https://www.erdosproblems.com/151) is not settled.

Choose a degree-nine vertex v and exactly thirty exterior vertices U. Work in the original graph when testing maximality and free edges. Let S=N(v), let j be the number of isolates in G[S], and let T consist of the 9−j other sites. Put e=|E(G[T])|. All cliques in T extend by v. Assume no safe ten-set exists. In particular every outsider with no edge of G[S] in its neighborhood has a free edge into S: otherwise adjoining it to S creates neither a maximal edge nor a larger clique through it.

## Marked center: use every singleton projection, not just ordinary clean pairs

Take j≥1. Across U, let Z count empty projections onto T, L singleton projections, D two-site projections which are nonedges, P two-site projections which are edges. Remaining outsiders have at least three contacts into T. The j free edges at v plus one distinct free crossing edge for each of Z,L,D give j+Z+L+D≤16. This does **not** assume a singleton projection's own edge to T is free.

Every empty site sees some isolate (otherwise S plus that site is safe). Partition these sites by one such isolate; j+1 members sharing an isolate could be added to all of T, because all their cliques extend by that isolate. Thus Z≤j². Write L_a for the number with singleton projection a and P_ac for the number with projection exactly the link edge ac. The exchange that removes a, drops the j isolates, and adds j+2 from these two groups shows
```
P_ac + L_a <= j+1,  P_ac + L_c <= j+1.
```
Every clique through newly added members extends by a in the first exchange: all new members see a, and c is the only possible retained old neighbor. The argument does not require independence of the added vertices. Summing the larger charge on each edge and using minimum link degree one gives P≤(j+1)e−ceil(L/2). Also P≤30−Z−L−D.

There are at least 90−3Z−2L−D−P contacts between T and the thirty selected outsiders. At most 8(9−j)−2e are possible by the ambient degree bound. These conditions leave only the following two integer rows (P is already equal to its allowed maximum in both):
```
j e Z  L D  P
2 7 4 10 0 16
3 5 9  4 0 17
```
Here is a complete small arithmetic replay (not a graph census).
```js
const out=[];
for(let j=1;j<=9;j++){
 const t=9-j;
 for(let e=Math.ceil(t/2);e<=t*(t-1)/2;e++)
  for(let z=0;z<=Math.min(j*j,16-j);z++)
   for(let l=0;l<=16-j-z;l++)
    for(let d=0;d<=16-j-z-l;d++){
     const p=Math.min(30-z-l-d,(j+1)*e-Math.ceil(l/2));
     if(p>=0 && 90-3*z-2*l-d-p<=8*t-2*e) out.push([j,e,z,l,d,p]);
    }
}
if(JSON.stringify(out)!=="[[2,7,4,10,0,16],[3,5,9,4,0,17]]")
 throw Error("budget");
```
In both rows, Z+L+D+P=30 and the contact upper bound is attained. Hence all vertices of T have ambient degree nine, with no spare contacts outside the selected U. In the first row, the singleton charge is exactly L/2. Equality in
sum over edges max(L_a,L_c) ≥ (1/2) sum over vertices deg_T(a)L_a ≥ L/2
forces positive singleton counts to live on link leaves, with equal L values at both ends of every edge. Since L=10>0 this forces a leaf. In the second row a leaf exists by 2e=10<2|T|. But any link leaf a has at most j+1 outside neighbors, by its unique link edge's bound P_ac+L_a≤j+1 and since all thirty outsiders have the displayed types with D=0. Including v and c gives degree at most j+3<9. This rules out both rows.

The three-way contact demand is important: a dirty ordinary outsider contributes one more than the usual two, so the clean count bound starts with 3(u−b), not 3u−2b unless a separate exceptional-contact term has been supplied.

## Unmarked regime: charging barren edges raises the budget to twenty-five

Assume no full-degree vertex is incident to a free edge. Then j=0. Write b for the number of exceptional outsiders with a free crossing edge; s for the number of those whose full projection onto S is a singleton. Let delta be the total ambient degree deficit in S and C the number of ordinary clean outsiders with precisely two contacts forming a link edge. Ordinary visitors see a link edge or give a safe extension, and dirty ordinary visitors spend at least three contacts. Exceptions use at least 2b−s contacts. Therefore
```
C >= 90-3b+(2b-s)-(72-2e-delta)
  = 18-b-s+2e+delta.
```
Two singleton exceptions at the same parent give an exchange (omit the parent and add both). A singleton and a clean site on a link edge through its parent give the same exchange. Consequently those s parents are distinct and every edge through one of them is barren. There are at least ceil(s/2) barren edges and at most one clean visitor per remaining edge. Thus
```
0 >= C-e+ceil(s/2) >= 23-b+delta-s+ceil(s/2).
```
Here e≥5 because the link has no isolate. Each site having a free crossing edge has deficit at least one and at most six available outside contacts (it already sees v and a link neighbor). Thus delta≥ceil(b/6) and delta≥s. The right side is at least 23−b+ceil(b/12), strictly positive for all 0≤b≤25. Only the number b at this center is budgeted in this second proof, not the number of free edges elsewhere.

**Structural mark:** The singleton projection is a row that consumes capacity on *every* incident pair fiber; an endpoint-free census of clean pairs forgets that simultaneous charge. At the marked equality rows, the exact location of load (on leaves) conflicts with saturation of the original degree budget.
