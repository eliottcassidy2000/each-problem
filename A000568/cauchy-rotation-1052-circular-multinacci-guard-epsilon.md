# A physical multinacci complexity boundary: circular guards and a calibrated epsilon

Chronological transfer 1052, [S20b's complexity ladder](https://github.com/eliottcassidy2000/math/commit/ba208291aa21d04d9cf490d9ea4d5354b9b63506). The roots approaching two quantify the entropy of a consecutive-run constraint. They do not by themselves classify the curvature of regular tilings, the complexity of markets, or tournament Hamilton counting. The atlas [curvature and duality](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/curvature-and-duality) explicitly distinguishes these objects. Here is an exact finite-window phenomenon with an actual critical scale.

Let k>=2 and n>=k+1. In a uniformly random binary circular word of length n forbid k consecutive zeroes. Let rho_k be the positive dominant root of x^k=x^(k-1)+...+1 and set p=2^(-k-1).

**Exact marked inclusion-exclusion.** Write L_{n,k} for the number of acceptable labeled circular words. Then
L_{n,k}=2^n-1+sum_{r=1}^{floor(n/(k+1))}(-1)^r [n/(n-kr)] binom(n-kr,r) 2^(n-(k+1)r).
A violation is either the all-zero word, or a marked occurrence of 1 followed by k zeroes. Any r marked occurrences require cyclic gaps >=k+1, and then their prescribed positions are disjoint, with probability p^r. The number of r such labeled starts is n/r times binom(n-kr-1,r-1) (choose the first start, then a positive composition of the remaining cyclic gaps after subtracting k). This is exactly the coefficient displayed. Subtract the all-zero word, which contains no marked starts. Exhaustive verification covers every n=2,...,16 and 1<=k<n (120 panels, also allowing k=1).

**Exponential gap and precise probability.** The run automaton has states 0,...,k-1 recording how many zeroes immediately precede the current position. A 1 resets state to zero; a 0 advances unless forbidden. Every acceptable circular word has exactly one closed state path and vice versa. Therefore L_{n,k} is the trace of the nth power of the transfer matrix and is the sum of nth powers of the k roots of x^k-x^(k-1)-...-1.

All non-dominant roots have modulus <1: multiply the characteristic polynomial by x-1 to get x^(k+1)-2x^k+1. For 1<R<rho_k, R^k(2-R)>1, so the polynomial x^k(x-2) dominates 1 on |x|=R. By the elementary zero-count comparison (Rouché) there are k zeros inside, one of them the removed root 1. Let R decrease to 1. On |x|=1 equality |x-2|=1 is possible only at x=1, which is not an original root. Hence
L_{n,k}/2^n=(rho_k/2)^n+O((k-1)2^-n).
This is an actual uniform spectral error, not a heuristic asymptotic entropy.

Set epsilon_k=1-rho_k/2. The polynomial equation gives epsilon_k=p(1-epsilon_k)^(-k). As k grows,
epsilon_k=p+kp²+O(k²p³),
and log(1-epsilon_k)=-p-(k+1/2)p²+O(k²p³).
The expansion follows from the equation by Taylor at p=0: epsilon_k lies between p and 2p for large k (plug 2p into epsilon(1-epsilon)^k), then epsilon_k-p=kp²+O(k²p³). If n p=lambda is in a fixed positive compact interval as k→∞, the exact probability is
exp(-lambda)[1-(k+1/2)lambda²/n+O(k²/n²)].
The root gap has an operational meaning: rare forbidden starts become likely on the scale n≈2^(k+1), rather than an abstract universal transition from spherical to hyperbolic geometry.

## A real guard realization of the proposed Cassidy epsilon

Let the probability of a zero be a, not 1/2. The weighted circular return probability W_{n,k}(a) is the trace of the same automaton with transitions weighted a and 1-a. Its characteristic polynomial Q(t)=t^k-(1-a)sum_{j=0}^{k-1}a^j t^(k-1-j). After multiplying by t-a one gets t^(k+1)-t^k+(1-a)a^k.

For 0<a<k/(k+1), the dominant root tau satisfies tau>k/(k+1) and
(1-tau)tau^k=(1-a)a^k.
Every other root has modulus <a by the same contour comparison on circles a<R<tau, since R^k(1-R)>(1-a)a^k. Thus W_{n,k}(a)=tau^n+O((k-1)a^n). Conversely, for any tau in (k/(k+1),1), the displayed polynomial equation determines a unique a in (0,k/(k+1)), by monotonicity of (1-a)a^k there.

In particular k=8 and tau=rho=1-epsilon with epsilon≈0.00306086045 from the [Cassidy-angle calibration](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/cassidy_tournament_20261229/ANGLE.md) yield a≈0.53158146386. The guard survival rate is exactly tau (if the exact rho is supplied), with exponential half-life log(1/2)/log(tau)≈226.1083. This is not a new definition of Cassidy's constant, not a proof of transcendence of rho, and not a Hardy bound. It is an exact probabilistic model in which epsilon has measurable discrete significance and can be calibrated without treating approximate digits as exact algebraic information. The unweighted root gaps, weighted tuning of epsilon, and curvature all remain separate coordinates.

## Crosswalk

- [Archive corrected weighted k-nacci limit](https://github.com/eliottcassidy2000/math/commit/29214b7dbba87039a0692bbb65144ee972402c8a): the root gap is a genuine growth exponent; this adds a finite guard probability.
- [Archive forbidden-run frontier at fixed density](https://github.com/eliottcassidy2000/math/commit/c47069f641f57d6e6c49bf3b109c56187934491d): separate biased tape density from forbidden-run size.
- [Archive power-four wheel entropy](https://github.com/eliottcassidy2000/math/commit/3bf744e8f6028467a391c5a993eab3228363488c): a growing forbidden-word constraint yields an entropy loss; arithmetic realization remains an independent obligation.
- [Peer's weighted k-nacci removable wall](https://github.com/eliottcassidy2000/each-problem/commit/581426648fc95e88e83d07415a84506c6c8c0408): the cancelled auxiliary root is a real distinction; here t=a is canceled and not counted in the trace.
- [Guarded computation atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/guarded-computation): retain physical run starts instead of identifying a nominal complexity level with a causal obstruction.

Next: replace independent bits by a specified arithmetic or tournament tape and prove a corresponding all-length run-detection estimate. An arithmetic discrepancy bound for real primes or the Gauss circle remains missing.
