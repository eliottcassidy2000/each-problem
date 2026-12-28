# Exact dyadic and ternary tetrahedral multiplicities for every number of summands

Companion to the [sharp local two-summand theorem](https://github.com/eliottcassidy2000/each-problem/commit/985160e51dff431e24318918f07ba6a933314263) and [all-singular lift completion](https://github.com/eliottcassidy2000/each-problem/commit/d1719b79d86e95c53f4d7f3effc8044fae36bb93).

Let F(x)=(x³−x)/6=T(x−1), p=2 or3, k≥1, M=p^k. Count x modulo p^(k+1) since the denominator loses one p-adic digit. Let R_(p,k,r)(N) count ordered r-tuples of such addresses with sum F≡N mod p^k.

## Dyadic bank

For k≥2 the single-coordinate multiplicity is w(N)=1+4·1[4|N]. On even x=2u, F=(4u³−u)/3 is a bijective isometry, giving one address. On odd x=±(4v+1), F=±4(8v³+6v²+v)/3; the quotient by4 is a bijective isometry by its unit linear term and even higher terms. Each rail has two addresses modulo2^(k+1) for a target divisible by4, none otherwise. This recovers the peer's dyadic correction with the explicit period convention. At k=1, w=1+2·1[2|N] since both odd residues mod4 map to zero.

For k≥2, H=4Z/M, w=1+4·1_H. Its unnormalized Fourier transform is 2M on the trivial character, M on the other three characters trivial on H, zero elsewhere. Therefore

**R_(2,k,r)(N)=M^(r−1)(2^r+3) for 4|N; M^(r−1)(2^r−1) otherwise.**

At k=1 the formula is 2^(r−1)(2^r+(−1)^N). For r=5 this gives exactly 35·2^(4k) versus 31·2^(4k). For r=2 it gives 7·2^k versus 3·2^k. These are exact subgroup-convolution formulas, not independent random-address assumptions.

## Ternary bank

Take x=a+3u, a∈{0,±1}. Since f(a)=0,

F(x)=(3a²−1)u/2+(9a/2)u²+(9/2)u³.

On each rail the linear term is a unit and the others divisible by 3, so F is a bijective 3-adic isometry by isolating the linear term and contraction. At each finite precision each target has exactly three x addresses. Convolution of the constant multiplicity gives

**R_(3,k,r)(N)=3^r·3^(k(r−1))** independent of N.

At r=5 this is 3^(4k+5). At r=2 this is 9·3^k. The dyadic 35/31 distinction is a literal local density, whereas the ternary density is flat. No positive global Pollock conclusion follows; these counts do not identify the magnitudes of the smallest nonnegative addresses.
