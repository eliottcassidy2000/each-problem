# Marked DRT boundary: the lift cocycle reads directed triangles
2026-12-24. Supplement to [split boundary pair](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) and the independently established [directed ±2 shear](https://github.com/eliottcassidy2000/each-problem/commit/7b4f647a21a7c9ca3609acdd6862f4aad294d8fa), [converse pairing transition](https://github.com/eliottcassidy2000/each-problem/commit/a4246af354782dad2effb0043f4fec3b0d28bb5d). No claim of priority on the shear itself.

Let a be the fixed first boundary generator, b_i the second generator at vertex i, and κ^j_{ij} the lift of the n-primary class h[e_i−e_j] in the critical-group complement chosen at j. With S_ij=1 if i→j and −1 otherwise (out-Laplacian convention), the transition is
b_i−b_j=κ^j_{ij}+2S_ij a.
For completeness, pairing with b'_j yields λ=-n<h s_j, L^-1 h(e_i−e_j)> ≡ -h²(L_ij-d)/m ≡ 4A_ij−2 (mod n), since L^-1=Lᵀ/(nm), h≡1 mod n, h≡0 mod m, 4m=n+1 and d=2m−1. Thus λ=2S_ij. The quotient class is h[e_i−e_j] as required.

Now use the *varying marked lifts* consistently around an oriented polygon of distinct vertices i_1,...,i_r (i_(r+1)=i_1); unlike a sum with a fixed splitting, this is not a telescoping critical-group lift:
```
sum_{t=1}^r κ^(i_(t+1))_(i_t,i_(t+1))
      = -2 sum_{t=1}^r S_(i_t,i_(t+1)) a .
```
The b differences telescope. This is exact in D(L), so the whole sum lies in the common cyclic first boundary line. The integer inside is the signed count of concordant vs discordant arcs along the named cyclic ordering. For a triangle its magnitude is 6 on a directed cycle, 2 on a transitive triple. For every DRT n>=7 the residue sets {±6} and {±2} modulo n are disjoint. Therefore the varying-splitting triangle holonomy distinguishes cyclic and transitive triples exactly even when the ordinary critical-group difference classes sum to zero. At n=3 the only DRT is the directed triangle and the cyclic value reduces to zero. More generally a polygon of length r<n/2 has no ambiguity between the integer signed sums of the same parity, since they differ by an even integer and the coefficients are doubled (n odd). With the named marks, this supplies a local curvature/cocycle read from the first boundary line, not from the abstract critical group alone. It also explains why keeping every K-class but dropping the varying lift erases the information.

The comparison to [central pure-T bounded CRT fibers](https://github.com/eliottcassidy2000/each-problem/commit/eef956a2d619d07e00d8631151f83e464fcd4f36) is precise at the methodological level: the quotient coordinate is insufficient; a named lift carries an additional scalar term. The actual operations and objects are different.
