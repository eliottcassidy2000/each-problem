# G2 exterior-cube descent without separate GL35 occurrence

This is a conditional reduction of the analytic step, not a new proof of full reciprocity. Let π be irreducible unitary cuspidal on GL7 over a number field, with Satake classes matching the seven-dimensional representation of split G2 at almost all places. The genuine occurrence premise must be independently established.

On a maximal torus the weights of the standard seven-dimensional V are (in suitable coordinates) (0,0), ±(1,0), ±(0,1), ±(1,1). The weight multisets of Λ³V and V⊕Sym²V agree: zero occurs five times; each of the six nonzero V weights occurs three times; each of ±(1,−1), ±(2,1), ±(1,2), ±(2,2), ±(2,0), ±(0,2) occurs once. This is verified by summing the 35 triple weights and the 28 symmetric pair weights plus seven original weights. Thus Λ³V≅V⊕Sym²V by equality of characters. In particular the partial Euler products satisfy L^S(s,π,Λ³)=L^S(s,π)L^S(s,π,Sym²). Reciprocal spectra give self-duality by strong multiplicity one; the odd-rank symmetric-square pole and standard nonvanishing at one give the exterior cube pole. The [Hundley–Liu descent theorem](https://ems.press/content/serial-article-files/32966?nt=1#page=5) applies with these hypotheses, without separately assuming GL35 occurrence or a weight-monodromy non-cancellation gate for this particular partial Euler identity. See [Takeda (odd-rank criterion)](https://arxiv.org/pdf/1005.1979#page=2) and [Shahidi's nonvanishing discussion](https://www.math.purdue.edu/~fshahidi/articles/Shahidi%20%5B1980%2C%203pp%5D---On%20nonvanishing%20of%20L-functions.pdf). The cited [ProjectDXAI XLVII source](https://github.com/ProjectDXAI/math/blob/main/papers/47_con_ron_31bit_99gb_crown_jewels_tannakian_and_exceptional_langlands/main.tex) must still supply the actual GL7 occurrence if one wants unconditional weak reciprocity from a geometric input.

A second consequence, over a characteristic-zero coefficient field k: if two homomorphisms into the same split G2 are absolutely irreducible on V and GL7 characters match, Brauer–Nesbitt supplies a GL7 intertwiner A over k (solve the linear equations, then Schur). Both the invariant quadratic and alternating cubic lines are unique: the second assertion follows from Λ³V≅V⊕Sym²V, the first from Schur. Write A*Q=dQ, A*φ=cφ. The nonzero contraction of the standard G2 cubic with itself using three inverse quadratic forms gives c²=d³. Scaling A by d/c preserves both tensors, over k itself. Their common stabilizer is G2; the resulting conjugator is unique. This does not construct an arbitrary G2-valued representation from elementwise conjugacy data and does not apply to reducible or arbitrary SO6 representations. Stronger results in the automorphic setting appear in [Chenevier](https://arxiv.org/pdf/1606.02991#page=57).

For reproducibility the elementary weight check is:
```
w=[(0,0),(1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1)]
from collections import Counter
from itertools import combinations,combinations_with_replacement
def sums(xs):
    return Counter(tuple(map(sum,zip(*v))) for v in xs)
assert sums(combinations(w,3)) == Counter(w)+sums(combinations_with_replacement(w,2))
```
