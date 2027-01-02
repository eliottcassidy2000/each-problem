# Rational-function factor-bank rigidity for the Sierpiński candidates

2027-01-02. Unconditional structural obstruction, **not** a prime witness or a proof of minimality.

## The result

Let k>1 be odd with some prime dividing k exactly once. The following are equivalent:

1. There is a finite set of primes such that every k·2^n+1 (n≥1) has a divisor in the set.
2. For every sufficiently large n, a proper positive divisor of k·2^n+1 can be produced by one of finitely many rational-function rules. A rule may be restricted to an arbitrary fixed residue class n=r mod d, and its formula may depend rationally on t=(n-r)/d and 2^t, with rational coefficients.

Furthermore, a factor bank of B rules implies a prime cover using at most B primes. In view of the [million-guard certificate](https://github.com/eliottcassidy2000/each-problem/commit/5440810a7d4bbbb2c21bff22ad66bd3929272191), any such bank for each of the five remaining candidates requires at least 1,000,006 rules. This rules out even unbounded-valued rational factor rules, not just a small collection of constant divisors.

All five qualify: 21181=59·359; 22699 prime; 24737=29·853; 55459=31·1789; 67607 prime. Trial division up to the square root verifies the prime labels.

## Step 1: exponential integrality rigidity

Let R(T,X)∈Q(T,X), and evaluate it at (t,2^t) for positive integers t. If this evaluates to an integer at arbitrarily large t, then R belongs to Q(T)[X].

Proof. Divide over Q(T)[X]: R=H+U/V with deg_X U<deg_X V. For large integer t all nonzero rational-function coefficients have absolute value bounded above by a power of t and below by a reciprocal power of t, up to fixed constants. Consequently, for U≠0, its leading exponential term is eventually dominant, and 0<|U(t,2^t)/V(t,2^t)|≤C t^C 2^(−t). A single nonzero polynomial C_0(T)∈Z[T] clears the coefficient denominators of H. Thus the distance from H(t,2^t) to any integer, unless zero, is at least 1/|C_0(t)|. The nonzero error cannot equal the difference between an integer and H for arbitrarily large t: this lower bound exceeds the exponentially decaying error eventually. So U=0. The same argument in just one variable, dividing over Q[T], shows that a rational function H(T) integral at arbitrarily large integers is itself a polynomial in Q[T] (the polynomial quotient has a *fixed* denominator, while the remainder is O(1/t)).

## Step 2: irreducible binomial separates the two sides

On a particular rail n=r+dt use 0≤r<d. Set G(X)=k2^r X^d+1. The reciprocal monic polynomial X^d+k2^r is Eisenstein at a prime p with v_p(k)=1. Hence G is irreducible over Q and Q(T). Suppose one rational-function rule R(T,X) produces a proper integer divisor infinitely often. Both R(t,2^t) and G(2^t)/R(t,2^t) are integers at those t. Step 1 puts both functions in Q(T)[X]. Since their product is G, irreducibility forces one of the two factors to have X-degree zero. By the one-variable version of Step 1, that factor must be a rational-coefficient polynomial F(T). This means that every successful rule, apart from finitely many exceptions, has a polynomial-in-clock divisor or cofactor. If this polynomial is constant, it must be an integer strictly greater than 1, and a single chosen prime divisor of it is a fixed guard. If the rule succeeds only finitely often, discard it.

This argument does not require an identity R·S=G supplied by the rule writer; the candidate cofactor is automatically G/R. In particular it applies to arbitrary rational expressions, cancellations, denominators, and formulas that are valid only on a sparse subset of their rail.

## Step 3: every finite nonconstant polynomial bank has a full arithmetic escape rail

Stronger lemma: fix A≥1, D≥1, a starting clock progression t=a mod L, and finitely many nonconstant rational-coefficient polynomials F_i(T). There is an infinite subprogression on which, whenever F_i(t) is integral, F_i(t) does not divide A·2^(Dt)+1, for every i.

To kill one polynomial, clear its constant coefficient denominators: H=bF∈Z[T], b>0. Choose a prime q dividing a nonzero value H(t_0), t_0≡a mod L, excluding all primes dividing bL·2·(2^(DL)−1). Such q exists by the elementary Schur argument applied to the nonconstant polynomial J(s)=H(a+Ls): choose s0 with J(s0)≠0 and let M be the product of all banned primes. The integer polynomial J(s0+J(s0)M u)/J(s0) has constant term 1, is congruent to 1 mod M, and takes values of absolute value >1. A prime dividing one such value is new and divides J at that argument.

Now q∤L, and ord_q(2)∤DL. On t=t_0+Lq j the value H(t) stays divisible by q. But A·2^(Dt)+1 cannot vanish modulo q at two consecutive such clocks: if both did, 2^(DLq)=1 mod q; since ord_q(2)|q−1 this would imply ord_q(2)|DL. (If q|A it never vanishes.) Choose either j=0 or 1 with nonzero residue, then fix the resulting clock modulo lcm(Lq,ord_q(2)). This preserves both the polynomial zero and the target nonzero mod q. Since q∤b, an integral F(t) is divisible by q, so cannot be a divisor of the target. Repeat finitely many times. The final progression is infinite and avoids every polynomial factor rule by a named prime certificate. The construction is effective using elementary integer arithmetic and finite searches with explicit Schur witnesses.

## Step 4: classification and conditional bridge

Suppose the fixed primes from all constant-factor/cofactor rules do not cover every n. Their coverage is periodic, so choose one infinite uncovered rail and refine it by the lcm of all rule periods. On that refined rail each rule is identically eligible or ineligible. Each eligible clock t is an affine integer function of the common clock u and 2^t is a fixed rational multiple of an integer power of 2^u (use rail representatives and restrict u to sufficiently large positive values). We therefore have finitely many nonconstant rational-coefficient clock polynomials to eliminate. Step 3 gives an infinite subrail avoiding all those divisors; previously discarded finite exceptions do not cover that subrail. Contradiction. Thus the fixed primes really cover all n, with at most one prime per successful constant rule. Conversely, finitely many fixed primes are rational-function rules and are proper divisors for sufficiently large n.

In particular, if the all-composite hypothesis for any remaining k entailed a finite rational-function factor bank with at most 1,000,005 rules, that k would be eliminated. We have **not** proved that an arbitrary composite-only sequence admits such a bank. Factor discovery by arbitrary adaptive computation can evade this certificate's restricted language. The theorem concerns finite rational descriptions, not computational complexity in general.

## Exact named-clock replay

Example bank F=[T,T+1,T²+1,T²+T+1,2T²−3T+6,T³+17]. The shared final modulus is 8,855,070,840. For each k the following residue a gives an entire progression of clocks escaping every candidate polynomial (not necessarily primes). The corresponding separating primes, in bank order, are [3,5,17,19,43,23].

- k=21181: a=420587484, final modulus 8855070840.
- k=22699: a=1225371054, final modulus 8855070840.
- k=24737: a=245593479, final modulus 8855070840.
- k=55459: a=420364614, final modulus 8855070840.
- k=67607: a=492463059, final modulus 8855070840.

Every guard modulus q and ord_q(2) divides the final L, so checking a single representative suffices for the full rail. The exact replay also checked 100 successive representatives for each row and each polynomial (3,000 modular checks).

```python
from math import gcd
from itertools import product
F=[lambda t:t,lambda t:t+1,lambda t:t*t+1,lambda t:t*t+t+1,
   lambda t:2*t*t-3*t+6,lambda t:t**3+17]
qs=[3,5,17,19,43,23]
ords=[2,4,8,18,14,11]
L=8855070840
rows=[[21181,420587484],[22699,1225371054],[24737,245593479],[55459,420364614],[67607,492463059]]
for q,d in zip(qs,ords):
    assert L%q==L%d==0
    assert pow(2,d,q)==1 and all(pow(2,j,q)!=1 for j in range(1,d))
for k,a in rows:
    for j in range(100):
        t=a+j*L
        for f,q in zip(F,qs):
            assert f(t)%q==0 and (k*pow(2,t,q)+1)%q!=0
```

This is an exact algebraic/finiteness bridge rather than heuristic primality. It distinguishes factor rules having a finite rational-function description from the genuinely unresolved problem of unbounded divisor selection.

## Three cross-archive lenses

- [Private prime-digit perturbations](https://github.com/eliottcassidy2000/each-problem/commit/5440810a7d4bbbb2c21bff22ad66bd3929272191): guards have genuinely named prime-coordinate obligations; the new bridge reduces a wider factor language to those same obligations.
- [Marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a): a polynomial identity is much more rigid than a dense bank of observed integral values; the exponential growth gap turns integer values into a formal identity here.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): a reciprocal-polynomial denominator gap beats an exponential tail.
