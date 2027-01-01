# Every fixed ternary precision has an exact period, a pair of stationary strategies and a short rate denominator

Use the [online inverse Collatz model](https://github.com/eliottcassidy2000/each-problem/commit/b3b233663d5bfd3c73aee5c1970c8cedeb4dc1b2). Precision r≥2 means the exponent selector sees the current unit modulo 3^r before each decision. An inverse odd move costs e≥1 and sends y to (2^e y−1)/3, which must be an integer prime to 3. No finite bound on e is assumed.

Let H=3^(r−1), s=2H/3. Write W_k(z) for the worst optimal k-move cost given only a unit z modulo H when the controller will see its extra digit before choosing the action. W_0=0. The recurrence W_(k+1)=T W_k is

    (TW)(z) = max_{Y ≡ z (mod H),  0≤Y<3H}
                  min_{e legal} (e+W((2^e Y−1)/3 mod H)).

After the first move the fresh lift is adversarial. As in the cited proof this is exact for finite horizons even if the controller remembers everything: each new inverse division consumes one ternary digit, and varying the hidden next digit multiplies that change by a power of two, a ternary unit. Every finite adversarial play is realized by some positive odd integer, not necessarily the same integer for all horizons.

**Results.** At every r the value vectors eventually repeat up to an additive constant. Each player has a deterministic stationary strategy guaranteeing the exact asymptotic rate from its side, with total cost error bounded by 2H−1 on every horizon (one-sided for each strategy). The reduced denominator of that rate is at most s, independently of the observed value-vector period.

## Single-cycle differences

Extend W by infinity on the nonunits modulo H. For each Y let e0=1 or 2 be the first exponent making the quotient integral. The remaining integral exponents are e0+2j and their reduced outputs follow f(x)=4x+1 mod H. This is one cycle: f^j(0)=(4^j−1)/3 has 3-adic valuation v₃(j), by cubing successively or the binomial expansion. Set

    B(x) = min_{0≤j<H} (2j+W(f^j(x))).

Later turns cannot improve. Thus TW takes the maximum of e0+B(x0) over the three lifts. Also B(x)=min(W(x),2+B(f(x))). In particular every new vector has span ≤2H−1 since B lies between min W and min W+2(H−1). This already proves eventual periodicity modulo constants by integrality.

For a smaller explicit state bound, put

    d(x) = 2 + B(f(x)) − B(x).

The d's are nonnegative integers, zero on nonunits, with sum 2H. They specify B up to translation because f is one cycle. So after the first sweep the number of possible normalized W vectors is at most binom(2H+s−1,s−1). This is a bound, not a prediction of the preperiod. Equality of normalized W vectors forces equality of every later normalized pair by translation equivariance. The analogous vectors with the extra digit already exposed repeat as well, one application of the minimum later.

## Dual strategies from a single cycle

Let W_(a+L)=W_a+C and λ=C/L. Along this cycle form V_i=W_(a+i)−iλ, 0≤i<L. Then TV_i=V_(i+1 mod L)+λ. Let U=min_i V_i and D=max_i V_i coordinatewise. Both have span at most 2H−1. By monotonicity,

    TU ≤ U+λ,       TD ≥ D+λ.

For each observed Y choose an action minimizing against U. Whatever the lift, its cost satisfies e≤λ+U(z)−U(next). Dually at each z choose a lift maximizing against D; every legal e then satisfies e≥λ+D(z)−D(next). These policies depend on the present state only. Summing telescopes. In particular one can certify optimality with two inequalities instead of a potentially long repeated orbit of the value iteration.

Play the policies against each other. Their deterministic successor on the s unit states modulo H contains a cycle of length ≤s. Around it both telescoping bounds are equalities in total, so λ is its integer cost divided by its length. The reduced denominator divides **every** such cycle length. The raw vector period can be larger than the reduced denominator (e.g. the 12-step return adding 26 in the earlier precision-12 calculation only gives denominator 6).

This gives a finite exact characterization at any fixed precision. It neither establishes rate ≤2 with full information nor proves forward descent. The [sparse predecessor update](https://github.com/eliottcassidy2000/each-problem/commit/19480d5372852eb0ed9affefa7801d46b27a2b17) is still useful for testing one candidate slope.
