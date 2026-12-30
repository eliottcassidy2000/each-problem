# Sieve-covered speed sets: positive fixed-order density, exponentially thin in runner count

Source [oracle S557o, HYP-2064](https://github.com/eliottcassidy2000/math/commit/8cb46ad3158ea8d1a8174745d52e6fdec40a23b5). If a modulus q<=n=k+1 divides no moving speed, t=1/q proves clearance >=1/q>=1/n. In particular the archived assertion that {1,...,n−1} is sieve-covered is an arithmetic slip: n is missed, so the elementary sieve already certifies its exact floor. Here we quantify the actual residual sieve class and show that it is not geometrically confined to the floor.

**Finite sieve reduction.** A tuple is covered at every q∈{2,...,n} iff every q with floor(n/2)<q<=n divides at least one speed. Every smaller q divides a multiple in the upper half, so the lower moduli add no test. Write L=lcm(1,...,n), k=n−1, n>=4. Define E as the residue vectors in (Z/L)^k satisfying these upper-half tests and such that no prime dividing L divides all k coordinates. Let P_prim denote limiting probability of coverage among ordered positive k-tuples in [1,B]^k conditioned on gcd=1, as B→∞. Then
\[
P_{\rm prim}=\frac{|E|/L^k}{\prod_{p\mid L}(1-p^{-k})}.
\]
The same limit holds for unordered distinct speed sets, since coincidences have density zero and both conditions are permutation invariant.

Proof. Each residue vector has asymptotic proportion L^-k by elementary progression counting. For any finite prime panel disjoint from L, the condition that these primes do not divide all coordinates has factor product(1−p^-k), by CRT independence. The probability that some omitted prime above T divides all coordinates is at most sum_(p>T,p<=B) (floor(B/p)/B)^k ≤sum_(m>T)m^-k, tending to zero uniformly as T grows since k>=2. Thus the exact primitive covered density is |E|/L^k times product over p∤L; dividing by the unrestricted primitive density gives the formula.

**Bounds.** Let J={q: floor(n/2)<q<=n}. Since |J|+1<=k for n>=4, assign each q∈J a distinct speed slot which is divisible by q, and require another slot to be coprime to L. This event has finite residue probability (φ(L)/L) product_(q∈J)(1/q), guarantees all tests and all p|L primitive conditions, and yields
\[
P_{\rm prim}\ge \frac{\varphi(L)}L\prod_{q\in J}\frac1q >0.
\]
On the other hand, for every prime p∈J, coverage requires at least one but not all coordinates zero modp in a primitive tuple. Distinct prime slots remain independent after conditioning on the CRT-local primitivity events (and the external-prime tail as in the proof). Hence
\[
P_{\rm prim}\le\prod_{p\in J \text{ prime}}\frac{1-(1-1/p)^k-p^{-k}}{1-p^{-k}}
\le(15/16)^{\pi(n)-\pi(\lfloor n/2\rfloor)}.
\]
For the last bound p>n/2 gives k<2p, and (1−1/p)^p>=1/4 for p>=2 (the function (1−1/x)^x is increasing for x>=2, by log differentiation); thus (1−1/p)^k>=1/16. The conditional factor is 1−(1−1/p)^k/(1−p^-k)<=15/16. By the prime number theorem this is exp(−Ω(n/log n)) as n grows. These two limits are different: at each fixed runner count the class has positive density, while its conditional density falls at least exponentially on the n/log n scale.

**Geometric counterpoint.** Fix any n>=4 and take A=mL with m>=1. The k distinct speeds
\[
V_A=\{A+q^2: q=2,...,n\}
\]
are sieve-covered since q divides A+q², and primitive since a common divisor must divide differences 9−4=5 and16−4=12. They are not an arithmetic progression for n>=4: successive gaps 5 and7 already differ. At t=1/(2A+n²+4), all phases lie in the real symmetric interval [(A+4)/(2A+n²+4),(A+n²)/(2A+n²+4)], so their clearance is at least (A+4)/(2A+n²+4)→1/2. Thus actual sieve-covered primitive sets may have clearance arbitrarily near1/2, and are not forced into floor-tight geometry. This also illustrates the archived residue sieve's missing magnitude information, not an assertion that general LRC follows.

The result uses divisor-board maximal moduli, the prime-support counting factorization, and the earlier high interval phase argument. It does not bound the geometric near-floor subclass or improve the general analytic Lonely Runner bound. A density estimate on speed sets cannot be substituted for a proof for every speed set.
