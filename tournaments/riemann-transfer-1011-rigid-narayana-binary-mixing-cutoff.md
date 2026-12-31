# Transfer 1011 (S133): a square-root binary mixing cutoff on rigid palindromic tournament stacks

## Source receipt

Read [S133](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) and the complete pinned [THM-2453](https://github.com/eliottcassidy2000/math/blob/2d6d6de533058930de152794bca33c92ce012de7/01-canon/theorems/THM-2453-palindromic-narayana-law-for-the-rigid-stratum.md). The 11,12 census confirms the Narayana palindrome counts. The later archive attributes the all-order rigid classification to Benhocine–Wojda (see [S48 prior-art correction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-3236-from-opus-2026-10-20-opus-2026-10-20-s48-presentat.md)); do not claim it here as new. Our theorem concerns the explicit palindrome grammar, whose properties require only canonical strong decomposition and multiplication of Hamilton counts.

## 1. The exact measure

A self-converse stack of singleton and directed-triangle strong components is a palindrome of parts of sizes 1,3. At even order n=2m, its free half is any composition of m into {1,3}; let J count triangle parts in that HALF. Then H=|Aut|=9^J, and there are exactly

    a_(m,j)=binom(m−2j,j)

classes with J=j, since there are m−3j singleton parts and j triangle parts to order. At odd order n=2m+1 there is an optional center C3 instead of singleton: the half sizes are m−1 or m; the Hamilton count is 3·9^J or 9^J respectively. The cyclic triangle has three automorphisms and three Hamilton paths; the factorization follows from the canonical ordered strong components.

For parameter u>0 give a half-word weight u^J. This includes u=1 for uniform isomorphism classes and u=1/9 for uniform LABELED tournaments conditional on this grammar: each class has n!/|Aut| distinct labelings. Given its center, a labeled odd board receives the corresponding constant center factor. Write

    B_m(u)=Σ_j binom(m−2j,j) u^j,
    Σ_m B_m(u) z^m = 1/(1−z−u z³).

## 2. Gaussian count of triangle parts

Let λ>1 solve λ³=λ²+u. Its companion dominance is strict, and the simple pole gives B_m(u)=c(u) λ(u)^m(1+O(η^m)), for some c(u)>0 and η<1. More precisely c(u)=1/(λ^(-1)+3u λ^(-3)). Analytically continue the positive root and residue to a complex neighborhood of u. For fixed u>0, the characteristic function of J satisfies

    E exp(it J)=B_m(u exp(it))/B_m(u).

The derivatives of log λ(u exp(s)) at s=0 give the constants

    μ=(λ−1)/(3λ−2),
    σ²=λ(λ−1)/(3λ−2)^3.

Indeed λ'(s)=u exp(s)/(3λ²−2λ); differentiating μ gives σ². Both σ²>0 and 0<μ<1/3. The logarithm of the ratio near t=0 is i μ m t−σ²m t²/2+O(m|t|³+|t|)+O(η^m).

Outside a fixed small neighborhood of 0, there is a strict exponential bound on the characteristic function. To see the spectral gap directly, a root L of L³=L²+u exp(it) has |L|≤λ by its modulus inequality. Equality forces aligned terms L³ and L² and u exp(it), so arg L=0 and t=0 mod2π. Compactness gives a uniform gap on every closed angular interval avoiding 0. The generating function or a bounded contour inside the nearest pole converts this into O(η_0^m) uniformly there. Near 0 the analytic simple root gives a bound O(exp(−c m t²)).

Fourier inversion now proves the lattice local central-limit formula uniformly in integer j:

    sqrt(m) P(J=j) =
      (1/(σ sqrt(2π))) exp(−(j−μm)²/(2σ²m)) + o(1).

For completeness, substitute t=s/sqrt(m) in the inversion integral; the near-zero expansion converges pointwise to the centered Gaussian transform, dominated by exp(−c s²), while the outer contribution goes to zero exponentially. The uniform error follows because the oscillatory factor e^(−itj) has modulus one. The mean and variance are μm+O(1) and σ²m+O(1) from the same analytic moment generating function. Consequently the discrete law approaches the discretized Gaussian in total variation: restrict to a fixed multiple of sqrt(m) around the mean, sum the uniform local error, then take that multiple large and bound the omitted probability by Chebyshev.

## 3. Binary cutoff, including the critical transition

For e≥3, 9 has order q=2^(e−3) modulo 2^e; this follows from v₂(9^j−1)=3+v₂(j) for nonzero j by repeated squaring and the odd geometric sum. Its powers are exactly the residues 1 mod8. Thus the Hamilton residue at even n is precisely J mod q.

As m→∞:
- If q=o(sqrt(m)), the law of J mod q approaches uniform in total variation (TV). The character bound above gives TV≤(1/2) Σ_{l=1}^{q−1}|E exp(2πilJ/q)|; the near-zero terms sum O(exp(−c' m/q²)) as m/q²→∞, and the others O(qη_0^m).
- If q/sqrt(m)→∞, TV→1. Choose an interval of J of length o(q) and radius much larger than sqrt(m), containing probability 1−o(1) by the variance bound. Its image occupies o(q) residues.
- If q/sqrt(m)→c∈(0,∞), there is a literal wrapped Gaussian limit. The limiting distance is

    (1/2) ∫_0^1 |f_c(t)−1| dt,
    f_c(t)=c/(σ sqrt(2π)) Σ_(l∈Z) exp(−c²(t+l)²/(2σ²)).

The folded discretized Gaussian yields a Riemann sum for this expression after shifting the mesh by μm/q. Gaussian tails make the periodic series uniformly continuous; the preceding total-variation local limit justifies replacing J by that Gaussian. The shift does not change the integral. For finite positive c this value is strictly between zero and one: the first Fourier coefficient of f_c is exp(−2π²σ²/c²)>0, and f_c is everywhere positive. Thus the transition scale is genuinely q~sqrt(m), not q~m. In binary terms, e−3 near 1/2 log₂m is the crossover. Fixed e has exponential mixing.

At odd order, condition on the center; this gives exactly the same cutoff with the two half-sizes m and m−1. Unconditionally the two mod8 lanes 1 and 3 stay biased. In the uniform class law the C3 center probability tends to 1/(λ(1)+1), and in the labeled law to 1/(3λ(1/9)+1). This follows because the weights of the two centers are B_m(u), and B_(m−1)(u) times 1 (classes) or 1/3 (labels). Even BELOW the cutoff, the odd distribution does not become uniform over the full cyclic subgroup generated by 3: its distance tends to |P(center=C3)−1/2|. The correct baseline keeps the two named center weights separate.

For u=1, μ≈.1942540040, σ²≈.04956151754; for u=1/9, μ≈.07271688505, σ²≈.04858520843. Thus labeled sampling markedly changes the average log Hamilton count but scarcely changes the binary mixing scale.

## 4. Replay

Independent exact half-word recurrence versus binomial counts through m=24. Literal Hamilton-residue aggregation matched exponent residues at 103,323 marks for e=3..12,m=0..100. Numerical illustration only: at u=1 and (m,q)=(512,32),(2048,64),(8192,128), TV is .398172,.397885,.398002. This constant-ratio sequence is the critical scaling; the proof is the Fourier/local-limit argument, not an extrapolation of those numbers.

```python
from math import comb
from collections import Counter
def brute(m):
    if m==0: return Counter({0:1})
    if m<0: return Counter()
    a=brute(m-1); a.update({j+1:c for j,c in brute(m-3).items()})
    return a
for m in range(25):
    assert brute(m)==Counter({j:comb(m-2*j,j) for j in range(m//3+1)})
checks=0
for e in range(3,13):
    q=2**(e-3)
    assert pow(9,q,2**e)==1
    if q>1: assert pow(9,q//2,2**e)!=1
    for m in range(101):
        d=Counter()
        for j in range(m//3+1): d[pow(9,j,2**e)]+=comb(m-2*j,j)
        for j in range(q):
            assert d[pow(9,j,2**e)]==sum(comb(m-2*k,k) for k in range(j,m//3+1,q))
            checks+=1
assert checks==103323
```

## 5. Cross-connections and scope

Three actual archive lenses read:
- [Lucas/Mersenne return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keep multiplicative levels, which here turn additive triangle counts into literal binary Hamilton clocks.
- [OCR class weighting and conflict correction](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe) distinguish labeled and class probabilities. Here the inverse automorphism factor selects an entirely different tilted Narayana law.
- [Finite score/packing corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) motivate reading the full arithmetic distribution rather than only its mean; no previous general Hamilton formula is used.

[Kaczynski's odd Burnside mod-16 decoder](https://github.com/eliottcassidy2000/each-problem/commit/d8ae8ed58d96f8df6d6a4932711dd3d77eb86fc3) isolates 1- and 3-cycle strata in the count of all classes; our marked half-word grammar is a different statistic but produces a fully quantified binary distribution inside the rigid self-converse sector. A000568 global bits, prime-gap Gilbreath, and Chan–Pak are not decided by this restricted grammar.
