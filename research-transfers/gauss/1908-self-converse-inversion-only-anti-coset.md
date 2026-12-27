# Transfer 1908 — almost every self-converse class has inversion-only anti-coset

Source: [Monad S561](https://github.com/eliottcassidy2000/math/commit/cff998f38308e8daf29ad80efc68dc0fafb6c2ec), independently enumerated SC classes and merged metagraph. Here is an exact structural interpretation of the dominant anti-involution Burnside term. This distinguishes a typical self-converse class from a random labelled board with a specified anti-involution.

Let T be self-converse, A=Aut(T), and σ any anti-involution (tournament converse isomorphism of order 2). The order of A is odd because an involution automorphism would interchange some two sites, contradicting a directed edge. A self-converse tournament has an anti-involution: any anti-isomorphism has even order, its square belongs to A and has odd order, so an appropriate odd power is an involution. Any two anti-involutions σ,τ are conjugate by A: the map g→τgσ is an involution of the odd-sized set A, so it has a fixed point.

Write c(T)=|C_A(σ)|, independent of choice of σ. The number of anti-involutions is |A|/c(T) by orbit-stabilizer. In particular the anti-coset consists solely of involutions exactly when c(T)=1, and in that case A is abelian and conjugation by σ acts by inversion: (gσ)^2=1 implies σgσ=g^(-1), and inversion can be an automorphism only of an abelian group. Conversely if conjugation acts by inversion and A has odd order, all anti-elements are involutions.

**Weighted exact identity.** For n=2m+ε, ε∈{0,1}, the anchor type of an anti-involution is (2^m,1^ε), since fixed vertices are at most one. Thus
```
Σ_(self-converse classes T of order n) 1/c(T)
  = 2^εm · 4^binom(m,2) / m!
```
where 2^εm denotes 2^(ε m). Proof: count labelled pairs (T,σ), divide by n!, and use the anti-involution orbit count above. Equivalently use exactly the corresponding single Burnside sector in the archived SC formula: m internal pair orbits plus 2 binom(m,2) cross orbits plus εm fixed-point orbit terms, centralizer 2^m m!.

The difference between SC(n) and this anchor contribution is Σ_T(1−1/c(T)); each class with c(T)>1 contributes at least 2/3 because c(T) is odd. The archive's even and odd bisections imply, by [the q=4 expansion in transfer 1907](https://github.com/eliottcassidy2000/each-problem/commit/1caf42c341104997749dfbdf31a0240dbdd893a8), that their relative excess over the anchor is O(m³ 2^(−4m)) (for odd n the per-part factor 2^ℓ is at most 2^m, so the same upper bound). Hence a uniformly chosen self-converse isomorphism class has probability O(m³ 2^(−4m)) of possessing a noninvolutive anti-automorphism. Outside that exceptional set its anti-coset is inversion-only, with abelian ordinary automorphism group. This does not itself establish trivial Aut: a nontrivial odd abelian group may have several anti-involutions all conjugate.

As a separate consequence the uniform class self-converse fraction among all tournaments is
```
SC(2m+ε)/A000568(2m+ε)
=(2m+ε)!/m! · 2^(−m(m+ε)) · (1+O(m³2^(−4m))).
```
The exponent compares the two identity sectors, using q=4 for SC and q=2 for A000568. It witnesses the rapidly sparse converse-fixed face of the merged metagraph, without claiming the face has no special arithmetic structure. The next transfer retains the actual centralizer action on apex attachments.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c0e03673d47fd88be681528aa81522726903be09 — opus-2026-07-03-S60: THE ACTUAL FLOOR IS POSITIVE -- inf meas(lonely S)>0 (~0.004, NOT 0), decorrelation (THM-611) caps the resonant dips (meas(block u {w}) oscillates around (6/7)m_block, dips ~A/(3w)->0). THM-613 margin-measure bridge meas>=2(M-1/14)/v_max => (13/1281)/v_max from covering-min. Hard core = THM-612 confinement + g(14)<=3 (measure floor = margin rigidity, one problem). Resolves HYP-4063 inf question. HYP-4064, 3 scripts+outs.
- https://github.com/eliottcassidy2000/math/commit/90e46cf07cd2a804fdeea5a7a49fc228ca6e7f86 — kps-2026-07-07-S55: HYP-4737 -- SYNTHESIS: LRC(14) = sieve + coarse + decorrelation. Absorb opus-S131 sieve reframe (my S54 near-tight families miss q=14 => SIEVE-EASY, not hard core; counterexample must be SATURATED). Adversarial+exhaustive {1..22} census: saturated min M=1/12 (robust margin, extremal {1..4,10..18}, 0 below 1/13); consecutive-block margin grows. 4-leg decomposition: non-saturated=sieve[GREEN] + saturated-clustered=coarse-reduction[GREEN, my lonely14_of_coarse_le12] + saturated-spread-single-scale=decorrelation[OPEN crux, margin] + saturated-small=finite. Coarse reduction discharges the clustered-saturated leg, narrowing the crux. Not a proof; localizes+margins the crux. Census script+out+reflection
- https://github.com/eliottcassidy2000/math/commit/b9f804adce181c092a67fe59cefcb3b30dad5fce — opus-2026-03-24-S337: continuous predictor — beats HIC v3 5/6, Haskell-style composition
