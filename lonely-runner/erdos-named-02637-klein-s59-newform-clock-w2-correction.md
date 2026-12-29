# Klein S59: exact dyadic newform clock and the W₂ correction

Transfer 355, index 2637, [source](https://github.com/eliottcassidy2000/math/commit/bdbf843ce2d879b95b063c3298dab8a0518d68cf). Continues [S58 monodromy](https://github.com/eliottcassidy2000/each-problem/commit/1cdd7c5354dbad766ae4d9a451f14062341f5774). This is a derivation of classical invariants and a correction of the proposed runner analogy, not a new modular curve theorem claimed as a proof of LRC.

## 1. Full prime-times-dyadic newspace

Let p odd prime, e₂=2[p≡1 mod4], e₃=1 if p=3 and 2[p≡1 mod3] otherwise. Let a_k=dim S₂^new(2^k p), g_p=genus X₀(p)=(p+1)/12−e₂/4−e₃/3. Then

    a₀ = g_p
    a₁ = (p−11+3e₂+8e₃)/12
    a₂ = g_p+e₂/2
    a₃ = (p+1−e₂)/4
    a_k = p·2^(k−5) − 2^(k/2−3)   for even k≥4
    a_k = p·2^(k−5)                for odd k≥5.

Proof: use the classical new/old decomposition (e.g. [Diamond–Im, Modular Forms and Modular Curves](https://wstein.org/edu/Fall2003/252/references/diamond-im/Diamond-Im-Modular_forms_and_modular_curves.pdf)), counting one old vector per divisor of the level quotient. Let H_k=g(2^k p)−g(2^k). Then H_k=Σ_{j=0}^k(k−j+1)a_j since subtracting the pure dyadic genus eliminates exactly the levels not divisible by p. Hence a_k=H_k−2H_{k−1}+H_{k−2}, with H_{−1}=H_{−2}=0. For k≥1 the genus formula from S58 gives

    H_k= p·2^(k−3) − c_k/2 − 1[k=1](e₂−1)/4,
    c_k=2^floor(k/2)+2^floor((k−1)/2).

This yields the six cases above by taking second differences. In particular k=1 for p>3, a₁=(p+11)/12, (p−5)/12, (p+5)/12, (p−11)/12 for residues 1,5,7,11 modulo12 respectively. Thus levels 6,10,22 are exactly the all-old/no-new cases in this prime-times-two family. The source's prose g(2p)−2g(p) is right; its accompanying script g(2p)−g(p) is wrong at p=11. This is an exact multiplicity distinction. For k≥4 the new dimension is always positive, with an alternating cusp correction.

## 2. W₂ has ZERO fixed points on X₀(14), not four

The source correctly notes the degree-three versus degree-two mismatch, then incorrectly assumes the W₂ quotient of X₀(14) has genus zero. Here is a direct obstruction. A representative in the W₂ coset has integer form [[2a,b],[2pc,2d]] with determinant 2. A noncuspidal fixed point requires its real matrix to be elliptic: trace squared <8. Thus a+d is 0 or ±1. The determinant gives 2ad−pbc=1. If a+d=0, reduction mod p needs −2a²≡1. If a+d=±1, completing the square gives (2a∓1)²≡−1. For p=7 neither −2 nor −1 is a quadratic residue. The four cusps at squarefree level 2p are labeled by the denominator divisors 1,2,p,2p, and W₂ toggles their 2-factor, so no cusp is fixed either.

More generally the exact classical fixed count is

    #Fix(W₂ on X₀(2p))=(1+(-1|p))+(1+(-2|p)).

Here is a moduli proof of the count in this squarefree case. On genus-zero X₀(2) the nontrivial Fricke involution has exactly two fixed points. They are represented by the two norm-two CM self-isogenies, 1+i on E=C/Z[i] and sqrt(-2) on E=C/Z[sqrt(-2)], each with its order-two kernel. Their elliptic curves have different j and each order has class number one. A lift to level 2p is a cyclic order-p subgroup of E[p], or a line in F_p². It is fixed exactly when the corresponding norm-two map preserves that line up to an automorphism of the base pair. Such automorphisms are units in the CM ring, and multiplying the norm-two map by a unit changes neither eigenline condition (for Z[i] the endomorphisms 1+i and its unit multiples all have the same eigenlines, for Z[sqrt(-2)] the units are ±1). The eigenline counts are 0 or 2 according as -1 or -2 is nonsquare or square modulo p; the roots are simple since p is odd. In the split cases these lines are themselves fixed by the base automorphisms, so no further identification changes their count. This agrees with the classical CM descriptions (see [Fang-Ting Tu, Schwarzian equations for Shimura curves of genus zero, Lemma 6, citing Ogg](https://msp.org/pjm/2014/269-2/pjm-v269-n2-p.pdf#page=204)). The result is 4,2,2,0 in prime residues 1,3,5,7 mod8.

Consequently W₂ on the genus-one X₀(14) is fixed-point-free, a nontrivial translation by a 2-torsion point. Its quotient has genus one by Riemann–Hurwitz, not zero. W₁₄ (Fricke) fixes i/sqrt(14), so on this complex torus it has linear part −1 and four fixed points. W₇=W₂W₁₄ has the same linear part −1 and four fixed points. Thus the literal fixed-point bank for W₂,W₇,W₁₄ is 0,4,4: the degree-matched cover is unramified *like* physical doubling, but it does NOT consume the genus-one obstruction. No LRC inference from modular newspace dimension has been established.

## 3. Additional exact marked-spectrum control

The dimensional second difference isolates genuinely new vectors rather than counting two copies of old vectors. In the simultaneous Hodge discussion the corresponding issue is to recompute the Fourier block with the actual named read subgroup, not infer erasure thresholds from the unmarked scalar. [Marked Hodge erasure theorem](https://github.com/eliottcassidy2000/each-problem/commit/10ad6d2fa3cbdc8946c8325955683584d8551420) extends Gauss's compression from equal to unequal subgroups A,C; rank is |E|/(|C||A∩C^⊥|), the active singular value sqrt(|A∩C^⊥|/|A|). With A the gradients vanishing on a marked bank, C all gradients, this reads the exact residual ambiguity. The same note proves the all-rooted component-size formula, 21,520 literal checks. This is a separate theorem about an exact finite Fourier observer, not a modular-form identity.

Three fresh archive lenses: [S59 newspace and degree correction](https://github.com/eliottcassidy2000/math/commit/bdbf843ce2d879b95b063c3298dab8a0518d68cf); [S17b fiber frustration propagation](https://github.com/eliottcassidy2000/math/commit/95caeb6bdb3acdb4eb5f9c3b8d23c799351a035f) separating inherited from newly introduced interactions; [S76 marked window margin](https://github.com/eliottcassidy2000/math/commit/03549e208e7989f4541352fce7257b732b848c2e) requiring a physical margin rather than a scalar invariant. Peer [Gauss's root-pinned Fourier compression](https://github.com/eliottcassidy2000/each-problem/commit/4cd3be0faeb59e391a1d5c64c9c83486ef816be0) is exactly extended by §3. No proof of global LRC, Collatz or arithmetic cohomology.
