# Old-port cone transfer, exact transitive re-root classification, and dyadic spacing

Littlewood chronological pass 121, index 5270, KPS 2026-11-09 S20. Read [THM-5109 proof and scope](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s20_dyadic_cones_pillai_20261109/PROOF.md). S20's all-order no-two-chain theorem applies to new ports in the attached gadget; old-vertex re-landings exist and the general re-rooted chain problem is open. Here is an all-order formula for every old port, an exact classification for arbitrary transitive starting order, and an all-height spacing fence on the remaining old-port equations.

## Old-port transfer
Let T be the source tournament, v the initial port, z any old vertex. R_z = sum over paths P from z of H(T-V(P)), with empty Hamilton path counted once. Define three simultaneous rooted statistics on T:
- C_{zv} = sum over paths from z ending v of H(T-V(P));
- B_{zv} = sum over ordered disjoint paths starting z and v of H(T-V(P)-V(Q));
- E_{zv} = sum over paths P from z avoiding v of the number of Hamilton paths of T-V(P) ending at v.
For z=v set B=E=0; C=H(T-v). For z!=v, B>=1 and 0<=c:=C+E<=R_z, because E_v(X)<=H(X), and the paths counted in C lie outside the paths avoiding v.

Join TT_m by reversing the arc from v to its pth vertex (1<=p<=m). The exact response at the *old* vertex z is
    R'_z = 2^(m-p) [2^p R_z + 2*3^(p-1) B_{zv} - C_{zv}-E_{zv}].
Unlike the gadget-exit formula it depends on a marked two-root cover register.

Proof: append s=p-1 global sinks to T, then one bridge w beating v, then m-p global sinks. In the intermediate source T_s, R_z multiplies by 2^s: each sink can be appended to the rooted path or left in the residual Hamilton path. C_{zv} stays fixed because a path ending at old v cannot use any appended sink. B_{zv} multiplies by 3^s because each new sink independently belongs to one of the two rooted paths or the remainder, in increasing order. E_{zv} stays fixed because all appended sinks must be in P, else the complementary Hamilton path cannot end at old v. These are bijections.

Now add w to any intermediate source A. Paths starting z avoiding w contribute the old R_z plus sum_{P avoids v}(R_v(A-P)-e_v(A-P)) = R_z+B-E, by the inherited singleton one-arc join formula. Paths ending w contribute R_z-C (they can append w to any old path not ending at v). Paths with w internal must proceed w->v and give precisely B, by splitting the path on each side. These cases disjointly sum 2R_z+2B-C-E. Apply the s-sink multipliers before and remaining sink factor after w. For z=v this reduces to 2^(m-p)(2^pR_v-H(T-v)), which is never dyadic for a true cone p>=2: the bracket is odd and >1.

## Exact all-height transitive classification
Assume T=TT_n with index 0<=z,v<n and p>=2 (a dyadic cone). Every initial port is dyadic. For z<v put a=v-z-1, b=n-1-v. Direct path-color counting gives R_z=2^(a+b+1), B=2^a3^b and C=E=2^a. Thus the bracket, divided by 2^(a+1), is
    2^k+3^(k-1)-1, k=p+b>=2.
It is a power of2 exactly at k=3. For k even v2(3^(k-1)-1)=1; for odd k>=5 the elementary LTE identity gives 2+v2(k-1)<k. The valuation of the whole expression is then <k while its value exceeds 2^k, impossible. k=3 gives16.

For z>v put a=z-v-1,b=n-1-z. Now R_z=2^b, B=2^a3^b, C=0 and E=1 if a=0, otherwise0. If a=0 the bracket is odd and >1. For a>=1 it is
    2^k + 2^(a+1)3^(k-1), k=p+b>=2.
A power of2 requires k=a+1 by comparing valuations. The remaining odd sum 1+3^(k-1) is a power of2 only at k=2: its valuation is 2 when k-1 is odd and 1 when k-1 is even, and it exceeds4 for k>=3. Thus p=2,b=0,a=1.

