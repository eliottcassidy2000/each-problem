# Determinant-preserving nonunit stabilization of the binary Gaussian family

The [binary obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c6f964dc7ea1d54b5021baceb95c14b38f326753) also collapses after adjoining [x], not merely after the [unmarked unit](https://github.com/eliottcassidy2000/each-problem/commit/40d4d876af771a9bbdb4278df45f98ede9ea383c). Over every field of characteristic different from 2,
```
H_c ⊕ [x] ≅ H_0 ⊕ [x] ≅ diag(2,−x^4/2,x).
```
In particular this stabilization preserves the determinant budget of the published Gaussian family when x=1+Z: a formerly unused real direction contributes A=x to the determinant matrix. With this direction marked as a line the binary types remain distinct modulo c↦−c.

Take the ambient hyperbolic plane e,f orthogonal to g of norm x. As before, L_c has basis e+(1+cx)f, x²f,g and is the congruence hyperplane for normal v_c=e−(1+cx)f modulo x². The norm of g makes a g-coordinate divisible by x invisible in that congruence, but we need a true polynomial ambient isometry.

Use the polynomial shear E(t): e↦e, f↦f−t g−(x t²/2)e, g↦g+xt e, and F(s) obtained by interchanging e and f. Both preserve the ambient Gram exactly, with inverses at negative parameter. Their commutator Q=E(t)F(s)E(−t)F(−s) satisfies
```
Q = I + x [[−ts,0,0],[0,ts,0],[ts²/2,−st²/2,0]]  mod x²
```
in basis e,f,g, by direct multiplication. Thus for ts=c/2,
```
Q v_0 = v_0 − (c/2)x(e+f) + (multiple of x)g   mod x².
```
The e,f part is (1−cx/2)v_c mod x², and the extra g-coordinate pairs into x². Therefore Q(L_0)=L_c, and restricting Q gives an invertible polynomial congruence by the exact defining divisibility of the two lattices. If the added line is preserved, its perpendicular binary lattice is preserved, since x is not a zero divisor. The old two-isotropic-line classification then applies.

For the [classified Gaussian matrix ansatz](https://github.com/eliottcassidy2000/each-problem/commit/e6ead5a9066ae2b215b48e22d7a9f082a2c091a8), normalizing at Z=0 replaces H_c with det x^4 and identity constant term. The dummy coordinate makes det x^5 in dimension 3, exactly the required exponent; it does not change the polynomial moments. The congruence above is on the symmetric polynomial matrix, not a measure-preserving change of Gaussian variables depending on Z. No Gaussian measure equivalence or wider classification is claimed.
