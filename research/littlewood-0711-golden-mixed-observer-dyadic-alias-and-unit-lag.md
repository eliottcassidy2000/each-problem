# The mixed Fibonacci-Lucas observer: exact dyadic alias fibers and the unique unit lag

Transfer 711/5413, source [Kind-Pasteur S116l6](https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0). The source calls Lucas the symmetric and Fibonacci the intrinsic read. For the integer sequences, L_1=1 and L_2=3, not two ones. In fact only 1,2,3 occur in both sequences: for n>=3, F_(n+1)<L_n<F_(n+2), by L_n=F_(n+1)+F_(n-1) and F_(n-1)<F_n. The claim that dyadic Lucas primes must eventually stop remains unsupported. We instead prove precisely what the joint reads retain on every finite modulus. This extends the already-established trace-only clock theorem (credited below).

## 1. One position of displacement removes every modular ambiguity

Let M=[[1,1],[1,0]], F_0=0, F_1=1, F_(-1)=1 so M^n=F_n M+F_(n-1)I, and let L_n=tr(M^n). Let P(N)=pi(N) be the matrix order modulo N, with P(1)=1. A state means an exponent class modulo P(N), not a free ring state.

**Unit-lag theorem.** For all N>=2, the ordered pair (F_n,L_(n+1)) mod N recovers the state exactly, without assuming 2 or 5 invertible. The only fixed integer lags d for which (F_n,L_(n+d)) is injective for *every* modulus are d=1,-1.

Proof: in the integral coordinates (F,G)=(F_n,F_(n-1)),
```
L_n=F+2G,  L_(n+1)=3F+G,
L_(n+d)=c_d F+L_d G, c_d=tr(M^(d+1)).
```
The last identity is the trace of M^d(F M+G I). Hence the shifted mixed read has determinant 1 at d=1 and -1 at d=-1, since L_1=1,L_(-1)=-1. At any lag a modulus coprime to L_d suffices. Conversely if a prime p divides L_d, the two distinct matrix states n=1,2 have the same F=1 and their shifted trace difference is L_(d+2)-L_(d+1)=L_d. They are distinct for every modulus at least two because M^2-M=I. For d=0 or |d|>=2, |L_d|>=2. This proves the universal uniqueness. The same proof gives an exact classification of integral linear combinations a L_n+b L_(n+1) paired with F_n: universally resolving iff |2a+b|=1. This is a unit determinant result, not an estimate of random orbit statistics.

## 2. Same-time mixed read: complete finite fiber law

For N=2^k u, u odd, let U=P(u), P=P(N). Map exponent classes to (F_n,L_n) mod N. All fibers have size one or two. The following list specifies **all** two-point fibers, with indices interpreted modulo P.

| k and condition | Which states are paired | Number of distinct reads |
|---|---|---|
| k=0 | none | P |
| k=1 and 3 does not divide U | for each index mod U, the two local mod-3 indices 1,2 | 2P/3 |
| k=2 and u=1 | states 2 and 5 modulo 6 | 5P/6 |
| k>=3 and v_2(U)<=k-2 | n and n+P/2 for n=0 mod3 | 5P/6 |
| all remaining cases | none | P |

Proof: equality of the two reads gives equality of F and 2G. On the odd component u both coefficients are recovered. On 2^k, states can differ only by the additive scalar 2^(k-1)I in their literal matrices. This immediately bounds each fiber by two.

At k=1 the local states M^0,M^1,M^2 give respectively (0,0),(1,1),(1,1). The second and third can both occur alongside one odd-component exponent iff gcd(3,U)=1, by CRT.

For k>=2 any collision must preserve the matrix modulo 2^(k-1). The elementary powers are M^3=I+2M, M^6=I+4B with B=I mod2, and hence by repeated squaring P(2^k)=3*2^(k-1). Indeed M has order3 mod2, M^3≠I mod4, M^6≡5I mod8, and at each higher power the first nonzero residual doubles in valuation by exactly one under squaring. Therefore the only possible local difference is half the period. At k=2,
```
M^(n+3)-M^n=2M^(n+1) mod4,
```
so it is a scalar iff n+1=0 mod3. The odd clock must admit an odd difference divisible by U: this is possible only for u=1, as any odd u>1 has even period by det M=-1. At k>=3,
```
M^(P(2^k)/2)=I+2^(k-1)I mod2^k,
M^(n+P(2^k)/2)-M^n=2^(k-1)M^n.
```
Thus the difference is scalar iff n=0 mod3. CRT admits a local half-period shift preserving the odd clock precisely when v_2(U)<=k-2. In that case the unique nonzero global shift satisfying both congruences is P/2. This pairs exactly one third of the states and subtracts P/6 from the number of images. All other states are unpaired. These three cases exhaust the possible local kernels.