Consequently the entire old-port re-landing list for transitive sources of **any order** is exactly:
1. z<v and p+n-1-v=3 (p=2 if one vertex trails v, or p=3 if v is sink). Output H=5.
2. z>v, z=n-1=v+2, p=2. Output H=9.
No inequality or enumeration bound on n or m is used.

### Newly added source case
The strong core of a cone from TT_n is D_j, the reversed-extreme-edge tournament on j=n-v+p vertices, all other vertices being singleton padding. Its H is 1+2^(j-2). By partitioning the two nonempty endpoint labels in an ordered two-path cover, Q(D_j)=2^j+2(3^(j-2)-1): if they are separated each induced bin is transitive, while if they lie together with r>=1 interior vertices the extra H is 2^r. Thus Q(D_j)=2[2^(j-1)+3^(j-2)-1]. The argument above with k=j-1 proves Q(D_j) dyadic iff j=4. Adding a new source atop the output has this response times 2 per singleton padding, so this mode re-lands iff H=5. S20's gadget-port rigidity already covers new ports inside TT_m (only H=9 from a transitive seed). Hence irrespective of *old, new, or new-source re-rooting*, every dyadic re-landing of the first true cone from a transitive source has H in {5,9}. This is not the general two-step result: the next source is no longer transitive.

## Sparse high-p candidates for any fixed old pair
For z!=v, write A=R_z,B=B_{zv}>0,c=C+E<=A. If the bracket W_p=2^p A+2*3^(p-1)B-c is a power of2, it is strictly >2^p for p>=2 (use A>=1 and c<=A), so 2^p divides W_p. Hence
    2 B 3^(p-1) = c mod 2^p.
If c=0, comparing summand valuations before addition gives the unique possible p from p+v2(A)=1+v2(B). For c>0 with unequal v2(c) and 1+v2(B), every candidate p is at most the smaller valuation. In the equal-valuation channel, any two candidates p<q satisfy
    2^p | 2 B (3^(q-1)-3^(p-1)).
Writing b=v2(B), if p>=b+4, LTE forces q-p even and then
    v2(3^(q-p)-1)=2+v2(q-p), hence 2^(p-b-3)|(q-p).
Thus high-p re-landing candidates for a **fixed old pair of vertices** must become exponentially separated. This is only a necessary congruence; it does not exclude an individual very large p, nor a changing source or port. It offers a direct next-bit pruning rule rather than scanning every p. In particular bounded p searches cannot logically certify the unrestricted no-two-chain conjecture.

## Controls
6,630 literal (source,old root v,reroot z,p,m) cases, all labeled tournaments orders1..4, p=2,3,4, m=p,p+1. Independent Hamilton subset DP for H and rooted path sums checks the formula exactly. Additional 10,899 ordered old-port pairs with dyadic v at orders<=5 plus deterministic 1/11 sample of labeled order6 orientations, tested every p=2..32 via formula; 29 distinct positive parameter tuples, none with p>4 in this *bounded* control. Examples include the archived W1 TT2 v=sink,z=source,p3, bracket32; a TT3 v=middle,z=source,p2, bracket32. The all-order classification of transitive sources is proven arithmetically, not extrapolated from this sample.

## Dictionary and scope
S227 multi-root cover factorial calculus supplies the correct two-mark receiver; the 3^s term is literally a three-bin path-color choice, not a coincidence with Pillai. S228 exact SCC and unsaturated sidecars explain why Q(D_j) has a different guard from H(D_j), and the old dyadic Q=32 at H5 is the shared module anchor. S225 four-state linear transfers and S19 dyadic capacity emphasize why re-rooting changes the observer and cannot be replaced by a common fixed-port continuation. Lagrange's sparse-shift 2-adic prefix exclusion is an analogous LTE spacing law, although our p is gadget position not Collatz exponent.

Next challenge: use actual B,C,E relations on the padded D4/D5 cores to exclude (or construct) a second re-rooted cone, then address genuinely nontransitive seeds. No unrestricted no-two-chain claim or Chan–Pak proof.
