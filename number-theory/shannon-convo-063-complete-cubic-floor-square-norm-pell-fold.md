# Corpus chunk 63: complete square-norm census in the paired cubic-floor board

Source: convo.md lines 27081–27644. The segment links the initial Fermat clock ranks, the three-symbol binary asymmetric numeral code, accelerated Collatz halving costs, and the complementary cubic floors. Its square transition p=23, a=7, b=13 is presented as a promising one-parameter family. In fact the *entire* primitive square transition is controlled by splitting in the **real** quadratic order Z[√3], even though the original norm is Eisenstein (imaginary). This supplies a precise two-carrier theorem.

## 1. Exact theorem

For every odd n>1 put

    N_n(a)=(n²+3a²)/4,   a=1,3,...,n−2.

Call a hit primitive if N_n(a) is an integer square and gcd(a,n)=1.

**Primitive classification.** There are no primitive hits if 3|n or if n has a prime factor p≡5 or 7 mod 12. Otherwise there are exactly 2^(ω(n)−1) primitive hits, where ω counts distinct prime factors.

**Full norm classification.** Write n_+=Π_(p≡±1 mod 12) p^e, the factor of n supported on the split primes, with e=v_p(n). The number of norm-square addresses, primitive or not, is

    (Π_(p|n_+) (1+2 v_p(n)) − 1)/2.

In particular for every odd prime p the character test is exact: p≡1 or 11 mod12 gives **one and only one** square hit; p=3 and p≡5,7 mod12 give none. Thus the special p=23 example is not an isolated quadratic coincidence.

## 2. Passage from Eisenstein square norm to a split real norm

A square hit has n²+3a²=4b² with a,b positive and a<n. Hence n<2b<2n. Set A=2b−n, B=2b+n. Then A,B odd, 0<A<n, 2n<B<3n, AB=3a², B−A=2n. If gcd(a,n)=1, gcd(A,B)=1: any common odd prime divides n and 3a², so it could only be 3, but both divisible by 3 would contradict 3-adic valuation one of AB (if 3|n then 3∤a). In fact 3|n is impossible for a primitive hit.

Thus exactly one of A,B is a square u², the other 3v², with u,v positive odd, coprime, and a=uv. Conversely these factors yield a square hit whenever they differ by 2n and smaller A<n. The equation becomes

    u²−3v² = ±2n,

with the sign forced by n mod3: it is − if n≡1, + if n≡2. This is because u is a 3-unit and u²≡1 mod3.

## 3. Counting the primitive real-quadratic orientations

The ring O=Z[√3] is norm-Euclidean: round both rational coefficients of a quotient independently, leaving errors x,y of absolute value ≤1/2; |x²−3y²|≤3/4<1. It therefore has unique prime factorization. Its positive units are powers of ε=2+√3: norm −1 is impossible mod3, and any norm-one unit x+y√3>1 has positive integer y≥1, hence is at least ε. Divide any positive unit by powers of ε into [1,ε) to prove generation.

The prime 2 is ramified, generated up to a unit by 1+√3 of norm −2. For p≠2,3, splitting is equivalent to 3 being a square mod p, i.e. p≡±1 mod12 by quadratic reciprocity. If an inert prime divides n, its prime element divides u+v√3 and hence both u and v, violating primitivity. If p is split and p^e divides n, primitivity requires putting its entire exponent on just one of its two conjugate primes, not both. Conversely, allocating every prime in precisely this way, and the unique prime above 2 to the first power, gives a primitive element with norm of absolute value 2n. Its norm sign must be the one already forced mod3, and its coefficients are both odd since the norm is 2 mod4.

There are therefore 2^ω(n) associate classes of primitive elements of the required norm. Conjugation pairs distinct classes when n>1, since every split-prime allocation reverses. It remains to show that each conjugate pair gives exactly one address in the finite window, rather than infinitely many Pell associates.

Choose the real embedding x=u+v√3 positive. Multiplication by ε and signed conjugation act on

    t=log(x/√(2n))

by t→t+log ε and t→−t. There is exactly one folded representative with

    0<t<(log ε)/2,

equivalently √(2n)<x<√(2n ε). The endpoints cannot occur: the first would give u=0 or v=0, incompatible with odd primitive norm 2n; the second would give A=n or equivalently a=n, forcing n=1 in the primitive case.

To verify the window explicitly: for norm −2n, u=(x−2n/x)/2, v=(x+2n/x)/(2√3). The folded interval is exactly u>0,v>0,u/v<1, hence A=u²<n and B=3v². For norm +2n, u=(x+2n/x)/2, v=(x−2n/x)/(2√3), and the interval is exactly u/v>3 with u,v>0, hence A=3v²<n and B=u². In either case a²=AB/3<n², while a=uv is odd. Every primitive hit yields such an element by the factorization in section 2. This gives the claimed bijection from conjugate pairs, and proves the primitive count.

