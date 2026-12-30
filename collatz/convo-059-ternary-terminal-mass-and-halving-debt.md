# Corpus passage 59 — ternary terminal mass versus binary halving debt

Source coverage: `convo.md`, passage 59, lines 32338–33035, byte range [774426,790417), SHA256 7ac089c6eee7c6e62cc50d102257ccf477d4f8e99fc7f8ed53a613bc8b10e4aa. Read the entire range and verified hash. This is a mathematical extension, not a transcript reproduction.

## The theorem: exact terminal address law

Let the signed accelerated maps be f_k^s(x)=(3x+s)/2^k, s∈{+1,−1}. First consider the positive sign. For a Haar-random odd 2-adic starting point, the successive valuations K_i=v₂(3u_i+1) are independent and P(K_i=k)=2^{-k}, k≥1. Proof: specifying the next odd output modulo 2^t and an exact k specifies exactly one input residue modulo 2^(t+k), since 3 is a unit. In particular each cylinder of valuations has measure 2^{-sum k_i}; this concerns the distribution over initial seeds, not time averaging on one positive integer.

Each f_k is 3-adically contracting by 1/3. For r≥1, after at least r steps the distribution of the terminal residue mod 3^r depends only on the last r independent K's, and is independent of the initial 3-adic residue. This assertion can be used without treating the initial Haar 2-adic point as a 3-adic number: the residue of the formal affine output has initial coefficient divisible by 3^r, so every integer with those valuation marks has the same residue.

Write p_r(y) for the resulting distribution. Put p_0(0)=1, d=3^r, L=2·3^(r−1), the order of 2 mod d (by the binomial theorem/LTE). Sum the infinite geometric weights over k mod L:
    
    p_r(y) = [Σ_{k=1}^L 2^(L−k) p_{r−1}((2^k y−1)/3)]/(2^L−1),

including only k with 2^k y≡1 mod3, and reading the predecessor mod 3^(r−1). This is an exact integer-address recurrence. The unit masses mod3 are p₁(1)=1/3, p₁(2)=2/3. More generally p_r(y/2)=p_r(y)/2 when y≡2 mod3: shifting odd k to the following even k pairs the same predecessor and halves its weight. The two ghost residues −1 and −1/2 therefore have masses in ratio two at every depth. The negative sign is the reflected law p_r^−(y)=p_r^+(−y).

## A uniform block bound sharper than the single-step 11/21

Define c_b=max_{3∤y mod 3^(b+1)} p_{b+1}(y)/p₁(y mod3), so c₀=1. For any r≥b+1, put M_r=max_y p_r(y)/p₁(y mod3). Then M_r≤c_b M_{r−b}. Indeed for a fixed last b-word, its composite is 3^b x/2^S plus a rational 3-adic translation, so a given y either has no predecessor x or determines a unique residue x mod 3^(r−b). Replace its mass by M_{r−b} p₁(x mod3). The sum of weights of these last b-words, with this coarse predecessor mass, is exactly p_{b+1}(y mod 3^(b+1)); the congruence on the affine numerator and predecessor mod3 only depends on this coarser y. Thus c_{a+b}≤c_a c_b. This improves the naive maximum class mass approach: it keeps the named ternary address.

Exact rational replay gives:
    
    b   c_b (exact for first three)                          maximizing odd-output address
    0   1                                                    2 mod3
    1   11/21                                                8 mod9
    2   23285/87381                                          26 mod27
    3   808261435137035/6004799503160661                       80 mod81
    4   132049709407130204450159969664352586690991447029 /
        1948668849774537224271579776955044026207910057301       242 mod243

Here “odd-output address” means the residue reached by odd k, not numerical parity of the representative in Z/3^r. The corresponding maxima on y≡1 are exactly y=(3^r−1)/2, half the mass. Uniqueness through r=5 follows by comparison of integer numerators. At b=4, c_4^(1/4)≈0.5102110401, strictly less than 0.511. Therefore for all r≥1, *every named terminal residue* has probability at most (2/3)c_4^floor((r−1)/4) c_((r−1) mod4), in particular O(0.511^r). The all-one valuation word is a certificate of p_r(−1)≥2^(-r), since f₁ fixes −1 and the composite coefficient is divisible by 3^r. Consequently the maximum exponential rate is between 1/2 and 0.510212 (from submultiplicativity and the four-step bound). The claim that the ghost is the maximum at *every* r, or that the precise exponential rate is 1/2, is not established.

