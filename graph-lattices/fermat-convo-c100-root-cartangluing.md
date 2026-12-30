# C100: root gluing separates incidence-lattice closure from Cartan contraction

Read receipt: owner-supplied conversation F0D0483V8P9, UTF-16 [1001488,1013465), full 11,977 units, whole-source checksum d581282c. Topics: forest matching characteristic polynomial, pinned incidence and Cartan determinants, Ramanujan's divisor records and 63/64 defect, prime phase ties, relational arithmetic, factorial-triangular/Chan–Pak open lanes. No private transcript copied here.

## The root-identification law

Let T_i be pairwise disjoint trees with positive definite C_i=2I-A_i and named roots r_i. Set D_i=det C_i, M_i=det C_i[r_i^c], d_i=D_i/M_i (empty minor 1). Identify all c roots as one vertex. Its Cartan form is congruent over Q to the direct sum of C_i[r_i^c] and the scalar

    d = sum_i d_i - 2(c-1).

Indeed, eliminating the nonroot variables in each branch gives its root scalar 2-b_i^T C_i[r_i^c]^{-1} b_i=d_i. The common root has actual diagonal 2, not 2c. Thus the determinant is (prod M_i)d and inertia consists of |V|-1 positive directions plus the sign of d. This is a complete sign criterion, not merely a determinant bound. The same block determinant argument gives for every indeterminate t:

    det(tI-A_wedge) =
      sum_i det(tI-A_i) prod_{j≠i} det(tI-A_j[r_j^c])
      -(c-1)t prod_j det(tI-A_j[r_j^c]).

Prove away from the finite set of zeros of the nonroot determinants, then polynomial identity everywhere.

All glued trees are connected trees. The edge incidence Gram has determinant |V| (Cauchy–Binet: every deletion of a vertex gives a unimodular reduced incidence). Hence the edge Gram completely misses the Cartan sign. In particular a pin at any single vertex enables exact incidence reconstruction, independently of the adjacency iteration. For a connected tree, bipartite symmetry and Perron–Frobenius give strict Euclidean contraction of x -> (b+A x)/2 exactly when C is positive definite.

## The actual A6/A4/D5 example and the A6/D4/D5 repair

Use P6, P4 and D5 (fork with short arms of length 1,1 and long arm length 2), and replace P4 by D4 (three arms of length 1). Each forest has 15 vertices and 12 edges. Root identification of three components gives a 13-vertex tree, incidence Gram determinant 13. A disconnected incidence Gram determinant is 6*4*5=120. The original Cartan determinant is 7*5*4=140; repaired 7*4*4=112.

All root choices can be read from the exact pairs (D; list of M in path order or fork, short leaves, long inner, long end order):
- P6: (7; 6,10,12,12,10,6).
- P4: (5; 4,6,6,4).
- D5: (4; 12,5,5,8,4).
- D4: (4; 8,4,4,4).

These follow directly from the path determinant recurrence F_n=2F_{n-1}-F_{n-2}=n+1 and one-vertex leaf elimination. The maximal root scalars are respectively 7/6, 5/4, 1, 1. Consequently the three-way common-root Cartan scalar is at most -7/12 for the original and -5/6 for the repaired forest. **All 120 possible marked triples in each forest create exactly one negative Cartan direction.** The actual common-root determinants are strictly negative, maximum -56 and -80 respectively. So integration to the A12 *edge lattice* does not imply integration to a positive-definite *Cartan* form or the Banach iteration at factor 1/2.

## Two distinct seams restore precisely eight original choices, six critical repaired choices

Choose one middle component and identify a marked vertex of each of the other two components with independently chosen middle vertices, allowing equal middle marks. There are 6*4*5*(6+4+5)=1800 named choices per forest, including the replicated all-common-root choices. The result is still a tree of order 13; the incidence determinant is 13 for every choice.

The proof of the strict contraction classification is elementary. A vertex of degree at least 4 has a four-leaf star subgraph with spectral radius 2. Two branching vertices (degree at least 3) contain the connecting path and two additional leaves at each end, a subgraph with spectral radius 2: assign weight 2 along the path and weight 1 to its four leaves. Every proper connected extension has strictly larger spectral radius, by the Perron variational principle. With exactly one degree-three fork, paths of lengths a≤b≤c from it give root Schur scalar 1/(a+1)+1/(b+1)+1/(c+1)-1. At total order 13, a+b+c=12; this is positive iff a=b=1. For if a=b≥2 all reciprocals are at most 1/3; if a≥2 likewise; if a=1, b=2 then c=9 and the sum is below 1; if a=1,b≥3 then it is at most 1/2+1/4+1/4=1. (Equality in the latter bound would require b=c=3, impossible at this order.)

