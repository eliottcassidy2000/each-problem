# Euler's conjecture: a weighted P3 theorem on every fixed squareclass

**Proved unconditional partial result**, not the prime conjecture. The positive-index Euler problem is still open; see [Euler's open problems, problem 11](https://hexagonmath.org/pdf/2612.07130v3). For each fixed positive squarefree D≡3 mod8 and all sufficiently large odd m, N=Dm² has a representation N=a²+2P with a positive odd and P≡1 mod4 having at most THREE prime factors counted with multiplicity. This improves [Nemenyi's P4 on fixed squareclasses](https://github.com/eliottcassidy2000/each-problem/commit/7fa87afb4c8a91613909886b650580c2fe72cd19), using a weighted linear sieve and explicitly paying repeated factors. It does not establish an effective cutoff or uniformity in varying D.

## Input sequence and uniform dimension

Let w=log N/1000 and W=2 times the product of odd primes <=w. Prescribe one odd residue a modulo W for which no small odd prime divides (N−a²)/2: each odd p excludes <=2 residues, so a choice exists by CRT. Restrict 1<=a<=sqrt(N)/2 to this progression. The number X is asymptotic to sqrt(N)/(2W), and PNT gives W=N^(0.001+o(1)); in particular X>=N^0.497 for large N. Each candidate Q_a=(N−a²)/2 is an integer strictly between 1 and N/2 and is 1 mod4.

At odd p>w the zero count is rho(p)=1 when p divides N and 1+chi_D(p) otherwise (chi_D is the real quadratic character); 0<=rho(p)<=2. For squarefree d supported on these primes the divisibility count is X*g(d)+r_d, g(d)=product rho(p)/p, |r_d|<=rho(d)<=2^omega(d), by exact CRT. The dimension-one upper product condition is uniform in m: the fixed baseline rho_0(p)=1+chi_D(p) (including zero character when p|D) satisfies it by the fixed-character PNT/Mertens theorem. The only increases are inert primes dividing m, with total additional log product on p>=u>=w bounded by O(log m/(u log u))=O(1/log u). At intervals starting below w omit the already-sieved primes. Hence for 2<=u<v,
   product_(u<=p<v) (1-g(p))^-1 <= (log v/log u)(1+C_D/log u).
For p|m at p>=N^1/8, there are only O(1) such primes and their contribution to a weighted reciprocal sum is o(1). On exponent ranges bounded away from0, g(p)=(1+chi_D(p))/p except that negligible exceptional set, hence weighted prime sums are asymptotic to dimension-one integrals. V(z)=product_(p<z)(1-g(p))>>_D1/log z. Here primes already sieved have g=0.

## Weighted linear sieve (explicit positive constants)

Set level D_s=N^alpha, z=N^u, y=N^v, with
    alpha=49/100, u=1/8, v=7/20, lambda=7/8.
Use the standard Rosser–Iwaniec upper/lower linear sieve (e.g. [Matomäki–Zuniga–Alterman, Weighted sieves with switching, arXiv:2405.19063, linear-sieve lemma and f/F normalization](https://arxiv.org/abs/2405.19063), or [Rosser/Iwaniec normalization in Acta Arithmetica](https://matwbn.icm.edu.pl/ksiazki/aa/aa65/aa6515.pdf#page=29)). The needed f(s)/(2e^gamma)=log(s−1)/s for 2<=s<=4, F(s)/(2e^gamma)=1/s for 1<=s<=3. Remainder sums with any fixed multiplicative divisor weight are O(D_s log^C D_s)=o(XV(z)). When summing the upper sieves for A_p, p in [z,y), take level D_s/p and only d supported on primes <z. Each pd<=D_s has unique such large p; resulting remainder sum is the same bound, not multiplied by pi(y). Sieve parameters (alpha−t)/u range from 1.12 to 2.92, so the formula for F applies uniformly.

On survivors coprime to primes <z put
    weight(Q)=1−lambda sum_(z<=p<y,p|Q)(1−log p/log y).
The lower sieve minus the sum of upper sieves gives weighted total at least
    X V(z) [ f(alpha/u) − lambda integral_u^v (1−t/v) F((alpha−t)/u) dt/t − o(1) ].
This follows from weighted prime partial summation with rho(p)/p above, and sieve errors uniformly negligible. Divide bracket by 2e^gamma. The main terms are exactly
    u/alpha * log((alpha−u)/u)
    − lambda*u/alpha * [log(v/u) − (1−alpha/v) log((alpha−v)/(alpha−u))].
The first logarithm is log(73/25)>1; the integral bracket is less than log(14/5), and (7/8)log(14/5)<1. Thus the difference is strictly positive (direct numerical difference approximately .12909588). It is not necessary to optimize the parameters.

## Multiplicity is paid, not assumed away

Remove Q having p²|Q for some z<=p<y. If p does not divide N, there are <=2 roots modulo p² by nonsingular lifting, hence O(X/p²+1) candidates per p. Sum O(X/z+y)=o(XV(z)). If p divides N, then p|a and there are O(X/p+1) candidates; only O(1) primes p|N can lie above z, again negligible. Each positive weight is at most 1, so removing these Q cannot erase the positive weighted sum. A remaining Q with positive weight and Omega(Q)>=4 would satisfy
    sum_(z<=p<y,p|Q)(1−log p/log y)
      >= Omega(Q) − log Q/log y > 4−1/v = 8/7,
because factors <y are now simple and factors >=y have nonpositive untruncated weight. This contradicts positivity with lambda=7/8. Thus at least one Q (in fact >>_D X/log N of them) has Omega<=3. This is a pointwise result for all large m with fixed D. The uniformity of sieve dimension is exactly where fixed D matters: arbitrary growing discriminant does not permit the same Mertens estimate. There is no inference from P3 to prime without additional parity-breaking arithmetic.

Three pinned archive lenses: [actual {2,3,11} weighted bracket](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md), [prime-scale Pell bridge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-2311-sharp-pell-bridge-only-prime-scale.md), [Gilbreath common-start bank](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/gilbreath-artin-append-common-bank-without-dilation.md). The first guards are actual local congruences; weighted arithmetic is the next step beyond surviving them. The screenshots' proposed almost-all and GRH estimates are not verified or needed for this theorem.

## Uniform extensions of the squareclass range

For every fixed A>0, the proof is UNCONDITIONALLY uniform over squarefree D≡3 mod8 with D<=(log log N)^A: for primes t>=w=log N/1000 the modulus 4D is <=(log t)^(A+1) for all sufficiently large N. The [Siegel–Walfisz theorem](https://arxiv.org/abs/2108.10878) applied with a sufficiently large log-saving and summed over the reduced residue classes gives sum_{p<=t} chi_D(p) log p=O_A(t/(log t)^3); partial summation gives a uniform O_A(1/log u) error on every reciprocal character interval with start u>=w. This is exactly the only fixed-D step in the proof. The weight integral uses t>=N^(1/8), where the same uniform estimate gives o(1). Thus the displayed P3 abundance, and a sufficiently-large threshold depending on A rather than D, hold across this growing family.

Under GRH for Dirichlet L-functions, the familiar bound psi(t,chi_D)=O(sqrt(t) log²(4Dt)) and partial summation instead give a uniform O(1/log u) reciprocal error for every u>=w as long as log(4D)<=C (log N)^(1/4) for a fixed C. The contribution of prime powers is negligible. This yields the identical P3 conclusion on a wider subexponential squareclass family under GRH. Neither extension reaches arbitrary D of order N, and neither upgrades P3 to a prime.
