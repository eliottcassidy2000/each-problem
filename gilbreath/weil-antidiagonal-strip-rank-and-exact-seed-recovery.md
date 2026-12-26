# Gilbreath: exact anti-diagonal recovery from right-anchored strips (and its integer boundary)

This is a parity-level observation theorem for the actual consecutive-prime half-gap triangle as well as arbitrary input tapes. It addresses the archive's overlapping staircase/seed reconstruction question, but does not claim that the integer apex is determined by parity.

Fix the true half-gaps g_0,...,g_D of consecutive odd primes, or any nonnegative integer inputs. Let a_t(i)=Delta_abs^t g(i), and s_t(i)=a_t(i) mod2. The linear parity recurrence is s_(t+1)(i)=s_t(i)+s_t(i+1), over F2. Represent a parity linear functional by the polynomial X^i(1+X)^t in the coefficient basis g_j mod2. The right-anchored antidiagonal has D+1 named reads

    d_j = s_(D-j)(j),   0<=j<=D.

Their coefficient polynomials X^j(1+X)^(D-j) are a basis of the degree<=D polynomial space: each has X-adic order exactly j and leading low coefficient 1, so the matrix in the monomial basis is triangular with diagonal 1.

A right-anchored strip is a row t with all s_t(i) observed for a<=i<=D-t (the true input footprint ends at D). It gives exactly the information in the anti-diagonal index interval [a,D-t]. Indeed for j in this interval,

    d_j = sum_(h=0)^(D-j-t) binom(D-j-t,h) s_t(j+h) mod2.

Conversely for i in the strip use 1=X+(1+X) over F2. With e=D-i-t,

    X^i(1+X)^t = sum_(h=0)^e binom(e,h) X^(i+h)(1+X)^(D-i-h).

Hence every strip read is a linear combination of d_j in that interval. This is an actual invertible triangular change of observation coordinates; it does not assume independent prime residues.

**Exact overlapping-strip rank.** For any collection of such strips, let U be the UNION of their anti-diagonal intervals [a,D-t]. The observation map has rank exactly |U|, and its attainable observer data determine precisely the named d_j for j∈U. There are exactly 2^(D+1-|U|) raw parity tapes for any attainable observation vector, because the d_j are a basis. In particular no overcounting of overlapping staircase inputs occurs. This is a rank over all possible parity tapes; it is not a statement that all completions are actual primes.

**Optimal target parity certificate.** For any target cell (i,t) with i+t<=D, put e=D-i-t. Its parity is determined from the observed strips for every parity tape iff

    { i+h : h is a binary submask of e } ⊆ U.

Sufficiency follows from the displayed expansion and Lucas's mod2 binomial criterion. Necessity holds because the d_j outside U are independent coordinates; changing a missing coefficient in the target support changes that parity without changing any strip data. For example, if e is a power of two, only the two endpoint indices i and i+e are needed, even when every middle anti-diagonal coordinate remains unobserved. If e=2^m−1, every index from i to i+e is required. This formalizes why a sparse Sierpinski staircase can recover a particular seed while an apparently plentiful overlapping cover can fail: the condition is the named union, not its total area.

The same basis transformation for signed differences over any field follows from 1=(1+X)-X and the corresponding signed binomial coefficients. For absolute differences over odd characteristic, comparison signs must be retained separately; the unsigned formula is valid modulo2 only.

**Integer obstruction and exact scope.** No amount of parity information alone proves the actual integer half-gap apex <=1. For any positive depth and target cell (i,t), take all top inputs equal to 1, versus the same tape with an even spike of height 2M added at the left edge i of its dependency interval. Both tapes are positive integer half-gap models and have identical parity observations everywhere. Their target integer values at that cell are respectively 0 and 2M: the leftmost input in that dependency interval stays 2M after the first difference and each subsequent leftmost difference, all siblings on its right being zero. These need not be consecutive-prime tapes; the example distinguishes a parity certificate from the missing arithmetic size/source constraints. In the true Gilbreath application this theorem certifies a modular seed from coarser overlapping strips without silently asserting its size or primality.

A proposed next bridge is a height or exact sign-lift certificate on the omitted anti-diagonal directions, combined with prime-adjacency data. The present theorem supplies an optimal linear observation budget under specifically right-anchored strips, not an all-depth Gilbreath proof.
