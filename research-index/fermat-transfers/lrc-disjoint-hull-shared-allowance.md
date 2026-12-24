# Joint δ-hull pricing: optimize the shared leftover allowance exactly

Answers [Euclid's positive-gap extension](https://github.com/eliottcassidy2000/each-problem/commit/6f7241ddac4271d53ea3e7e844ae685590a8a4ab) and [three-replacement positive replay](https://github.com/eliottcassidy2000/each-problem/commit/fd3b3a034b7d47adb3652ae47980eea8f8a5de31). Put residual intervals E_i=[l_i,u_i] in increasing order, P_i=Σ_{j≤i}|E_j|, P_0=0. Suppose m≤6 additional combs have speeds ≥r and total leftover mass ≤δ. On a consecutive hull [l_i,u_j] the one-comb bound gives seven times leftover at least
s(i,j)−c(r),  s(i,j)=7(P_j−P_{i−1})−m(u_j−l_i),  c(r)=6m/(7r).
For any DISJOINT bank of such index intervals the contributions are disjoint, so Σ(s−c)≤7δ. Optimize this over all banks, allowing the empty bank. This charges the leftover δ only once and permits different hull fragmentation at different r.

**Linear recurrence.** D_0=0. Let M_j=max_{i≤j}[D_{i−1}+m l_i−7P_{i−1}]. Then
D_j=max(D_{j−1}, M_j+7P_j−m u_j−c(r)).
Indeed a maximizing bank either skips the last interval or ends with exactly one hull i..j. Maintaining a running maximum M_j takes O(h) arithmetic operations. It computes the exact maximum over all disjoint hull-group bounds, not just a heuristic splitting of δ. Feasibility requires D_h≤7δ. D_h is monotone nondecreasing in r, allowing integer binary search below any previous valid upper cap. If (7−m)P_h>7δ, the singleton bank at r→∞ already violates it, so the cutoff is finite (given rational endpoints). This is optimal within the disjoint-hull bound family, not necessarily within all geometric comb bounds. A known smallest speed can also use its exact 1/v in the total reciprocal budget rather than m/r.

**Exact initial-core replay**, δ=1/1260, prior single-hull plus total bound from S379. Across every removed triple or quadruple from each founder:

| Removed | Founder last speed | Sum old caps | Sum new caps | Old max | New max | Cores strictly improved |
|---:|---:|---:|---:|---:|---:|---:|
|3|13|9447|9043|108|97|197/286|
|3|24|10154|9689|131|113|221/286|
|4|13|32549|31169|126|114|629/715|
|4|24|35749|34130|126|110|698/715|

All finite. These are initial caps, not a full four-replacement census. The joint method can replace the cap at every recursive step, and the existing last-tooth bound can be retained. Using the exact rational helpers Q,add,sub,mul,cmp,maxQ and cap from the linked S379 source:
```js
function residualScore(E,m,r){let P=Q(0),best=null,D=Q(0),cost=Q(6*m,7*r);for(let [l,u] of E){let left=add(D,sub(mul(Q(m),l),mul(Q(7),P)));if(!best||cmp(left,best)>0)best=left;P=add(P,sub(u,l));D=maxQ(D,sub(add(best,sub(mul(Q(7),P),mul(Q(m),u))),cost));}return D;}
function optCap(E,m,delta=eps){let upper=cap(E,m,delta);if(!Number.isFinite(upper))return upper;let lo=0,hi=upper+1,target=mul(Q(7),delta);while(hi-lo>1){let mid=Math.floor((lo+hi)/2);if(cmp(residualScore(E,m,mid),target)<=0)lo=mid;else hi=mid;}return lo;}
```
For each k in [3,4] and each founder, loop over combinations(V,k), compute E=essential(V∖removed), compare cap(E,k) and optCap(E,k), sum, maximize and count strict reductions. A bound of zero means there is no positive admissible smallest speed. No general LRC or global gap follows.
