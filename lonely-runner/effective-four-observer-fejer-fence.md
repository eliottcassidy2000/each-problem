# Effective four-observer bound for the runner-one interval

The [four-observer 3/28 theorem](https://github.com/eliottcassidy2000/each-problem/commit/9b195b22d3018902b6df378bdb86d9c2a0bf1f62) becomes quantitative without a speed-ratio assumption. For any integer K≥2 let e_K=(log K+1/2)/K, and H=min C. If H>max(2K²,64K), then
```
14 |G(C)∩[0,1/14]| ≤ 3/4 + 84e_K +28/H.
```
In particular, |G(C)|≥3/28+ε forces positive clearance after adjoining runner 1 as soon as 12e_K+4/H<ε. This gives H(ε)=O(ε⁻² log²(2/ε)) for 0<ε≤1, with explicit inequalities. No uniform Lonely Runner proof follows.

## A finite Fourier comparator

For any interval f=1_J on the circle, convolve by the Fejér kernel F_K of degree K−1. Its values lie in [0,1], and
```
||f−f*F_K||₁ ≤ ∫ 2||x|| F_K(x) dx ≤ (1/2+log K)/K.
```
The first inequality follows by translation of an interval. For the second use F_K(x)≤min(K,1/(4||x||²)), splitting at 1/(2K). Thus any two measures on the three-torus with uniform single-coordinate marginals and the same Fourier coefficients for all frequencies of norm∞<K differ by at most 6e_K on any axis-parallel three-interval event: replace its three factors successively by their Fejér averages, telescope under each measure, and compare the bandlimited products exactly. Use t∈[0,1/14], and the two bad arcs on a t,b t. Normalizing by the interval length gives error 84e_K.

For integer a,b≥H the low relations h+u a+v b=0, max(|h|,|u|,|v|)<K have rank at most one. Indeed if two rows have independent (u,v) pairs, Cramer's rule gives |a|,|b|≤2K²; if the pairs are proportional, the actual equation forces their h values to be proportional too. Neither u nor v can be zero in a nonzero low relation. If no relation is present compare to full three-torus Haar; otherwise compare to Haar on the annihilator of the primitive low line. It matches every low Fourier coefficient exactly and has uniform coordinate marginals. In the high-overlap case the earlier explicit slope rule gives u/v in {1,3/2,2,3}, with the intercept restrictions stated there. Here this is an exact model for the low bank at the finite height, not an assumed limiting relation.

## Finite compatibility of the four slopes

Take the 1st, 4th, 8th, 12th ordered speeds. Suppose all six model overlaps exceed 1/28. Each model slope r_xy satisfies |y/x−r_xy|<K/H. For any ordered triple x<y<z,
```
|r_xz−r_xy r_yz| < 8K/H < 1/4.
```
The first bound uses y/x≤4 and model slopes≤3. All slopes have denominator dividing two, so the expression is in (1/4)ℤ, forcing exact multiplicative compatibility. Slopes one on the last two adjacent pairs are forbidden by their gaps at least four. If the first slope also exceeded one, its product with the other adjacent slopes would be at least (3/2)³>3. Thus the first pair has exact difference three, and by exact slope compatibility the two comparisons from it to each later site have identical reduced slope. Slopes 3 and 3/2 force intercepts whose difference is nine, impossible as each must have absolute value at most four. Hence both later sites have slope two to the first site, and their mutual slope is one, again impossible. At least one model overlap is therefore at most 1/28.

For the corresponding actual pair the normalized overlap is ≤1/28+84e_K. The normalized bad proportion of one runner a in the base interval differs from 1/7 by at most 14/a, by discarding the single incomplete period. Subtracting the two bad portions and adding the overlap yields 3/4+84e_K+28/H; the other ten constraints can only shrink it. Reflection gives the stated sufficient condition. Choosing K of order ε⁻¹ log(2/ε), then H above the displayed bound, proves the polynomial-logarithmic height estimate.

## Transfer 284–286

- [S106d: named prime-exponent vector](https://github.com/eliottcassidy2000/math/blob/cd2be2de34ac23d8435848b09ad6ff0871e46eb0/05-knowledge/results/what_numbers_are.out). Keeping the literal integer coordinates is the common move: the low relation is a named (h,u,v), not merely a scalar quality index.
- [S106e: 360 divisor grid](https://github.com/eliottcassidy2000/math/blob/2f00a40de4ca00cd5fd56fa906716ceb722fb497/05-knowledge/results/tau_and_360.out). A finite arithmetic grid can encode many labels, but a single equality of aggregate counts does not ensure compatible pair slopes. Here the quarter-grid gives a rigorous exactness margin.
- [S106f: continuous versus discrete Tribonacci scales](https://github.com/eliottcassidy2000/math/blob/c0473e72d07195e24d63e35acb7f6ca4b9138866/05-knowledge/results/triple_tau.out). The archive's near-equality is not treated as equality. In this proof a strict approximation gap below 1/4 forces equality only because the compared slopes lie on a certified discrete grid.
