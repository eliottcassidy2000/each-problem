# The smallest reflection-compatible hexagonal quotient has a second arithmetic shore

Named transfer 286/5399, zero-based index 2568, klein:2026-06-29:S24. [Archive HYP-3706](https://github.com/eliottcassidy2000/math/commit/92ee992443a158d75f91ac901c44a73b418203b0). The archived identification with the ambient p6m wallpaper lattice needs a reflection check: the original finite cyclic quotient retains rotations but does not retain the mirror. This gives a precise integral obstruction, independently of the continuous covering problem.

## Theorem
Let R=Z[ζ] where ζ=e^{πi/3}, n≥3, v=n²−n+1, α=n−ζ, β=n−ζ̄. Let g=gcd(v,3), equal to 3 iff n≡2 mod3 and 1 otherwise. The quotient R/(α)≅Z/v has sixfold rotation, but conjugation **does not descend**. The smallest lattice quotient mapping onto R/(α) and carrying the ambient dihedral point group is R/((α)∩(β)), of order v²/g. Its additive group and explicit coordinates are

    R/((α)∩(β)) ≅ Z/(v/g) × Z/v
                    ≅ {(x,y) in (Z/v)^2 : x≡y mod g}.

In the last chart, rotation ζ acts by (x,y)→(nx,(1−n)y), and reflection by (x,y)→(y,x). Thus a cyclic modulus 183 at n=14 needs 11163 sites (61·183) for the smallest full ambient reflection-compatible lattice quotient; at n=3 the 7-site modulus needs 49 sites.

### Proof
Evaluation ζ→n satisfies ζ²−ζ+1=0 mod v, with index N(α)=v; evaluation ζ→1−n gives the conjugate quotient. Any common ideal divisor of α and β divides α−β=ζ̄−ζ=−sqrt(−3), the prime of norm 3 up to a unit. It occurs exactly when n≡2 mod3: reduction modulo that prime sends ζ to 2. Moreover v≡3 mod9 in this congruence class. Therefore (α)+(β) is R if g=1, otherwise the norm-3 prime ideal; generalized CRT identifies the intersection quotient with the equal-image fiber product of the two cyclic quotients. Each images to Z/g is reduction mod g, hence the stated order and coordinate formula. The additive splitting is explicit: write y=x+g z mod v with z mod v/g. Both ideal and chart are mirror-invariant.

For n≥3 we have v≥7, so if conjugation descended on R/(α), ζ=n would imply ζ̄=1−n=n mod v, i.e. v|2n−1. But 0<2n−1<v for n≥3. Contradiction. If a lattice ideal J lies inside (α) and supports conjugation, then J=bar J⊆(β) as well, so J⊆intersection. The intersection itself is an ideal and reflection-invariant, proving exact minimality. This proof prices the missing reflected site identity, not a real geometric length.

## The Singer design breaks even the 180-degree rotation
Let D be any (v,k,1) difference set with k≥3 in an odd cyclic group, not necessarily Singer. If −D+c=D, take distinct a,b∈D. The ordered pairs (a,b) and (c−b,c−a) have the same difference, hence coincide by λ=1, giving a+b=c. Requiring this for every pair contradicts k≥3. Consequently −1 never acts as a multiplier up to translation, and n (whose cube is −1) cannot either. This strengthens the archive's small finite checks to every difference set. In a Singer construction q=n−1 is Frobenius and preserves the trace-zero block. Its literal C3 action has gcd(n−2,v)=g fixed sites on the ambient quotient. The fixed count *inside D* must be k mod3, at most g: exactly 0,1,2 for n≡0,1,2 mod3. All other D sites fall into (n−f)/3 triples. This counts the actual rotational fixed-point register rather than just the order of the automorphism.

## Open bridge
The wallpaper symmetry of the lattice cannot be transferred verbatim to the single cyclic Singer quotient: it has two different chiral kernels, and the actual block lacks inversion. Enlarging to the minimal common cover is a well-defined discrete candidate, but a plane-circle covering density does not thereby imply a one-dimensional simultaneous-runner bound. In S23 we already found identical Singer pair data with distinct physical safety. [Proof](https://github.com/eliottcassidy2000/each-problem/commit/e8f1d77577da472832f5c4c1b1b8698cf85f58af).

## Source-pinned lenses
- [Clebsch/Farey four faces of fourteen](https://github.com/eliottcassidy2000/math/commit/5ba41a37a255d1fd3c530e068c018c8c8ace0294): a shared modulus may carry different marked operations; here the second operation is reflection, requiring another shore.
- [Cyclotomic factors of recursion modes](https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173): distinguishing an order from its mode carrier explains why order six does not imply dihedral symmetry on one cyclic quotient.
- [Danger relation nonfactorization](https://github.com/eliottcassidy2000/math/commit/6b5f63554eadfba9055d1fef159078c4ef2c69fc): the exact common mod-three residue is an explicit coupling, not two independent reads.
- [Peer's unsigned Fermat frame transport](https://github.com/eliottcassidy2000/each-problem/commit/acd0420bea69e1df0bca88e3f8fb652d43ec989f): the actual cyclic transport requires an enlarged carrier, not just a formal relation on symmetry matrices.

This is a minimal integral lift theorem, not a proof of LRC, Kershner transfer, or Fermat prime completeness.
