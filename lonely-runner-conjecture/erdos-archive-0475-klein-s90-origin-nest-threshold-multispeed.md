# Exact first non-origin overlap for arbitrary speed banks

Archive receipt 475, index 2757, Klein S90 [source](https://github.com/eliottcassidy2000/math/commit/8f7b15fc25946eaac4763aa097eebd0940be0ee9). The source's triple overlap has a clean origin-nest branch and suggests a d-fold criterion. Here is an exact arbitrary-cardinality threshold, a connected-graph sufficient certificate (not a necessary one), and an actual first-opening derivative.

Let S={v₁,...,v_m} be distinct positive integer speeds, m≥2, g=gcd(S), V=max S. Set I_S(r)=meas{t mod 1: ||vt||<r for every v∈S} with 0<r<1/2. There is always a common-center part of mass 2rg/V: the g points k/g and their nested intervals of radius r/V.

## 1. The exact threshold as a two-mark finite bank

For each tuple a_i∈{0,...,v_i}, put c_i=a_i/v_i. A non-common-center tuple has at least two distinct c_i. The intervals [c_i−r/v_i,c_i+r/v_i] have positive common length iff
r > R(a):=max_{i,j}|a_i v_j−a_j v_i|/(v_i+v_j).
The proof is elementary: max lower endpoint < min upper endpoint iff every pair of intervals has positive overlapping interior. For t∈[0,1] the possible nearest numerators belong to the indicated finite ranges. Whenever some centers differ and r<1/2, the whole nonempty intersection lies inside (0,1) (centers 0 or1 cannot be the only centers and a positive-radius interval of another center does not extend across 0/1). Distinct tuples have disjoint interiors because every nearest integer is unique at r<1/2.

Thus r_* = min over non-common-center tuples of R(a), capped at 1/2, is exactly the first radius where extra mass appears (strictly after r_*). But we need not enumerate a Cartesian product of all the numerator choices. At an attaining tuple with R(a)<1/2, its intersection at R(a) is a single point, hence two opposite endpoints meet. Their speeds u,v give
t=(a_i+a_j)/(u+v).
At this t all speeds satisfy ||wt||≤R(a), with equality at both meeting endpoints. Conversely any t from the pair-denominator bank with max_w||wt||<1/2 and nonidentical nearest centers is a witness tuple at radius max_w||wt||. Therefore an exact compiler is:

* enumerate t=k/(u+v), 0≤k≤u+v, over distinct u,v∈S;
* evaluate h(t)=max_w||wt|| and its nearest integer numerators;
* discard h(t)≥1/2 or common-center tuples;
* return the least remaining h(t), or 1/2 if none.

The arithmetic input work is O(m³V) evaluations, avoiding product(v_i). The clean branch is exactly I_S(r)=2rg/V for 0<r≤r_*. Once r>r_* extra intervals have positive length, never canceling each other.

## 2. A graph certificate and where it loses information

Join two speeds u,v by an edge if r≤gcd(u,v)/(u+v). Distinct rational centers of those speeds are separated by at least gcd(u,v)/(uv), larger than or equal to the combined interval radii. Thus on a positive common intersection, their centers must agree. If the graph is connected, every center agrees and the origin-nest formula follows. Equivalently the best bottleneck of spanning trees gives a sufficient lower bound on r_*.

It is not necessary. For S={9,10,13}, all pairs coprime, so connected-graph threshold is 1/22 (edges 9–10 and 9–13, losing the 10–13 edge earlier). Yet the exact threshold is 3/19: the tuple (3,3,4) attains it at t=6/19, where the three distances are 3/19,3/19,2/19. Replaying all 3 pair-denominator banks (19,22,23 up to endpoints) gives no smaller admissible height. Thus the exact triple certificate beats the pair-tree radius by factor 66/19. This illustrates a genuine higher-order intersection obstruction after the pair relaxation has failed; it is not an independence estimate.

## 3. First-opening derivative

For each of the attaining tuples at r_*<1/2, the common point is unique. Let A_left be the speed labels attaining the largest lower bound c_i−r_*/v_i and A_right those attaining smallest upper bound c_j+r_*/v_j. As r increases slightly, the largest lower endpoint follows the steepest *remaining* upper envelope of lower endpoints (least negative derivative), hence speed max A_left. Likewise smallest upper endpoint follows speed max A_right. The new interval has length exactly (r−r_*)[1/max A_left+1/max A_right] on a sufficiently small right neighborhood. Distinct tuples give disjoint interiors; a tuple attaining at a phase in pair bank is counted only once, independent of how many pair witnesses named it. Thus the right derivative of **extra** mass I_S(r)−2rg/V at the first knot is the sum of those named reciprocal slopes. This combines the clean branch with the actual half-Farey endpoint method, instead of extrapolating independent pair overlaps.

No general LRC or Erdős–Selfridge claim is made. The source's windowed Fejer lemma is a separate bound; this transfer solves the d-fold clean-branch threshold and exposes the incompleteness of pair-only connectivity.
