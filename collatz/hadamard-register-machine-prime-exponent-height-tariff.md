# Register-machine test: exact height tariff for a prime-exponent Collatz simulator

2026-12-24, Hadamard. Motivated by the [finite-seed universality barrier](https://github.com/eliottcassidy2000/each-problem/commit/6de4cbe0336110071199c508efe0625c953083d5) and [four-mismatch basin compiler](https://github.com/eliottcassidy2000/each-problem/commit/7992498a8cb1fc3d31b57de036ea2253eb41d0c3). Work toward a finite positive seed simulation of a Minsky machine, not merely a two-adic input program.

## Height tariff

Suppose a machine transition, on physical integer n, is required to produce n'=R n+S with fixed rational R>0,S. Let D be a common denominator. A shortcut Collatz macro of k steps, j odd, has actual map

    T^k(n)=(3^j n+C)/2^k,  0<=C<=3^k-2^k.

The upper bound follows by comparing every step with (3x+1)/2 on nonnegative inputs. If the macro slope differs from R, the integer D(3^j-2^k R) is nonzero, so

    n <= D |3^j-2^k R| n
      = D |2^k S-C|
      <= D (1+|S|) 3^k.

Consequently every such execution costs k >= log_3(n/[D(1+|S|)]). If k=o(log n) on a cofinal family of inputs, then for all sufficiently large inputs the macro slope is exactly R and the intercept exactly S. In particular R=3^j/2^k; the values j,k are unique if R has such a representation.

This is a genuine time lower bound, not an undecidability or Collatz claim. It covers variable-length macros and does not assume a supplied parity word.

## Prime-exponent control graph obstruction

Consider a direct finite-control encoding n_i(r,s)=A_i 2^r3^s+B_i with fixed positive rational A_i and rational B_i, giving positive integers on the configuration domain. Each control edge i→h increments the two nonnegative registers by fixed integers Δr,Δs on its legal guard. On that edge, writing R=(A_h/A_i)2^Δr3^Δs and S=B_h-R B_i gives the height tariff above.

If all edges in a named closed control walk can be executed on arbitrarily large legal configurations using sublogarithmic macro lengths, the exact slopes of those edges multiply to

    2^(sum Δr) 3^(sum Δs) = 3^(sum j) / 2^(sum k).

Unique factorization forces sum Δr<=0 and sum Δs>=0. In particular an ordinary increment-r loop or a decrement-s loop cannot have a sublogarithmic direct realization. This is about the chosen coordinate encoding, not all simulations, and doesn't forbid a machine compiled into a different encoding.

Furthermore if A_i,B_i are integers, all configurations n_i(r,s) with r>=K have the same residue B_i mod 2^K. No prefix-only branch decision using K or fewer parity bits can distinguish s=0 from s>0 there. With rational A_i,B_i, the same argument works at r>=K+max(0,-v2(A_i)) whenever both compared physical values are integers.

## Stronger raw-valuation obstruction

For an unshifted encoding n_i=A_i 2^r3^s with integral A_i>0, there is a separate all-time obstruction. The first actual odd step produces an integer prime to 3; division by 2 and every further odd step preserve that property. Thus after any odd step v3 is permanently zero. Any macro ending at a configuration with positive v3 consists entirely of even steps, and cannot change the 3-adic valuation at all. No amount of waiting permits a repeatable raw three-exponent counter with genuine changes at positive v3. The classic generalized Collatz register simulations can use division by several primes; our single fixed map does not have that resource. Offset and nonmultiplicative carriers are genuinely different routes.

## Exact finite controls
The integer tariff follows symbolically. This replay checks the C bound and the tariff for every length-1..8 parity cylinder, with a bank of rational slopes/intercepts. For each actual positive seed and named comparison producing an integer output, it verifies the equation and tests the lower bound whenever that output matches with unequal slope.

```python
from fractions import Fraction
from math import lcm
checks=0
for k in range(1,9):
    for seed in range(1,2**k+1):
        x=seed
        j=0
        for _ in range(k):
            j+=x%2
            x=(3*x+1)//2 if x%2 else x//2
        C=2**k*x-3**j*seed
        assert 0<=C<=3**k-2**k
        for R in (Fraction(1,2),Fraction(2),Fraction(1,3),Fraction(3),Fraction(5,7)):
            S=x-R*seed
            D=lcm(R.denominator,S.denominator)
            if R!=Fraction(3**j,2**k):
                assert seed<=D*(1+abs(S))*3**k
            checks+=1
assert checks==2550
```

## Next construction target

Instead of raw valuation counters or fixed periodically affine controls, attempt a marked multi-orbit register where a 3-adic difference between two positive states survives primary odd steps and is reset only by named mismatches. The four-mismatch basin compiler gives one exact conditional gate but erases the gap upon meeting. A universal simulator would need two independently renewable counters, a branch/return protocol with physical positive support, and a halting readout. No such finite-seed construction is established. This result makes the logarithmic or longer time overhead a specific search target, not evidence that Collatz is true.
