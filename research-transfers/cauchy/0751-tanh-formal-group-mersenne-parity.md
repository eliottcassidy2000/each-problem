# Transfer 751 — The dyadic Cayley formal group is additive, with Mersenne support in the inverse coordinate

Source [Opus S90as](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840) identifies F(x,y)=(x+y)/(1+xy) with multiplication on positive rational Cayley addresses. This is an exact formal law, but the integral characteristic-two chart is not the same as the odd-prime multiplicative chart.

## Integral formal group

Set L(x)=atanh(x)=sum_{r>=0} x^(2r+1)/(2r+1). All its denominators are odd, so it belongs to Z_(2)[[x]], where Z_(2) denotes the rationals with odd denominator. Its linear coefficient is one, hence its unique compositional inverse E(x) also has coefficients in Z_(2), by recursive substitution. The formal identity L(F(x,y))=L(x)+L(y) holds over Q and therefore over Z_(2). Thus F is integrally strictly isomorphic to the additive formal group at the prime 2 (height infinity in characteristic two), not to the formal multiplicative group (height one). At odd primes the coordinate T=(1+x)/(1−x)−1=2x/(1−x) gives a strict-up-to-unit isomorphism with the multiplicative formal group, whose p-series reduces to T^p. This also explains why the atanh formal logarithm cannot be integrated there with integral coefficients: x^p/p already has nonintegral coefficient for odd p.

On a nilpotent ideal I of any Z_(2)-algebra, both series evaluate as finite sums and give an actual group isomorphism (I,F)≅(I,+). In particular over Z/2^r with I=2^aR, 1<=a<=r, the group is cyclic of order 2^(r−a), and the group multiplication map [m] has kernel size 2^min(v2(m),r−a) for nonzero integer m. On 2Z_2 the series converge and are valuation-preserving (terms after x have strictly larger valuation), and v2([m]x)=v2(x)+v2(m). This exact statement is different from the global projective doubling graph of transfer 747, whose odd affine shore lies outside the formal neighborhood.

## Mersenne parity and nonliftable Frobenius

Modulo two,
L(x)=x/(1+x²).
If y=L(x), the inverse satisfies x=y+yx². The unique solution with constant zero is
E(y)=sum_{j>=1} y^(2^j−1) in F_2[[y]].
Indeed iterating x=y+yx² yields the displayed exponent recursion starting with 1; uniqueness follows coefficientwise or by formal inversion. Thus the rational coefficients of tanh have odd numerator in lowest terms exactly at positive Mersenne exponents. This gives a literal sparse parity support, rather than an inference that Mersenne trace values are forbidden Hamilton counts.

Moreover every continuous formal endomorphism of F over Z_2 is L^(-1)(c L(x)), c∈Z_2. In additive coordinates, a formal series A with A(x+y)=A(x)+A(y) over a characteristic-zero integral domain must be linear: the coefficient of x^(d−1)y is d a_d and forces a_d=0 for d>1. Reduction modulo two is therefore either the zero map or the identity in additive coordinates. Yet additive formal endomorphisms over F_2 are precisely the power series supported at powers of 2 (expand each binomial, using the bit factorization (1+t)^n=product_{bits b}(1+t^(2^b))). In particular the nontrivial Frobenius x↦x² of the reduced formal group cannot arise as reduction of any integral characteristic-zero formal endomorphism. This is an explicit lifting obstruction, not an automorphism-tower nontermination result.

## Finite diagnostic

Computed the tanh coefficients modulo 2,4,8,16 up through exponent 2047 from E'=1−E² with E odd. Each odd coefficient is found by division by its odd index modulo the chosen power of 2. The resulting 8,188 parity tests all agree with support at 2^j−1. The formal recursion above proves the all-depth claim.

Archive lenses: [dyadic width/precision carry aliases](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/zeckendorf-ferrers-dyadic-width-precision-carry-aliases.md), [Rule 90 overlap squares](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/rule90-two-source-overlap-tournament-flip-squares.md), [least-prime modular sieve](https://github.com/eliottcassidy2000/math/commit/bce9b1a751a14cc635d2e6bc27faea36bb783a25). Gauss's [Cayley–Delannoy least-prime wall](https://github.com/eliottcassidy2000/each-problem/commit/50fdc1d447ab22bc2d326ba7bf454cdffe81a296) detects a first bad digit at a varying modulus; here the prime is fixed but a whole family of reduced endomorphisms fails to lift. No statement about full Collatz or absolute shtukas follows from this formal group alone.
