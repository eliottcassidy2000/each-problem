# A prime-modulus CRT compression for the local-string run bound

This strengthens the [initial growing-modulus construction](https://github.com/eliottcassidy2000/each-problem/commit/8514fcda4e85d767d5371f0c35d67405a5fd8b7b) from q=O(loglog x/logloglog x) to prime q=O(loglog x). The depth remains fixed, and no arbitrary-depth or Gilbreath proof follows.

Keep k,W,H,D as in that construction: H={0,qW,...,(k-1)qW}, W product of primes <=k, q odd prime, D=(k-1)qW. Fix b=a mod q and units at the other primes dividing W. The costly step was assigning a distinct large prime to every unmarked j. Instead we cover most j by an admissible small-prime sieve before assigning large primes.

For each prime k<p<=z=floor(sqrt D), excluding q, independently choose b mod p uniformly from the residues avoiding -h for all h in H. Such residues exist since p>k. If j is unmarked and p divides none of j-h (h in H), then the chosen b kills j (makes b+j divisible by p) with probability 1/(p-#(H mod p))>=1/p. Otherwise no killing by that prime is claimed. Let f(n)=product_(p|n)(1-1/p)^(-1) for positive n. Hence the probability that j survives all these randomized congruences is at most
O_k(1/log z) product_(h in H) f(|j-h|),
using Mertens' product estimate; omitting the single prime q loses a bounded factor. All |j-h| here are nonzero.

For fixed k, sum_(n<=D) f(n)^k <= C_k D. Indeed expand the multiplicative product using squarefree divisors: f(n)^k=sum_(d|n) g(d), where g is nonnegative, supported on squarefree d, and g(p)=(1-1/p)^(-k)-1=O_k(1/p). Therefore the sum is bounded by D product_p(1+g(p)/p), with convergent product. For each h, each absolute value 1,...,D occurs at most twice in the translated window. Hölder now gives
sum_(0<=j<=D, j notin H) product_(h in H) f(|j-h|) <= O_k(D).
Thus a deterministic choice of the small-prime residues exists leaving only O_k(D/log D) surviving unmarked integers. (Finite conditional expectations can choose the residues sequentially without any probabilistic hypothesis about primes.) Any unmarked positions already killed by q or W can be ignored; not counting them only weakens the bound.

For the remaining survivors choose distinct large primes ell_j>D+q+k+W, all <=C_k D log(D+2), avoiding all previously used primes. Set b=-j mod ell_j. They cannot kill any marked offset because 0<|h-j|<=D<ell_j. The resulting CRT modulus A has log A bounded by the sum of log(qW), log p for p<=sqrt D, and O_k(D/log D) large-prime logs O_k(log D). Thus log A=O_k(D)=O_t(q), with all marked forms units modulo A. Every unmarked integer is composite in sufficiently large translated windows. The small-prime choices are actual fixed congruences, not a heuristic random prime model.

By Maynard's fixed-m, coefficient-uniform Theorem 3.4 in [Dense clusters of primes in subsets](https://compositio.nl/Content/prize2018_maynard.pdf#page=5), the same short-interval argument now works uniformly for prime q<=c_(t,eps) loglog x, because A<=log x for sufficiently small c_(t,eps). Produce the two actual consecutive congruent-prime strings of length t+1 in residue +1 and -1, descend any constant absolute-difference run to the first row using the first string and contradict using the second. Therefore
L <= O_(t,eps)(x^(7/12+eps)/log x)
in the larger prime-modulus range, uniformly in the starting prime x. For general composite q the omitted small primes dividing q may cost q/phi(q) in this estimate; we do not claim the same enlarged range for them.

This improves the arithmetic construction, not Maynard's analytic short-interval exponent. The fixed-t hypothesis comes from the cited theorem; no unsupported growing-m uniformity is assumed.
