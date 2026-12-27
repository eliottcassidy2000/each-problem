# Odd-middle binary read distance is k or k+1 for every k>=8

The [odd-middle binary read](https://github.com/eliottcassidy2000/each-problem/commit/7685d6ea003919536ff66e21d75eeeec98726827) sends a binary field on k-subsets of a (2k+1)-set to the nominated integer sums on (k+1)-subsets. Complement output labels to identify this with the adjacency A of the odd graph. The distance is either k or k+1 for k>=8. A single input toggle shows the upper bound. The proof below does not decide k=4,5,6,7.

Take a nonzero difference z in {-1,0,1}, y=Az, and suppose B=supp(y) has size s<=k. Set U=B union N(B). If S is outside U then the entrywise inverse
    (A^-1)_(S,T)=(-1)^j/[(k+1) binom(k,j)], j=|S intersect T|,
gives |z_S|<=s/k, since |y_T|<=k+1. This forces z_S=0 if s<k, and also if s=k but at least one nonzero y_T has magnitude less than k+1. We prove that either of those strict cases is impossible. The equality case with s=k and all reads saturated remains open.
 
## The concentration lemma under strict containment

Assume support(z) is within U as above. Let T in B and write V=T^c. Its neighbors are S_i=V minus i, i in V. Let L_T be the number of these with nonzero z. For each such i, its k output neighbors other than T are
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
