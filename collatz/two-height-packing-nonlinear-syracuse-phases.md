# Two-height packing for nonlinear Syracuse phases, including base seven

For p=3,5,7 and iid gaps Pr(a_i=j)=2^(−j), j≥1, write H_i=Σ_{s≤i}a_s, Y_m=Σ_{i≤m} p^(i−1)2^(−H_i) and e_q(x)=exp(2πix/q) on residues modulo q. Read dyadic offsets as modular fractions. Let r=floor(m/2)≥1, k=m−r. Keep *both* heights H_k and H_m−H_k.

For a phase F on the units mod p^m put

    S(F) = Σ_{h,l} | E[F(Y_m) ; H_k=h, H_m−H_k=l] |.

This controls every bounded complex test of the two clocks of modulus at most one, even nonseparable tests. It is not a conditional expectation bound on rare clock cells unless divided by their mass.

**Claim.** For a primitive multiplicative character or a quadratic chirp F(x)=e_(p^m)(u x²+v x), p not dividing u,

    S(F) ≪ (1+m)² 3^(−r/2)              for p=3,
    S(F) ≪ √(1+m) (√p/3)^r              for p=5 or 7.

The bases compared at the same half-depth are 1/√3, √5/3 and √7/3. For p=3, a fixed integer polynomial phase of degree d+1≥2 and leading coefficient c gives S(F) ≪_{c,d} (1+m)² 3^(−r/(2d)). No cancellation of a linear phase is implied.

Source comparison: [Plasma L1166](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L1166_multiplicative_character_bound/_proof.md) linearizes a primitive character. [L13759(a1)](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L13759_quadratic_multiplicative_syracuse_decay_and_dirichlet_balance/_proof.md) already proves exponential decay at bases 3 and 5 with common twist, with factors (2/3)^(r/2) and (8/9)^(r/2) up to polynomials. We keep its height packing on **both** sides instead of replacing the head by a maximum atom. The improvement below is elementary, not an independent verification of the remainder of the source. See also the separate [joint collision lower bound](https://github.com/eliottcassidy2000/each-problem/commit/fa948608862f03da54beb9752a07fcfe9fd18184).

## Slice bound

For n∈{r,k}, M=p^r, put P_{n,h}(x)=Pr(Y_n=x mod M,H_n=h). At fixed h the positive integers V_n=2^hY_n distinguish the words: V_n=p^(n−1)+2^a_n V_(n−1), and V_(n−1) is odd. Recover a_n, strip it and continue; recover the first gap from the total. In a residue cell the t numerators are spaced by M, whence t²≤Σ(1+2V_n/M). Thus the height packing inequality from L13759 gives

    M ‖P_{n,h}‖₂² ≤ M E[2^(−H_n); H_n=h]+2 E[Y_n; H_n=h] =: B_h.

The right side is a positive mixture of height laws. The first weight is M 3^(−n). For the i-th term of the second sum the weight is (2/3)(p/3)^(i−1). In each law a prefix of gaps is changed to Pr(j)=3·4^(−j), the remaining gaps keep their original law. The prefix length is n for the first term and i for the latter terms. This follows by multiplying the original probability by 2^(−H_i) and normalizing.

For any integer probability law P of mean μ and variance ≤s², s≥1,

    Σ_h √P(h) ≪ √s.

Indeed insert the weights 1+((h−μ)/s)² in Cauchy–Schwarz. The weighted mean is ≤2 and the reciprocal sum is O(s).

For p=3 the total mixture weight is O(n+1), every mean lies between 4n/3 and 2n, and the normalized mixture variance is O(n²). Thus Σ_h √B_h ≪ n+1. For p=5,7 each component variance is ≤2n, so sum their square-root estimates with the square roots of the weights. The geometric series gives Σ_h √B_h ≪ n^(1/4)(p/3)^(n/2). These arguments control the infinite height tails too.

## Two clocks, one frequency permutation

More generally suppose |F|≤1 and

    F(x+p^k y) = F(x) e_M(D(x)y)

on units, where D is defined modulo M on unit residues modulo M. Suppose every fiber of D has size at most B. Conditional on the head, the remaining offset is multiplied by p^k 2^(−h). At fixed h,l the tail sum is its unnormalized Fourier transform evaluated at 2^(−h)D(Y_k). Bounding the head phase in absolute value, applying Cauchy–Schwarz to the head residues and summing the repeated Fourier rows by Parseval gives

    |E[F(Y_m);H_k=h,H_m−H_k=l]| ≤ √(BM) ‖P_{k,h}‖₂ ‖P_{r,l}‖₂.

Thus S(F) is at most √(B/M) times the product of the two slice estimates. In particular the displayed bounds hold with an extra √B for the general phase. No assumption about independence of a height and its offset enters here.

For a quadratic, D=2ux+v, with B=1. For a primitive character, the subgroup 1+p^k y is additive mod p^r since 2k≥m. Its character is e_M(ay) with p not dividing a, so D(x)=a/x and again B=1. Unit dilation of Y is harmless.

For F=e_(p^m)(f) polynomial, D=f'. At degree d≥1 of D put v₀=v_p((d+1)c) and assume r>v₀ (otherwise use a larger constant). Set j=ceil((r−v₀)/d). No fiber mod p^r meets d+1 classes mod p^j: for d+1 such representatives x_i, interpolate D−y at these sites. The leading coefficient is the sum of (D(x_i)−y)/∏_{l≠i}(x_i−x_l). Each term has valuation ≥r−d(j−1)>v₀, impossible. Hence B≤d p^(r−j), proving the ternary polynomial estimate. A linear phase has a constant derivative and no such saving. In particular none of these gains addresses the linear-frequency bottleneck for Collatz.
