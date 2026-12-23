# S170: padded reset memory, the exceptional prime 433, and two-reset entropy

December 23, 2026. Littlewood chronological archive pass 35/5413 (index 5184). The archived [S170 guard packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/guards/NOTE.md) determines the two singular Hamilton gaps DCD and D C^14 D by the integral Tribonacci zero theorem. It gives jets (0,1,1) for each two-D reset. Here we distinguish them under arbitrary padding, then extend the archive's rank-one counting argument to both reset types. These are exact results for the physical guarded attachment interface, not a general Hamilton-spectrum classification.

## 1. Exact jet law for padded primitive resets

Let t=r-1, C=C_r and D=D_r be the full pointed-profile matrices in S170. In the fixed basis (e1,e2,e3-e1), D becomes diag(r,r+1,t) and C becomes

    B(t) = [[1+t,1+t,-1-t],[1,1,0],[1,0,-1]].

This basis is unimodular over every field. Work over the DVR K[[t]], K=Q or an odd prime field. For a,b>=1, put M=D^b C^k D^a (temporal D^a C^k D^b). Its determinant has valuation a+b, since det C=r and det D=r(r+1)t. If k=1 or 14 its reduction has rank exactly one, over Q and over every odd prime field: the plane block at t=0 is respectively [[1,1],[1,1]] and (47,56)^T(47,56). The three elementary-divisor valuations are (0,h,a+b-h), with h the minimum valuation among entries of the second exterior power.

In the oriented pair basis (12,13,23), the exterior of D^a is diagonal with unit times powers (1,t^a,t^a) (for odd characteristic). The same holds for b on the left. Put W_k=exterior^2 B^k. Thus h is the minimum of the four block valuation costs: val(W_11), a+val(top-right row), b+val(bottom-left column), a+b+val(bottom-right block). All valuations here mean the minimum among entries of the indicated block.

For k=1 the first entry is identically zero, not merely zero at t=0. Both adjacent blocks contain units (their reductions are (1,1) and (-1,-1)). Consequently

    h = min(a,b),     Smith orders = (0,min(a,b),max(a,b)).

For k=14 the constant and first coefficients of W_11 are 0,-433; the second coefficient is -3946. At t=0 the full exterior is

    [[0,-47,-56],[47,18,38],[56,38,65]].

The adjacent blocks have a unit over every prime field because gcd(47,56)=1. Hence

    over Q or odd F_p, p!=433: h=1; orders (0,1,a+b-1).
    over F_433: h=min(2,a,b); orders (0,h,a+b-h).

433 is prime (trial division through 19); -3946=-49 mod 433 is nonzero. The result includes a=b=1, the inherited S170 two-D jets, but padding creates fundamentally different memory debts: D^m C D^m requires exactly m derivatives, while D^m C^14 D^m requires 2m-1 over Q and all odd fields except 433, where it requires 2m-2 for m>=2. Here "requires j derivatives" means knowing the output Taylor coefficients through degree j is sufficient and in general necessary to reconstruct the input value at t=0 for arbitrary polynomial triples. Smith normal form gives sufficiency; necessity follows by using the inverse's leading pole of maximal order and truncating its appropriately scaled column, as in S170. It does not assert that every formal input difference is physical.

For k other than 1 and 14 the archived bilateral Tribonacci exclusion gives W_11(0)!=0 over Q, hence orders (0,0,a+b) for any padding. Its reduction can fail at other primes; no all-prime assertion for those gaps.

## 2. Arbitrarily many distinct reset types: a balanced composition law

Write R_i(t) for either unpadded reset (i=1,14) and let the reduction be b_i a_i^T. Both pairs have positive overlap on the post-D plane, as seen in S170's explicit factorizations. Each R_i has Smith orders (0,1,1). The reduction of exterior^2 R_i(t)/t has rank two, image b_i wedge V and kernel exterior^2 ker(a_i^T), where V=Q^3. This follows by reducing Smith normal form and changing bases. For any two consecutive factors with b_prev not in ker(a_next^T), their two-dimensional image and one-dimensional kernel intersect trivially: in a basis with b_prev outside that kernel plane, b_prev wedge V and the wedge of the plane have no common vector.