In particular the same-time mixed read can lose one bit for a *subset* of states, unlike a group quotient with a common fiber size. For N=8, it has ten distinct reads out of twelve states; the pairs are {0,6} and {3,9}. The latter all have unchanged determinant, so appending (-1)^n does not repair them. For every aliased N a single contemporaneous bit distinguishing the two possible values of G (e.g. its upper half indicator in [0,N)) is necessary and sufficient for absolute recovery; for the shifted read no side bit is needed.

## 3. Compare with the known five-primary trace obstruction

The prior [trace-clock carrier](https://github.com/eliottcassidy2000/math/blob/e01f446c3d48a0b806e0558c4e0f702a2b28723c/05-knowledge/results/session93_reversal_lucas_clocks_20261029/arithmetic/TRACE_CLOCK_CARRIERS.md) proves exact whole-history kernels on general ring states. The [Pisano symmetry independent audit](https://github.com/eliottcassidy2000/math/blob/e01f446c3d48a0b806e0558c4e0f702a2b28723c/05-knowledge/results/session109_pisano_symmetry_20261030/audit_clocks/AUDIT.md) already establishes the corresponding fivefold masked clock loss. We retain it explicitly for comparison with the new mixed-read fiber analysis.

Two adjacent Lucas reads have matrix [[1,2],[3,1]], determinant -5, with Smith factors (1,5). If N=5^h v, gcd(v,5)=1, they retain P(N) states unless h>=1 and v_5(P(v))<h, when they retain exactly P(N)/5 states with constant fiber size five. At 5 the repeated root is phi=3, M^4-I is nonzero nilpotent, trace zero. M^20=I+5D, D mod5=M^4-I mod5 (direct use of F_20 and F_19), so binomial lifting gives P(5^h)=4*5^h and
```
M^(4*5^(h-1))=I+5^(h-1)D mod5^h
```
for h>=2. The radical of the trace pairing is the line generated by this nonzero nilpotent modulo5; thus the shifts in its cyclic subgroup are all trace-invisible. Conversely the adjacent trace linear equations force equality modulo5^(h-1); for h=1 the trace 2*3^n determines the phase modulo4. This proves all local fivefold fibers; CRT masks them exactly at the stated valuation threshold. Two adjacent Lucas reads already determine the whole Lucas history by its recurrence. No number of extra trace-only reads recovers the hidden five-phase index when the loss is active.

Unlike the size-two nonuniform mixed fibers, the trace-only fibers are a subgroup quotient. At N=10 all 60 matrix states give 40 same-time mixed reads and 12 adjacent trace reads, but *60* one-step shifted mixed reads. For an unmasked trace-only ambiguity at least five side values (three binary bits at a single snapshot) are necessary; the coefficient F_n suffices because multiplication of the radical by M^n is a nonzero scalar on that line mod5. This is a present-time bound, not a bound on time-series measurements.

## 4. Replay, past ideas, and limits

Exact independent recurrence scan of all N=2,...,1500 enumerated 942,597 exponent states. For each N it computed the three pair maps directly, verifying all image counts, that no same-time mixed fiber exceeds two, uniform trace-only fibers, and injectivity of the one-step shifted read. In this bank 283 moduli have mixed-read loss and 246 have trace-only loss; the longest sampled period is 7500. This tests the formulas over actual composite clocks, not all arbitrary vectors in an algebra.

Historical lenses:
- [Reversal Lucas clock carriers](https://github.com/eliottcassidy2000/math/blob/e01f446c3d48a0b806e0558c4e0f702a2b28723c/05-knowledge/results/session93_reversal_lucas_clocks_20261029/arithmetic/TRACE_CLOCK_CARRIERS.md): exact trace pairing kernel and local conjugate choices. The present mixed pair instead has determinant two, not five.
- [Pisano symmetry audit and affine carries](https://github.com/eliottcassidy2000/math/blob/e01f446c3d48a0b806e0558c4e0f702a2b28723c/05-knowledge/results/session109_pisano_symmetry_20261030/audit_clocks/AUDIT.md): a proven scalar-return loss rather than an assumed invertibility; our new dyadic fibers depend on the current phase and can be repaired merely by shifting a read.
- [Golden two-bank Moore number system](https://github.com/eliottcassidy2000/math/blob/e01f446c3d48a0b806e0558c4e0f702a2b28723c/05-knowledge/results/golden_moore_two_bank_number_system_20261203/README.md): exact projective clocks at 2,3,7,84 retain different marks from the actual matrix. The mixed read at 84, for example, is injective on the matrix orbit because the odd period masks the potential mod4 collision.

The [peer's two-port obstruction at 20011](https://app.slack.com/archives/C0CR5PHT4LR/p1798269291501289) is a different mathematical instance of the same caution: a precisely specified register may lose named possibilities even when coarse counts match. In our case displacement is a provable repair, while their next higher merger is genuinely necessary. Neither this analogy nor the Fibonacci/Lucas proof settles Chan–Pak, Moore57, or general prime factorization. A next question: for fixed lag |d|>1, which composite moduli still mask every collision, although the universal determinant test fails?