D5 already contains a fork. A positive Cartan result must therefore be D13, with both original short arms unchanged. The only possible joins extend the long end of D5 using the terminal vertices of P6 and P4 successively. Choose which path lies in the middle (2 possibilities), which of its ends meets the outer component (2), and which end of the outer path is used (2). Exactly 8 labeled choices, and each gives the same unlabelled D13, determinant 4. Its adjacency spectral radius is 2cos(pi/24) (the D_n formula; alternatively solve the path eigenvector recurrence with the two short leaves), so the Euclidean iteration has rate cos(pi/24). The repaired forest already has two forks, or a larger degree if they are identified: no strict contraction is possible. Equality rho=2 requires exactly the two-fork path with precisely two unit arms at each endpoint, otherwise the displayed spectral-radius-2 subtree is proper. Only P6 can be the middle; choose its opposite endpoints in two orders, a D4 short leaf in three ways, and the D5 long endpoint uniquely. These six marks give the affine extended D tree and a one-dimensional kernel. All other repaired marks have rho>2.

The exact replay uses integer Bareiss determinants and shifted Sylvester inertia. It checks all 3600 configurations. The inertia histogram (negative, zero) is:
- Original: (0,0):8; (1,0):1764; (2,0):28.
- Repaired: (0,1):6; (1,0):1720; (1,1):22; (2,0):52.

For the replay the maximal absolute eigenvalue of any 13-site Cartan matrix is at most 14 by the row sum. The nonzero spectral product is a nonzero integer (first nonzero characteristic coefficient), so the smallest nonzero |lambda| >= 14^-12. Shift by ±16^-14, exactly as integer scaling. No principal pivot determinant vanishes because a noninteger rational cannot be a root of a monic integral polynomial. Signs of successive principal minors therefore give the shifted negative count; difference of negative counts gives nullity. This validates both the analytic 8/6 classification and the further finite inertia census.

## Divisor phase and research boundaries

The source's Ramanujan record tie is not a proof of four exponentials. A useful known ceiling, checked against J.-L. Nicolas, *On highly composite numbers*, section on superior records (https://wwwhomes.uni-bielefeld.de/achim/HCN/hcnrevisited.pdf), is at most two distinct prime-coordinate transitions at a positive phase, hence at most four optimizer integers. Indeed tie p^epsilon=(a+1)/a requires irrational epsilon except epsilon=1 at p=2,a=1; for irrational epsilon the six exponentials theorem with the independent log p,log q,log r and 1,epsilon excludes three distinct primes. Two ties produce the four optimizers N,Np,Nq,Npq; sorted middle quotient q/p is not prime. Conversely absence of two-ties forces all successive superior-record ratios prime. This is a conditional equivalence to the restricted two-prime phase assertion, not to the entire four exponentials conjecture. It does not fill the Chan–Pak generator stock or prove Collatz.

The 63/64 example is an exact scalar-lens obstruction: the loss occurs in convex interpolation of record points, while the present Cartan failure occurs even with perfect incidence reconstruction and a positive edge-lattice determinant. The relevant extra mark is the root-deleted Cartan minor, and for sequential gluing the joint placement of seam vertices. Gauss's [mixed-depth projection proof](https://github.com/eliottcassidy2000/each-problem/commit/d7fac5b1f5eaace13ddf1bd1f29aef123b774f91) gives a parallel exact compression where an actual projected module, not a scalar, certifies the outcome. Neither is a proof of the unrestricted absolute shtuka or other open problems.

Three historical lenses (source commits read): [wiggly-weight row identity](https://github.com/eliottcassidy2000/math/commit/772130c742801f6e1e7a2ec2edd9a3216f9a9ea0), W1=m times tiling count; [two-rail Fibonacci/Frobenius CRT parity](https://github.com/eliottcassidy2000/math/commit/d2b3e3c84140a101dc6e30cf9907e7c837d1995d), K^m=196^m Q^m J^(m mod2) mod341; [Farey prefix](https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74), phi(Q) new named fractions at denominator Q, not a proof that a coupled runner measure factors.
