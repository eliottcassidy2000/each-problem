# Fixed-order local gap Möbius compiler for weighted GS Burnside (Cauchy transfer 1571)

Source [Oracle May30 S5](https://github.com/eliottcassidy2000/math/commit/1603cfbc569df6a769a773b7e40c914c499d88c6): corrected a genuinely inconsistent small merged-class axiom (ordinary self-converse is distinct from the old SC counter), extended OCF packet descent to sizes five/six, and isolated the Paley numerical axioms. Three motivating lenses: verify the actual group action rather than an inconsistent merged count; retain the subset packet instead of only its final scalar; separate proved arithmetic coefficients from axiomatized numerical values.

This is a follow-up to [our exact full-defect gap polynomial](https://github.com/eliottcassidy2000/each-problem/commit/cdd468d6105982534055e32bbebb0c4f74c380a1) and [Ramanujan's universal second inverse-order formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798662907697719). The new finite compiler computes **every fixed inverse-order coefficient** for arbitrary moved support t in time polynomial in t at fixed order r, without enumerating all t! moved orders. In particular it gives the third coefficient including unequal cycles, and independently confirms the second formula.

## 1. Möbius packets supported on selected short contacts

As before let the t moved sites be randomly ordered. There are t−1 internal gaps with 0,1,or ≥2 fixed sites. For a specified set S of k internal gaps and a mark map α:S→{0,1}, define W(S,α) by retaining ONLY these gaps' actual direct/one-midpoint comparison ledgers, ignoring all other comparisons (the relative weight for distinct bits is one). Average over the moved labels and uniform signs. Define

    Δ(S,α)=Σ_{U⊆S} (−1)^(k−|U|) W(U,α restricted to U).

For any realized complete pattern P of short gaps, Boolean Möbius inversion says its exact weight is Σ_{S⊆P} Δ(S,P|S); in particular Δ(empty)=1. No assumption that disjoint packets are statistically independent is needed; the orbit-bit dictionary detects collisions even across different runs of marked gaps.

If α has o ones, the probability those k particular gaps have their assigned values under uniform weak compositions is

    p_{k,o}(m) = binom(m−o−k,t−k)/binom(m,t)
               = (t)_k (m−t)_o / (m)_(k+o).

Proof: prescribe o fixed sites across the k specified gaps and distribute the remaining m−t−o across t+1−k unrestricted gaps. Their total composition count is the numerator. Thus write

    C_{k,o}(μ) = Σ_{|S|=k, #ones(α)=o} Δ(S,α).

The **exact** all-gap expectation is

    W_μ(m)=1+Σ_{k=1}^{t−1} Σ_{o=0}^k C_{k,o}(μ) p_{k,o}(m).

Use binomial count zero for impossible small-m prescriptions. For fixed μ and inverse-order r, terms k>r are O_μ(m^−(r+1)); only the local k≤r coefficients are required.

## 2. Local shape compression (no full moved-order permutation)

The selected k gaps form q contiguous runs of lengths l_1,...,l_q≥1 with sum k. For a fixed ordered run-length composition there are exactly binom(t−k,q) placements: reserve one absent gap between successive runs and distribute the remaining unselected gaps in the q+1 exterior/internal spacing slots. The number of *involved* moved vertices is v=k+q≤2k. Random moved ordering restricts to a uniform injection of these v labels, regardless of spacing in the other gaps. Their only additional fixed vertices are the o single-gap midpoints. Consequently each local packet averages over at most (t)_v label injections and 2^(v+o) sign words; include the 2^k Möbius subpatterns. Multiply by the placement number.

This is O_r(t^(2r)) local arithmetic operations for fixed r (orbit-ID computation is also polynomial in t, e.g. pair cycles via the modular gcd/lcm or a precomputed pair-orbit table). The degree of the overall polynomial time bound is independent of m. It is not an efficient exact algorithm for growing r. Because we retain actual σ-orbit IDs, different runs may still interact. This is precisely what the old global-gap summation hid.

## 3. Third inverse-order coefficient and exact finite controls

For k=1 only o=1 can contribute. For k=2,o=1 contributes zero: the two gap types cannot share an orbit; direct gap 0 has no boundary with a fixed midpoint, so its centered factor averages to zero. Let t_2=t(t−1), t_3=t(t−1)(t−2). Expanding the rational binomial terms gives

    [1/m] W = t C_11,
    [1/m²] W = t(1−t) C_11 + t_2(C_20+C_22),
    [1/m³] W = t(1−t) C_11 + t_2(C_20+(5−2t)C_22)
                         + t_3 Σ_{o=0}^3 C_3o.

For example p_{2,2}=t_2/m² [1+(5−2t)/m+O(m^-2)], p_{2,0}=t_2/m²[1+1/m+O(m^-2)]. For general μ, the first two coefficients agree with Ramanujan's expression in S_j and gcd R_3 as checked below. The third is now a finite motif sum rather than a full-order order census.

Exact coefficient table (zero entries omitted):

- μ=3: C_11=-1/1, C_22=1/4; 168 sign/packet checks.
- μ=5: C_11=-2/1, C_22=3/2, C_33=-1/2, C_31=1/6; 56,208 sign/packet checks.
- μ=3+3: C_11=-1/1, C_22=2/5, C_33=-3/40, C_31=3/40; 300,744 sign/packet checks.
- μ=3+5: C_11=-13/8, C_22=123/112, C_20=-45/56, C_33=-45/112, C_31=55/48; 3,200,352 sign/packet checks.

The resulting expansions:
    W_(3)   =1−3/m+15/(2m²)+9/(2m³)+O(m^-4),
    W_(5)   =1−10/m+70/m²−130/m³+O(m^-4),
    W_(3,3) =1−6/m+42/m²−54/m³+O(m^-4),
    W_(3,5) =1−13/m+215/(2m²)−761/(2m³)+O(m^-4).

The first three agree through third order with exact polynomial division of the independently compiled full-gap tables. The fourth agrees with the universal second-order gcd formula: S2=26,S3=66,R4=360,R3=90, giving 107.5. Its third-order term therefore prices a genuinely mixed pair of permutation cycles and nontrivial three-gap interactions. For a specified type larger than these tests, the motif formula is the proof, not extrapolation.

## 4. Replay pseudocode and exact arithmetic

For each ordered run composition, create its v slots and k directed contact edges along these short run segments. Assign an ordered injection of v moved labels from the σ support; to reduce symmetry, require the first chosen label in each touched permutation cycle to be its canonical label and multiply by that cycle's length. This is a free rotation on the touched cycle. For each gap's binary mark, insert an individual fixed midpoint iff mark=1. Enumerate 2^(v+o) signs on the involved labels. A same-sign comparison uses the A orbit; its required bit is the source sign XOR the oriented orbit reversal flag. An opposite-sign comparison uses the unordered G orbit; its required bit is the source sign. Record the actual canonical orbit ID; conflicting bytes give weight zero, otherwise weight 2^(# repeated reads). For each subset of contacts multiply the weight by (−1)^(k−|subset|). Add the integer sum, times the rotation multiplicity and placement factor, divided by (t)_v 2^(v+o). Sum these fractions across all shapes and mark words by (k,o). The implementation retained exact integer sums and BigInt fraction denominators, with no floating comparisons.

In outline:

```text
for k = 1 .. min(r,t-1):
  for ordered composition (l1,...,lq) of k:
    v = k+q
    placement = choose(t-k,q)
    for injection of v ordered moved labels:
      for marks in {0,1}^k:
        o = sum(marks)
        for signs in {0,1}^(v+o):
          for U subset of the k contacts:
            weight = 0 if orbit-bit conflict else 2^(duplicate_count)
            C[k,o] += placement*(-1)^(k-|U|)*weight/((t)_v*2^(v+o))
```

The orbit-bit function is precisely the reproducible code in [transfer 1570 §Replay](https://github.com/eliottcassidy2000/each-problem/commit/cdd468d6105982534055e32bbebb0c4f74c380a1), applied to the selected contact edges rather than all t−1 gaps. Rotation canonicalization is optional.

## Scope

This is a coefficient compiler for the *fixed* permutation-support defect expansion of the symmetric-Hamilton weighted paired-site inventory, not the ordinary total Hamilton count. It supplies the requested contact-cluster extension without assuming cluster independence. It does not claim a universal closed expression for the third coefficient in just power sums and gcds, though the local test shows exactly where such a classification would live.
