# Paley(7): all-degree vanishing over characteristic two and over Q

**Follow-up:** [The integral translation-ring calculation](archive-mar09-opus-s56-integral-doubling-norm.md) now rules out odd torsion as well. The caveat below reflects the scope of this first calculation alone.

Source: [Opus March 9 S56](https://github.com/eliottcassidy2000/math/commit/165afec68eeab5d7a4bc00a14e8e498fc6502a3c) reintroduced the proposed wedge of six 4-spheres. This note concerns ordinary regular GLMY path homology, retaining revisits that are not consecutive. See [Tang–Yau](https://arxiv.org/abs/2602.04140) for the general step-word and Fourier approach. The previous S42 rank check ended at degree 8; the result below has no degree cutoff.

**Theorem.** The reduced regular GLMY path homology of Paley(7) vanishes in every degree over any field of characteristic two, and over Q. Its positive integral homology can only be finite odd torsion. In particular the archived wedge claim does not hold for this regular rational chain complex.

## Chain model

Use the step alphabet S=(1,2,4) in Z/7, with indices cyclic under doubling. For any degree d an allowed word is its start and d steps. In every forbidden face there is exactly one bad merged step: two distinct steps merge to 3, 5, or 6, and each of those has just one unordered representation. The only two allowed lifts of that face interchange the two distinct steps, with the same deletion position. Hence in characteristic two coefficients of words differing by an adjacent swap must agree. Conversely, these constraints exhaust the forbidden faces. Thus the chain basis consists of a start and a multiset of d steps, each vector summing the distinct permutations. Over Z the same argument uses alternating signs on adjacent swaps; the signs are consistent by inversion parity even with repetitions. In particular reduction of the integral chain basis gives the genuine mod-two chain complex.

Extend F2 to F8 to split the start translation. In the dual cochain space of the t-character, where t^7=1, identify the multiset duals with monomials in variables x_s. Choose the convention that advancing the start by s multiplies a cochain value by t^s. Then the coboundary is

    D = sum_s x_(s/2)^2 ∂/∂x_s + sum_s (1+t^s) x_s.

Indeed an internal allowed merge replaces (s/2,s/2) by s. When reading a representative target ordering in the coefficient calculation, there is one lift for each occurrence of s, giving the formal derivative. The initial and terminal deletions contribute t^s and 1, respectively. These are linear operators, not a claim that D is a derivation when t is nontrivial.

## Two exact contractions

Set y_s=x_s² and write the polynomial module as F8[y_1,y_2,y_4] tensored with the squarefree basis. Write E_s for inserting x_s on the squarefree part (zero if present) and I_s for removing it (zero if absent). Thus multiplication by x_s is E_s+y_s I_s, and ∂/∂x_s=I_s. In particular E_s I_s+I_s E_s=1 and distinct indices commute, which is anticommutation in characteristic two.

* t=1: D is the Koszul differential sum_s y_(s/2) I_s. This is the tensor of the three complexes with differential multiplication by y_s, up to a permutation of the exterior generators. It resolves the constants: only H⁰ survives, and is one-dimensional.
* t≠1: write a_s=1+t^s. Then D=sum_s a_s E_s + sum_s (y_(s/2)+a_s y_s) I_s. For any s, D I_s+I_s D=a_s, and a_s is invertible. The operator I_s/a_s is a contracting homotopy. This removes all six nontrivial characters in every degree.

Scalar extension detects exactness, so the result holds over F2 and any characteristic-two field. Integral chain groups have finite rank in each degree, and for every differential its rational rank is at least its mod-two rank. Adjacent rational ranks cannot sum to more than the dimension in their common degree. As the mod-two ranks already saturate that dimension in all positive degrees, rational homology vanishes there. The integral universal coefficient sequence then excludes even torsion. No assertion is made about odd torsion.

## Transfer and archive links

The earlier S40 multiset chart gives the basis; the S44 forbidden-face construction explains why a paired lift rather than an arbitrary allowed subword matters; the S53 Paley deletion calculation shows the relative H₄ class survives despite the parent's absolute vanishing. The endpoint factor is an exact marked read: keeping only the t=1 aggregate misses six different contractions. The proof extends as written to a cyclic odd-order Cayley graph whose doubling map permutes the steps, with no two distinct steps merging into a step or zero, and with each forbidden nonzero pair sum having just one unordered lift; require that the steps generate the group, so at least one a_s is nonzero for each nontrivial character. In an algebraic closure of characteristic two, the same argument works on any finite odd-order abelian group under these hypotheses.