Exact replay (Python, arbitrary integers; all 363 residues through r=5):
```python
from math import gcd
P, den, M = [1], 1, 1
for r in range(1,6):
    n, L = 3*M, 2*M
    Q = [0]*n
    for k in range(1,L+1):
        v = pow(pow(2,k,n),-1,n)
        w = 1 << (L-k)
        for x,a in enumerate(P):
            Q[((3*x+1)*v)%n] += a*w
    den *= (1<<L)-1
    assert sum(Q)==den and all(Q[j]==0 for j in range(0,n,3))
    for y in range(2,n,3):
        assert 2*Q[(y*pow(2,-1,n))%n]==Q[y]
    for a,y in [(1,(n-1)//2),(2,n-1)]:
        assert all(Q[j] < Q[y] for j in range(a,n,3) if j!=y)
    A,B=3*Q[-1],2*den
    g=gcd(A,B)
    print(r,A//g,B//g)
    P,M=Q,n
```

The code uses exactly 14,762 weighted source terms across the five depths (2Σ_{j=0}^4 9^j), and sums are exact. The lower bound shows that terminal distributions are not approaching uniformity on growing ternary levels (uniform class mass 3^-r). Binary typicality and ternary terminal-address typicality cannot be interchanged.

## Relation to the halving target

The clipped valuation variable min(K,3) has mean 7/4 and generating function Z(z)=z/2+z²/4+z³/4. For independent valuations, Chernoff bounds for any a<7/4 give
    
    P(Σ min(K_j,3)≤am) ≤ inf_{0<z<1} (z^(−a) Z(z))^m.

The same exact recurrence also computes a *joint* terminal/debt bound: weight the k-transition by 2^-k z^min(k,3), sum over its exact residue period, and normalize by Z(z). Call its r-level law p_{r,z}. For r≤m,
    
    P(Σ min(K_j,3)≤am, u_m≡y mod3^r)
    ≤ z^(−am) Z(z)^m p_{r,z}(y).

Proof: Markov on z^Σ, independent prefix contributes Z(z)^(m−r), suffix determines the endpoint and contributes Z(z)^r p_{r,z}. For rational z this is an exact rational matrix after collecting the k=1,2 terms separately from the geometric tail k≥3. The formula genuinely retains the named output address in addition to the binary aggregate. Its scope is a cylinder measure, not a deterministic bound for all n. The obstruction to a universal Collatz proof is still converting this exponentially small family of cylinders into exclusion of a single exceptional natural trajectory. The constant 7/4 is not a pointwise dynamical lower bound.

Connections:
- [The original eighth wedge and cubic address](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md) distinguishes a binary table address from the value inside.
- [Octal carry/prime-three gate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/OCTAL-CARRY-PRIME-THREE-COLLATZ.md) requires both CRT marks mod48. The preceding kernel makes the prime-three mark literal at arbitrary depth, rather than merely recording mod8.
- [F=U+S divisor decomposition](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/trijection_reset_20261020/arithmetic.md) illustrates the difference between exponent addresses and proper-divisor fibers; here a positive mass is accumulated over many named k lifts of a single ternary endpoint.
- Peer's [golden automaton periodic core](https://github.com/eliottcassidy2000/each-problem/commit/3fbeb49efbacc013d4fb9368181e68f85be1f653) uses an exact order on residue lifts and separates transient addresses. Here the order is 2·3^(r−1), and geometric summation turns an infinite clock into a finite exact transition. The Chan–Pak holes 1 and 8 mod9 are reflection partners of the ghost fixed points; the resulting mass estimates are not Hamilton-path realizability theorems.
