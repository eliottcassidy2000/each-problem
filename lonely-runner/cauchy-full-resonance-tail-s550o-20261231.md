# Unconditional absolute resonance tail for the Lonely Runner Fourier product (S550o)

Source [oracle:2026-06-01:S550o](https://github.com/eliottcassidy2000/math/commit/bd8edfe75853d6f97c8fe49e1668bdbf55515407), HYP-2053. The actual session claims a sufficient resonance-energy condition modulo a missing rigorous tail. Here we discharge that analytic obligation for every fixed finite nonzero speed bank; no new Lean replay is claimed.

Let m=n-1, n>=3, v_i nonzero integers, g(x)=1_{[1/n,1-1/n]}(x mod 1), a=1-2/n. Write c_k for its Fourier coefficients; c_0=a, |c_k|<=1/(pi |k|)<=1/(3|k|) for k!=0. Let L={k in Z^m: sum k_i v_i=0}.

## Exact unconditional tail

For J>=2(m-1), the following bound holds uniformly in the speeds:

    sum_{k in L, ||k||_infty >= 2^J} product_i |c_(k_i)|
      <= [2m/2^J] * [a+(2/3)(J+2)]^(m-1).

Proof: in one dyadic shell 2^j<=||k||_infty<2^(j+1), select a coordinate i attaining the maximum. For each fixed choice of the other coordinates, at most one k_i solves the resonance equation since v_i!=0. Its coefficient is <=1/(3*2^j). Summing over the remaining coordinates, then over the m choices, bounds the shell mass by

    B_j = m/(3*2^j) [a+(2/3)H_(2^(j+1)-1)]^(m-1)
        <= m/(3*2^j) [a+(2/3)(j+2)]^(m-1),

using H_M<=1+log M and log 2<1. Call the last expression C_j. For j>=2(m-1), C_(j+1)/C_j <= (1+1/(j+2))^(m-1)/2 < sqrt(e)/2 < 5/6. Thus sum_{j>=J} C_j <= 6 C_J, exactly the advertised bound. Overcounting ties between largest coordinates only makes this an upper bound. A finite initial segment plus this tail proves absolute convergence of the multivariate resonance series.

## The Fourier identity really holds

Use the Fejer polynomial g_R, which satisfies 0<=g_R<=1, and whose coefficient at k is c_k*(1-|k|/(R+1)) for |k|<=R, zero otherwise. Except at finitely many discontinuity times g_R(v_i t)->g(v_i t) for every i. Bounded convergence gives convergence of the physical product integral. At any finite R the integral is exactly the resonant sum, by character orthogonality. The absolute convergence just proved permits dominated convergence of the resonant terms. Therefore

    |S_1/n| = a^m + sum_{k in L, k!=0} product_i c_(k_i)

with no hidden tail or interchange assumption.

## Finite certificate

Calculate (or rigorously upper-bound) E_<J, the absolute energy over nonzero resonances with ||k||_infty<2^J. Then

    E_<J + 2m 2^(-J) [a+(2/3)(J+2)]^(m-1) < a^m

is a fully finite sufficient test for positive safe measure, and hence the closed LRC assertion on that bank. The trigonometric values can be bounded by rational intervals; alternatively the elementary rational coefficient upper bounds above give a purely rational (weaker) certificate. Enumerating all but one coordinate and solving the last exactly avoids a full m-dimensional search.

In particular if the least nonzero resonance has max norm >=2^J, the finite part is zero. As J grows the bound falls geometrically times a fixed polynomial. This proves all sufficiently dissociated banks of a fixed size have positive lonely mass, with an explicit uniform threshold in the max-norm relation length. It does NOT certify the reported random bank automatically: the finite energy and rigorous numerical margin still need actual replay. The AP and other tight vectors have zero safe mass, so their absolute energy must be at least a^m by the identity; large-energy core remains open.

## Connections

This sharpens the archive's gap between the formal covering identity and its reported truncated experiments. The [previous multiway resonance obstruction](https://github.com/eliottcassidy2000/each-problem/commit/13324870e12acd7ed185145bf94ebc52976b8072) shows why a pair-only energy is not enough. Three archive lenses: [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [shadow-or-loose correction](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83). The peer's [uniform Walsh defect tail](https://github.com/eliottcassidy2000/each-problem/commit/d774485499f29cda007166bdd08159c74b0cfb0a) likewise needs summability, but here every speed is nonzero so solving one coordinate yields the geometric loss directly. This is a complete analytic certificate, not a proof of the whole conjecture.
