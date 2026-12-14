# One more exterior edge in the degree-nine no-touch case

At order at least 40 and maximum degree 9, suppose no free edge touches a degree-nine vertex. **A safe ten-set exists with at most 66 free edges in the entire graph.** A free edge lies in no triangle; a safe set contains no ambient maximal clique of size at least two. This refines the [65-edge ledger and exchanges](https://github.com/eliottcassidy2000/math/blob/048303f08e35f476c750deaa2ce518b6ace97285/research/erdos151_no_touch_sixty_five_total_free_edges_forced_outside_charges_20261214.md), whose notation is retained. It does not handle the marked maximum-degree case.

## Reduce the ledger

At any maximum-degree center count b exceptional outsiders, w simple mates, A usable mates, t high-contact outsiders, h crossing free edges, and F=b−A−t double-free outsiders. As in the cited proof all usable parents are distinct. At most 6(9−A) double-free outsiders can involve a nonusable parent. Among the remaining outsiders, all but at most binom(9−w,2) have a simple parent (a parent pair with usable mates admits no repeated support). Each then forces one distinct free edge exterior to the cut. If w=7,b=29,t=0, the only ordinary outsider W is clean in the tight degree ledger; its two neighbors x,y are the two nonsimple parents, so their support xy is unavailable (it is a link edge). In that case the binomial subtraction can be dropped.

For reproducibility the following is the additional filter on the cited integer replay: set its cap to 66, replace its cases.add line with the inner loop below, and record A. It leaves just the six rows displayed; each has u=30,e=5,D=9. The extra w=7,b=29 exception in the filter is used only when u=30,e=5,D=9, because then the incidence supply 53 forces the ordinary outsider to have exactly two contacts.
```js
for(let A=w;A<=Math.min(D,9,b-t);A++){
 const F=b-A-t;
 if(h<2*b-A-t||h>2*b-A+7*t)continue;
 let loss=(9-w)*(8-w)/2;
 if(u===30&&e===5&&D===9&&w===7&&b===29&&t===0)loss=0;
 const J=Math.max(0,F-6*(9-A)-loss);
 if(h+J<=66)cases.add([u,e,D,w,b,t,h,A].join(","));
}
```
All rows (w,b,t,h,A):
```
7 29 0 50 8
7 29 0 51 7
7 30 0 53 7
8 29 0 50 8
8 30 1 51 8
9 28 0 47 9
```
Here h≤2b−A+7t uses the degree-nine upper bound on a high site's free contacts. All the displayed rows have h>48 except the last. In that last row w=9 itself forces nine deficient parents. Thus all 9 inside sites have ambient degree 8 and the link is a P3 and three isolated edges; the S–U capacity 53 is attained in every row. Write x,y for nonsimple parents when w=7 and x for the sole such parent when w=8. In the cases with no nonsimple usable mate these sites have no mate at all.

## Exchanges

Abbreviate a double-free outsider on parents i,j by D_ij and the simple mate at i by M_i. Sharing a free parent makes two such newcomers nonadjacent. The free exterior edges forced by usable-parent double-free pairs will be called charged; every charged edge joins two mates.

**w=7,b=29,A=8.** Let x have the nonsimple usable mate V and y be nonusable. At most six D's can use y. We must have at least five of them there (otherwise the 21 D's force at least 17 edges outside), hence at least five distinct simple parents r with D_yr. At most one exterior edge is uncharged. Remove x,y,r and insert W,V,D_yr,M_r. W misses V and D_yr by the free contacts at x,y; D_yr misses M_r. The only potentially blocking free edges are W–M_r, V–D_yr, and V–M_r. If D_xr exists, put it in place of V; only W–M_r can then block. If D_xr does not exist, V–M_r is uncharged, as are the other two threats. Each possible uncharged blocking edge rules out at most one choice of r, and there is no triangle among the newcomers. Their only possible retained contact is V's nonfree contact. Choose a surviving r.

**w=7,b=29,A=7.** Let z count D's using x or y. There are 22−z charged edges. Each x,y has outside degree 7 minus its link degree; its only exterior neighbor not a D is W. At most one is a nonleaf, so z≥9. The two attachment lists have at least z−7 common simple parents r. Each such r forces another free edge W–M_r by the swap deleting x,y,r and adding W,D_xr,D_yr,M_r. At total cap 66, equality is forced: all exterior free edges are the 22−z charged edges and these z−7 edges involving W. Choose two common parents r,s. Delete x,y,r,s and add D_xr,D_yr,D_xs,D_ys,M_r. These form two independent groups according to the common parent, have no retained contacts, and use neither W nor two mates. Thus there is no free edge or triangle.

**w=7,b=30,A=7.** Let z count D's using x or y, and d count those using both. There are 23−z charged edges and at most z−10 uncharged exterior edges. The two parents have capacity z+d≤12; hence d≤2, and there are at least z−d−7 common simple parents. If d≥1, fix one D_xy. For a common parent r, delete x,y,r and add D_xy,D_xr,D_yr,M_r. Only a free edge D_xy–M_r could block. There are at least z−d−7>z−10 choices. If d=0, there are at least z−7≥3 common parents and at most z−10≤2 uncharged edges. The two-group exchange of the previous paragraph works for any pair of common parents unless there is an uncharged edge between their chosen newcomers. Each such edge excludes at most one pair, and there are at least three pairs.

**w=8,b=29,A=8.** The unique ordinary outsider W has three S contacts. They have an edge and admit a cover point (one point meeting all their link edges). There are at least five different simple parents with D_xr, since otherwise the 21 D's alone force at least 17 exterior edges. At most one exterior free edge is uncharged. If a cover point r is simple, r has at least one D: its outside degree is at least five, and only W and its own mate can be non-D sites there. Remove r and that D's other parent and add W, the D, and M_r. They are independent (all share r with the two free contacts), and W's retained contacts induce no edge and are nonfree. If x is the only cover point, choose one of at least five D_xr. Delete x,r and insert W,D_xr,M_r. Now only a free edge W–M_r could obstruct; it is uncharged and excludes at most one r.

**w=8,b=30,A=8.** The high-contact outsider W has exactly three S contacts, one free, say at r. There are 21 D's, so the cap forces exactly six to use x, and charges all 15 remaining exterior free edges. The six contacts already saturate x's capacity, so W's other two contacts s,t are also simple parents. If s,t are nonadjacent or there is a D on r and one of s,t, delete r and the other parent of a suitable D, and insert W, that D, and M_r; all three are independent and W's retained contacts induce no edge. In the remaining case s,t are adjacent and no D joins r to either of them. In the graph of D supports, each of r,s,t has degree 5 minus its link degree (its remaining contacts outside are W and its simple mate). Thus r has at least three neighbors, and at least one of s,t, say s, has at least four. Both neighbor sets lie in the six sites outside r,s,t, hence meet at a. Remove r,s,a; add W,D_ra,D_sa,M_r. W misses the other newcomers (shares r or s with their free edges); the two D's share a; M_r misses D_ra. The only possible edge D_sa–M_r cannot be free because it is not among the charged mate-to-mate edges. W's retained contact is nonfree and the other newcomers have none.

**w=9,b=28,A=9.** Each of the two ordinary outsiders has three S contacts: neither can be clean since every site has a simple mate, and the available incidence count is exactly 53. Choose a cover point r on the contacts of either ordinary outsider W. A D uses r since its outside degree is at least five, and the two ordinary outsiders plus its simple mate account for at most three. Remove r and that D's other parent; add W, the D, and M_r as before.

These are cut-local proofs except for tracking which exterior free edges are already charged. No claim is made for 67 or for unrestricted Erdős #151.
