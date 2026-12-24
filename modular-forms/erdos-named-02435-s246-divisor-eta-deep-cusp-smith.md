# S246: exact deep-divisor q-product observer and its Smith debt

Source [S246](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_q_pochhammer_modular_cusp_s246.py), which records the log derivative σ1 channel and finite polar guard. This work gives an all-order integral test for a natural actual q-product quotient; it is independent of any unproved LRC transfer.

Put P(q)=∏_{n≥1}(1−q^n), and F(q)=∏_{d|M}P(q^d)^{a_d}, a_d∈Z. Write b_n=−[q^n]qF'/F, so b_n=Σ_{d|gcd(M,n)} d a_d σ1(n/d). Full b recovers every a by Dirichlet inversion (σ1=1*id, inverse μ*(μ id)). But consider the **deep cusp observer** that keeps only b_n with M|n.

## Theorem
For M>1, the entire infinite deep readout has rank R=2^ω(M) over Q, missing τ(M)−R dimensions. Its integral row lattice has exactly R nonzero Smith entries: R/2 ones, R/2 copies of M rad(M). A finite complete bank uses n=∏_{p^e||M}p^{v_p}, each v_p∈{e,e+1}. This works for ALL integer exponent vectors, not just positive products.

Proof: coefficient matrix for n multiple M tensors over primes. For a single p^e, column j=0..e, row v≥e,
  R_v(j)=p^j σ1(p^(v−j))=(p^(v+1)−p^j)/(p−1).
All rows v≥e are integer combinations of R_e,R_{e+1} by recurrence R_{v+2}=(p+1)R_{v+1}−pR_v. Thus even an infinite high-valuation readout contributes only two independent directions; extra primes outside M multiply rows by an integer scalar. Selected two-row local block has gcd entries1 (entries σ1(p^e) and p^e), and gcd 2×2 minors p^(e+1): subtract first row from second giving constant p^(e+1), then adjacent columns j0,1 differ by exactly1 on first row. Hence local Smith factors 1,p^(e+1). Tensor the integer unimodular left/right reductions (and use CRT across distinct primes in the resulting diagonal): at each p exactly half the R diagonal entries have valuation e+1, the rest0. Sorting local valuations yields the claimed global invariant factors. M=1 is the scalar rank-one case.

For exact recovery of all exponents, an explicit full-rank completion queries the tensor bank v_p∈{0,...,e−2,e,e+1}, size τ(M), so τ(M)−R further independent reads are necessary and sufficient if starting with the deep bank. In each local block the low triangular portion eliminates by integer row operations using diagonal p^j; final two columns are p^(e−1) times the e=1 block. Its local Smith factors are 1,p,...,p^(e−1),p^(e+1). Thus preserving a full-rank determinant requires the literal low-valuation channels, not just sampling more multiples of M.

## Explicit invisible q-products with the same weight and polar mark
For any p²|M, the exponent vector (p,−p−1,1) on d=1,p,p² is a kernel vector, since Σa=Σd a=0. In fact
  H_p(q)=P(q)^p P(q^p)^(-p−1) P(q^(p²))
has b_n=p σ1(n) when p∤n and b_n=0 whenever p|n (direct geometric sum cancellation). It is not 1: first q-coefficient is −p. Replacing q by q^(p^j) moves the hidden channel to exact valuation j. These vectors for j=0,...,e−2 form an integral local kernel basis by elimination using the unit highest coefficient. They give an actual weight-zero and leading q-shift-zero eta quotient, not automatically a full modular group function. Thus keeping only the principal part/weight and infinitely many deep divisor coefficients is insufficient to certify the ordinary q-tail.

## Actual small structure dictionary
```json
[
  {
    "M": 4,
    "divisors": 3,
    "rank": 2,
    "expected": 2,
    "smithLast": 8,
    "debt": 1
  },
  {
    "M": 8,
    "divisors": 4,
    "rank": 2,
    "expected": 2,
    "smithLast": 16,
    "debt": 2
  },
  {
    "M": 12,
    "divisors": 6,
    "rank": 4,
    "expected": 4,
    "smithLast": 72,
    "debt": 2
  },
  {
    "M": 18,
    "divisors": 6,
    "rank": 4,
    "expected": 4,
    "smithLast": 108,
    "debt": 2
  },
  {
    "M": 24,
    "divisors": 8,
    "rank": 4,
    "expected": 4,
    "smithLast": 144,
    "debt": 4
  },
  {
    "M": 27,
    "divisors": 4,
    "rank": 2,
    "expected": 2,
    "smithLast": 81,
    "debt": 2
  },
  {
    "M": 60,
    "divisors": 12,
    "rank": 8,
    "expected": 8,
    "smithLast": 1800,
    "debt": 4
  },
  {
    "M": 72,
    "divisors": 12,
    "rank": 4,
    "expected": 4,
    "smithLast": 432,
    "debt": 8
  },
  {
    "M": 144,
    "divisors": 15,
    "rank": 4,
    "expected": 4,
    "smithLast": 864,
    "debt": 11
  },
  {
    "M": 2310,
    "divisors": 32,
    "rank": 32,
    "expected": 32,
    "smithLast": 5336100,
    "debt": 0
  }
]
```
M=27 has 4 divisor slots, rank2, two hidden lanes; M=24 has 8 slots, rank4, four hidden; M=60=p²qr has 12 slots, rank8, four hidden, Smith nonunits all1800. M=2310 squarefree has no rank debt but an integral lattice index. This relates directly to prior F=U+S divisor board and p³ vs p²qr work without equating different definitions. No scalar rank-loss inference for an actual LRC packet is claimed.

Historical transfers: S228 cyclotomic factor Möbius inversion, S38 equivariant ring sections, S231 integral bridge lattice. Peer [Euclid S6016](https://github.com/eliottcassidy2000/each-problem/commit/e8aa9ed864b940a75f05e4f72079e49258e164c4) retains prime-local widths in a marked Smith law; here the integral obstruction is also invisible at rational rank, and the missing channels have actual q-product representatives.

This is a sharp finite obstruction theorem for the specified divisor-logarithmic observer. To apply to LRC, one still needs a justified packet-to-product construction and genuine discharge for each hidden local valuation channel.
