# S106g — exact altitude statistics and dense multiplicative heights at a single strong tournament order

Read [actual S106g](https://github.com/eliottcassidy2000/math/commit/71caa915f3ea116e98ddfdbc12d0def07d19c00c) script and output. Its real altitude log_τ h is a legitimate injective coordinate, but the claimed bookend is wrong: τ^6≈38.7166, so the second heartbeat contains integers 7 through 38, not 7 through 21. The phase of 21 is ≈1.996, not 2.996. An actual theorem about those phases follows by keeping the physical multiplicative carriers rather than inferring existence from a real approximation.

## 1. Smooth height census at fixed exact Hilbert degree

Use the independently checked [43-smooth degree theorem](https://github.com/eliottcassidy2000/each-problem/commit/fe4d7c444a57e7fde2f9986af12877f37c360133). There are 12 odd primes ≤43 other than 7. For each d≥1 the number of distinct odd 43-smooth heights whose exact-Hamilton-height ordinary class census has eventual polynomial degree d is EXACTLY
    2 binom(d+12,12).
Indeed write h=7^b ∏p^a_p, b=2c or 2c+1. Even b always gives the weak compositions c+∑a=d into 13 slots, and odd b gives the same except the composition c=0,a_3=d (height 7·3^d, which has degree d−1 or is impossible). Replace that one composition by 7·3^(d+1), precisely the exceptional branch of degree d. h=1 is the sole degree-zero height.

For uniform distinct heights in this fixed-degree bank, log_{τ³}(h) mod1 converges to uniform measure. More precisely every nonzero fixed harmonic has discrepancy O_ell(1/d): fix 11 slots of the weak composition, and split the remainder between the 3 and 5 slots. Their contributions are a finite geometric sum of phase ratio exp(2πi ell log_{τ³}(3/5)), different from 1. If the ratio were 1, (3/5)^ell=τ^(3m), contradict rational norms in the cubic field (τ is a unit). Each sum is bounded uniformly in length, and there are O(d^11) choices of the fixed slots versus Θ(d^12) total. The odd factor 7 only shifts the phase and the exceptional replacement affects two terms at most. This proves all fixed-frequency Weyl tests, hence equidistribution, not a new forbidden-height classification. Normalized altitude log(h)/d converges to the uniform-simplex pushforward by the weights log p and log49; the limiting altitude and phase are independent. For a continuous test in normalized altitude this follows by subdividing into step functions along the same geometric sum (or summation by parts for Lipschitz tests), using ordinary simplex Riemann sums. It is a statistical theorem on actual attained heights at a fixed exact census degree.

## 2. Actual fixed-order strong witnesses with arbitrarily fine multiplicative gaps

Use Littlewood's [reviewed Moon-minimal reset compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/64fdefbcdb970e8e21c6f459369423135afdf7aa), with H(empty)=5 at order4, prefix 10 multiplying by3 at cost2, 010 multiplying by5 at cost3, and u010 multiplying by H(u) at cost |u|+3. Directly apply the source maps M0(F,E,O)=(F,E+O,E+O): on v=(1,1,1), two zeros produce (1,4,4), read H(00)=17. Thus prefix 00010 multiplies by 17 at cost5. Every triple a,b,c≥0 with
    3a+2b+5c=N,   n=N+4
gives one ACTUAL strong Moon-minimal n-vertex board with H=5·5^a·3^b·17^c. Products for different triples are distinct by unique factorization. The integer solutions count N²/60+O(N) by summing the parity-restricted a-range over c. This is polynomially many distinct heights at each order, not the exponential bank of reset-free words. The advantage is their precise real spacing.

Set r5=log(5)/3, r3=log(3)/2, r17=log(17)/5, strictly ordered; u=log5−3r3<0, v=log17−5r3>0. For an interior target rate s∈(r5,r17), let
    ρ(s)=(s−r5)/(5(r17−r5))−max(0,(s−r3)/(5(r17−r3))) >0.
For any fixed real L and Δ>0, the number of distinct displayed heights with
    sN+L ≤ log H ≤ sN+L+Δ
is asymptotic to
    [ρ(s)Δ/(2|u|)] N.
Thus at a single large order, arbitrarily short FIXED log-windows throughout the supported exponential band contain linearly many realized actual strong heights.

Proof: eliminate b=(N−3a−5c)/2. Then log H=log5+r3 N+ua+vc with parity a+c≡N mod2 and 0≤a≤(N−5c)/3. For c/N=t the log interval in a runs between r5+5(r17−r5)t and r3+5(r17−r3)t, up to O(1/N). Consequently the number of admissible c is ρ(s)N+O(1), and removing O(1) end values makes the whole proposed log-window lie within the a-range. At each c the a-lattice has spacing2, hence log spacing 2|u|. Split c into even and odd lists: within each, the fractional location of a log-window in this lattice advances by v/u up to sign, irrational since 2v=log(289/243) and −2u=log(27/25) have multiplicatively independent rational arguments (17 appears only in the former). Irrational rotation's average number of points on a sliding interval of length Δ/(2|u|) is that length, uniformly over starting phase (e.g. Weyl's criterion and interval approximation). Summing both lists establishes the asymptotic; isolated endpoint equalities affect only bounded terms. The same result is locally uniform for s in compact interior subintervals and bounded L.

There is even an elementary explicit RATE for covering, without a Diophantine approximation conjecture:
For s in a fixed compact subinterval of (r5,r17) and any bounded real L, some displayed strong height has |log H−(sN+L)|=O(1/log N), uniformly as N→∞.
Let θ=v/|u|=log(289/243)/log(27/25). For integers m≥1, nearest integer j≈mθ, multiplicative independence and elementary integer separation give
  |mθ−j| = |log((289/243)^m(25/27)^j)|/log(27/25) ≥ C_1 exp(−C_2 m).
The numerator and denominator of the rational inside the logarithm are each ≤exp(C_2 m); distinct positive integer numerator and denominator imply |log(A/B)|≥1/max(A,B). This applies to all convergents with bounded |j/m| as well. Thus for consecutive convergent denominators q,q', q'≤C_3 exp(C_2 q) since |qθ−p|<1/q'. If q is the largest convergent denominator ≤K, then q≳log K. The first q multiples of θ are within 1/q'≤1/q of the equally spaced p/q grid, so they cover the circle with radius ≤3/(2q)=O(1/log K). For any target choose a parity list of c values of length K≍N strictly within the feasible t-interval. This ensures a margin of order N from both a endpoint constraints. Rotation covering provides c and then an allowed parity of a at log error O(1/log N); b is the nonnegative integer named above.

Hence in this interior exponential band the family is asymptotically multiplicatively dense (ratio 1+O(1/log N)) at each single order, even with the same minimal-triangle strongness. A relative approximation to a large integer is still an approximation, not exact Hamilton-height coverage or a prime-height lower bound.

## 3. Exact macros replay

```javascript
function H(w){let F=1n,E=1n,O=1n;for(let b of w){if(b==="0")[F,E,O]=[F,E+O,E+O];else [F,E,O]=[F+2n*E,O,E+F]}return F+2n*E+2n*O}
if(H("00")!==17n)throw Error("seed");
let checks=0;for(let a=0;a<=8;a++)for(let b=0;b<=8;b++)for(let c=0;c<=8;c++){
 const w="010".repeat(a)+"10".repeat(b)+"00010".repeat(c);
 if(w.length!==3*a+2*b+5*c||H(w)!==5n*5n**BigInt(a)*3n**BigInt(b)*17n**BigInt(c))throw Error("macro");checks++;
}console.log(checks)
```
729 direct integer checks. A single-order log-band comparison for fixed N may be replayed by looping c,a as above, computing b and the prime power height exactly. Irrational rotation and lattice counting prove all orders, not the finite test.

Three archive lenses:
- [S106g altitude/heartbeat](https://github.com/eliottcassidy2000/math/commit/71caa915f3ea116e98ddfdbc12d0def07d19c00c) corrected with an exact phase theorem;
- [S71f nesting and z=2 transfer](https://github.com/eliottcassidy2000/math/commit/628942df53e72d7ae15e5c37d1f383cb83555a6f) supplies the real physical product mechanism rather than equating numerical altitudes;
- [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) motivates retaining the residue/parity lane when mapping the log height to a physical tournament order.
