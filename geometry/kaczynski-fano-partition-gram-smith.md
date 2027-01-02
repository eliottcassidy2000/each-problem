# Full Smith form of the Fano partition Gram: torsion lives in HH^T even though H is saturated

Continue [the 22-dimensional partition kernel](https://github.com/eliottcassidy2000/each-problem/commit/9a8c01791c28dff17d60aae5689f28e659fab8f6) and Euler's proof of primitive image H (https://app.slack.com/archives/C0CR5PHT4LR/p1798868787783209). H, the 360×960 partition incidence, has all nonzero Smith entries 1 by the exact mod2,3,5,7 ranks and the remaining-prime characteristic-polynomial argument. The named kernel basis B has index 2¹¹·21 in the saturated kernel K.

For G=HH^T=8I+D, the complete Smith form is
   1^128, 2^84, 10^22, 20^18, 40^41, 280^8, 560^18, 1680^18, 3360^1, 0^22.
Thus H itself has no cokernel torsion while the Gram has substantial torsion.

## Exact replay
Use the actual 360 Fano masks and adjacency D from the previous coordinate enumeration. Replay modular p-adic pivot elimination on G. For each modulus p^E find a smallest valuation nonzero entry in the remaining square, swap to diagonal, divide out p^v from the pivot and invert its unit mod p^(E−v); clear below and then across (across can be skipped in storage because the cleared column has no entries below). Iterate.
The resulting valuation histograms, including the 22 entries zero at the truncation, are
  mod 2^10: 0^128,1^106,2^18,3^49,4^36,5^1,10^22;
  mod 3^3: 0^319,1^19,3^22;
  mod 5^2: 0^212,1^126,2^22;
  mod 7^2: 0^293,1^45,2^22.
All nonzero pivots are strictly below the precision and there are exactly 338, the rational rank. For other primes, the nonzero eigenvalues 24,14,12,8,5 are units, so the characteristic polynomial again forces rank338. Sorting each valuation multiset and matching by the invariant-factor divisibility order yields the displayed Smith list. The actual execution used JS exact integers: moduli at most1024, products less than 2^20. No floating rank decision was used.

## Determinant cross-check independent of modular elimination
The Gram of the named kernel columns was 84(I_20+J_20) ⊕ 120(I_2+J_2). Dividing its determinant by the index squared gives
    det(K)=84^20·21·120²·3/(2¹¹·21)²=2^24·3^22·5²·7^19.
For any integral symmetric matrix G with primitive kernel K, the nonzero pseudodeterminant is the order of its torsion cokernel multiplied by det(K). Indeed G maps the dual of the saturated orthogonal lattice K^⊥∩Z^360 to that lattice, with index equal to the torsion order; the two lattices have covolumes reciprocal, and det(K^⊥∩Z^360)=det(K) by unimodularity. Thus pseudo-det/ det(K) gives torsion.

Here the nonzero eigenvalues of G give pseudo-det=24·14^64·12^40·8^105·5^128=2^462·3^41·5^128·7^64. The quotient is
    |tors coker(G)|=2^438·3^19·5^126·7^45,
exactly the sum of the modular Smith valuations above. This is a distinct determinant verification of the integral Gram computation. It demonstrates the sharp difference among a saturated physical incidence map, its Gram, and a nonprimitive choice of named kernel coordinates.
