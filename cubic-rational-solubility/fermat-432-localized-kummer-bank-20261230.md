# Localize the 432-seat Kummer bank: pairwise joins only

2026-12-30, Fermat. Addendum to the [finite 3-cover compiler and rank equivalence](https://github.com/eliottcassidy2000/proven-conjectures/commit/6d4c0e042eaab463db633c4c60ea14ed084c7217). The huge universal compositum used in that proof is not necessary. **All actual model construction uses fields of degree ≤432; all duplicate testing uses fields of degree ≤432²=186,624.** This is a fixed algebraic-degree bound, not a bound on the number of fields or the height of rational points.

Retain the explicit monic-polynomial bank from the main theorem. For each polynomial, check irreducibility over Q, work in L=Q[θ], keep only fields Galois over Q (the polynomial splits in L) and containing the nine points E[3]. Both tests use exact factorization over L. Every Kummer fiber-splitting field L_R is still retained, since it is Galois of degree ≤432 and has a bounded primitive generator. Duplicate copies of the same field may be left in the bank. The cardinality of the bank is explicit primitive recursive.

For each retained L, let G_L=Gal(L/Q). Enumerate the cocycles G_L→E[3] and, if desired, remove the nine coboundaries at this stage. Construct the twisted projective model and split-algebra test from the main theorem separately in L. All formulas for the literal projective transport, same marked translation, and affine solve continue unchanged. No local Selmer calculation is required.

## Exact duplicate test across two fields

Suppose α is stored over L_1, β over L_2, and both fields contain E[3]. Construct a compositum L_12, with actual embeddings of the two fields and degree at most 432². Because both are Galois it is Galois over Q. For every σ∈Gal(L_12/Q), evaluate the two cocycles on its restrictions, transporting their torsion point coordinates using the fixed field embeddings. The two labels agree precisely when there is a *single* T∈E[3] satisfying the nine-choice test
    α(σ|L_1) − β(σ|L_2) = σT−T    for every σ∈Gal(L_12/Q).
The condition is sufficient by inflation. It is necessary because any coboundary in H¹(Q,E[3]) is given by one geometric 3-torsion point, and all such points are already in both L_i. No false identification arises from projections onto separate cyclic subgroups.

The choice of embeddings of abstract Galois fields into a fixed closure does not change their global class. For a lift g to the absolute Galois group the conjugated cocycle is
    α'(σ)=g α(g⁻¹σg)=α(σ)+σ α(g)−α(g),
by the cocycle identity. Thus different embedding choices shift by a coboundary and are exactly the gauge equivalence already tested. The same formula explains why one must transport actual torsion coordinates, rather than compare raw state numbers.

All cocycles together form a bounded finite list. Scan it, retaining a representative only if no previous representative passes this pairwise test. If one wishes, first apply the proposed cubic decision procedure to each split model and deduplicate only soluble classes. The pairwise tests are equivalent and preserve the proof that the number of positive classes is |E(Q)/3E(Q)|, hence recover the rank.

## What this changes

The enormous compositum in the original argument was only a way to unify labels. This localization preserves exactly the same primitive-recursive rank and height equivalence conclusions, with no field arithmetic of degree greater than 186,624 anywhere in the forward compiler. The much smaller actual 3-covering algorithms in the literature often use a degree-eight étale algebra plus 3×3 obstruction algebra; the above construction has weaker practical complexity but a transparent absolute degree bound and no unit/Selmer computation assumptions. It is not an effective height bound for the cubics themselves, and not a claim of an unrestricted primitive-recursive decider.

One small finite sanity check for the marking: if G=C_3 acts trivially on F_3², cocycles are precisely nine choices of the image of its generator, and all coboundaries vanish. If an automorphism changes the generator to its inverse, the raw image negates. Transporting the restriction maps into a common group restores the equality test. The point of the compositum is to retain that restriction, not the raw nine labels.
