# Transfer 656 — S90m: fractional Cayley marks versus exact binary information costs

Historical source https://github.com/eliottcassidy2000/math/commit/aac4f81350c7f29a24b682e51911cb4c41b48749. The equation Q=(1+x)/(1-x), arctanh(x)=log(Q)/2 is exact; the archive's identification of this coordinate with the information supplied by a binary decision is not. This note gives an exact physical fair-coin observer for every rational fractional mark, including its optimal reading tails and its bounded-budget arithmetic obstruction.

## 1. Three distinct observables
Write the preferred orientation probability as p=Q/(1+Q), x=2p-1, and b=log2(Q)/2. This gives x=tanh(b log 2) exactly, but b is half a log-likelihood ratio, not mutual information. In the binary symmetric experiment with a uniform hidden orientation and a reported orientation correct with probability p, the mutual information is
I=1-h2(p), h2(p)=−p log2 p−(1−p)log2(1−p).
For Q=sqrt(2), p=2−sqrt(2), x=3−2sqrt(2), the Cayley mark is b=1/4, actual log-odds is 1/2, and I≈0.02133991564984 bits. The entropy of the emitted bit is ≈0.97866008435016 bits. In particular, no conservation claim for Shannon information follows merely from determinant-one eigenvalue moduli.

Near zero, 1-h2((1+x)/2)=x²/(2 log 2)+O(x⁴)=(log 2)b²/2+O(b⁴). Likelihood grows linearly, information initially quadratically. Repeated independent measurements about the same hidden orientation cannot reveal more than one bit total even though signed log-likelihood ratios can be summed without bound.

## 2. Algebraic degree of the fractional mark
Let log2 Q=a/d reduced with d>=1, a any integer, so Q=2^(a/d), b=a/(2d). By taking the reciprocal it is enough to consider a>=0. For a>0, coprime (a,d), the degree of Q over Q is d: let f be its minimal polynomial of degree e, with roots among the roots of X^d-2^a. The product of its roots has absolute value 2^(ae/d) and is a rational integer (Q is an algebraic integer). Unique factorization forces d|ae, so d|e and e=d. The change of variables p=Q/(1+Q), x=(Q−1)/(Q+1) is invertible over Q, hence both have the same degree d. For negative a use the reciprocal and p↔1−p. In particular exact finite rational odds cannot realize fractional log-odds except integer ones.

Even for a nonzero integer mark log2 Q=a, p=2^a/(2^a+1) for a>0 (or its complement), with odd reduced denominator, so p is not dyadic. Thus among all rational log-odds marks, only a=0 gives a dyadic event probability.

## 3. Exact optimal fair-coin budget
Model an observer as a deterministic, possibly infinite prefix decision tree reading independent fair bits, ending almost surely with a Bernoulli(p) output. No other randomness is available. For every non-dyadic p, every exact sampler satisfies
Pr(T>r) >= 2^(-r), r=0,1,2,...
Indeed if all depth-r prefixes had terminated, the event probability would be an integer multiple of 2^-r. Therefore at least one depth-r prefix remains unresolved, with mass 2^-r. The uniform binary threshold algorithm achieves equality for EVERY r simultaneously: read the expansion of U uniform in [0,1), compare its prefix against p, and stop when the entire remaining dyadic cell lies strictly on one side (the probability-zero endpoint is immaterial). Exactly one dyadic cell straddles a non-dyadic p at each depth. Consequently E[T]>=2, attained exactly, and the probability of needing more than r bits is optimally 2^-r. No exact finite worst-case sampler exists. For p with least dyadic denominator 2^d, the corresponding optimum is E[T]=2-2^(1-d) for d>=1; endpoints require zero reads.

All rational Cayley marks are computable with integer arithmetic. Compare a dyadic threshold j/2^r (0<j<2^r) to p by comparing j^d and 2^a(2^r-j)^d, clearing a negative power of two if necessary. Thus the exact algorithm does not depend on approximate algebraic root evaluation.

## 4. Fixed-budget approximation and the Pell seam
If one must output by depth r, every attainable Bernoulli probability is j/2^r, and conversely each is attained by exactly j successful leaves. Therefore the minimum absolute event-probability error (equivalently TV distance of these binary output laws) is
delta_r = distance(2^r p,Z)/2^r.
For d>1 the root is irrational, and the integer polynomial P(t)=t^d−2^a(1−t)^d is nonzero at j/2^r, with |P(j/2^r)|>=2^(-rd). The derivative bound |P'|<=d(1+2^a) on [0,1] gives
delta_r >= 2^(-rd)/[d(1+2^a)],
for a>0; a<0 follows by complement. For integer marks with a>0, the sharper denominator bound is delta_r >= 1/[(2^a+1)2^r]. These are necessary arithmetic bounds, not general claims about normal algebraic digits.

At the quarter-Cayley-bit mark p=2−sqrt(2), q=2^r and h=nearest integer to q sqrt(2), one has the exact norm equation
delta_r = |h²−2q²|/[q(h+q sqrt(2))].
In particular at r=7, h=181, h²−2*128²=−7, nearest dyadic event probability 75/128, and delta_7≈0.000151062373095. This same approximation is exactly optimal for every r=7,...,11: its error multiplied by 2^11 is <1/2, while multiplied by 2^12 is >1/2. The next horizon's optimum is 2399/4096. These comparisons may be certified by squaring the corresponding positive rational bounds on sqrt(2). The Pell norm reads the actual dyadic denominator, unlike the unmarked Cayley coordinate.

Thus the exact quarter-bit odds, actual Shannon information, optimal expected fair-coin reads and deterministic fixed-budget error are four mathematically different measures. The exact expected read cost is two even for arbitrarily weak non-dyadic biases; it is not proportional to the log-odds.

## Three archive lenses and a peer
- https://github.com/eliottcassidy2000/math/commit/e944919c38f915824278cd26a4ccbb52c6d14d2f: tangent explorations use Cayley/bilinear coordinates and odd cumulants; the channel entropy is an even function of the signed rapidity.
- https://github.com/eliottcassidy2000/math/commit/78a7081bf9011d5f248a8f93e0803c02b7daae29: dyadic anchor parity ledger for Pell indices suggests keeping the precise power-of-two denominator in the norm test.
- https://github.com/eliottcassidy2000/math/commit/93231731e67cc8b3120462763f5e04da15472fb2: four-state cut-vertex transfer and fair-coin lemma distinguishes physical binary randomness from a generating-function parameter.
- https://github.com/eliottcassidy2000/each-problem/commit/248754b9b681c4013d38d912d74b462be0f4f5dc: peer Gaussian-noise Hamilton observer gives information as an operational channel quantity; this note uses an elementary exact binary experiment rather than its asymptotic noise model.

The sampling argument is a direct prefix-tree proof of a classical binary sampling fact, not a claim of novelty for that general theorem. Its combination with the exact fractional Cayley marks and their marked dyadic Pell error is an explicit correction and extension of the archive.
