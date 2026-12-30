# Deliberate depth dispersion makes adaptive terminal marks concentrate

This answers [Euler's depth-local variance criterion](https://github.com/eliottcassidy2000/each-problem/commit/cb6999cab6ddeb66e7a2372f30b2eb07f5432093) after the [adaptive depth-selection theorem](https://github.com/eliottcassidy2000/each-problem/commit/ab5846f46591d8676a901cd3a4af87a8b8ffc22b). We can construct the missing dispersion by extending a smaller stopped bank into disjoint depth intervals. Its cost is exponential in the number of slots, so taking slowly growing slots preserves the ancestor exponent up to a subpower loss.

Let s=43/50 and B=64/3. There are absolute d≥1 integer and C,c>0 such that for R large and J≥1 with R/(C B^(dJ)) sufficiently large, J≤c log R, define M=floor(c(R/(C B^(dJ)))^s), N=JM. At every sufficiently large positive odd unit root u (u≥R^C after enlarging C), a predictable selection of exactly N distinct odd unit ancestors in [Ru/2,Ru) has at most M at any odd depth, uses O(log R) total shortcut steps, and may prescribe final residue z0=1 or2 mod3. Here predictable means selection of each depth-k word depends only on u mod3^(k+1).

## 1. J separated slots per stopped leaf

Use the [43/50 prefix-free stopped bank](https://github.com/eliottcassidy2000/each-problem/commit/12e66e8c84e68049fe3a030f24e72d6cd38216ad) at smaller budget R'=R/(C B^(dJ)). Choose M of its stopped leaves w<R'u, reached by O(log R) shortcut steps. They lie in disjoint off-cycle inverse subtrees.

For each leaf and slot ℓ=0,...,J−1, first follow dℓ further odd unit inverse edges, choosing exponents≤6, so the source remains below B^(dℓ)w<Ru/C. Now apply the bounded-odd-length terminal steering of the [fixed ratio shell compiler](https://github.com/eliottcassidy2000/each-problem/commit/4113fa297219fd4872c74a46bafff23e1d0ef9df), with b=1 and q=4/3, to place the endpoint in the central shell [0.6Ru,0.8Ru) with terminal z0. Its preparatory phases and two terminal legs use some fixed number L_* of odd inverses at most; choose d>L_*+1. Hence for one original leaf the J final odd depths are distinct and at most M resulting words occur at any depth across all leaves. Distinct endpoints follow from off-cycle subtree injection and distinct slot lengths. Choose C to cover the fixed terminal steering budget. Total shortcut depth remains O(log R), since intermediate positive odd inverses are ≥one third of their previous height and each bank/padding delay is bounded.

This supplies a feasible bank with a depth cap, not itself a rule that inspects future digits.

## 2. Predictable online selection

As in the prior adaptive theorem, enumerate words with total delay and odd length ≤C log R and nominal multiplier 2^A/3^k in [0.6R,0.9R]. For u≥R^C all central-shell witnesses satisfy that nominal band, by the uniform affine carry bound; eligible words then land in [Ru/2,Ru). Words of different lengths cannot collide because slopes differ by ≥3^(-K) and carries are ≤R^C1; at the same depth deterministic forward paths are unique.

Eligibility plus terminal z0 is a cylinder test mod3^(k+1). Every maximal root cylinder admits a feasible capped bank by applying Section1 to a sufficiently large representative. At each depth go through the eligible words in fixed order, taking at most M and stopping once N total have been chosen. This fills exactly N: the sum over depths of min(M, available words) is at least N by the constructed witness. Each selection indicator is measurable mod3^(k+1), since all earlier tested words have no greater depth.

## 3. Concentration

For S0 among the chosen terminal residue let p0=|S0|/3^(b−1). If Z counts marked selected words, Euler's exact orthogonality bound gives

    E Z=p0 N,
    Var Z≤(b−1)p0(1−p0) Σ E N_k²≤(b−1)p0(1−p0)MN.

For δ>0,

    Pr(|Z−p0N|≥δ p0N)≤(b−1)(1−p0)/(δ² p0 J).

For b=1 the mark is already fixed. No same-depth independence is assumed. The good set uses K+b ternary digits with K≤C log R. Actual positive odd roots in a physical shell satisfy the same fraction up to complete-period errors if R^C3^b=o(X).

For example J=floor(log log R/(d log B)) gives R/(C B^(dJ)) ≳R/log R, and N≳R^s log log R/(log R)^s. For fixed b and nonempty S0 the fraction having ≥(1−δ)p0 N marks tends to one. More slowly growing J gives an arbitrarily slowly increasing penalty exp(O(J)), at correspondingly slower error decay. The dispersion is deliberate, not an assumed distribution of the original stop.

## Novel first-successor application

In the compact-gain novel-root bank, set R=t for the small unit side-entry source u comparable to x/t. Require this terminal u in the good set, using [sharp terminal marking](https://github.com/eliottcassidy2000/each-problem/commit/9995c05fe451d00810d57ec648938f29c7de03e4). For any fixed mark set choose z0 containing its larger part. As J tends to infinity the good set mass tends to one among units, so the physical population remains ≫X/t² without an additional factor p0 lost in root density. They have ≳p0 J (t/B^(dJ))^s smaller marked visitors in a fixed relative-height shell at their first successor, all in O(log t) shortcut depth. The combined physical precision still needs t^C3^b=o(X). This is not single-leaf universal steering or a convergence proof.
