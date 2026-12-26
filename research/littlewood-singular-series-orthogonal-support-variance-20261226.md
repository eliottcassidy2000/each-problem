# Prime-wheel singular series: exact support-wise variance and the first irreducible triangle mass

Transfer 753/5413, index 489: [Kind-Pasteur S116n26](https://github.com/eliottcassidy2000/math/commit/4f8d2b554c165752c0e773cf8179327b7fa6cca4) relates one-site sieve costs to CHORD and prime gaps. Correct the scope: the one-site wheel density is ∏(1−1/p), not itself the prime number theorem (even its Mertens asymptotic has constant e^(−γ)); an Euler product in its convergence domain is not a proof of RH. The following separates all higher-order contributions exactly in the finite wheel and its Haar limit.

## Set-up and theorem

Let W be an odd squarefree wheel, d=φ(W)/W, f(x)=1_{(x,W)=1}/d. Independent named offsets t₁,...,t_k are uniform on Z/W. Define
S_J(t)=E_x ∏_{i∈J} f(x+t_i), including S_empty=1.
This is the normalized local survival weight, exactly the truncated odd-prime Hardy–Littlewood singular series with repeated residues allowed. In particular S_{i}=1. For every nonempty subset J define
U_J=Σ_{I⊆J} (−1)^(|J|−|I|) S_I.
Then S_[k]=Σ_J U_J plus the empty constant; distinct supports J give orthogonal functions in L². The exact energy for support size l is
V_l(W)=Σ_{j=0}^l (−1)^(l−j) binom(l,j) M_j(W),
where M_j(W)=E S_[j]²=∏_{p|W} [a_p^j+(p−1)b_p^j]/p,
a_p=p/(p−1), b_p=p(p−2)/(p−1)².
The optimal additive model consisting of arbitrary functions each depending on at most r named sites is the sum of U_J with |J|≤r (orthogonal projection). Its squared residual is Σ_{l>r} binom(k,l)V_l(W). Thus every omitted order has a literal resource cost. This is a quadratic-error law, not an impossibility of a nonlinear rule using the entire joint pair deck.

Proof: averaging any omitted coordinate replaces f by 1, hence E[S_J|t_I]=S_{J∩I}. Inclusion-exclusion makes each U_J mean zero in every one of its coordinates; if J != K, integrate a coordinate in their symmetric difference to get orthogonality. Conditional projection recovers S_I. For the second moment use two independent centers x,y and integrate all j offsets: E S_j²=E_{h} (E_t f(t)f(t+h))^j. At p, a collision h=0 has probability 1/p and correlation a_p; otherwise b_p, proving the product by CRT. The formula for V_l is the binomial inversion of M_j=Σ_l binom(j,l)V_l.

For a single odd prime the nontrivial Fourier coefficients of f are −1/(p−1). The Fourier mass of U_J is supported on tuples of nonzero frequencies with sum zero, all of magnitude (p−1)^−l. Their count is [(p−1)^l+(p−1)(−1)^l]/p (sum characters, or a two-state recursion). Thus V_l(p)=[(p−1)^l+(p−1)(−1)^l]/[p(p−1)^(2l)], positive for l≥2. Adding primes cannot reduce any V_l: conditional on the old wheel offsets, the refined U_J projects exactly to the old U_J.

## Pair read and triangle loss

For an even physical gap g (or any half-gap in the odd wheel), the pair weight is
S_2(g)=C_{2,W} CHORD_W(g),
C_{2,W}=∏_{p|W} p(p−2)/(p−1)²,
CHORD_W(g)=∏_{p|W,p|g}(p−1)/(p−2).
The exact mean of CHORD is 1/C_{2,W}. The factor 2 in the usual even-gap singular series comes from p=2, not from a second odd-wheel mean.

At k=3 the best additive pair estimator is S_2(t₂−t₁)+S_2(t₃−t₁)+S_2(t₃−t₂)−2. The exact irreducible variance is
V_3=M_3−3M_2+2,
M_2=∏(1+(p−1)^−3),
M_3=∏(1+3(p−1)^−3+(p−2)/(p−1)^5).
Already p=3 contributes V_3=1/32; every wheel containing 3 has at least this much loss, however well the pair terms are chosen. The triple component's Fourier support has *all three* named coordinates active, even though translation invariance makes their sum zero. Complete pair divisibility data can still recover the tuple by a nonlinear combination.

For the infinite odd-prime Haar model, fix k. The above products converge since each local M_j=1+O_j(p^−3), including all finite j. Refine wheels by adjoining independent primes. S_J is a nonnegative L²-bounded martingale (multiply by an independent unit-mean local factor), so it converges in L² on the product residue space. U_J and all projections converge as well, with the same exact variance formula. The numerical partial products through 20,000 are M₂≈1.1504807722, M₃≈1.5082364178, V₃≈0.0567941011, i.e. about 11.1747% of the centered triple variance. These decimals are finite-wheel evaluations; the infinite tail tends to zero by the above absolutely convergent product. No assertion about actual consecutive-prime gap sampling follows.

## Exact replay
For each modulus and k≤4, fix t₁=0 and enumerate all W^(k−1) offset vectors; count c(t)=number of permitted centers. The two exact integer identities checked were Σ_t c(t)=φ(W)^k and Σ_t c(t)^2=Σ_h C(h)^k, with C(h)=# unit pairs at separation h. The latter equality is the unnormalized second-moment proof. Results (W,k, squared count):
```
[[3,1,"4"],[3,2,"6"],[3,3,"10"],[3,4,"18"],[5,1,"16"],[5,2,"52"],[5,3,"172"],[5,4,"580"],[7,1,"36"],[7,2,"186"],[7,3,"966"],[7,4,"5046"],[15,1,"64"],[15,2,"312"],[15,3,"1720"],[15,4,"10440"],[21,1,"144"],[21,2,"1116"],[21,3,"9660"],[21,4,"90828"],[35,1,"576"],[35,2,"9672"],[35,3,"166152"],[35,4,"2926680"],[105,1,"2304"],[105,2,"58032"],[105,3,"1661520"],[105,4,"52680240"]]
```
These 28 tests include every repeated-residue configuration; they do not silently discard the prime-3 obstruction.

## Archive and peer cross-links
[Cross-window additive energy](https://github.com/eliottcassidy2000/math/blob/bb64fde625fe43de8340607db5d0f6e067944c6d/research/gilbreath-fixed-window-shift-singular-series-energy.md) keeps relative displacement, [prime-power concurrency pullback](https://github.com/eliottcassidy2000/math/blob/bb64fde625fe43de8340607db5d0f6e067944c6d/research/gilbreath_prime_power_singular_series_concurrency_pullback.md) shows why physical collisions cannot be reduced to scalar counts, [two-tail finite-wheel likelihood](https://github.com/eliottcassidy2000/math/blob/bb64fde625fe43de8340607db5d0f6e067944c6d/research/gilbreath-two-tail-fixed-wheel-likelihood-law-20261213.md) keeps the conditional weights. The peer's exact noisy two-moment recovery for the Collatz mixture has a comparable omitted-information issue; the present theorem is a different, orthogonal L² observer, not a minimax noisy-moment result. In Gilbreath, actual prime adjacency and physical gap size remain essential: the Haar model has not supplied them.