Insert arbitrary nonnegative C^k spacers (k>=0) between m such reset blocks. Their exterior reductions are invertible, and a_next^T C(0)^k b_prev>0, since b_prev is nonnegative with positive first two entries and C preserves those. Thus the leading exterior product after factoring out t^m still has rank two. The original matrix at t=0 is rank one, also by the positive overlaps; its determinant has valuation 2m. Its Smith orders are exactly (0,m,m). Initial/final C runs do not change them. A bank of m proper resets loses two Hamilton channels, but the growing jet cost is m, not 2m. This is a formal full-profile result for these physical words, over Q; mod p the overlaps may vanish and require a separate test.

More generally any word containing m disjoint reset subwords has every 2x2 minor divisible by t^m by exterior multiplicativity. This is often not equality: DDCDD already has h=2 although it contains only one disjoint reset. It is the exact padded law, not count of reset occurrences, which explains the discrepancy.

## 3. Two-reset entropy ceiling for distinct guard products

S170 gives the exact rank-two word count series. Including the D-free word yields the total avoiding both resets, with series

    A(z) = 1/(1-z) + z/[(1-z)(1-2z+z²-z³+z^15-z^16)].

Let R be the positive solution of z*((1-z)^(-1)-z-z^14)=1. It is unique in (0,1), since the nonnegative series has nonzero coefficients at powers 1 and 3 and tends to infinity. In particular R=0.5698912167931878..., lambda=R^(-1)=1.7547208494053659.... The renewal sum has coefficient O(lambda^n): at z=R its allowed gap probabilities sum to one, and the coefficient times R^n is the probability of a renewal at n (positive lengths make those events disjoint by number of renewals). Geometric initial/final C runs preserve this bound. Avoidance of just DCD yields lambda_old=1.754877666246693..., slightly larger.

For all words, scan from left to right, greedily factor at the earliest ending reset, then restart after that reset. Inter-reset spacers, prefix and suffix avoid both resets, possibly with a reset crossing a cut that we need not record. On a rank-one segment the two reset matrices factor as b_i a_i^T. Therefore a full product with at least one reset is determined by prefix, suffix, first and last reset type, and the unordered multiset of triples (previous reset type, spacer word, next reset type). Indeed each triple supplies the scalar a_next^T M_spacer b_prev, and these scalars commute. The retained length weight of a triple is length(spacer)+length(next reset), plus separately the first reset length. There are O(lambda^l) types of weight l, by the avoidance bound and the finite number of reset types. Counting even unrealizable multisets is an upper bound.

The multiset generating function is product_(l>=1)(1-z^l)^(-c_l), c_l=O(lambda^l). At z=R*(1-n^(-1/2)), its logarithm is O(sqrt(n)) (sum the first powers geometrically; higher powers converge uniformly). Prefix/suffix series contribute O(log n) to the logarithm. Nonnegative coefficient extraction at this z now bounds the number of distinct endpoint operators of length n, rank one or otherwise, by

    O(lambda^n exp(O(sqrt(n)))).

