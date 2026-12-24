# S223: height-weighted local factors at every fixed 3-adic precision

**Proved:** the remaining height-window local-factor question of archived [S223](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/threeadic/ALL_K.md), at each fixed 3^k. Combines the audited finite communicating classes with the earlier [height-weighted prime factor theorem](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed) and explicitly handles periodic classes. No uniformity in growing k or pointwise cutoff claim.

Let lambda = c_*/c, with c=integral_[0,1]^2 (1+vx)^(-1) dv dx=pi²/12 and c_*=integral_[1/2,1]^2 (1+vx)^(-1) dv dx. Put alpha=1-lambda=0.8035922284... . Under height≤X (or the dyadic window (X/2,X]) using the canonical M2 word multiplicity convention, the limiting probability of nonzero residue r modulo 3^k with valuation v is f_alpha(v)/3^k; zero has probability C_alpha(k)/3^k, where

    S_alpha = (25+16alpha+4alpha²)/27,
    f_alpha(0) = (28-6alpha)/27,
    f_alpha(v) = S_alpha - 3^(-v)(8alpha² v+7alpha²+16alpha)/27, v≥1,
    C_alpha(k) = S_alpha - 3^(-k)(6alpha²(k+1)+12alpha)/27.

Thus height weighting increases saturation ratio from 157/94=1.6702... to S_alpha/f_alpha(0)=1.744746668... . The finite precision zero factors at k=1,2,3,4 are about 1.2830780274, 1.4102792700, 1.4633094861, 1.4845294921. The sharp fixed-length constant is recovered by alpha=3/4. These are multiplicity-weighted residue frequencies, not support frequencies for distinct integers.

## 1. Conditional Cesaro cascade with periodic phases retained

Use the archived O/Z/J state and the class C(d,g,c) at modulus Q=3^k, where g=gcd(d,U,Q), D=c mod g, E in {0,d}. Its remainder coordinates (D,U) are uniform subject to the class constraints in the stationary measure. On each class, any fixed O or Z pushes that law to uniform (D,U) with E set by the literal final letter: for either entering E the action on (D,U) is an affine bijection of the allowed set. If d=0 the two E readings coincide; no multiplicity is assumed.

For the three blocks P1 J P2 J P3 of a long source word, fix first and last R bits of each P_i. After the first J, the first letter of P2 selects the actual D-coset modulo g: it is -1 precisely when the previous letter is Z and this first letter is O (s1 o2=1); otherwise it is 0. This follows by substituting J then O or Z and reducing modulo gcd(old D,old U,Q). After the second J the corresponding coset is -d precisely when s2 o3=1, otherwise 0. The first-block d=1 class is aperiodic. For the middle and last block one cannot assert pointwise mixing: instead, use the following literal averaging.

For a total n ordinary letters, (l1,l2,l3) are uniformly distributed over the binomial(n+2,2) compositions. Restrict to lengths ≥2R+K; the excluded proportion is O((R+K)/n). A single common period Q0 of all finite Markov communicating classes exists. Each (l2 mod Q0,l3 mod Q0) pair has asymptotic frequency 1/Q0², uniformly over pairs, by elementary lattice counting in the length simplex. For fixed endpoint bits and fixed length residues, the middle portions of P2,P3 converge to their periodic limiting kernels (all initial states uniformly, because the state space is finite); the first block converges to its stationary kernel independent of length residue. The fixed endpoint strings do not bias the interior random tapes. As K→∞ the errors vanish. Averaging the product of kernels over the two independent asymptotic residue phases is exactly the product of their Cesaro projections, even if the class entered by P3 depends on the P2 phase. This justifies the archived projected laws with deterministic endpoint selectors, not independent random selectors assumed after conditioning.

For each fixed R the real height is approximated uniformly by its endpoint digits; [prior height theorem](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed) proves the limiting normalized height a_real b where a_real uniform [1,2], b=(1+v1 x2)(1+v2 x3)(1+v3) and the remaining tapes independent uniform [0,1]. Let R grow after n→∞; the limiting height CDF is continuous uniformly in normalized cutoff because of the independent a_real factor. This proves the joint law required at fixed Q. Summing the dyadic levels uses the same exact integral identity as the prior theorem: the height-weighted coefficient of a residue is proportional to E[f_r/b]. In particular the two independent pairs of endpoint tapes (v1,x2),(v2,x3) are separately tilted by (1+vx)^(-1). The first and second exceptional selector events are independent in this tilted law and each has probability lambda, not 1/4. Shorter J layers are lower order. Subtraction gives the same factor on dyadic windows.

Consequently the first-J projected joint law relative to independent Haar d,U,D on Z_3 has density

    w=g(alpha 1[g|D]+(1-alpha)1[g|D+1]),
    g=3^min(v3(d),v3(U)).

