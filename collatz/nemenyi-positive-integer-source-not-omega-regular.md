# Positive-integer Collatz-source language is not omega-regular even on eventual-root tails

Source: [S100 valuation conjugacy and integer sidecar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session100_selective_collatz_targets_20261029/README.md). Its finite-prefix safety obstruction says every finite valuation word extends to a positive integer; the following stronger finite-state impossibility permits arbitrary omega-regular acceptance, not only forbidden-prefix rules.

Encode an accelerated valuation a>=1 by the binary block 1 followed by a-1 zeros (shortcut Collatz parity). Let W be exactly the infinite binary words obtained from positive odd integer sources, with this start convention. Then **W is not omega-regular**. The proof uses only words whose native orbit eventually reaches1, so it does not assume or imply Collatz convergence.

## A complete regular-tail slice
For integers k>=1,l>=1 consider
```
w(k,l)=1^(k+1) 0^l (10)^omega.
```
This is the valuation itinerary consisting of k copies of a=1, then one a=l+1, then constant a=2. The terminal odd point at the start of constant2 is uniquely 1 in Z2 by the inherited decoding (or the fixed point of x↦(3x+1)/4). Reversing the preceding long valuation gives n_k=(2^(l+1)-1)/3. Reversing the k valuation-one maps, for which n+1 multiplies by3/2 forward, yields the exact rational source
```
n0+1 = 2^k (2^(l+1)+2)/3^(k+1).
```

The word is a positive integer source iff l is an odd multiple of 3^k. Indeed the rational source is integral iff 3^(k+1)|2^l+1. If l even then 2^l+1≡2 mod3, impossible. If l odd, elementary LTE gives v3(2^l+1)=1+v3(l); this follows by factoring odd powers coprime to3 and iterating x³+1=(x+1)(x²-x+1), where the second factor has valuation1 when x≡-1 mod3. Thus divisibility is exactly 3^k|l. In that case l>=3^k>=2k, so n0+1>1 and the even numerator divided by odd denominator is still even. Consequently n0 is positive odd. The exact decoding guarantees all listed native valuations, not just formal affine endpoints. For example k=1,l=3 gives n0=3 and trajectory 3→5→1. Any other k,l fails integral positivity.

## Finite-state contradiction
If W were recognized by a finite nondeterministic Büchi automaton (or any finite omega-regular model), then the language of finite prefixes u with u(10)^omega∈W would be regular: mark each automaton state from which that FIXED tail has an accepting run and use them as terminal states of the finite-word automaton. Intersect with the regular set 11 1* 0+, giving precisely the finite language
{1^(k+1)0^l : k>=1, l positive odd, 3^k|l}.
This is not regular by infinitely many distinguishable prefixes: for j>k the suffix 0^(3^k) accepts after prefix 1^(k+1) and rejects after 1^(j+1). Any finite deterministic automaton would need a distinct state for each k; nondeterminism does not change ordinary regular languages. Contradiction.

This rules out an exact finite-state global acceptance condition for the actual integer-source subset, even when eventual-root tails are supplied. It does not prohibit weaker approximations, counters, nonregular acceptance languages, or arithmetic certificates. The S100 safety-filter obstruction is thus strict: allowing a general finite liveness acceptance instead still does not suffice.

Historical links: S97's compressed valuation-one run, S94 shared residual clocks, and S78 named prime-power valuation recovery. The missing datum in this slice is a ternary divisibility depth that grows with the preceding run, not the positivity of the endpoint or its real size. The proof is unconditional and does not exclude a specific unknown nonconvergent positive source.
