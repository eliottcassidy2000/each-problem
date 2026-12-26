# Mod-nine conservation sharpens the relaxed L3 product cap

Continue the [scalar outgoing-valuation price](https://github.com/eliottcassidy2000/each-problem/commit/96313a45e4a37011100c23342fcbbaf2cafb997c) and add conservation of the entire residue modulo 9, rather than only parity of the outgoing valuation. In the same regime \(k/B\to0,\ k\to\infty,\ n/k\to\rho=\log_2 3\), the log of the largest product in this stronger **subset relaxation** is
\[
k\log(1+1/(3B))-(0.8460088990\ldots+o(1))\,k^2/B^2.
\]
The mod-three-only constant was \(0.6005458670\ldots\). Neither relaxed extremizer need be an actual cycle.

At each old odd vertex \(a\equiv r\bmod9\) with \(j=v_2(3a+1)\), the destination residue is \(b=2^{-j}(3r+1)\bmod9\). The six residues \(R=(1,2,4,5,7,8)\) are the units. The CRT density in physical height of lane \((j,r)\) is \(p_{j,r}=2^{-j}/18\). Put \(f_{j,r}=(1,j,\mathbf1_{b=1}-\mathbf1_{r=1},\ldots,\mathbf1_{b=7}-\mathbf1_{r=7})\), leaving out the coordinate for 8. If \(T=(1,\rho,0,0,0,0,0)\), minimize the normalized excess height over feasible lane allocations. The optimal thresholds are \(\ell_{j,r}=(v\cdot f_{j,r})_+\), with carrier cutoff \(a\le B+k\ell_{j,r}\). The active old residues by level are:
- \(j=1,2\): all six;
- \(j=3,4\): \(1,2,4,8\);
- \(j=5,6\): only 8.

The integer matrix \(H=1152\sum_{\rm active}p_{j,r} f_{j,r}f_{j,r}^{\top}\) is

```text
339 560 -4 52 -12 -30 -39
560 1206 24 40 -8 -6 -26
-4 24 84 -36 -16 -8 -20
52 40 -36 156 -48 0 -32
-12 -8 -16 -48 108 -24 -4
-30 -6 -8 0 -24 66 0
-39 -26 -20 -32 -4 0 57
```

Take \(v=1152H^{-1}T\). Exact rational elimination at both endpoints \(1.5849,1.5850\) for \(\rho\) certifies the support signs for all 36 lanes with \(j\le6\). At both endpoints the coefficient of \(j\) is negative and \(v_0+7v_1+\max_s v_s-\min_s v_s<0\), taking the max and min over the five residue potentials and the omitted zero potential. This certifies all remaining lanes, by affine dependence at the endpoints. At \(\rho=\log_2 3\), the coefficient for normalized height is \(v\cdot T/2=2.5380266970\ldots\). Dividing by three converts it to the log-product coefficient.

## Optimality and integer rounding
For each selected site, subtract the valuation and residue prices from the appropriate mass threshold and charge the positive remainder to the whole available lane. Summing cancels the residue prices by exact cycle conservation. The valuation coefficient is negative, so substituting the upper budget is valid. Periodic summation gives the dual height coefficient \(v\cdot T-\frac12\sum p_{j,r}\ell_{j,r}^2=v\cdot T/2\). For products use the price on the literal loss \(\log(1+1/(3B))-\log(1+1/(3a))\), with thresholds scaled by \(k/(3B^2)\); monotonicity confines the positive parts to \(a-B=O(k)\), where the linear approximation is uniform. This is not an inference from Jensen's inequality.

For sharpness with actual integer **subset** counts, use \(n/k-D/k\) in the price equations for a sufficiently large fixed \(D\); the support stays the same. The cutoffs define a fractional circulation of total edge mass \(k\) with edge types \((j,r)\) and budget \(n-D\). Decompose into nonnegative multiples of directed simple cycles, then round each cycle multiplicity down. The number of different cycle types is bounded independently of \(k\), so only \(O(1)\) sites are missing and balance remains exact. Fill the missing count with the \(j=2,r=1\) self-loop, covered by the fixed budget slack. For each prescribed lane count use the earliest physical sites; bounded CRT discrepancy changes each cutoff by \(O(1)\). This proves the matching relaxed coefficient.

For any fixed higher \(3^a\), the same charge system works with all unit residues and the literal destination \(2^{-j}(3r+1)\). A stronger bound requires a new support certificate there. These are stationary marginal constraints, not pairing of actual successor values.
