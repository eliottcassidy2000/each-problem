# Exact FRACTRAN selector period and non-squarefree digit radius

Archive opus Oct31 S70 [PRIMEGAME selector automaton](https://github.com/eliottcassidy2000/math/blob/b27cfc5deef1db76652d0a419a64097b54c743ac/05-knowledge/results/primegame_variant_selector_automaton_metagraph_20261031.md). We keep named first-rule selection separate from actual orbit reachability, and make the radix condition exact when prime exponents exceed one.

## Minimal selector modulus

Let a FRACTRAN list have reduced fractions a_i/d_i in their specified order. Call rule i live if some positive integer selects it. Then i is live exactly when no previous denominator divides d_i: d_i itself witnesses selection in that case, and otherwise every multiple is caught earlier. Remove the never-selected rules. The least positive period of the map from positive integers to their named first-applicable rule (including halt) is exactly

    L=lcm_{live i} d_i.

Indeed entries are determined modulo L. If M is ANY period, the witness d_i and d_i+M must choose i, so d_i|M for every live i. Thus L|M. This is for a named selector, not a quotient that combines rules with coincident output. On a restricted orbit smaller registers may suffice.

The number of residue classes selecting i modulo L is exactly

    count_i=Σ_{J subset earlier live indices} (-1)^|J| L/lcm(d_i,(d_j)_{j in J}).

This is inclusion-exclusion of previous divisibility tests within the multiples of d_i. The halt count is L−sum count_i. No simulation or asymptotic prime distribution is involved.

## PRIMEGAME full selector census

Conway's denominators in order are 91,85,51,38,33,29,23,19,17,13,11,2,7,1. All fourteen rules are live. The period is exactly L=6469693230=29#, not merely a sufficient radix. Applying the formula gives counts:

    71095530, 75277620, 100370160, 163761840,
    177688800, 202810320, 246899520, 146805120,
    175633920, 340623360, 298045440, 2235340800,
    319334400, 1916006400.

Their sum is 6469693230. The three pure fractions 1/17,1/7,55/1 have counts 175633920,319334400,1916006400. These are uniform-input residue census counts, not frequencies along Conway's prime-emitting orbit.

## Exact repair for nonsquarefree fractions

For a base B≥2, a selector reads its first r base-B digits iff every live denominator divides B^r. This follows from the minimal period theorem (period B^r is equivalent to determinism from those digits). Thus a plain primorial suffices with one digit only if every live denominator is squarefree and supported on that primorial. Merely supporting all prime factors is not enough to generalize the archive's one-digit statement.

A safe uniform one-digit radix for the arithmetic as well as selection is lcm of all live numerators and denominators (or any multiple ≥2). More generally if a|B^ell and d|B^r, then on d|n, division by d reads at most r digits ahead of position i and multiplication by a reads at most ell behind. For division, the quotient digit is floor((n mod B^(i+r+1))/(d B^i)) mod B; lower digits below i cannot change it, since d B^i is a multiple of B^i. Higher digits contribute a multiple of B. For multiplication, q=B^(i−ell) u+v with 0≤v<B^(i−ell) (pad low digits for i<ell). The fractional part of a u/B^ell is on the grid a/B^ell, and 0≤a v/B^i<a/B^ell. No extra carry crosses an integer because a|B^ell. So a/d is a two-sided radius (ell,r) local rule in the selected branch. The global selector need not be shift-equivariant.

### Sharp left radius for a pure multiplier

For multiplication by a on all nonnegative integers, the least finite left memory ell is exactly the least ell with a|B^ell, and no finite such local window exists if there is no such exponent. The sufficiency is above. For necessity suppose a∤B^ell. Put g=gcd(a,B^ell)<a and choose u with a u≡−g mod B^ell (for B^ell=1 or g=B^ell, the residue is zero). Choose i sufficiently large and t=B^(i−ell). Compare n0=t u and n1=t u+v with 0≤v<t chosen so that g/B^ell≤a v/B^i<g/B^ell+1. Such an integer v exists for large i, since g<a. The two numbers agree in every digit from i−ell upward, including any finite right window, but floor(a n/B^i) increases by exactly one. In the case g=B^ell its initial fractional part is zero and the threshold g/B^ell=1 is the correct first crossing. Their output digit i differs mod B. Thus insufficient memory cannot be repaired by reading more high digits. Positive n0 can be ensured by adding a multiple of B^ell to u.

For example base10 multiplication by 3 cannot be a fixed finite digit-neighborhood rule in this sense. Base30 multiplication by 3 has radius one; base radical support with arbitrarily large powers requires a correspondingly larger radius. No lower bound for the combined rational a/d branch is asserted beyond this pure multiplier theorem.

## Archive joins

S69's square-sum offset coverage distinguishes actual label multiplicity from just block numeration; here named rule residue counts distinguish selection from orbit frequency. S117's affine defect reads require a physical exact query bank; S77's factorial filtered observers require an integral period, not just a real span. The five unused Ogg primes and order-five merged metagraph comparisons remain historical arithmetic context, not a structural identification. Conway's phase law and Guy/Conway equivalence are credited to the archive and original sources. This does not solve FRACTRAN termination or Collatz.
