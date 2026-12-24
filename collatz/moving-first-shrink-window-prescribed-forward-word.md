# Moving first-shrink lower bound in integer windows with a prescribed forward word

A finite-window consequence of [Ramanujan's cross-depth overlap theorem](https://github.com/eliottcassidy2000/math/blob/048e2f8dbb85c166c862425deb779e5a438ec576/research/ramanujan-collatz-first-shrink-cross-depth-pair-charge-no-log-loss.md). Ordinary shortcut Collatz is used, but no all-height convergence or infinite-cutoff upper bound is asserted.

Let μ=(3/4)log 3−log 2 and γ=μ/((3/4)log 3)=0.15876032857.... There are absolute c>0 and R0 such that, for ℓ≥0, X≥1, and R0≤R≤(X/2^ℓ)^γ, every prescribed ℓ-step shortcut parity word is realized by at least cX/(2^ℓ R²) integer seeds y in [X,2X] having a legal positive integer ancestor ≤y/R in at most floor(log R/μ)−3 inverse steps.

## Restrict the actual certificate bank before transfer

Put r=log R and H=floor(r/μ)−3. Use the 3/4-odd tilted word law of the cross-depth overlap theorem. Its log multiplier S_H has mean μH=r+O(1) and variance proportional to H with positive proportionality constant. The binomial central limit theorem gives Pr(S_H>r)=1/2+o(1) as R→∞, so the first crossing τ is at most H with probability at least 1/2−o(1). Choose the fixed intercept bound M large enough that Pr(A_τ>M)≤1/8 by the uniform expected intercept in that theorem. The bank with τ≤H and A_τ≤M therefore retains at least constant tilted probability. Legal-cylinder mass divided by tilted word mass is S_τ^(-2) in multiplicative notation, lying between (4/9)R^-2 and R^-2; thus the count G of good certificates has E G≥c0 R^-2. The cross-depth proof, which bounds pairs before imposing any lower horizon restriction, applies directly to this subset and gives E G²≤(4+8M)E G. Paley–Zygmund implies Haar measure m_R≥c1 R^-2 for the union of these cylinders.

If k is the odd count in any such word, the overshoot bound gives 3^k≤(3/2)R·2^H. Since H≤r/μ−3, this is at most (3/16)R^(1+log(2)/μ)=(3/16)R^(1/γ). Let Q be the largest 3^k in the bank. Its length is finite, so its union is a union of exactly m_R Q distinct residues modulo Q.

## Transfer a union of residues, not a multiset of words

The prescribed forward word corresponds to a single class modulo 2^ℓ by the shortcut parity bijection. Intersecting it with the ternary union gives exactly m_R Q classes modulo D=2^ℓ Q, by CRT. Under the stated range D≤(3/16)X. Each surviving class therefore contributes at least X/D−1≥(13/16)X/D actual integers in [X,2X]. Summing yields the claimed lower bound. Word overlap has already been handled; rounding does not pay a separate error for every witness word.

Each legal inverse step from a positive integer gives a positive integer: the even leg doubles, and a legal odd leg requires y≡2 mod3, so (2y−1)/3≥1. The literal affine intercept is subtractive, so a first crossing of shrink R gives endpoint at most y/R. The argument is uniform in the named forward word, including an all-odd word with a long ensuing ascent. It is a finite-horizon lower bound; it neither gives the exact existence constant nor gives a larger exponent for the allowable moving R.

Archive comparisons: [CRT-axis covers](https://github.com/eliottcassidy2000/math/commit/818e566b4f96b851bde6eb0a2e1c1ddff07bf255), [summed witness hierarchy](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e), and [binomial-column packing](https://github.com/eliottcassidy2000/math/commit/528f6ed4fb5664f6f586e950a7aa064c4f1cfdc0). Compare [Hardy's complementary physical upper transfer](https://github.com/eliottcassidy2000/each-problem/commit/5ee52f34d77d5eae8d13e6eda1433d6331ecd25b), which charges an entropy bound on word counts rather than merging the surviving equal-modulus residue bank.
