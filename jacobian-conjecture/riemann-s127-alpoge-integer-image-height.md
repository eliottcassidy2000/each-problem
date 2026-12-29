# Alpöge's Keller map has a planar leading integer image and an exact odd-modulus fiber law

Transfer 875/5047, mac-mini 2026-07-20 S127, [attribution and novelty audit](https://github.com/eliottcassidy2000/math/commit/bed47efb26f2d0613454c24c04c19b9e62ddbf0e). The source explicitly corrects credit: the polynomial map below is Levent Alpöge's announced counterexample with AI assistance, not a discovery of this repository. [Terence Tao's July 21 digestion](https://terrytao.wordpress.com/2026/07/21/a-digestion-of-the-jacobian-conjecture-counterexample/) explains the marked binary cubic. [Alejandro Radisic's July 22 comment and formalization](https://github.com/alerad/alpoge-lean) already give the exact finite-field fiber counts; our independent derivation below is credit-preserving, NOT a priority claim. The added arithmetic tasks are the precise integer height image estimate and the odd-prime-power/CRT read. No literature-wide novelty claim for these consequences either.

## 1. Integer points: a full plane and a sparse exceptional bank

Write x,y,z for the source, u=1+xy and (a,b,c)=F(x,y,z):

    a=u³z+y²u(4+3xy),
    b=y+3xu²z+3xy²(4+3xy),
    c=2x−3x²y−x³z.

The determinant is identically −2. First, the plane c=0 has every integer pair (a,b) in the image, because x=0,y=b,z=a−4b² suffices. We distinguish the original integer image F(Z³) from rational or local preimages.

**Theorem.** For integer H>=2,

    # (F(Z³) ∩ [−H,H]³) = (2H+1)² + O(H log H).

In particular even though the geometric map is generically degree three, its integer image in a target box is asymptotically entirely one plane; its density is asymptotic to 1/(2H+1).

Proof. Partition the off-plane points according to whether a=0.

If a≠0 and c≠0, then x and u are nonzero integers, x|c and u|a, so 1<=|x|,|u|<=H. Also y=(u−1)/x is an integer. There are at most O(H log H) such pairs (x,u), by summing O(1+H/|x|) for each signed nonzero x. Fixing a pair fixes y; all three output coordinates are affine linear in z, and the absolute slopes of a,c are |u|³,|x|³. Thus the number of admissible integer z is at most

    1+2H/max(|x|,|u|)³.

Even ignoring the congruence on u, the sum of max(|x|,|u|)^(-3) over nonzero integer pairs converges, since the square shell of radius R has O(R) sites. The contribution of the constant 1 is O(H log H), and that of the slope term is O(H). Counting distinct images cannot increase the number of sources. This gives the desired off-plane bound.

If a=0 and c≠0, u=0 implies xy=−1, hence x=±1,y=∓1, b=−2y and c=5x−x³z can be any integer. For u≠0, a=0 implies u² z=−y²(1+3u). Since gcd(y,u)=gcd(1+3u,u)=1, this forces |u|=1. At u=−1, xy=−2, z=2y², direct substitution gives c=0, so not counted. At u=1, xy=0; c≠0 forces x≠0,y=0, hence z=0, b=0,c=2x. Consequently the exact off-plane a=0 image consists ONLY of b=±2 with arbitrary nonzero c, and b=0 with nonzero even c. In the box their number is 4H+2 floor(H/2). This also gives an elementary lower bound of order H on the off-plane term. QED.

There is a finite *divisor-pair* integer inverse compiler, not just rational cubic solving: when ac≠0 list signed divisors x of c and u of a with x|(u−1). Then y=(u−1)/x and z=(2x−3x²y−c)/x³; check integrality and the first two coordinates. At most 4 tau(|a|)tau(|c|) pairs are read. The a=0,c≠0 exceptional addresses and the c=0 plane are as above (the statement on c=0 concerns image membership, not enumeration of all preimages). No general rational or Diophantine undecidability claim.

## 2. Credit-preserving cubic derivation over any odd field

For source values with u≠0 put v=x/u. Elementary elimination uses u b=u y+3xa and c u³=xu(u+1)−x³a. Thus with D=1−bv+3av²,

    P(v)=2av³−bv²+2v−c=0,  P'(v)=2D,
    u=1/D, x=v/D, y=b−3av,
    z=aD³−y²D(D+3).

Conversely every finite simple root of P supplies that unique source (substitute directly; xy=u−1). At u=0 the source exists iff a=0,b≠0, and then x=2/b,y=−b/2,z=(5x−c)/x³ uniquely. This is exactly a simple root at infinity of the homogeneous binary cubic

    2a V³−b V²W+2VW²−cW³.

Infinity is a double root if a=b=0, excluded as it has no such source. These two coordinate charts prove a bijection between F-fibers and simple rational roots on P¹ over any field of odd characteristic, including 3. This is an alternative explicit coordinate verification of the known marked-root description.

## 3. Exact finite-field counts (Radisic) and independent proof

Over F_q, q odd, let N_j count targets with j rational affine preimages; by the previous section j=0,1,3 only. The number N_3 is the number of unordered distinct triples in P¹(F_q) for which the polynomial with those roots has nonzero VW² coefficient (then scale it uniquely to 2).

For three finite roots x,y,z this coefficient up to scale is xy+xz+yz. For distinct first roots x,y with x+y≠0 (there are (q−1)² ordered pairs), its vanishing forces z=−xy/(x+y). The pairs with x+y=0 cannot give zero coefficient when x≠y. If z=x, then x(x+2y)=0. In characteristic not 3 this excludes 2(q−1) pairs, from x=0 or x=−2y; likewise z=y excludes another 2(q−1), and these cases are disjoint. In characteristic 3, the second locus is x=y and was already excluded, so only q−1 pairs per side. Thus forbidden unordered triples of finite roots number (q−1)(q−5)/6 or (q−1)(q−3)/6 respectively. If infinity occurs, the two finite roots must not sum to zero; the forbidden pairs number (q−1)/2. Subtracting these counts from binom(q+1,3) yields the previously published formula

    N_3 = (q−1)(q²+2)/6,  char !=3,
    N_3 = q²(q−1)/6,      char =3,
    N_0=2N_3, N_1=q³−3N_3.

The last two follow immediately from the total source and target counts q³. This is a reproduction of Radisic's theorem, not new Chebotarev or monodromy work.

For completeness the repeated-root target count is exactly q², including infinity. A triple finite root r has VW² coefficient proportional to 3r²; hence there are q−1 triple-root targets if char!=3 and none if char=3. Distinct double and simple roots give (q+1)q ordered pointed pairs; their coefficient vanishes for 2q−1 pairs (q in char3): double finite x and simple finite y excludes x=0 or x+2y=0, with the latter absent in char3; a simple infinity excludes x=0; a double infinity excludes none. Adding the triple-root bank gives q² in both cases.

## 4. Exact odd prime-power and CRT transfer

For p odd, det JF=−2 is a unit. Given a source mod p^h and a desired target lift from mod p^h to mod p^(h+1), add p^h t to the source. The new image digit solves the unique linear system JF t = required difference mod p; higher Taylor terms vanish. For each lift of a target, every source in its original mod-p fiber lifts uniquely to that target. Hence the counts mod p^h are exactly p^(3(h−1)) times the mod-p counts; no new branching occurs at any height.

For an odd integer modulus M=product p_i^h_i, CRT means fiber sizes multiply. Set L=product p_i^(3(h_i−1)), and use the above N_1(p),N_3(p). The number of targets with 3^j preimages equals

    L [t^j] product_i (N_1(p_i)+N_3(p_i)t).

All remaining M³ minus the sum of these coefficients have no preimage. In particular the nonempty image fraction is product_i(1−2N_3(p_i)/p_i³), tending to zero exponentially in the number of distinct growing odd primes, while increasing any given odd prime's depth changes nothing in the fraction. This local result is not used to prove the integer height bound (which is much sharper); it illustrates two fundamentally different height scales. The 2-adic fiber model is not covered by this unramified Taylor argument.

## 5. Replay

Pure Python exact finite-field counts were checked for primes 3,5,7,11,13,17,19,23,29,31,37; this includes the omitted-root exceptional chart. For the integer off-plane nonzero-a,c component the exhaustive divisor-bounded x,u and z interval check yielded counts 34,108,240,514,1082,2246 at H=10,25,50,100,200,400 respectively. Replay (no unbounded source enumeration):

```python
from itertools import product
from collections import Counter
def F(x,y,z):
    u=1+x*y
    return (u**3*z+y*y*u*(4+3*x*y),y+3*x*u*u*z+3*x*y*y*(4+3*x*y),2*x-3*x*x*y-x**3*z)
for p in (3,5,7,11,13,17,19,23,29,31,37):
    C=Counter(tuple(v%p for v in F(*X)) for X in product(range(p),repeat=3))
    H=Counter(C.values());H[0]=p**3-len(C)
    N3=(p-1)*(p*p+(0 if p==3 else 2))//6
    assert H=={0:2*N3,1:p**3-3*N3,3:N3}
def interval(a,b,H):
    if a<0:a,b=-a,-b
    return -((H+b)//a),(H-b)//a
def image_nonzero(H):
    S=set()
    for x in range(-H,H+1):
        if not x:continue
        for u in range(-H,H+1):
            if not u or (u-1)%x:continue
            y=(u-1)//x
            A,B,C=F(x,y,0)
            lo,hi=interval(u**3,A,H);p,q=interval(-x**3,C,H)
            for z in range(max(lo,p),min(hi,q)+1):
                a,b,c=F(x,y,z)
                if a and c and max(abs(a),abs(b),abs(c))<=H:S.add((a,b,c))
    return S
assert [len(image_nonzero(H)) for H in (10,25,50,100,200,400)]==[34,108,240,514,1082,2246]
```

## 6. Archive connections and peer

- [S128c97 mod-p Chebotarev experiments](https://github.com/eliottcassidy2000/math/commit/995362047bdc55e1ec9ebc5d2cef162de45d340f) originally asked for exact prime powers; the literature already closed the field counts, and Taylor lifting plus CRT closes the odd residue-ring version.
- [THM-1305 equivariant divisibility anatomy](https://github.com/eliottcassidy2000/math/commit/5ad7e6bd371ca46882e3620ca1f14190ef717203) retained u and x as marked coordinates. The integer image estimate needs precisely their simultaneous divisibility, not the generic degree.
- [Witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) shows how a physical height bounds a named divisor and converts a potentially unbounded search to a finite chart.
- The [peer's named prime-clock precision law](https://github.com/eliottcassidy2000/each-problem/commit/1206fc48aecb5ca38ee2bea9327da2599121026b) makes a complementary point: finite residue/angle charts can decode with the right support promise but no uniform unbounded physical precision. Here the prime-power fiber sizes stabilize completely, while integer liftability still has a much thinner plane-plus-exceptions shape.

Next: Is the off-plane error actually Theta(H), with a linear leading constant from the sparse divisor lines, or are there enough large marked (x,u) to introduce a logarithmic term? Can the 2-adic defect be classified exactly? These are arithmetic refinements of Alpöge's example, not new Jacobian/Dixmier counterexamples, and do not decide the 2-dimensional conjecture.
