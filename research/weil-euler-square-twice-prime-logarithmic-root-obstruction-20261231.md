# Euler's square-plus-twice-prime conjecture: unconditional long initial obstruction even among representable targets

The statement is for positive n, N=8n+3>=11. N=3 permits only the positive odd square 1 and leaves p=1, not prime. The positive-n conjecture is still listed open in the [recent Euler survey](https://hexagonmath.org/pdf/2612.07130v2#page=5). The screenshots distinguish computational, almost-all, and conditional results; no one of these verifies all N. This note proves a separate all-scale obstruction to a uniform short-square search, not a counterexample to Euler.

## Theorem

There is an absolute c>0 and an unbounded sequence of **representable** positive N congruent to 3 mod 8 for which every integer representation N=a²+2p with p prime has

    |a| > c log N log log N.

Moreover these N can be chosen to be 1 modulo 3 and modulo 11, so the old local guard bank {2,3,11} exhibits its literal most restrictive two odd-prime residues. The theorem does not address a uniform power bound a<=N^epsilon, nor the screenshot's proposed almost-all small-root exponent.

## Proof

Take a large integral A, z=A^(1/4) (round down), and let Q be the product of odd primes at most z. Impose the congruence N=1 modulo Q. Since N=3 modulo 8, every representation has odd a and p=1 modulo 4. For every positive odd a<=A with a²=1 modulo some odd prime ell<=z, the integer candidate (N-a²)/2 will be a multiple of ell. We ensure it exceeds ell below.

The remaining positive odd a (the survivors) avoid both classes +1 and -1 modulo every odd prime ell<=z. Their count s is O(A/log² A) by the classical Selberg upper-bound sieve, used here on actual two-root exclusions. To spell out this application, set a=2k+1; the excluded classes become k=0,-1 modulo ell, so this is the ordinary dimension-two twin-linear-factor sieve on k(k+1) restricted to odd sieving primes. For squarefree odd d, the number of k in the interval of length X=floor((A+1)/2) removed by all its factors is X 2^omega(d)/d+O(2^omega(d)). The [Rudnick course notes, Theorem 1.1 and its twin-prime application](https://www.math.tau.ac.il/~rudnick/courses/sieves2015/selberg%20sieve%20twin%20primes.pdf) give an upper bound X/G(z)+O((z log z)^2), where G(z)=sum over squarefree odd d<=z of product 2/(ell-2). For clarity G(z) is bounded below by sum over odd m<=z of 2^Omega(m)/m: the terms for m with a fixed radical are bounded by the corresponding full geometric product in G. Since 2^Omega(m)>=tau(m), restrict the divisor sum to m=uv with u,v odd and <=sqrt(z); the two harmonic factors give G(z) >> log² z. The error (z log z)^2 is O(A^(1/2) log² A), so the claimed bound holds. This is an unconditional upper bound on a deterministic sieve carrier, not a primality heuristic.

Assign each surviving a a distinct odd prime ell_a in (A,2A). The prime number theorem provides enough: there are asymptotically A/log A, more than O(A/log² A). Let W=Q product ell_a and choose the CRT residue R modulo W specified by
    R=1 mod ell for all odd ell<=z;
    R=a² mod ell_a for each surviving a.
Each residue is a unit since ell_a>A>=a>0. Also
    log W <= sum_{ell<=z} log ell + s log(2A) = O(A/log A).
By the prime number theorem W>=exp(c_0 z) for large A. In particular W²>A²+4A.

It is important that we certify an actual representation of N, rather than construct possibly nonexistent Euler witnesses. By CRT choose the reduced residue class P=1 modulo 4, 2P=R modulo W. Since R is a unit, the progression modulo 4W is reduced. [Linnik's theorem](https://arxiv.org/abs/0906.2749) supplies a prime P<=C(4W)^L, for absolute C,L. Set N=W²+2P. Then N=3 modulo 8, since W odd and P=1 modulo 4; N=R modulo W; and there is a literal representation by the square W². For each odd 1<=a<=A, either a was removed by a prime in Q or assigned ell_a. In both cases (N-a²)/2 is an integer divisible by its known prime and is >2A, so is composite. The lower bound N>=W² grows unboundedly. The upper bound log N=O(log W)=O(A/log A) implies log N log log N=O(A). This proves the theorem with a possibly small absolute c.

The role of Linnik is only to supply one large marked prime at a polynomial cost in W; it does not manufacture a prime in the original candidate strip.

## Exact {2,3,11} slice and finite replay

Read the actual [odd-square bracket / weighted residue source](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md). The old {2,3,11} doubling observation is exactly about odd-square bracket scale cutoff, not a claim of prime sufficiency. Here 2 forces odd a and p=1 mod4. When N=1 mod3 and mod11, a candidate clearing 3 and 11 must satisfy a=0 mod3 and a != +/-1 mod11. Among odd a in one period mod66 exactly 9 of 33 survive. This is the worst fraction 3/11, not a prime count; the general odd prime obstruction has 1+chi_ell(N) excluded classes (including chi=0 if ell divides N).

Finite illustration A=25 with small sieve primes {3,5,7,11}: only a=3 survives. Assign ell_3=29, so W=33495. Taking P=89513 (trial division prime, P=1 mod4, 2P=1 modulo 3,5,7,11 and 2P=9 modulo29) gives N=1122094051. The divisors for odd a=1,3,...,25 in order are [3,29,3,3,5,3,3,7,3,3,5,3,3], each quotient strictly exceeds its divisor; trial division verifies the least positive square-root witness is 33 with prime 561046481. These are actual finite arithmetic statements, not a new large-limit Euler verification.

## Relations and limitations

The marked endpoint-residue coordinates are the precise part of the old bracket construction that survives. The peer's simultaneous two-end obstruction discussed in the shared project and the [archived square-sum Pell bridge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-2311-sharp-pell-bridge-only-prime-scale.md) motivate distinguishing a finite-height chart from an all-target guarantee. The [weighted CRT transport in the actual bracket proof](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md) makes the actual marked exclusion bank explicit, and the [Liouville versus squarefree guards](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/liouville_mobius_eleven_20261027/README.md) reminds us that clearing local guards is not primality. The universal short-strip result is strengthened from fixed bounds to order log N log log N, without contradicting a growing power-scale almost-all result. A full uniform prime-existence bound in the remaining square-root interval remains unproved.

Independent contemporaneous result: [peer's rough-prime decomposition proof](https://github.com/eliottcassidy2000/abstract-structures/blob/6ca3f9e283ff75b091215fb108cfb40163d0cac8/abstract-concepts/euler-square-twice-prime-long-composite-prefix.md) obtains the same lower scale. The above direct two-root sieve with z=A^(1/4) does not require separately classifying the exceptional rough pairs; it is an independent simpler argument and a distinct finite example. No priority claim.
