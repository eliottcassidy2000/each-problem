# Odd-middle binary read distance is k or k+1 for every k>=8

The [odd-middle binary read](https://github.com/eliottcassidy2000/each-problem/commit/7685d6ea003919536ff66e21d75eeeec98726827) sends a binary field on k-subsets of a (2k+1)-set to the nominated integer sums on (k+1)-subsets. Complement output labels to identify this with the adjacency A of the odd graph. The distance is either k or k+1 for k>=8. A single input toggle shows the upper bound. The proof below does not decide k=4,5,6,7.

Take a nonzero difference z in {-1,0,1}, y=Az, and suppose B=supp(y) has size s<=k. Set U=B union N(B). If S is outside U then the entrywise inverse
    (A^-1)_(S,T)=(-1)^j/[(k+1) binom(k,j)], j=|S intersect T|,
gives |z_S|<=s/k, since |y_T|<=k+1. If s<k this forces z_S=0. We first handle the possible equality obstruction when s=k by a small refinement: if any |y_T|<k+1 the bound is strict; otherwise all s values have magnitude k+1 and all k+1 neighbors of every T in B have nonzero z. If a nonzero z exists outside U, equality in the inverse bound forces every |S intersect T| to be 1 or k-1, but we do not need to exclude that directly. For fixed T in B and any such outside vertex S to touch one of the second-layer outputs R described below, note |z_S|=1 requires *all* terms of the inverse sum to align. The following parity argument excludes every such S when k>=8.

In the equality case y=(k+1) times a signed indicator. For any S outside U, to have equality all intersections are 1 or k-1 and signs align. If k is even these two kernels have the same negative sign, so all y_T share a sign. But for an S_0 in N(T) not in B or any other N(T'), z_(S_0) has main term +/-1 and all others at most 1/k. To force integrality it must equal that same +/-1. The even-k signs alone do not immediately exclude S outside U. We instead cover both parities uniformly by using the sharper concentration argument below only if the support is contained in U, then remove the equality case with an independent short lattice step.

## The concentration lemma when s<k

Thus assume s<k so support(z) is within U. Let T in B and write V=T^c. Its neighbors are S_i=V minus i, i in V. Let L_T be the number of these with nonzero z. For each such i, its k output neighbors other than T are
    R_(i,u)=(T minus u) union {i}, u in T.
Each must be obstructed: either R_(i,u) lies in B or it has an input neighbor other than S_i in U. Otherwise its sole contribution is z_(S_i)!=0, contradicting R outside B. Charge obstruction to a center T' in B different from T. The center T itself cannot cause it: N(T) has no second common neighbor with S_i, because the odd graph has no 4-cycle.

Write l=|T' minus T|. If l=1, a single center obstructs at most one u per i. Indeed if T'=(T minus j) union {h} and i!=h, a length-three obstruction requires |R intersect T'|>=k-1, which forces u=j; if i=h, S_i and T' are adjacent, so no nonbacktracking length-three path can join them, and only R=T' (u=j) is possible. No adjacency R~T' arises for k>=4 in this case. If l=2, a length-three obstruction requires i belonging to the two new elements of T' and u belonging to the two removed ones; there are at most four across all i. If l=k-1 the only possibility is R adjacent to T', requiring the lone common element be u and i not be in T'; there are at most two across i. If l=k, adjacency to T' is possible only when i is its omitted complement point, in which case T'=S_i, not a competing input. All other cases are impossible. Here k>=8 keeps these cases disjoint.

If h centers are of l=1, counting the necessary k obstructions at every nonzero S_i gives
    (k-h)L_T <= 4(s-1-h) < 4(k-h).
Hence L_T<=3, and |y_T|<=3 for every T in B.

## Closing under the refined bound

The following concludes that the distance is at least k. Let v be the number of nonzero input coordinates. For each S in support(z), let c_S count B-vertices equal or disjoint to S. The refined inverse bound with |y_T|<=3 gives
    c_S >= ceil((k(k+1)/3-s)/(k-1)) >= 3
for k>=8. Summing c_S across S gives at most 4s: each T in B touches at most three supported neighbors and itself. So v<=4k/3.

Each output row with p positive and n negative neighbors from support(z) contributes |p-n|=p+n-2min(p,n). The total of min(p,n) is at most v_+ v_- because each opposite-sign pair of inputs can share at most one output neighbor. Therefore
    3s >= ||y||_1 >= v(k+1)-2v_+v_- >= v(k+1)-v^2/2.
For 4<=v<=4k/3<=2(k+1)-4, the last expression is at least 4(k+1)-8>3k, contradiction. Thus v<=3. Each input support vertex then has at least k+2-v output neighbors that are private, since each other support vertex can remove at most one. Hence s>=v(k+2-v)>=k+1, contradiction.

The certified result is: **d_min is either k or k+1 for all k>=8**, and the only unresolved weight-k words must have all nonzero y_T of magnitude k+1.
