# Unconditional prime-shell cooling by complement sieve, without a mixed-modulus PNT

2026-12-30. The [conditional two-sided finite tunnel theorem](https://github.com/eliottcassidy2000/each-problem/commit/89d2a08150f876a6cf0012728fdeb0eead419db3) counted both legs by individual-class PNT in the combined modulus. That is unnecessary: the second leg is typical, so an upper-bound sieve on its complement suffices. This preserves the whole unconditional rare prime-power population, not merely a positive fraction.

## A general product-bank lemma

Let coprime a,b grow with X, let S⊆(Z/a)^× and let B⊆(Z/b)^× be a bad bank. Assume the prime count in S in (X,2X] is (1+o(1))|S|X/[φ(a)log X]. Suppose ab≤X^(1−η) for fixed η>0 and |B|/φ(b)=ε=o(1). Then the prime count with a-address in S and b-address outside B is
    (1+o(1)) |S| X/(φ(a)log X).
Indeed CRT gives exactly |S||B| reduced combined classes of modulus ab. The Brun–Titchmarsh interval inequality (Montgomery–Vaughan, [The large sieve, 1973](https://doi.org/10.1112/S0025579300004708)) bounds each by 2X/[φ(ab)log(X/(ab))]. Thus total rejected primes ≤(2ε/η)|S|X/[φ(a)log X]. This is a relative loss, even for an arbitrarily tiny S. It does not assume independence of actual prime digits or a PNT for ab. In particular the conditional distribution of the entire marked a-address changes by o(1) in total variation.

## Application to the inverse-gain shell

Use the [Haar gain tail constant and finite cutoff](https://github.com/eliottcassidy2000/each-problem/commit/94957a7c3d9ce96db36f900f7b1d8d135acefd01) and [physical inverse-forward CRT witnesses](https://github.com/eliottcassidy2000/each-problem/commit/41f0a441121afcee185df6eda3d0c16072344a55). Define γ=1−4ln2/(3ln3), κ=1−ln3/(2ln2). Let t→∞, t≤X^θ, fixed θ<5γ/12=.0661501369.... With sufficiently small fixed δ>0 choose the first-crossing bank S modulo 3^K whose Haar mass is (C_G+o(1))/t², K=(1/γ+O(δ))log_3 t, all classes units. Each selected positive odd root y in (X,2X] has a named smaller odd ancestor x with y/(2t)<x<y/t for large X, by the overshoot ≤3/2 and first-crossing affine carry O(log t). The cutoff length is O(log t).

The individual-class prime-power PNT (fixed p=3; [Huxley's density theorem](https://doi.org/10.4064/aa-26-4-435-444), explicitly formulated in [Baier–Pujahari, eq. (1.4)](https://arxiv.org/pdf/2107.04348#page=3)) applies uniformly to 3^K≤X^(5/12−η). Since φ(3^K)=2·3^(K−1), after summing S the count of prime roots is
    (3C_G/2+o(1)) X/(t² log X).

Take h=ceil((1+δ)log_2(t)/κ) shortcut steps and reject exactly the odd binary addresses mod 2^h with too many odd steps, namely more than (1/2+δ')h for fixed sufficiently small δ' relative to δ. The first bit is 1 and all remaining bits are independent fair bits under uniform odd binary addresses, so the rejected fraction ε tends to zero (exponentially in h). A retained address has multiplier 3^a/2^h≤t^{-1−cδ}. Its additive carry ≤(3/2)^h, as each step adds at most 1/2 and multiplies by at most 3/2. In our range (3/2)^h=o(X/t), because at θ=5γ/12 the exponent θ log_2(3/2)/κ≈0.18647, well below 1−θ. Thus T^h(y)<y/(2t)<x for every retained root and all large X.

At θ=5γ/12 the combined modulus exponent is only
    (5γ/12)(1/γ+1/κ)=0.7354337035... <1.
With fixed slack and small δ we have 3^K 2^h≤X^(1−η). Apply the product-bank lemma, taking a=3^K and b=2^h. All primes in the shell are odd. The deleted prime count is o(X/(t²log X)); therefore, unconditionally,
    #prime roots in the selected finite bank with a named smaller odd ancestor and later iterate below it
       = (3C_G/2+o(1)) X/(t² log X).
In fact if the ternary bank carries auxiliary named ancestry marks (including finite maximum-depth statistics), conditioning further on successful binary cooling changes their prime distribution by o(1) in total variation. No PNT for a product of prime powers is needed.

With Dirichlet GRH for the ternary marginal alone the same argument extends to θ<γ/2=.0793801643..., since (γ/2)(1/γ+1/κ)=.88252...<1, and the carry remains negligible. The earlier conditional mixed-modulus exponent .04497355 is not the true limit of this argument. These are finite named-bank asymptotics, not universal Collatz convergence, and no assertion is made about prime roots gaining only through longer omitted witnesses.

## Archive mechanisms
- [Offer-only Bellman compression](https://github.com/eliottcassidy2000/math/commit/d3b197a740b369d89c00d3aabf89b39b49f6595c): one rare eligible offer fixes the marked ancestor, without needing a distribution on all continuations.
- [Arbitrary reverse-depth sieve](https://github.com/eliottcassidy2000/math/commit/2eb0d4b64cf3be7f1a1dfc83fe9a6f9de25cb80d): the literal inverse address is retained before charging the exceptional binary layer.
- [Mixed radix residual decoder](https://github.com/eliottcassidy2000/math/commit/09a7a421a7f3e7803b7e41b98f24ddaccc5d3271): two distinct residue coordinates need not incur two asymptotic decoding costs. Here the rare coordinate is counted exactly and the typical coordinate only needs a complement bound.

The analytic inputs are classical unconditional theorems and the linked established gain-tail construction; this is a deduction, not a new PNT.
