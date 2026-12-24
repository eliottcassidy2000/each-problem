# Moore-57 thirty active branches: full support and forced low-degree pairs

Conditional on two distinct labeled degree-57 Moore completions sharing 27 full rooted branch stars. This extends the [branch-star uniqueness frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_branch_star_uniqueness_20261129/README.md) and [Fermat's cross-kernel localization](https://github.com/eliottcassidy2000/each-problem/commit/8121701a6a6d3ac7abcd3ced6984799b95efda89). It strengthens the previous 1662/1680 changed leaves and 23520 deletion bounds to **all 1680 leaves and at least 24148 deletions**, with a forced physical pairing. No unrestricted Moore existence claim.

Use ordinary rooted branches (57 branches, each with 56 leaves); frozen full stars keep every matching incident to their branches identical. The prior result forces exactly 30 active branches if distinct completions remain. Let S be the affected leaves, h those with deletion degree29 (high), l those with deletion degree28 (low), t=h+l. Every affected leaf has loss 28 or29. Both old and new have unique common neighbor for every nonadjacent pair, no triangle/square. A leaf has exactly one contact in each of the other 56 leaf branches.

## Saturated cross-multiset lemma for a low leaf

Fix a low leaf v. Let P_v be its 28 deleted neighbors, N_v its 28 added neighbors. They occupy the same 28 distinct active branches, one of each sign in every branch, and are disjoint. For any of the 27 frozen branches F, the lists of their F-contacts are equal as multisets: compare the old/new length-two counts from v to each F leaf. Direct v–F adjacency is fixed, as are every edge incident to F, and all the other unchanged path contributions cancel. Thus the 28 positive and negative F-contact lists agree. Alternatively this is the literal cross-kernel X·Δ=0 on the branch-centered delta column.

The positive contact list has no repeats: two old neighbors of v cannot share any other common neighbor. The negative list similarly has no repeats in the new completion, and its F-contacts are unchanged. Thus every frozen branch induces a bijection P_v→N_v, matching leaves with their common F-neighbor. The 27 bijections are edge-disjoint because two distinct leaves have at most one common neighbor in the old graph. A positive/negative pair in the *same* branch can never have a common F-neighbor (their hub already supplies a common neighbor). Each positive leaf has exactly 27 possible negative partners in other branches. Therefore these 27 bijections exhaust ALL such pairs. In particular **every pair of a deleted and an added neighbor of a low leaf is nonadjacent in both completions**, whether it is in the same branch or has a frozen common neighbor.

## A low leaf must be paired with another low leaf, with a literal neighborhood swap

Take a new edge vw incident to low v (w∈N_v). Its endpoints were nonadjacent in the old graph, so there is a unique old common neighbor u. This u cannot be a frozen leaf or a hub: edges at those sites are all unchanged, which would create a new triangle. If vu were deleted, v would have one deleted and one added neighbor u,w that are old adjacent (via uw), contradicting the preceding lemma. Hence vu is unchanged. As v has 28 losses among its 29 active-branch neighbor contacts, v has precisely one unchanged active contact u. This same u must be the old common neighbor for every w∈N_v. Symmetrically the same u is the new common neighbor for every w∈P_v. Counting all 29 active contacts at u,
 old N_C(u)={v}∪N_v,   new N_C(u)={v}∪P_v.
Consequently u is low, not high or untouched. The unique unchanged active edge uv pairs low leaves in a perfect matching on L. Moreover at the active-leaf level the two old neighborhoods outside the pair are swapped in the new completion.

For any new edge between two low endpoints, the old common neighbor must be the unique unchanged active neighbor at both endpoints, impossible since these unchanged edges form a matching. Equivalently both new-edge endpoints low would force both old edges unchanged, giving a new triangle. The reverse argument handles deleted edges. Thus every changed edge has a high endpoint, and each low leaf has all its 28 old losses and all its 28 new gains into the high set.

## Full support and sharper deletion bound

A high leaf has NO unchanged active contact. A low leaf has exactly one, its paired affected low leaf. Therefore there is no old edge from S to any unaffected active leaf. If U is the set of unaffected active leaves, the induced old graph on U is 29-regular (every active branch contact of U remains within U). If U nonempty, its no-triangle/no-square radius-two neighborhood would give |U|≥29²+1=842. Yet prior spectral argument already gives t≥1604, hence |U|≤76 (even without the stronger 1662). Contradiction. Thus t=1680 exactly.

Put Q(m)=30q²+r(2q+1) for m=30q+r, the least sum of squared branch occupancies. For disjoint low/high sets, the prior branch-centered spectral cross bound, obtained from eigenvalues 7,-8 by Cauchy–Schwarz for A_L+I/2, gives
 112·28l ≤ 2lh + 15 sqrt((56l−Q(l))(56h−Q(h))).
Indeed all 28 deleted neighbors of each low lie in H, so e_old(L,H)≥28l; remaining terms after centering can only decrease the upper bound. Also 28l≤29h, l+h=1680, and h is even by total loss parity (also low pairs imply l even). Test the integer inequality after squaring only when 112·28l−2lh>0. It excludes all even h≤1254; first surviving h=1256,l=424. Therefore
 E_deleted=(28·1680+h)/2 ≥24148
 and at least 48296 physical old/new matching cells change within the active branches (one removed, one added per deletion). The same lower bound holds on added edges. A surviving count is not a construction.

Replay:
```js
function Q(m){let q=Math.floor(m/30),r=m%30;return 30*q*q+r*(2*q+1)}
let first=null;
for(let h=0;h<=1680;h+=2){
 let l=1680-h;
 if(28*l>29*h)continue;
 let a=112*28*l-2*l*h;
 if(a>0&&a*a>225*(56*l-Q(l))*(56*h-Q(h)))continue;
 first=[h,l,(28*1680+h)/2]; break;
}
if(JSON.stringify(first)!=="[1256,424,24148]")throw Error(first);
```

All comparisons are exact integers below 2^53. The previous equality possibility all leaves loss28 is now excluded; a completely untouched matching between two active branches would force all 112 leaves in those branches to be low; since the low set has size at most 424, at most three disjoint such whole matchings can occur. In particular fifteen untouched whole matchings are impossible. The main new fact is the named low-leaf pairs and full support. Next use the forced pairs to compress the ambiguity kernel, retain branch owners, and exploit their frozen-neighbor collision patterns; high-high edits remain.

Archive links: [second-neighborhood rerouting](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_latin_repair_second_neighborhood_20261128/README.md), [marked strip trades](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_marked_strip_trade_barrier_20261129/README.md), [two-sheet returns](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_two_sheet_returns_and_collatz_20261129/README.md). The last is structural analogy only; the cross-multiset exhaustion is a direct consequence of degree/girth and the exact common fixed stars.
