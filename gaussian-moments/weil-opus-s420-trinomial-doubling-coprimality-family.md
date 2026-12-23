# S420 — uniform doubled-moment coprimality on an infinite trinomial family
Historical [S420](https://github.com/eliottcassidy2000/math/commit/5fe1ef856fbe9d248ff72db65d340a00d465ec6a) conjectures gcd of first admissible constant-term polynomial and its doubled index is a monomial, for every trinomial charge pattern. All Laurent nullcone support assertions are already settled by Duistermaat–van der Kallen; explicit finite thresholds are the actual research target. Our earlier [S141 finite witness bound](https://github.com/eliottcassidy2000/each-problem/commit/832586e102b58120e04f31c0da546d9a50516287) is a genuine terminating bound; merely observing a gcd plateau at finitely many indices does not prove no later decrease. Archive roots S141 multiplicative exterior bound, S144 four-term delay, S149 first two-shore nonlinear cancellation. Peer S5993 factorial slot Smith and S135 named arc charge both show why explicit factorial inequalities or local marks beat numerical cancellation guesses.

Let q>=2, b>=1 integers coprime, m=q+b, c=q(m−1). Consider normalized Laurent trinomial
   P(z)=z^(-q)+t z^b+z^c, t∈C^×.
Both endpoint coefficients nonzero can be normalized to1 by nonzero scalar and z-scale. A balanced term with y middle and zcount top terms at total length n obeys
   q n=(q+b)y+(q+c)zcount=m(y+q zcount).
So n must be multiple m. At first admissible n=m there are exactly two multiplicity vectors u=(m−1,0,1), v=(m−q,q,0). At doubled length 2m there are exactly their three pairwise sums 2u,u+v,2v. Thus
   CT P^m=A+B t^q, A=m,B=binom(m,q);
   CT P^(2m)=U+V t^q+W t^(2q),
   U=binom(2m,2), V=(2m)!/[(2m−q−1)!q!], W=binom(2m,2q).
These formulae include the historical (-2,1,4) example q2,b1. At t^q=−A/B, we prove strictly negative residual U−V A/B+W(A/B)².

With falling factorial notation (x)_j↓, the central magnitude divided by U is
  (V A/B)/U = 2 (2m−2)_(q−1)↓/(m−1)_(q−1)↓ >=2^q.
The final positive term divided by the central magnitude is
  (W/V)(A/B) = [q!²/(2q)!] (2m−q−1)_(q−1)↓/(m−1)_(q−1)↓
              <=2^(q−1)/binom(2q,q) <=1/3.
Indeed every successive numerator factor <= twice denominator factor; central binomial bound follows from equality at q2 and successive growth ratio 4−2/(q+1)>2. Thus both positive terms total at most (2^-q+1/3) of central magnitude <1. This gives uniform coprimality and sharp doubling on the infinite family: tuning any root of CT P^m makes first nonzero CT at 2m because no intermediate admissible power exists. In the q2 subfamily residual simplifies to U(3−5m)/(3(m−1)), yielding −30 at m3.

## Exact broader modular census
For every 1<=a,b<c<=32 with negative magnitude a also <=32, first admissible m0 found by enumerating y,zcount in a length m (m<=a+b). 15,872 triples total, 529 with >=2 first-balanced multiplicity vectors. For each such triple form coefficient arrays in t of CT(z^(-a)+t z^b+z^c)^m0 and same at 2m0, removing each monomial t-factor. Over p=137,139,149 (all larger than any tested 2m0), coefficients via factorial ratios mod p retain each nonzero term and leading/lowest exponent: all original multinomial coefficients are p-units. Euclidean gcd modulo137 was constant for 527 patterns, modulo139 for remaining2. Constant mod-p gcd proves characteristic-zero coprimality given preserved degrees (primitive common factor cannot disappear when leading coefficients remain nonzero). Every other 15,343 pattern has monomial first CT hence no tuning. This is an exact finite all-coefficient test, unlike a parameter grid sweep. Across all patterns the original conjecture survives up to32, but no general proof beyond the infinite family established here.

Reproduction: for m from2..a+b find first with y in0..m satisfying a*m−(a+b)y>=0 divisible by a+c and x=m−y−zcount>=0. For each m, set coefficient t^y = m!/(x! y! zcount!) (unique zcount). Trim leading/trailing zeros; run Euclidean gcd with modular inverses. Repeat at 2m0. For gcd1 at first prime, no later test needed. The primary theorem here is the exact rational factorial bound for all q,b in the stated family, not the numerical absence of other exceptions.
