# Euler's conjecture along fixed squarefree rays: P3 rather than P6

Unconditional consequence of the published weighted DHR sieve, not Euler's conjecture. Inspired by the peer's uniform P6 argument.

Fix a squarefree positive d≡3 (mod 8). As odd m→∞ put N=d m². For every sufficiently large such N, and every odd class a≡r (mod 66) with gcd((N-r²)/2,33)=1 and gcd(r,gcd(N,66))=1 (interpret the half modulo odd primes), there are ≫_d N^.499/(log N log log N) distinct positive a≤N^.499 such that N=a²+2η and Ω(η)≤3. Here Ω counts prime factors with multiplicity. The constants and threshold may depend on d, not m. No claim of uniformity as d grows.

Proof: Y=N^.499. The finite set A={(N−a²)/2: 1≤a≤Y, a≡r mod66, (a,N)=1} consists of distinct positive integers. Sieve primes P are primes not dividing 66N. Every element is coprime to the excluded primes by construction. Define X=(Y/66)∏_{p|N,p∤66}(1−1/p), so X≫Y/loglog N. For squarefree b supported on P, the count A_b=Xg(b)/b+O(2^{ω(b)+ω(N)}), with g multiplicative, g(p)=1+χ_d(p), χ_d the primitive real character of Q(√d). This is CRT and inclusion-exclusion over the distinct prime divisors of N. The sum weighted by 4^ω(b) up to X^.99 is ≤ X^.99 N^{o(1)}=o(X/log²X). For each sieve prime p, roots modulo p² are simple, at most 2; consequently Σ_{z≤p<w} |A_{p²}|≪Y/z+w≪X log X/z+w. Values are at most N/2<X^{.99·2.05} eventually.

The dimension improves precisely because the quadratic field stays fixed. For all primes away from 2d, g(p)=1+χ_d(p). Fixed-modulus PNT in arithmetic progressions and partial summation give ∏_{z1≤p<z2}(1−g(p)/p)^{-1}≤(log z2/log z1)(1+O_d(1/log z1)), with the finitely many small factors handled by an increase of the constant. Removing prime divisors of m only decreases this product. Similarly the product of (1−g(p)/p) for sieve primes below z is ≫_d 1/log z. All four hypotheses of Johnston–Thomas's Lemma 2.5 [published source](https://doi.org/10.1515/forum-2025-0172) therefore hold with κ=1, τ=.99, μ0=2.05 and L independent of m.

Use the actual integral in (2.6), not their Lemma 2.6 (which assumes κ>1). Set U=τu=6/5 and V=τv=3. For the linear sieve F_1(s)=2e^γ/s on 0<s≤3, f_1(s)=2e^γ log(s−1)/s on 2≤s≤4 ([Matomäki–Teräväinen/Zúñiga source, linear formulas](https://ford126.web.illinois.edu/Sieve_methods_notes_part6.pdf); see also [weighted sieves with switching](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/weighted-sieves-with-switching/986429394BA969687D48224E177E2F1C)). The integral is exactly
  R=μ0 U−1+[(1−U)log((V−1)/(U−1))+U log(V/U)]/log(V−1)
   = 1.46 + [−.2 log 10 +1.2 log 2.5]/log 2
   = 2.381928094887... <3.
A coarse exact inequality also works: 2.5^6/10<32, so the ratio <1. Thus r=3 is admissible. The lower bound (2.7) supplies ≫_d X/log X counts, all with prime factors ≥X^{τ/3}. This proves the statement.

The fixed discriminant is a real hypothesis: all-N changing quadratic characters may have long biased initial prime registers, and the uniform dimension-one constant does not follow from individual Mertens limits.

Three archive lenses: [fixed character finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The sieve gives a genuine family-wide almost-prime result, not a prime witness or a verification of the screenshot's class-number formula.
