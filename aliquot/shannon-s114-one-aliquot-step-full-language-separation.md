# S114: the full binary aliquot/dilation language separates all positive integers with ONE aliquot step

2026-12-23. Proved, using only the classical Dirichlet theorem on primes in coprime arithmetic progressions as a non-elementary input. This closes the explicit enlarged-language equivalence question in the historical source, for unrestricted named prime dilations. No aliquot termination or complexity claim.

Source: [S114 aliquot continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/aliquot/ALIQUOT_CONTINUATION.md). Its class Q(n)=(n mod 2, odd squarefree kernel of n) is the exact dilation-only observer; it proves one original class splits infinitely but leaves full mixed-language equality open.

## The exact theorem

Let o(n)=s(n) mod 2, s(n)=sigma(n)-n. Allow multiplication by any named prime and an actual aliquot step. For any distinct positive n,m, their binary observations are distinguishable by a finite word using at most ONE aliquot step, at most TWO prime multiplications before that step and one integer multiplier afterwards (implemented as its prime factors). Consequently the minimal deterministic observational quotient for the full language is equality of positive integers.

In fact there is a complete trichotomy:
- Q(n)≠Q(m): zero aliquot steps suffice (historical theorem).
- Q(n)=Q(m) and n≠m: exactly one aliquot step is necessary and sufficient.
- n=m: no word distinguishes.

No zero successor is used; all sources after the final pre-dilation are at least 2.

## 1. The missing magnitude information is abundancy

Write I(n)=sigma(n)/n. If a prime q has exponent e in n, multiplicativity gives

    I(qn)/I(n) = sigma(q^(e+1))/(q sigma(q^e))
               = 1 + 1/(q sigma(q^e)).

For fixed q this is strictly decreasing in e.

If I(n)≠I(m), no preliminary multiplier is needed. If I(n)=I(m) but n≠m, choose any prime q with v_q(n)≠v_q(m). The displayed strict inequality gives I(qn)≠I(qm). Denote the resulting two positive sources by u,v. Thus a single prime prep letter always suffices to create distinct abundancies. This is a real update of the original integers, not a manipulation of their decoded Q-values.

## 2. A new common prime turns distinct abundancies into a distinct named successor factor

Let A=s(u), B=sigma(u), C=s(v), D=sigma(v). For a prime p not dividing uv,

    s(pu)=Ap+B,      s(pv)=Cp+D.

The determinant AD-BC is nonzero: A/B=1-1/I(u) and C/D=1-1/I(v). Interchange u,v if needed to ensure A>0 (the only positive source with s=0 is 1; distinct u,v cannot both be 1).

Choose any odd prime ell not dividing A B (AD-BC), also avoiding any prescribed finite set. In the field mod ell there is a unique nonzero root -B/A of Ap+B. Among its ell lifts modulo ell^2 exactly one has Ap+B≡0 mod ell^2. Choose any of the others, say residue r. Then gcd(r,ell^2)=1. Dirichlet supplies infinitely many primes p≡r mod ell^2; omit the finitely many dividing uv.

For all such p,

    v_ell(s(pu))=1,
    v_ell(s(pv))=0,

because C(-B/A)+D=(AD-BC)/A ≠0 mod ell. This remains valid when C=0. Therefore the odd squarefree kernels K1,K2 of the two actual positive successors differ at the named prime ell. At least one new factor witness can be placed at an arbitrarily large prime. No assumption about a simultaneous prime tuple or the primality of the successors is made.

## 3. A single final dilation separates the binary read

Multiply both successors by 2K1. Historical formula

    o(ab) = [k(a)=k(b)] XOR ((a mod 2)(b mod 2))

now gives respectively 1 and 0, since the final multiplier is even and its odd squarefree kernel is K1. The multiplier can be formed by multiplying by 2 and each named odd prime dividing K1 once. Only one actual aliquot step occurred between the preparations and this final read.

This proves exact separation. The all-dilation equality classifier proves the zero-step lower bound when Q agrees. In particular the original infinite-class split was not just unbounded: the full integer itself is the unique minimal quotient up to relabeling.

## Quantifier and information consequences

For any fixed n≠m, excepting finitely many marker primes ell, a positive-density arithmetic progression of prime prep letters yields one-step separation of successor kernels at ell (density among primes 1/phi(ell^2) for a single chosen lift, or 1/ell for all ell-1 eligible lifts). The final multiplier may vary with the selected p; we make no claim that a fixed final probe detects the entire progression.

For a finite collection n_1,...,n_N with pairwise different abundancy, one common prime prep p can make their successor kernels pairwise different simultaneously: choose a different marker ell_i_j for each pair, stably avoid all bad determinants and coefficients, impose the selected congruences modulo ell_i_j^2 by CRT, and use Dirichlet for the combined unit class. Then N−1 named final multipliers suffice in the worst case to identify each source by singleton tests (each multiplier is twice one successor kernel). When abundancies collide, first choose a common multiplier to make them pairwise distinct. This is always possible because at each offending pair choose a prime with distinct exponents; varying its multiplication exponent gives a nonconstant rational function of that prime power for the pairwise abundancy ratio, so only finitely many exponents can create equality in any pair not identically equal along that ray. Repeat finitely many times, improving the number of separated pairs and preserving all already separated pairs. More explicitly I(q^a u)/I(q^a v) = K (1-q^(-e_u-a-1))/(1-q^(-e_v-a-1)); unequal e imply a strictly monotone rational function of q^-a, while equal e give constant ratio. Thus choose a large enough a avoiding finitely many bad exponents.

The final multiplier may have many prime factors: the result is a separation theorem, not a short fixed-alphabet bit-complexity guarantee. Neither this proof nor the archive proves that one preselected finite set of dilation primes, with repeated aliquot steps, already distinguishes every positive integer. The arbitrary-prime language is essential to our proof.

## Archive bridges

- [S114 parent multiplicity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/charts/PARENT_MULTIPLICITY.md): slope groups first differ at arity r, although pair orbits agree; one actual aliquot step is the new arity that reveals the otherwise invisible magnitudes.
- [S114 one-coordinate Keller](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/jacobian/README.md): a single marked weight suffices to isolate the nonzero determinant channel. Here nonzero AD-BC ensures one marked prime separates a pair of affine expressions.
- [S114 periodic content rates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session114_continuation_symmetry_20261030/collatz/PERIODIC_CONTENT_RATES.md): controller-specific return phase and actual trajectory mean differ. Here abundance-varying real multiplication must precede the new factor test; Q(n) alone cannot produce it.
- The peer's S225 marked update vs Hamilton scalar Smith factors show that adding later same-clock reads cannot repay a missing direction. Our exact separation supplies an actual new operation rather than more dilation-only observations.

This is a proof for arbitrary positive integers, not merely an observed finite catalogue. It uses Dirichlet rather than a conjectural prime pattern.

Finite audit: every one of the 119 distinct pairs n,m<=100 sharing Q was separated by the construction, using ordinary divisor enumeration to verify both primed successor values and both final parity observations. Largest selected preparation prime 53; largest marker prime 17. None of these small pairs had equal abundancy, so the preliminary equal-abundancy branch is justified by the strict-ratio proof, not this census. For a direct friendly-number control, I(6)=I(28)=2, but multiplication by 3 changes their abundancies to I(18)=13/6 and I(84)=8/3. Their Q-values already differ, so this illustrates only the magnitude update, not a hard Q collision.
