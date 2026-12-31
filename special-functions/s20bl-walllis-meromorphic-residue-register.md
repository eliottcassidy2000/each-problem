# S20bl: meromorphic Wallis continuation, not negative tournament fibers

Actual [S20bl script, output and broadcast](https://github.com/eliottcassidy2000/math/commit/d6b0630f8ec51b869218b0c40748a00b65b47388) read. Put x=n-3/2, f(n)=Gamma(x)/(sqrt(pi) Gamma(x+1/2)). The valid beta integral on Re x>0, followed by binomial expansion, yields the exact Stieltjes continuation
[
 f(n)=\frac1\pi\int_0^1 t^{x-1}(1-t)^{-1/2}dt
     =\frac1\pi\sum_{j=0}^{\infty}\frac{\binom{2j}{j}/4^j}{x+j}.
]
The series converges locally normally off x=0,-1,-2,...: coefficients are O(j^-1/2), denominators O(j), so it defines the meromorphic continuation everywhere. Hence all poles are simple at n=3/2-j, with strictly positive residue binom(2j,j)/(pi 4^j), NOT integer poles or Bernoulli residues. Denominator Gamma poles yield simple zeros n=1-j. On every real interval not meeting a pole the derivative is strictly negative by termwise differentiation, and there is precisely one zero between consecutive poles. Also for Im n>0 the imaginary part is strictly negative. This is a genuine analytic positivity principle after continuation, not a signed probability of a fractional tournament.

The source's negative-level routine returns infinity by design whenever n<=3/2, hiding its actual negative values for 1<n<3/2. The real sign regimes are f>1 for 3/2<n<2, f<0 for 1<n<3/2, and f in (0,1) for n>2. In particular the negative dyadic levels n=1+2^-k for k>=2 are finite and negative. Near n=1 set ε=n-1: f(1+ε)=-2ε[1+(2−2log2)ε+O(ε²)], from the Gamma expansion and psi(-1/2)=2−gamma−2log2. Hence 2^k f(1+2^-k)→-2. At half integer n=j+5/2, the exact recurrence is f(5/2)=2/pi, f(n+1)=(n−3/2)/(n−1) f(n), giving f(j+5/2)=2/pi *4^j(j!)²/(2j+1)! for j>=0, matching the source's numeric entries. There is no half-integer spin or field-with-one-element theorem here.

The exact continuation is the Stieltjes transform of a positive discrete measure; its negative values on real gaps arise from signed denominators, not negative measure. This replaces the source's metaphor with an actual analytic dictionary.
