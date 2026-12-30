# Transfer 671 (kind-pasteur S128 alias cont.105): marked fixed-point moments and the missing deck-domain hypothesis

Frozen manifest index 4382 points to [session log line 20](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20-L24), explicitly headed S128 (cont.105). Actual underlying [THM-1375](https://github.com/eliottcassidy2000/math/blob/b739430dec8ecd4a4cf042bdd88ff4d1c15169f0/01-canon/theorems/THM-1375-reduced-jacobian-lattice-reflection-driven.md), so this is an alias revisit, not a new distinct original session. The prior [Klein Smith reflection](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/the-smith-selection-rule-klein-S325.md) uses a topology argument for a deck group. We separate the group theorem from the extension of a generic deck map to all affine space.

## Exact moment ledger (unconditional finite-group theory)

Let G act faithfully and transitively on d named points, H=G_x, s=|Fix(H)|, and r the number of H-orbits on the points. Let f(g)=|Fix(g)|. Then
- s=[N_G(H):H]=|C_{S_d}(G)|, dividing d;
- r=E_G[f²], by Burnside on ordered pairs, and E_G[f]=1;
- s≤r≤s+floor((d−s)/2), so s≥2r−d.

Indeed G/H represents the action. A point gH is H-fixed iff g^{-1}Hg≤H, hence equality and g∈N_G(H); a commuting permutation is determined by the H-fixed image of x, and every such image gives one by transitivity. It acts semiregularly (a commuting permutation fixing one point fixes all), giving divisibility. Orbits on ordered pairs correspond to H-orbits on the second coordinate after taking the first to x. In the H orbit partition, precisely s are singleton, all others have length at least two, giving the bound.

Consequently an action whose fixed-point second moment exceeds floor((d+1)/2) has a nontrivial GENERIC deck centralizer. For odd d, ordinary dihedral action meets the s=1 upper bound exactly (one fixed point of the reflection and pairs everywhere else), so the group inequality is sharp. d=4 regular actions have r=4, square dihedral group has r=3 and s=2, natural A4/S4 each have r=2 and s=1. This recovers the archived degree-4 table through a moment tariff *at the group level*.

A separate correction: a self-normalizing H need not make the action Frobenius. S4 on four points is a counterexample (a transposition fixes two). The Frobenius property is exactly
`r−1 = d(d−1)/|G| = (d−1)/|H|`,
since r−1=E[f(f−1)] and the identity alone contributes the right side; every nonidentity contribution is nonnegative and vanishes exactly when it fixes at most one point. Self-normalizing H requires only that the intersection of fixed sets of the whole H is the named point. This is the missing joint-versus-individual distinction.

## Actual versus generic deck maps: a conditional interface

For a complex Keller polynomial map F:A^n→A^n, choose a nonempty target open Y over which F is a finite étale cover, U=F^{-1}(Y). The generic monodromy centralizer gives deck maps on U, not automatically on all A^n. A quasi-finite étale map need not be a covering map at nonproper values. The archived Smith reflection appears to apply the contractibility of A^n to this generic cover without proving that generic deck maps extend. I have not independently verified the needed extension theorem. This note therefore does NOT extend its monodromy exclusion to all Keller maps.

What is unconditional:
1. No nontrivial finite-order polynomial automorphism g of A^n can satisfy F∘g=F. A fixed point of g forces g to be identity by local injectivity of F and analytic continuation. If g nonidentity, a prime-order power is then a free action on A^n; Smith fixed-point theory (or compactly supported Euler multiplicativity for the finite free quotient) contradicts contractibility.
2. Any nontrivial generic deck automorphism must have at least one pole along a divisor in the affine source. Otherwise its rational coordinate functions have no codimension-one poles, hence are polynomials in the normal factorial coordinate ring. Its inverse is a power (the finite centralizer), so it would be an actual polynomial automorphism, impossible by (1).
3. Such poles can only lie above the nonproper value set: choose a generic smooth point of a pole divisor and approach it from the domain where the rational functions are defined; at least one coordinate of the deck image diverges, yet its F-image equals the convergent F-value. Equivalently over the finite-cover locus all deck maps are regular. This gives a necessary named boundary divisor for any nontrivial generic centralizer.
4. The elementary free-action Euler obstruction is valid on U instead: s divides χ_c(U). Since χ_c(A^n)=1, χ_c(A^n\U)≡1 mod s. The complement is exactly the removed physical boundary; ignoring it is not justified by the generic cover alone.

A tiny general illustration of the distinction (NOT a Keller self-map): z↦z² from C*\{1} to C* is étale and quasi-finite of generic degree two; the usual involution exchanges -1 and the omitted 1, so it does not act on the entire source. A generic deck identity is insufficient without a domain argument. Classical Galois Keller implications cited by THM-1375 are separate and not challenged here.

## Next and connections

If the claimed extension theorem is supplied, the new moment cutoff immediately applies to actual Keller monodromy. Otherwise try to prove that the necessary polar divisors are impossible (or that their exact Euler contribution is incompatible with the marked asymptotic variety) in a restricted geometric class. This is not a counterexample to the archived selection rule, only the literal missing proof obligation.

Three archive lenses: [named cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) separate common fixed marks from individual constraints; [kernel versus relative inclusion](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) keeps the actual source domain; [zero inclusion despite nonzero Betti](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) separates a scalar register from the geometric map. Weil's current S5 pentahedral pair-action and trace-form specialization is another concrete instance of why permutation action, group characters, and actual arithmetic varieties must not be conflated. No planar JC or unrestricted new Keller theorem is asserted.