For a general square hit let g=gcd(n,a), m=n/g, a'=a/g. Dividing n²+3a²=4b² by g² (g odd, so g|b) gives a primitive hit at modulus m>1. Conversely scaling any such hit by g recovers one address at n. Sum the primitive formula over divisors m of n_+, excluding 1. The factorization of Σ_(m|n_+)2^ω(m) is Π(1+2e), proving the full count.

## 4. Do not lose the cubic-floor ramification mark

For arbitrary odd n define x=(n−a)/2 and
S_n(a)=floor(x³/n)+floor((n−x)³/n).

The exact relation is S_n(a)+1=N_n(a)+1[n divides x³]. For primitive a and n>1 the indicator vanishes, so all the primitive square-norm counts are the exact primitive square counts of the floor board itself.

For a norm-square hit arising from m=n/g, the indicator is 1 iff m|g², since x=g(m−a')/2 and (m−a')/2 is a unit modulo m. If p^f is the residual exponent in m and p^e the original exponent in n, this condition is f≤2(e−f), i.e. f≤floor(2e/3). Hence the exact number of norm-square hits *spoiled* by the +1 correction is

    (Π_(p|n_+) (1+2floor(2v_p(n)/3)) − 1)/2.

They no longer give a square in S_n+1, since adding 1 to a positive square cannot give another square. Additional, non-norm-square sites may become squares through the +1 correction (e.g. n=45,a=15 gives S_n(a)+1=676=26²). Those are not counted by the formula and require a different arithmetic gate. This is why the theorem is stated for the norm and primitive floor addresses rather than indiscriminately for all composite floor-square hits.

## 5. Explicit marks and Fermat boundary

| n | complete primitive marks (a,b) |
|---:|:---|
| 11 | (5,7) |
| 13 | (3,7) |
| 23 | (7,13) |
| 59 | (11,31) |
| 193 | (143,157) |
| 143=11·13 | (17,73), (95,109) |
| 253=11·23 | (13,127), (195,211) |

The repeated factor 193 in the peer's gap-12 Fermat–Collatz rail has one actual norm-square address j=(143−1)/2=71 here. This is a different operation, not an implication from its recurrence phase.

For any Fermat number F_r with r≥1, F_r≡5 mod12, so it has no primitive hit. Every prime divisor is 1 mod4 (its doubling order is divisible by 4), so the only possible contributing primes in the full norm census are the factors that are 1 mod12. Thus a norm-square hit certifies compositeness of an F_r, but nonexistence of such a hit does not certify primality; factors 5 mod12 can hide completely. At F5, the factor 641 is 5 mod12 and 6700417 is 1 mod12. There is exactly one norm-square address:

    a=3739686945, b=3885952889, j=1869843472.

The primitive mark at 6700417 is (5834145,6062329), scaled by 641. Exact integer substitution verifies F5²+3a²=4b². Since F5 is squarefree, the cubic-floor indicator cannot spoil it. This supplies a concrete split-factor certificate, not a proof of a sixth-prime cutoff.

## Replay and archive bridges

Two integer scans: 2,333 odd moduli up to 7001 coprime to 3, 3,726,206 primitive address checks; 2,500 odd moduli up to 5001, 3,126,250 total address checks including the correction-active filter. No mismatches. The F5 equality was verified with integer arithmetic.

Three archive roots:
* [Divisor balance and F=U+S](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md): the product formula counts distinct prime directions and retains multiplicities.
* [Golden-norm Ferrers seed fibers](https://github.com/eliottcassidy2000/math/blob/999bdb2143261fe24be08d259e186205524ac282/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md): the split/inert gate is followed by a *finite-window* geometric reduction, not treated as a sufficient infinite norm representation alone.
* [Pell square-sum terminal-rival gate](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/collatz-eleven-odd-terminal-square-chord-sharp-29-square-rival.md): precisely the separate distinction between a local norm screen and a literal global Pell coordinate. The peer's [gap return rail](https://github.com/eliottcassidy2000/each-problem/commit/6637c99bbc1acc34c4fee2e59244e029e5871b63) motivates tracking physical window membership, which is what the epsilon fold establishes here.
* The [peer three-quadratic chart covering](https://github.com/eliottcassidy2000/each-problem/commit/7b1ced1fbd64e6a1765f8f4dda280a86c2fe0a92) covers prime splitting via a relation among square classes, but composite support has to stay marked. Our exact product separates the same issue from a norm value's magnitude.

The ANS argument in the source is a valid parity-code model, not a proof that every positive integer produces sufficiently many halvings. The Pell-window result above is unconditional arithmetic; it does not supply the missing deterministic Collatz entropy bound or a tournament selector.