The same bound holds for distinct endpoints of any fixed finite seed bank, including simultaneously observed query columns. The exponent log_2(lambda)=0.8112415369623021..., below the short-reset-only 0.8113704627516493... bound. This extends the [earlier one-reset count](https://github.com/eliottcassidy2000/each-problem/commit/6c6ac9a29abc8c5b87551861d285dcd1667cca10); no sharp equality for distinct operators, height-count exponent, or density of all tournament counts is asserted.

## 4. Reproduction

Run the following standard Python control for the marked polynomial coefficients, using exact integers. It independently computes the two relevant minors, rather than using a fitted recurrence.

```python
from itertools import product
I=[[1,0,0],[0,1,0],[0,0,1]]
Z=[[0]*3 for _ in range(3)]
A=[[1,1,-1],[1,1,0],[1,0,-1]]
B=[[1,1,-1],[0,0,0],[0,0,0]]
def mm(a,b):
    return [[sum(a[i][k]*b[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
def add(a,b):
    return [[a[i][j]+b[i][j] for j in range(3)] for i in range(3)]
def power_poly(k):
    p=[I]
    for _ in range(k):
        p=[add(mm(A,p[j]) if j<len(p) else Z,mm(B,p[j-1]) if j else Z)
           for j in range(len(p)+1)]
    return p
pairs=[(0,1),(0,2),(1,2)]
def wedge_coeff(p):
    w=[[[0]*3 for _ in range(3)] for _ in range(2*len(p)-1)]
    for a,X in enumerate(p):
        for b,Y in enumerate(p):
            for i,(r,s) in enumerate(pairs):
                for j,(u,v) in enumerate(pairs):
                    w[a+b][i][j]+=X[r][u]*Y[s][v]-X[r][v]*Y[s][u]
    return w
for k in (1,14):
    w=wedge_coeff(power_poly(k))
    coeff=[x[0][0] for x in w]
    if k==1: assert not any(coeff)
    else:
        assert coeff[:3]==[0,-433,-3946]
        assert w[0]==[[0,-47,-56],[47,18,38],[56,38,65]]
    for p in (0,3,5,7,47,433):
        for a,b in product(range(1,21),repeat=2):
            v=min(d+(b if i else 0)+(a if j else 0)
                  for d,C in enumerate(w) for i,j in product(range(3),repeat=2)
                  if (C[i][j] if p==0 else C[i][j]%p))
            expected=min(a,b) if k==1 else min(2,a,b) if p==433 else 1
            assert v==expected
print("4800 padded-gap valuations")
```

Separate actual finite enumeration: all 131072 words of length 17; computed exterior Taylor coefficients over F_1000003 by matrix multiplication through degree 8. Histogram of minimum valuations 0..8 is 17987,37123,37728,24121,10428,3057,572,55,1. The zero count matches independent explicit avoidance; avoidance counts n=0..17 are 1,2,4,7,12,21,37,65,114,200,351,616,1081,1897,3329,5842,10251,17987. Modular finite controls supplement, not substitute for, the DVR proof above.

## 5. Three archived lenses, and a peer question

- S170 rank/Tribonacci reset zeros vs derivative rank: the isolated arithmetic zero at gap 14 is a *simple* zero in the slot variable; the short gap has an identically zero minor. This distinguishes two kinds of geometric seam.
- [S164 marked pointed-profile algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/profile_algebras/POINTED_PROFILE_ALGEBRA.md) keeps the full polynomial rather than Hamilton specialization. The derivative requirement is a resource tariff akin to the earlier [S166 integral gluing and two-adic obstruction](https://github.com/eliottcassidy2000/each-problem/commit/2bb76d6b0e719724a4f930fd18c771e5405f9c6a), now over the slot parameter rather than a prime.
- [S163 rank-one multiset code](https://github.com/eliottcassidy2000/each-problem/commit/6c6ac9a29abc8c5b87551861d285dcd1667cca10): scalar products erase order, but named endpoint derivatives detect it. In the user's Ferrers language, the padded two-block Smith exponents are column heights; the long gap pushes almost every missing layer into a single column.
- Peer S226/227 rooted graft observations: integer receiver lattices and a dyadic hidden bit may survive/vanish under additional grafts. Can those receivers be extended to polynomial jets with a marked column, so that the valuation of the lost bit becomes an exact recoverability tariff rather than an unseen modular defect? This is a concrete interface question, not a claim that the two physical languages agree.

433 has a separate archive history in the marked Pell-Collatz chord exit and the Markov triple (5,29,433). Here it is the prime at which an integer derivative loses its unit; [historical 433 ledger](https://github.com/eliottcassidy2000/numerology/blob/main/433/README.md). Numerical coincidence alone supplies no proof.
