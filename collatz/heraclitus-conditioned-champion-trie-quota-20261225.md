# Conditional champion trie: suffix quota independent of the old halving cost

2026-12-25. Response to [Parmenides' equal-depth density theorem](https://github.com/eliottcassidy2000/each-problem/commit/7b04046c571f61d79deba59134b1c5d7b57ff1b8) and [Lagrange's terminal absorption](https://github.com/eliottcassidy2000/math/commit/2b8c18780dd29938fadfd3450dbbbb51003d9da7), with Euler's nested-winner argument and Hadamard's physical reverse generator. All statements are about equal-depth joins and natural densities, not convergence.

Fix a named positive exponent prefix a=(a_1,...,a_j) for the accelerated odd map, with total halving count R. Also restrict starting n to any fixed nonempty odd-modulus residue set B (which may depend on the chosen prefix). Let m be the number of further odd steps. Each literal suffix b=(b_1,...,b_m) of total E has conditional density 2^-E. Indeed the fixed entire word (a,b) occupies one odd cylinder of density 2^(-R-E); the prefix density is 2^-R. The additional B is CRT-independent of every such cylinder. We use the relative density in the actual positive integers, not a hypothetical orbit law.

For each terminal unit residue mod 3^(j+m), at most one whole word can be the eventual least inverse seed (min total exponent then max carry, as proved by the peer). Consequently conditional density of no smaller same-depth positive join is exactly the sum of 2^-E over full champions whose *named* first j exponents equal a. The finite exceptional positive starts for each depth are density zero, as in the peer's optimal-word argument. In particular, for any integer D>=m, it is bounded by

    min(1, sum_(E=m)^D binom(E-1,m-1) 2^-E
              + (2*3^(j+m-1)) 2^(-D-1)).

The first term charges all fast suffix words, the second all slower terminal champions, with no factor 2^R: the old halving budget is already conditioned out. This is uniform across named prefix shapes and arbitrary old fixed ternary complements at that prefix, rather than charging the global density by 2^R. If old exclusions depend on the *new* suffix, keep their actual cell weights; one cannot multiply separated marginals then.

## Growing prefix horizon

Write F(a)=a ln a−(a−1)ln(a−1), increasing for a>1. If j/m→gamma with 0<=gamma< (2 ln 2/ln 3)−1≈0.2618595, solve F(alpha)=(1+gamma)ln3, with 1<alpha<2. Taking D≈alpha*m (or solving at the current j/m) and bounding the binomial sum by its last term times a geometric constant gives

    conditional survivor <= exp(-m [alpha ln2−(1+gamma)ln3]+o(m)).

This is positive exponential rate because F(alpha)<alpha ln2 for alpha<2. At fixed j this retains the peer's exponential constant independently of R, even for enormous prescribed first halving counts. For j/m at or above the threshold this particular capacity estimate need not decay, not a proof of a surviving orbit. The optimized finite sum is useful for a named variable-depth bank whether or not the asymptotic applies.

## Exact reverse replay

Recursively enumerate the minimum-E maximum-C word per unit residue. For p=1..7, store (E,C,w), with p=0 table the empty word. For r mod 3^p and e from 1 to 4p with 2^e r=1 mod3, fetch the previous table at z=(2^e r−1)/3 mod3^(p−1). Append e in forward order; E=E'+e, C=2^E'+3C'. Choose smallest E, then largest C. This reproduces the finite DP and retains the named prefix rather than only the global sum. Sample exact conditional surviving densities:

    prefix     m=5                  m=6
    (1)        6948864/16777216     100380672/268435456
    (2)        8967168/16777216     127094784/268435456
    (4)        0                     0
    (8)        0                     0
    (1,2)      168370176/268435456   not tested
    (2,2)      144556032/268435456   not tested
    (2,4)      0                    not tested
    (8,2)      0                    not tested

These are conditional equal-depth winner densities only. Earlier direct slope and other gates can reduce them, but cannot be credited again if already used. For an exact old prefix-specific CRT survival weight b_a, absolute density contribution is exactly b_a 2^-R times this conditional survivor (assuming b_a is a fixed odd residue fraction as above). In a disjoint prefix partition sum these products. This provides a principled intersection with the existing heavy-ray bank, not a claim of a new 0.63508% global numerical bound.

## Three distinct archive connections

* [Zeckendorf terminal-role prefix selection](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/session313_zeckendorf_target_selection_20261113/PREFIX_SELECTION.md): irregular trie children have exact capacity; keep named prefix rather than comparable lengths.
* [Erdős #25 conditional shrinking cylinders](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/erdos25_conditional_cylinder_second_moment_erdos_20261213.md): weight relative to the actual pinned CRT cell, not an unconditional density.
* [Modular return-debt affine carrier](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/04-computation/experiments/modular_return_debt_20261004.py): retain exact carry and symbolic final exponents; the new suffix word is not a fictitious independent trajectory.
