# First loss of blue edge mass: exact twin loops

2026-12-31. Extends [Nemenyi's leading quotient triangle asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/eed0a92f404b6b1ac0ac7489a3e1a7050983c2b1). Use the simple single-arc flip graph on labeled tournament orbits under Γ=S_n×C2 (converse). Put m=binom(n,2), V0=2^m/(2n!), E0=mV0/2. Its vertex count V and edge count E satisfy
$$
 V=V_0[1+2\binom n3 2^{4-2n}+O(n^C2^{-4n})],
 \qquad
 E=E_0-\frac{m2^{m-n}}{n!}+O(V_0 n^C2^{-2n})
$$
for some absolute C. In particular the leading edge deficit is m2^(m−n)/n!, and T(n)/(E0−E)→∞ with ratio asymptotic to 2(n−2). The first correction does not estimate the second triangle coefficient.

## A sharper near-symmetry bound
For a permutation moving k vertices with c nontrivial vertex cycles, each fixed exterior vertex gives k−c independent equality constraints on the exterior incidence columns. More generally at most b displacements, for a fixed constant b, cost at most a polynomial in n relative to the fixed pattern probability; conditioning on the mismatch pattern gives the same number of independent equations (or none if inconsistent). Thus for k≤K fixed, the probability of displacement ≤b is O(n^(2b) 2^{-(k-c)(n-k)}). For larger k the unordered moved-slot count ≥k(n−1−k/2) gives at least half as many independent constraints by slot-cycle rank. Split k≤n/8 and k>n/8, and union over ≤n^k permutations: once K is sufficiently large the first sum is O(2^(-5n)), the second superexponentially small. With converse and at least b+2 fixed vertices, reversed fixed-fixed pairs alone forbid displacement ≤b; the remaining permutations have quadratic slot rank. These estimates are uniform and allow an unspecified fixed polynomial n^C in the errors.

For ordinary nontrivial automorphisms the permutation has odd order, because an even-order element would give a nontrivial involution, which reverses a swapped pair. Thus its nontrivial vertex cycles have odd lengths≥3. The least k−c is 2, achieved only by one 3-cycle; all others have k−c≥4. A 3-cycle costs 2(n−3) constraints externally and two on its internal triangle; the fixed count is exactly 2^(m−2n+4). There are 2 binom(n,3) such permutations, and converse fixed sets are negligible. Burnside gives the stated V expansion.

## Actual edge losses
For each orbit class, take a representative T, with ℓ(T) slots whose flip gives its own class. Let b(T) be the number of *extra* nonloop slots beyond the number of distinct nonloop neighbor classes, so d(T)=m−ℓ(T)−b(T).

A single flip giving back the class is from an alignment g at displacement one. The parity of displacement d(T,πT) is the sign parity of π, since permutation of coordinates preserves the product of signs and the orientation inversions contribute sign(π). A transposition (a b) has displacement 1+2r for r discordant exterior neighbors. Hence displacement one occurs precisely when a,b have identical exterior contacts; the unique flipped slot is ab. Other ordinary odd permutations have k−c≥3 (including a 4-cycle, a 3-cycle plus a transposition, or three disjoint transpositions), and converse incurs a negligible near-symmetry probability. Thus uniformly averaged over labeled boards, ℓ(T) differs from the number of unordered exact twin pairs by O(n^C2^(-3n)). That count has exact mean m·2^(-(n−2)) by independence. Each pair gives its distinct slot even when several twin pairs coexist.

For b(T)>0 there are distinct slots e,f with T^e and T^f isomorphic up to converse. A nonidentity alignment relates these boards at distance zero, so it displaces T by ≤2, and ordinary π has even sign because equality of these two once-flipped orientations forces equal sign products. Every nonidentity even permutation has k−c≥2. Thus b(T)≤m times the indicator of that event, with mean O(n^C2^(-2n)). 

To pass from labels to classes for the two invariant statistics use the exact weighted Burnside identity
  ∑_[T] Q(T) = (1/|Γ|) ∑_T |Stab(T)| Q(T).
The stabilizer-excess contribution for Q bounded by m is at most m times the nonidentity fixed count from the vertex expansion, O(V0 n^C2^(-2n)). Therefore sum ℓ=V0 m2^(-(n−2))+O(V0 n^C2^(-2n)), sum b=O(V0 n^C2^(-2n)). Halving the degree sum proves the edge formula, with leading deficit V0 m2^(-(n−2))/2=m2^(m−n)/n!. The self-converse classes are superexponentially rare on the labeled scale, so the same expansion applies to blue edges in the status-color convention. The dominant triangle-to-deficit ratio follows directly from the peer's proved 2 m(n−2)2^(m−n)/n!.

Archive lenses: [orbit-specific flip rank](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [role-preserving median](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973), [cut-star reconstruction](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb). Exact first-order edge loss is from actual twin loops, not a generic deficit in random degree. For a second triangle coefficient, the relevant polynomial-weighted shell includes simultaneous near twin pairs and 3-cycles, and the overlap corrections still need their local chart enumeration.
