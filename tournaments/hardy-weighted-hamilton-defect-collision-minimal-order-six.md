# Minimal defect-histogram collision at six vertices

Follow-up to [S27 tanh transform](https://github.com/eliottcassidy2000/each-problem/commit/bc3d3b1ed8963f8dbe3761881ac195ac8026d4a8) and [S29 universal trace coefficient](https://github.com/eliottcassidy2000/each-problem/commit/c52b99a04b4c505b5e31e75056605d0c16a68910). The ordinary independence polynomial is not determined by the entire weighted Hamilton polynomial, already at n=6.

With binary row masks denoting outneighbors (bit j for vertex j), two explicit boards are
```
A=[58,4,1,6,14,30]
B=[38,8,2,5,15,30].
```
They have (c3,c5,b33)=(4,4,0) and (4,2,1), respectively. Hence I_A(z)=1+8z, I_B(z)=1+6z+z². Both weighted defect inventories are Q0=1,Q2=8,Q4=8, with no higher coefficients. Both have H=17. The exact transform therefore gives the same complete W(r). Independent weighted subset endpoint dynamic programming with arcs 2r+S_sign, followed by division by 2^5, confirms both W(r)=r−48r³+720r⁵. This is a literal collision, not just a degree-count obstruction. Minimality: up to n=5 no two disjoint cycles and no lengths beyond 3,5, so Q2 and Q4 recover c3 and c5 independently and hence I. At n=6 the first mixing of defect four is possible.

Search replay: iterate all 15-bit encodings in lexicographic edge order i<j, with 1 meaning i→j. Enumerate cycles by least vertex and each possible traversal to count directed 3- and 5-cycles; count disjoint pairs of triangles from their bitmasks. Bucket by (c3,c5+2b33), stop on a repeated bucket with different b33. Hit masks 61 and 83. The proof of minimal order does not rely on exhaustive search; it follows from the absence of mixing on smaller boards.

Cross-links: [first support-six corrections](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c), [literal boundary restriction](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b), [persistent CRT collision](https://github.com/eliottcassidy2000/math/commit/9b2a515af77627e5e9bb4ec22b73e5c9b6e98f3e). The collision can pad by ordinal singleton blocks at all n>=6 while maintaining equal defect histograms and unequal I; this does not by itself preserve W for general strong padding.
