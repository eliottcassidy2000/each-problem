# S201: joint physical height geometry and dyadic residue control

Status: proved, using the physical unit-source compiler and S200 guarded Fourier theorem. Not the universal twelve-template occupancy lemma.

Archive [S201 central arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session201/central-arithmetic/PROOF.md) uses g(1)=1, g(2h)=g(h), g(2h-1)=g(h)+h-(h mod2) and tau(u)=(g(u),u mod2,u,1). The unit index u>=2 is encoded by the k nonleading bits of n=u-1 in binary, 0=Z, 1=O. For 2^k<=n<2^(k+1), put N=2^k, n=sum b_i 2^i with b_k=1. Define X=(n-N)/N and Y=sum_(i=0)^(k-1)(1-b_i)2^(-i-1).

## Exact digit formula
Iterating the recurrence gives
    g(n+1)=1+sum_(i<k)(1-b_i)(floor(n/2^(i+1))+b_(i+1))
           =1+nY+E,
    E=sum_(i<k)(1-b_i)(b_(i+1)-{n/2^(i+1)}).
Each summand lies in [-1/2,1], since b_i=0 implies the fractional part <1/2. Hence |g(u)/u-Y| <=(k+2)/N. For uniform n in the dyadic block the mean of E is exactly k/8+1/2-2^(-k-2) for k>=1: at the first k-1 sites the mean is 1/8+2^(-i-3), at the top site b_k=1 adds another 1/4. This is the finite carry correction, not a claim the correction is constant. The 131070 direct checks through k16 matched the expression and range.

The pair (X,Y) is a Hammersley digital net: for any nonnegative h1,h2 with h1+h2<=k, the dyadic bins of widths 2^(-h1),2^(-h2) fix disjoint leading and trailing bits. Each rectangular bin contains exactly 2^(k-h1-h2) source words. In particular any prescribed (x,y) in the closed unit square can be approximated in each coordinate to these bin widths (use the last bin for endpoint 1). The physical g/u coordinate has additional carry uncertainty at most (k+2)/N.

## Joint theorem
Let r>=2, L=r-1, m=2^L. Take b>=3 macroblocks and their required interior length ell=b(2L+1)+(b-1)(L+1). Whenever k>=h1+h2+ell, in EVERY dyadic bin for the two digital coordinates there are actual unit sources of EACH prescribed odd residue H=F or G mod 2^r. More precisely its conditional frequency differs relatively from 1/m by at most
    epsilon_b=2^(-b)+2^(1-b)/(1-2^(1-b/2)).
For b=3 this is (5+2sqrt(2))/8<1.

Proof: fixing the high bits and low bits fixes respectively the beginning and end of the chronological physical word. Between these ends place the guarded bilinear blocks of [S200](https://github.com/eliottcassidy2000/each-problem/commit/08bb36231335ad28dc2bc8adbf5fa94a89318d28) and freeze all unused bits arbitrarily. The mixed coefficients of P=(H-H(0))/2 are unchanged by fixing either end, since the full physical polynomial is quadratic and fixed variables alter only linear and constant coefficients. Nearest cross-block free positions are distance L+2, so no cross terms survive mod m. The exact bilinear Fourier bound therefore applies to every choice of those external bits, proving the frequency claim by averaging. This is stronger than using an unspecified modular witness with no ordinary location information.

In particular take h=floor((k-8r+3)/2)>=0. For any (x,y) in [0,1]^2 and any odd residue a, one can realize simultaneously
    |u/N-(1+x)| <= 2^-h+1/N,
    |g(u)/u-y| <= 2^-h+(k+2)/N,
    H=a mod 2^r.
Thus at physical scale N the endpoints of the arithmetic family F=g(u)+u-(u mod2) span the full continuous range [N,4N], G=g(u)+2u spans [2N,6N], up to explicit error O(N*2^-h+k). For every point in either range choose a product (1+x)(1+y) or (1+x)(2+y) respectively; the two displayed bounds imply the stated error. This is an actual graph witness with prescribed congruence, not a continuous relaxation.

Quantitative independence: for any rectangle B in [0,1]^2 in digital coordinates, compare to its inner and outer unions of h-by-h dyadic cells. Their area difference <=4*2^-h. Thus
    |m Pr((X,Y) in B,H=a)-area(B)| <= epsilon_b+4(1+epsilon_b)2^-h
if k>=2h+ell. Replacing Y by g/u changes the bound by softening the horizontal boundary by (k+2)/N, adding at most 4(k+2)/N to the boundary area (times 1+epsilon_b). All joint observables with these coarse rectangular tests converge uniformly when h,b tend to infinity and the bit budget allows it. For fixed r one can choose h,b proportional to k and obtain exponential rectangular discrepancy. For r growing with k, the positivity version already gives the explicit resolution above.

## Checks and scope
undefined direct digit checks; {"count":4260864,"cells":96,"minratio":0.875} literal conditional source-index/residue reads, r=2..4, every pair of two-bit ends and fixed zero guards, both closures. The proof holds for all guard assignments and all orders. Uniform joint coverage says no dyadic rectangle is exhausted by modular constraints at this scale. It does not guarantee the target lies at an exact integer point, nor does it pay S200's subcritical height budget; solving that requires a finer physical mechanism.

## Cross-archive roots
- [March S106 variance overlap](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15): conflicting physical reads must be excluded before multiplying probabilities. Here the disjoint end registers are literal bit coordinates and the guard argument proves independence before averaging.
- [June S1 empty-sector joint moment](https://github.com/eliottcassidy2000/math/commit/5d6eb531e4428e2ce3ce8046194a0ff3feffc592): the archive identified a nonseparable joint moment as the actual LRC obstruction. Similarly neither marginal height nor marginal residue coverage suffices; the rectangular occupancy is joint.
- [July S209 detuned peel](https://github.com/eliottcassidy2000/math/commit/b8c761c34cd2fa6d0cd88560e1a9ff1f4c20201d): separating exceptional named coordinates leaves a controlled residual. Here end bits are arbitrary fixed detunings and the interior is a universal correction reservoir.
- [Germain S190 interface precision](https://github.com/eliottcassidy2000/each-problem/commit/405dcc30adcd0bfa274760eba5b65bca9e73e6f1): precision is priced at each layer; here it consumes an explicit number of middle bits. Unlike the planar valuation staircase, the exact read is scalar and no Smith-rank assumption enters.
