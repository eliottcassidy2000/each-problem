# Zero coupling has two-step memory, not two interchangeable zeros

Archive transfer 766/5413, index 502 (Opus 2026-03-16 S90ae), [source](https://github.com/eliottcassidy2000/math/commit/66c22075347055f50c321101bf0d1547b02aaf32). The source is a philosophical reflection; existence alone does not imply distinction, nor does its spectral zeta prove forbidden Hamilton counts. The literal matrix and characteristic polynomial are available in the [earlier transfer chart](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/04-computation/free_exploration_s90g.py).

## All-depth integral law

Let M(x)=[[1,2x,0],[0,0,1],[1,x,0]], with characteristic polynomial f(T)=T³−T²−xT−x and determinant x. For every nonzero integer x and k≥0,

    SNF(M(x)^k) = (1, |x|^floor(k/2), |x|^ceil(k/2)).

At x=0 the Smith diagonal is (1,1,1) for k=0, (1,1,0) for k=1 and (1,0,0) thereafter. M(0)^2 is an idempotent projection. The two zero eigenvalues hide a **single length-two nilpotent chain**, not two zero singleton blocks.

Proof. At a prime p not dividing x all factors of M are units. At p|x write e=v_p(x). Mod p, f=T²(T−1). Hensel splitting over Z_p separates the unique root λ≡1 from the degree-two factor, and the coprime polynomial factors give complementary integral projectors by Bézout. The unit line is rank one and the other block B rank two, with mod-p reduction similar to J₂(0) by the rank of M(0). Its trace is 1−λ divisible by x, since λ²(λ−1)=x(λ+1); its determinant is x/λ. Cayley–Hamilton gives B²=xU, where U=((1−λ)/x)B−λ^(-1)I is invertible (mod p a unit scalar plus nilpotent). The Smith factors of B itself are (1,p^e), since its mod-p rank is one. Thus even powers have both exponents equal to e k/2, odd powers exponents e floor(k/2), e ceil(k/2). Recombine local valuations for the integer claim.

More generally let B of rank r over Z_p reduce to one nilpotent Jordan block of length r, with all nonleading characteristic coefficients divisible by x and determinant of valuation e=v_p(x)>0. Then B^r=xU for an invertible U commuting with B (again its reduction is a nonzero scalar plus a polynomial without constant term in the nilpotent). For 0≤s<r, B^s has r−s unit factors, the remaining s exponents sum to se, and are each ≤e because x(B^s)^(-1)=B^(r−s)U^(-1) is integral. Hence for k=qr+s the exponents are qe repeated r−s times and (q+1)e repeated s times. This marked chain-length law applies regardless of whether the rational roots split; no diagonalization over a ramified field is required.

## Exact finite clock and individual-state distribution

For p|x and modulus p^a (a≥1), the largest transient over all initial states, equivalently the preperiod of the power sequence, is exactly 2 ceil(a/e). The least eventual period is p^max(0,a−e−v_p(2)). Indeed the B component vanishes precisely at the Smith cutoff, and multiplication by λ on the unit component has this exact order. For odd p, λ+1 is a unit and v_p(λ−1)=e. For p=2, the same identity first gives v_2(λ−1)≥2, hence v_2(λ+1)=1 and v_2(λ−1)=e+1. Ordinary lifting of powers of a principal unit gives the displayed order (including the condition λ≡1 mod 4 at p=2).

More precisely for a uniformly random initial vector, its transient time T has

    Pr(T≤k) = p^(min(a,e floor(k/2))+min(a,e ceil(k/2))−2a).

The periodic line coordinate is independent of T because the integral projectors split a uniform vector into independent uniform components. If its valuation truncated at a is j then its final period is p^max(0,a−j−e−v_p(2)), with j<a of probability (1−1/p)p^(−j) and j=a of probability p^(−a). This is a joint distribution, not merely a maximum. For a general modulus the CRT combines the local times by maximum and periods by lcm; at primes not dividing x the map is already a permutation but its period has not been classified here.

## Real/complex zero-coupling and spectral-zeta audit

For x>0 tending to zero the simple root is λ=1+2x+O(x²), while the two small roots satisfy β±=±i√x+O(x). This follows by substituting T=√x y and applying simple-root continuity to y²+1 at x=0. For small *negative* x all three roots are real; the discriminant 4x(x²−11x−1) is positive there. Thus the archived assertion that both intervals adjacent to zero carry a conjugate pair is incorrect.

Using principal logarithms, define Z_x(s)=λ^(−s)+β_+^(−s)+β_-^(−s) for x>0 sufficiently small. Put L=log(1/x). On every compact complex u-set,

    Z_x(u/L) → 1+2 exp(u/2).

Indeed log β±=−L/2±iπ/2+O(√x), and log λ=O(x). In particular the scaled zero set has simple limiting zeros u=−2 log 2+2πi(2j+1) for j∈Z: on any compact region avoiding these points the limit is nonzero locally uniformly, and around each root a small disk contains exactly one zero eventually by Rouché. This is a local limit, not a uniform high-frequency zero count.

At x=0 the usual nonzero-spectrum zeta is identically 1, so its value at zero is 1, not 3. The dimension count 3 is instead tr I, or the limit of Z_x(0) at nonzero coupling. For fixed real s<0 the two small modes vanish in the limit, whereas for fixed small s>0 they diverge in their combined contribution. The scaled boundary describes how the two conventions meet. No inference about the Riemann zeta, BSD, or Chan–Pak follows.

## Replay

Exact BigInt gcd of entries and 2×2 minors of M^k for x=−50..50 excluding 0, k=0..24 (2500 checks; determinant supplies the last divisor). For p=2,3,5,7, e=1..3, unit u in {1,1+p}, a=1..4, x=u p^e, generated all powers modulo p^a until first repeat (96 checks). Independently enumerated every state modulo 8,16,9,25 for (p,a,e)=(2,3,1),(2,4,2),(3,2,1),(5,2,1): 20,962 vectors, verifying all cumulative transient counts. Each test uses the physical matrix, not computed eigenvalues.

## Archive and peer lenses

- [Honeycomb-to-triangle primary current transfer](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/05-knowledge/results/hardy_honeycomb_triangle_all_lengths_p_primary_transfer_20261211.md): integral current presentation avoids dividing by nonunits. Here Hensel projectors must also remain integral.
- [Rule150 nilpotent-shore migration](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/research/littlewood-crypto041-rule150-nilpotent-shore-migration.md): a shifted eigenvalue can move the entire transient chain rather than merely change a scalar.
- [Prime-dilation response D6](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/05-knowledge/results/prime_dilation_response_20261030/PROOFS.md): separates actual modular clocks from root collision. The present block gives a complete transient/period joint law.
- [Shannon's four-phase Smith transfer](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/research/shannon-chan-pak-anchor-chain-complete-reset-smith-four-phase.md) has a four-phase residue mechanism in an actual marked tournament compiler; our two-phase law comes from a length-two Jordan chain and should not simply be identified with that compiler.
