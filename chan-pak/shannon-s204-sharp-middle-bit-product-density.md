# S204: exact middle-bit threshold and product-density law for the physical multiport family

Status: proved from [S204 physical four-register compiler](https://github.com/eliottcassidy2000/math/commit/9e2699ee112e88966d540bdece7f68e2f0265f50) and [audited prefix formula](https://github.com/eliottcassidy2000/math/commit/de909f7fc3a14c2e687bbafe259d6ed5d2bc317a). This is a fixed-candidate sharp analysis, not arbitrary finite-control or Chan–Pak occupancy.

The source uses D=3B+2 (s=1), K_j=15*2^j-V(prefix), T=7b1+sum_{j>=2} b_j(K_(j-2)-b_(j-1)), D=36K_n+23+6T, B=12K_n+7+2T. Here D is the four-core readout, not the physical Z defect of S203.

## Exact extremizers
Write k=floor(n/2), l=ceil(n/2). The unique minimizing word is 1^k 0^l, the unique maximizing word 0^k 1^l. For every bit position j, changing just that bit from 0 to 1 strictly decreases D iff j<=k (independently of all other bits), increases D otherwise. Hence the entire Boolean-cube orientation is transitive after reversing its first k coordinate axes.

Proof. Divide the nonconstant D terms by 6, giving C=6K_n+T. For j>=2 the bit marginal is
    Delta_j C = -6*2^(n-j)+K_(j-2)-b_(j-1)-b_(j+1)
                  -sum_(t>=j+2) b_t*2^(t-j-2),
with b_(n+1)=0. If j<=k then 2^(2j-n-2)<=1/4, so Delta<=-6*2^(n-j)+15*2^(j-2)<0. For j>=k+1 and j<n, the last sum is at most 2^(n-j-1)-1. With K_(j-2)>=14*2^(j-2)+1 this gives Delta>=14*2^(j-2)-(13/2)*2^(n-j)>0 because 2^(2j-n-2)>=1/2. For j=n>=2, the same conclusion follows from K_(n-2)-b_(n-1)-6>=14*2^(n-2)-6>0. For j=1 the marginal is -6*2^(n-1)+7 minus nonnegative later interactions, negative at n>=2 and positive at n=1. All signs are strict. This establishes both unique extremizers by coordinate descent without enumerating words.

Substitution into the exact prefix formula gives:
    D_min(n)=504*2^n+36*2^l+42*2^k-19,  n>=1;
    D_max(n)=585*2^n-39*2^l-45*2^k+65,  n>=2,
    D_max(1)=1109.
For the minimum K_n=14*2^n+2^l and T=7*2^k-7. For the maximum K_n=15*2^n-2^l+1 and T=15*2^(n-1)-15*2^(k-1)-2^(l-1)+1 when k>=1. The empty word is D=563. Thus the archive's previously nonsharp missing interlength band now has exact endpoints D_max(n) and D_min(n+1), and both attained. This does not assert internal coverage.

## Full ordinary-scale limiting distribution
Let N=2^n, X=V(w)/N, Y=sum b_j 2^(j-n-1) (reverse digit fraction). For each j>=2,
    0<=K_(j-2)-(15-X)2^(j-2)<1.
Consequently T=(15-X)N Y/2+epsilon with |epsilon|<=n, including the first-bit term because |7-(15-X)/2|<=1/2. Therefore
    |B/N-(15-X)(12+Y)| <= (2n+7)/N.
Uniform words give a Hammersley digital net on the unit square: each dyadic rectangle specifying disjoint leading/trailing blocks and total n fixed bits contains exactly one word. Couple uniform continuous (X',Y') to the unique digital point in its rectangle of side lengths 2^-k,2^-l. Then coordinate differences are bounded by those widths and the product function changes by at most 13*2^-k+15*2^-l. This gives an explicit almost-sure coupling error delta_n=13*2^-k+15*2^-l+(2n+7)/N between the physical B/N and the product of independent uniform A in [14,15], C in [12,13].

The limiting density is
    f(z)=log(z/168)     168<=z<=180;
         log(15/14)     180<=z<=182;
         log(195/z)     182<=z<=195;
         0              otherwise.
Indeed f(z)=integral da/a over [14,15] intersect [z/13,z/12]. The CDF discrepancy is <=delta_n*log(15/14), uniformly (a shifted interval has probability at most its width times the maximum density). The rectangular product law includes two distinct transition points 180 and 182, rather than approximating all physical outputs by a single uniform band. It measures word-weighted frequencies, not distinct scalar counts.

## Modular repair without false exact coverage
The polynomial P=(B-B(0^n))/2 is integral quadratic. Expanding T gives mixed coefficient -1 at distance one, -2^(j-i-2) at distance >=2. Its other terms, including linear K_n, do not matter for the [S200 guard theorem](https://github.com/eliottcassidy2000/each-problem/commit/08bb36231335ad28dc2bc8adbf5fa94a89318d28). Thus every odd residue mod 2^r occurs even with arbitrary h leading and h trailing bits prescribed whenever n>=2h+8r-3. More macroblocks give the same relative pointwise error. Combined with the digital net, this proves actual modular coverage in each coarse two-coordinate cell and ordinary target approximation throughout the limiting physical band, while the exact gaps between adjacent lengths persist. This is the jointly retained height/residue analogue of [S201](https://github.com/eliottcassidy2000/each-problem/commit/7e5a9b33e9fd9983141b4e7bb6a459599f8e1675); it explains why a modular compiler alone cannot cross the macroscopic empty intervals.

## Checks and roots
{"count":262142,"marg":2097153,"maxerr":12.111114501953125,"table":[[1,1103,1109],[2,2153,2237],[3,4241,4499],[4,8357,9089],[5,16565,18293],[6,32861,36833],[7,65405,73961],[8,130253,148481]]} exact prefix controls through n17, every one-bit marginal and minimizing/maximizing word, including finite carry bounds.
- [March S50 matrix sequence diagonal](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80): inverse Euler transforms separate connected bipartite matrices from raw counts. Here the word-level density is similarly distinguished from scalar support.
- [June S88 origin-neighborhood width](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49934): exact center survival fails; positive neighborhoods become the useful target. Our product band has quantified neighborhood occupancy but integer holes survive.
- [July S141 coefficient ladder](https://github.com/eliottcassidy2000/math/commit/80984c0c742a78b3ea272f08a9a7ac58153e3bad): induction reads only named multiples; here the exact sign boundary is a middle-bit arithmetic cut, not a scalar monotonicity assumption.
- [Peer Heraclitus positive-rail extrema](https://github.com/eliottcassidy2000/each-problem/commit/1ea38f6dd0101c8b37ddb5636d2af88db42a85b5): exact first collision by extremizing weight-lane words motivates deriving extrema before asserting overlap. Here the sign threshold and reverse-bit product density together give a complete band-level answer.