The second-J output is uniform modulo h=gcd(D,U,Q) in coset 0 with probability alpha and -d with probability 1-alpha; conditioned on h and d the endpoint event is independent of the prior class state. This last assertion follows from the independent tilted pair and the first part's conditional kernel, not from a general real-residue independence assumption. These formulas now compute the entire height-weighted cascade.

## 2. Exact summation

Let a=v3(d), j=min(v3(D),v3(U)). For j≥1 define p_j=(8/9)9^(-j), w_0=1 and w_a=alpha 3^a for a≥1. As in S223, the integral of the first density over U,D conditional on a and j is

    T_j(a)=p_j w_a (a≤j),
    T_j(a)=(2/3)9^(-j)w_j (a>j).

The verification is literal: if a≤j then both D,U are divisible by 3^j and the -1 branch is impossible unless g=1; if a>j the allowed positive branch requires v3(U)=j. The mass m_j and the mass Z_j with d divisible by 3^j are therefore

    m_j=9^(-j)[16/27+(16alpha/27)j+2alpha/9],
    Z_j=(22alpha/27)9^(-j),
    m_0=25/27-alpha/9.

For target valuation v, each j≤v contributes 3^j[alpha m_j+(1-alpha)Z_j] to its density; this is (16alpha² j+38alpha−16alpha²)/(27·3^j). Each j>v contributes (1-alpha) T_j(v), because d must lie in the particular coset -r modulo 3^j and has valuation v. The sums converge absolutely: conditional on b=v3(U), E[gh|b]=(1+2b/3)^2, integrable against geometric b. This justifies replacing truncated Haar cylinders by their limits exactly as in the archived proof.

For v=0 the tail contributes (1-alpha)/9. For v≥1 the tail contributes alpha(1-alpha)/(9·3^v). Summation of the finite geometric derivative and the tail yields f_alpha stated above. Finally Haar conditional valuation ≥k is k+G with Pr(G=j)=(2/3)3^-j. Here E[3^-G]=3/4 and E[G3^-G]=3/32; integration of f_alpha(k+G) yields C_alpha(k).

Notice the saturation law is genuinely an all-precision extension of the earlier prime factor and the corrected finite-state phase handling, not merely multiplication of prime factors.

## 3. Finite exact controls

Independently evaluated the finite-Q cascade for alpha=3/4,4/5,7/9, Q=3,9,27,81. All 360 residue factors agree exactly. For rational alpha=A/L the summed numerator for each output residue is

    sum_(d,U,D) g[A 1(g|D)+(L-A)1(g|D+1)]
                 h[A 1(h|r)+(L-A)1(h|r+d)],

with g=gcd(d,U,Q), h=gcd(D,U,Q). Divide by L²Q³ to obtain density relative to uniform residue. Replay (integer arithmetic):
```python
from math import gcd
from fractions import Fraction as F
for A,L in [(3,4),(4,5),(7,9)]:
  a=F(A,L); B=L-A; s=(25+16*a+4*a*a)/27
  for k in range(1,5):
    Q=3**k; counts=[0]*Q
    for d in range(Q):
      for U in range(Q):
        g=gcd(d,U,Q)
        for D in range(Q):
          w=g*(A*(D%g==0)+B*((D+1)%g==0))
          if not w:continue
          h=gcd(D,U,Q)
          for r in range(0,Q,h):counts[r]+=w*h*A
          for r in range((-d)%h,Q,h):counts[r]+=w*h*B
    for r in range(Q):
      if r==0:expect=s-F(1,3**k)*(6*a*a*(k+1)+12*a)/27
      else:
        v=0;t=r
        while t%3==0:v+=1;t//=3
        expect=(28-6*a)/27 if v==0 else s-F(1,3**v)*(8*a*a*v+7*a*a+16*a)/27
      assert F(counts[r],L*L*Q**3)==expect
```

The limit is for fixed precision; no explicit rate uniform in k was proved. Positive local factors at all fixed precisions do not certify an all-odd cutoff.

## Historical cross-links

- [S111 PoS pair classes](https://github.com/eliottcassidy2000/math/commit/0c7dabfc05b4afa3e44471bb3128f967187a6ac3): distinguish a named pair of endpoint bits before aggregating a class; our two selections choose genuinely different cosets.
- [S1 Eisenstein/cusp gap geometry](https://github.com/eliottcassidy2000/math/commit/75978475a1e27feecbbbfe5c69320ada92c3a08d): soft concentration cannot replace exact arithmetic residue classification, as shown here by the shape of the valuation factor.
- [S137 modular context signatures and width holes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S137.md): full local measures do not imply actual integer occupancy; keep the real-height and modular charts jointly.
- [Hardy's safe dyadic phase cost](https://github.com/eliottcassidy2000/each-problem/commit/1c3bc702e1eb512844b1638d68abdb80aa1f4ef2): the uniform-in-precision physical cost remains separate from our fixed-precision asymptotic.
