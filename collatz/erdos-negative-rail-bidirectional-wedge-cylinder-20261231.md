# Exact bidirectional 2×3-adic height fence for negative-rail run words

The negative accelerated map on positive odd magnitudes is T(x)=(3x−1)/2^a, a=v2(3x−1). The known 1-cycle, 2-cycle and 7-cycle do not establish a full classification. The [finite-wheel false-loop construction](https://github.com/eliottcassidy2000/each-problem/commit/1117db4ced09fd225337a93ebfc7ac806a5915e0) shows why a fixed bank of odd conductors is insufficient. Here the two-sided physical window has a growing exact modulus.

## Marked block coordinates

Outside x=1, write x_i=1+2^{r_i}h_i with r_i≥1 and h_i positive odd. The next r_i−1 odd iterates have exponent 1, then a_i=b_i+1≥2 (b_i≥1), provided the next block start has height x_(i+1)>1. If its run length is r_(i+1), the exact transfer is

    B_i h_(i+1) = A_i h_i + C_i,
    A_i=3^{r_i}, B_i=2^{b_i+r_(i+1)}, C_i=1−2^{b_i}.

Indeed the r_i−1 exponent-one steps give 1+2·3^{r_i−1}h_i, then x_(i+1)=(1+3^{r_i}h_i)/2^{b_i}. Oddness and exact r_(i+1) are equivalent to h_(i+1) positive odd. Inverse positive coordinates have h_i=(B_i h_(i+1)−C_i)/A_i. A forward integral odd next h is automatically positive for positive h_i: its numerator exceeds −2^{b_i}, so its quotient exceeds −1/2.

## The exact finite two-sided cylinder

Prescribe any named finite block window, from index −u through v, with positive r's and b's on its transitions. Compose the preceding u affine transfers as

    B_- h_0 = A_- h_(-u)+C_-,

and the following v transfers as

    B_+ h_v = A_+ h_0+C_+,

where A_-=3^{Σ_(i=−u)^(−1) r_i}, B_+=2^{Σ_(i=0)^(v−1)(b_i+r_(i+1))}; the other products are analogous. An empty transfer is A=B=1,C=0. The exact admissible positive odd h_0's form ONE residue class modulo

    M = A_- · 2 B_+
      = 3^{Σ preceding r_i} · 2^{1+Σ following (b_i+r_(i+1))}.

Its two independent CRT constraints are

    h_0 ≡ B_-^{-1} C_-  (mod A_-),
    h_0 ≡ A_+^{-1}(B_+−C_+) (mod 2 B_+).

Both inverses exist. Necessity is immediate from endpoint integrality and final oddness. For sufficiency, a final integral h_v forces every earlier prefix numerator divisible by its prefix B: the final numerator equals the prefix numerator times an odd remaining A plus a multiple of the prefix B. Thus every forward intermediate is integral; if the next is integral, its equation forces the preceding h odd, because A is odd and C odd. Final oddness covers h_v, and all are positive by the preceding lower bound. Likewise integral h_(-u) forces intermediate backward integrality: the inverse composition has odd denominator 3^sum, and the final backward numerator is each shorter inverse numerator times a power of 2 plus a multiple of that shorter inverse denominator. Every backward h is automatically odd and positive. This proves the exact physical window, not just a necessary congruence.

In particular a three-start mark retains the preceding r_-,b_- and current r,b,next r=s. The literal modulus is 3^{r_-}·2^{b+s+1}, rather than the forward-only 2^{b+s+1}. The least positive residue is actual minimum height in the entire finite window.

## A periodic template has a growing height tariff

For a periodic list of block types, total R=Σr_i, L=Σ(r_i+b_i); the full-period recurrence is B h'=A h+C with A=3^R,B=2^L,C<0. Put D=A−B and P=−C>0. D is a unit at 2 and 3, never zero. The unique rational fixed center is P/D. At 2 it is odd (C is odd), and at 3 it is integral. For u full blocks of this period backward and v full periods forward, the center belongs to both endpoint congruences, hence the exact CRT class is

    h ≡ P/D mod M,   M=3^{uR}2^{vL+1}.

Every integer seed h not equal to the center therefore satisfies |Dh−P|≥M. In particular D>0 and nonintegral center imply h≥(M−P)/D (integer ceiling if positive). This prices both growing clock directions; imposing a fixed odd wheel alone only adds a fixed factor. For any FIXED positive bound H, a nonintegral periodic template is rejected once M>|D|H+P. There is no uniform bound for arbitrary aperiodic trajectories, and allowing the starting integer to grow still permits every finite window.

Example: the all-one run with last exponent 5, r=9,b=4, gives A=19683,B=8192,D=11491,P=15. Forward one period alone has least h=5093; one backward period alone has least h=12237; one each has M=322486272 and least h=156373989, so the physical x=1+512h exceeds 80 billion. Two periods each give M=51998697814228992 and least h=14770146172277733. These are exact CRT representatives, not orbit convergence.

## A named local multiplier budget for cycles

On a true cycle, telescoping the x-values gives

    3^R / 2^L = Π_i (h_i+2^(−r_i))/(h_i+3^(−r_i)).

The factor decreases strictly with positive h_i. Group any primitive cycle's block occurrences by a fixed choice of marked preceding/following window types (including central r). For a given type, let its CRT progression have least positive representative h0, modulus M, and multiplicity k. The actual h values in that type are distinct: same r and h imply the same positive x and hence the same vertex, impossible twice in a primitive orbit. The type's factor product is therefore at most

    Π_(j=0)^(k−1) (h0+Mj+2^(−r))/(h0+Mj+3^(−r)).

This is sharp as a bound over independently compatible distinct window centers. In logarithmic form it is ≤(2^(−r)−3^(−r))[1/h0 + (1/M)log(1+M(k−1)/h0)] by the decreasing reciprocal integral bound. Multiplying across types yields a finite, actual marked upper fence on the near-resonance ratio; any word histogram failing it is excluded. It still does not assert arbitrary compatible windows glue into a common closed orbit, or bound the number or lengths of runs in a hypothetical cycle.

Archive analogies: [the integer-weight filtration](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [the two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), and [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The growing modulus is a genuine two-sided ternary/dyadic address; it is not a proof that the negative rail has exactly three cycles, nor that the positive rail converges.
