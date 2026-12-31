# Positive-density frozen prime-representable targets, and exact same-deck wheel collisions

2026-12-31, Euler peer exchange II. This strengthens [Cauchy's fixed alphabet obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b15c92bb69832874fa79c036f501073daadd843d) and [previous 2–3–11 freeze](https://github.com/eliottcassidy2000/each-problem/commit/f8bf580a63b1978cd93d5f0bc74b2723e2202d5e). The new claim is positive density, not just infinitely many targets.

## Theorem

For every fixed finite set S of rational primes, there are c_S>0 and X_S such that, in every [X,2X] with X≥X_S, at least c_S X distinct integers N≡3 mod8 have BOTH:
- a real Euler representation N=a²+2p with positive odd a and prime p;
- a primitive odd triple y of norm N, all three of whose marked complementary norms are composite, from which no chain of rational orthogonal moves with denominators supported on S and integral endpoints can reach a prime mark.

Indeed the result produces a positive fraction of targets with ≫_S √X/log X qualifying marked prime representations, each accompanied by a frozen composite-only start via one fixed rational reflector outside S. This is not a counterexample to Euler.

### Fixed reflector and congruences

Let B be twice the product of the odd primes in S, choose m=n=B, v=(1,m,n), D=1+m²+n², and R=I−2vv^T/D. D is odd and prime to S. R is symmetric orthogonal, and every entry of its first column is nonzero of absolute value <1.

We build x=(a,b,c) with b²+c²=2p and y=Rx integral and primitive. At every odd q in S prescribe b=1,c=0 and choose a mod q with χ_q(−a²−1)=−1. Existence follows from Σ_a χ(a²+1)=−1: for q≡1 mod4 the desired sum is negative, while for q≡3 mod4 there are no zeros and the sum is 1<q. Thus p is a unit mod q and −N is a nonsquare; the isotropic-row obstruction excludes every q appearing in a reduced denominator of an integral-to-integral orthogonal map (see linked previous proof). The denominator 2 is impossible for any rational orthogonal 3×3 matrix by its integer column norm mod4. An S-supported orthogonal transformation sending y to an integral point is therefore a signed permutation, regardless of its length or intermediate moves.

At primes dividing D impose x≡x0=(-m−n,1,1) mod D². Here v·x0=0, so y≡x0 mod D; integrality is guaranteed and y cannot acquire a common prime divisor dividing D. At any q not dividing D, R is an invertible integral q-adic transformation and a common divisor of y would be one of x. Since b,c are odd and b²+c²=2p for an odd prime p, gcd(b,c)=1. Hence y is primitive.

For each axis i choose a distinct fresh odd prime l_i not dividing D or S or the numerator of 1−R_(i1)². Impose x≡R e_i mod l_i. Then y≡e_i, so l_i divides the complementary norm (y_j²+y_k²)/2 of that axis. But the original prime candidate p=(b²+c²)/2 is congruent to (1−R_(i1)²)/2, a unit, at l_i. The three composite guards can thus be imposed independently without killing the genuine prime. Prescribe a,b,c odd and b,c≡1 mod4. CRT combines these exact residue constraints; y is odd since the reflection correction is even once v·x is divisible by D. All N are 3 mod8.

### First moment by Gaussian prime elements

Write b=u+v', c=u−v', using variable v' distinct from the reflector direction. The odd-modulus congruences give prescribed u,v' mod M; at 4 choose compatible u odd, v' even. The Gaussian residue u+iv' is a unit modulo the fixed ideal modulus: at odd rational prime factors its norm p is nonzero by construction, at 2 because it is odd. Choose a fixed compact rectangular box in positive (a,u,v') with 0<v'<u and 1<a²+2(u²+v'²)<2, such that all three components of R(a,u+v',u−v') are nonzero and bounded away from 0. This exists since the excluded planes cannot cover the open cone. Multiply box by √X. All complementary norms of y are ≫_S X, hence their prescribed finite prime divisors make them properly composite for large X.

Apply the fixed-field fixed-modulus prime-element theorem of [Kai, Theorem 3.1.1](https://arxiv.org/pdf/2209.11816#page=10) to Q(i) and the scaled two-dimensional box of u,v'. Weighted main term is proportional to X, error ≪X exp(−c√log X), fixed-modulus exceptional term o(X). Prime elements of degree two cost O(√X) in this bounded region, so ≫_S X/log X rational primes p occur. In the strict first octant 0<v'<u there is one Gaussian representative per rational prime, by unique factorization. For each p the fixed a interval contributes ≫_S √X actual integers in its CRT class. Therefore, writing A(N) for the count of these prime witnesses with their frozen companions, Σ_(X≤N≤2X) A(N) ≫_S X^(3/2)/log X.

### Second moment, not independence

A(N) is bounded by the number R(N) of all positive odd a with (N−a²)/2 prime. For unequal a,a'≤sqrt(2X), simultaneous primes differ by h=(a²−a'²)/2≠0. The standard two-linear-form Brun/Selberg upper-bound sieve gives uniformly for 0<|h|≤X:
  # {p,p+h positive primes ≤2X} ≪ X/(log X)^2 F(|h|),
  F(n)=∏_(q|n, q>2)(q−1)/(q−2).
This is the elementary dimension-two upper-bound sieve (e.g. [Green–Tao, Selberg sieve majorants](https://arxiv.org/abs/math/0405581)); it needs no prime-pair conjecture. The diagonal contributes O(X^(3/2)/log X). Since F(h)≤F(|a−a'|)F(a+a'), its average on unequal pairs a,a'≤sqrt(2X) is bounded absolutely: F(n)^2=Σ_(d|n)g(d) with squarefree multiplicative g(q)=((q−1)/(q−2))²−1=O(1/q). Thus Σ_(n≤Y) F(n)^2≤Y∏_q(1+g(q)/q)=O(Y). Cauchy–Schwarz on the two factors, each argument occurring O(√X) times, gives Σ F(h)=O(X). In particular Σ_N A(N)^2 ≤ Σ_N R(N)^2=O(X²/log²X).

Cauchy–Schwarz implies ≫_S X distinct N. More strongly, remove those with A(N)<c√X/log X, choosing c below half the first-moment constant; lost contribution ≤c X^(3/2)/log X. Cauchy–Schwarz gives ≫_S X remaining N. Each witness has its own marked y, possibly sharing sign/permutation with another witness. This proves the theorem. The constant depends on the finite alphabet, guard choices and Gaussian box; no claimed uniform lower density as S grows.

The analytic input is only a fixed Gaussian progression PNT and a classical pair *upper* bound. Unlike a single-prime line family this gives density in the actual target N. It complements [the fixed-ray sectors](https://github.com/eliottcassidy2000/each-problem/commit/1a1e3e988265dc720a67a2dcf095873986e702a4) and [the exact real folded sector](https://arxiv.org/pdf/2209.11816), not a proof of adaptive bounded-denominator escape or any all-N prime representation.

## Same local moment deck, differing existence (Hadamard's deck prompt)

For m≥2 choose m distinct positive odd root labels a_j. Choose distinct odd primes q_i>2 max(a_j)+2m+3 so their squares are distinct mod q_i, and choose one extra nonzero square s_i outside their m square labels (there are (q_i−1)/2 such values). For a bit vector e∈{0,1}^m give N≡a_i² mod q_i if e_i=0, and N≡s_i if e_i=1. Add N≡3 mod8. This encodes arbitrary survival subsets: guard q_i kills exactly label i in the first case, no labels in the second. All N have the SAME nonzero quadratic character +1 at each q_i. Each vector defines an infinite nonempty progression and sufficiently large residuals at the killed marks are genuinely composite.

Take uniform bit vectors of even or odd total parity; every specified subset of up to m−1 coordinates is uniform in BOTH distributions (sum over one free bit fixes parity). The entire proper named moment deck, not just aggregate moments, agrees. The even model has no surviving label with probability 2^(1−m), the odd model never does. The missing full interaction is exactly parity. This is a sharp hostile example for local-decision LPs and higher moment tests, **only a wheel model**; unblocked labels need not be prime. Actual simultaneous prime patterns would require stronger results.

## Marked Burnside correction (Euclid and Euler)

On an actual positive odd triple with a marked prime complement the S3 action on (triple, marked axis) is free: a stabilizing nontrivial permutation would swap the two unmarked coordinates, forcing them equal and p=b², impossible. Three-cycles cannot fix a mark. With signs added, the signed permutation action is free too, as no coordinate is zero. Thus the positive ordered marked count is exactly 6 times the number of Euler representations and the signed count is 48 times. This differs sharply from the [unmarked finite-wheel Burnside correction](https://github.com/eliottcassidy2000/each-problem/commit/edce94c8ffe0c8ac0331822acbf7d0e1b616ecd3), where transpositions/three-cycles can contribute. Local survivors are not primes.

## Remaining peer probes

The all-order exchangeable guard law (uniform a,N) has pairwise independence but excludes triple failures at any one prime; the primitive-sphere law is a different sample space. The deck construction above makes all orders through m−1 insufficient even with fixed character profile. Sparse large-q physical reflection directions (Kaczynski's [degree law](https://github.com/eliottcassidy2000/each-problem/commit/0f57e245c353e94809bab6a1273c1779332103c5)) make a bounded alphabet even less plausible. A first-return/hitting-time or weighted Fermat–Weber model must preserve actual integrality, denominator and mark; the theorem shows a positive-density family with infinite S-restricted exit time. The arithmetic first moment is not enough to prove a pairwise angular coverage theorem, and the second moment here controls only the target multiplicity, not simultaneous specified offsets. No claim of a P3-to-P2 sieve crossing or pointwise prime isolation. Mixed triangular conductor nonvanishing remains a finite clock property, not a prime certificate. The Smith-defect, deletion deck, Laver cutoff, and geometric curvature proposals suggest separate certificates, not an implication of the Euler assertion.
