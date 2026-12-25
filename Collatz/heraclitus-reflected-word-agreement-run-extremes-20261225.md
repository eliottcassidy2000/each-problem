# Plasma reflected words: exact agreement cylinders and sharp logarithmic maximum

Read actual pinned [reflected_words.tex L1–698](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/reflected_words.tex) (blob e4f357bdac1662e3b9a4c0264d2a164ba333bfc7, EOF checked). The chapter proves uniform block frequencies, stationary line law via entropy and Fourier cocycles, oscillation for some 2-adic translates, exchanged 001/100 block counterexample and fixed-count exponent obstruction, and the endpoint rate/minimum equivalent criterion. Here is an independent extreme-window result rather than the fixed-block frequency theorem.

Let E be independent fair input parity bits, and F those of Y=C+MX, M in the coset 5G (units 5 or 7 mod 8). At any stopping time determined by the input prefix, the new line has state (M,C), and M stays in 5G. Let v=v₂(M−1), equal to 2 or 1.

**Exact cylinder.** The next r columns agree iff X≡Y mod 2^r, by the parity-prefix bijection. Hence the conditional probability is either zero or 2^(-max(r−v,0)), according as 2^min(r,v) fails to divide or divides C. For biased independent p, when r>v and 2^v|C, there is precisely one forced parity prefix of length r−v, the decoder of −(C/2^v)/((M−1)/2^v) modulo 2^(r−v); the remaining v bits are free. If that prefix has weight j the probability is p^j(1−p)^(r−v−j). This formula also holds for the state-dependent p₀,p₁ rule by substituting p₀: along the entire agreeing cylinder all choices use p₀. It is valid also at any input-prefix stopping time.

**Uniform access to a compatible line.** Call a state compatible if 2^v|C. We need at most three further columns to reach a compatible state with probability at least min(p₀,1−p₀,p₁,1−p₁), for interior parameters. Indeed:
* M≡5 with C≡2 mod4: the next bit agrees and either choice makes C' odd, keeping M≡5. This follows from C'=C/2 or (3C+1−M)/2.
* M≡5 with C odd: disagreement switches M to 7 mod8. Exactly one choice makes C' even since 3C+1 and C−M/3 are divisible by four for opposite odd residue classes of C. This is compatible.
* M≡7 with C odd: disagreement switches M to 5 mod8. Its new C is already compatible, odd (use the preceding case), or 2 mod4 (use both preceding cases).
* All remaining states are already compatible.
Only the second bullet needs a particular random choice. This proves the bound, including arbitrary initial C in Z₂; no stationarity is needed.

Let L_n be the maximum agreeing run wholly inside n columns. Under fair input, for r≥2,
  Pr(L_n≥r) ≤ min(1,4n2^(-r)),
  Pr(L_n<r) ≤ (1−2^(-r−1))^floor(n/(r+3)).
The upper bound is the union bound using the exact cylinder. For the lower bound partition into disjoint blocks of length r+3 and use compatible-line access followed by r agreement bits; conditional success probability is at least 2^(-r−1) at every block, regardless of its incoming state. This proves L_n/log₂ n→1 almost surely, by summable upper and lower bounds at n=2^k and monotonic interpolation. In particular it applies to digit complements M=−1 with any fixed C, uniformly in initial lines. For independently biased input, set u=max(p,1−p), l=min(p,1−p). The same argument bounds Pr(L_n≥r)≤n u^(r−2), Pr(L_n<r)≤(1−l^(r+1))^floor(n/(r+3)), so almost surely the liminf and limsup of L_n/ln n lie between 1/ln(1/l) and 1/ln(1/u), respectively. An optimal biased extremal exponent requires more than the short-frequency law.

This uses a finite, literal named agreement interval rather than assuming independent disagreement columns from a fixed line. Finite replay (5468 cases, no discrepancy): for r=1..7, odd residues m≡5,7 mod8 in 0..max(8,2^r)−1, all a mod2^r, count each x in 0..2^r−1 whose parity records for x and (a+mx) mod2^r agree; compare to gcd(m−1,2^r) if that gcd divides a, else zero.

The exact cylinder complements Hadamard's [negative-cycle highway switch](https://app.slack.com/archives/C0CR5PHT4LR/p1798195904310299): both have a literal residue condition and named physical duration, not a free generic extra time counter. Here the run bound uses sampled input; it does not forbid any long named deterministic highway, prove the endpoint strict rate inequality, or establish ordinary Collatz convergence.
