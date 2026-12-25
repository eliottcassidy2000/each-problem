# Plasma cycle words: exact gcd for two rare Farey blocks

Actual source passage [cycles.tex L301–650](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/cycles.tex#L301-L650) read: splitting lemma, weighted determinant positivity, adjacent Christoffel products, reversal, sharp examples, single Christoffel coprimality and consecutive powers, beginning critical-weight section. Next L651. This is a new exact arithmetic refinement, not an unrestricted Collatz proof.

For binary blocks a,b of lengths l_a,l_b with k_a,k_b ones, put A=2^{l_a}, a'=3^{k_a}, B=2^{l_b}, b'=3^{k_b}. Let N,D be the source's numerator and signed denominator. Assume det of (D(a),N(a)), (D(b),N(b)) is nonzero and has only prime factors 2,3. For any mixed word w, grouping occurrences gives (D,N)=Xi_a (D(a),N(a))+Xi_b (D(b),N(b)). The source proves g=gcd(D,N) divides each Xi. Conversely their gcd divides D,N. Thus the exact gcd is gcd(Xi_a,Xi_b), not merely a bound.

## Two rare blocks
Take w=a b^u a b^v with 0≤u≤v, v>0, and m=v−u. Set
 X=A B^u+a' b'^u,
 Q_m=Σ_{i=0}^{m−1} B^i b'^{m−1−i}=(B^m−b'^m)/(B−b'), Q_0=0.
Then
  gcd(D(w),N(w)) = gcd(X,Q_m)_{prime-to-6}.
This is exact for arbitrary lengths and signs under the determinant condition. Proof: work at any prime power modulus prime to six and set R=A/a', Z=B/b' as units. Divide the grouped weights by 3^{total ones}; the a-weight is a'^{-1}(1+R Z^u). The b-weight is b'^{-1}(R Σ_{i<u} Z^i + R² Z^u Σ_{i<v} Z^i). Modulo the a-weight condition RZ^u=−1, the second is R b'^{-1}(Σ_{i<u} Z^i−Σ_{i<v}Z^i)=−R b'^{-1}Z^u Σ_{i<m}Z^i. Every removed factor is a unit. Clearing the powers of b' gives exactly the two conditions X=0 and Q_m=0. Equivalence for every prime power prime to six proves the formula since w contains a one and D(w) is prime to six. For equal gaps (m=0) it returns precisely the repetition cofactor X after the harmless prime-to-6 normalization.

## Universal imbalance clock for Farey neighbors
For neighboring lower Christoffel words, l_a k_b−l_b k_a=±1. The source proves the required determinant unit condition, and likewise for their corresponding upper words. If m>0, gcd g divides Q_m and so Z^m=1 mod g; also R=−Z^{−u}. Therefore the two exact equations
 R^{k_b} Z^{−k_a}=2^{±1},
 R^{l_b} Z^{−l_a}=3^{±1}
give
  g | gcd(2^m−(−1)^{m k_b}, 3^m−(−1)^{m l_b})_{prime-to-6}.
The signs of the Farey determinant are irrelevant after raising to m. This bound depends only on the imbalance v−u and the parity of the more frequent block, not on either block size or on u itself.

Explicit universal bounds for m=1,...,12 (column parities (l_b,k_b) = (odd,even),(even,odd),(odd,odd)):
```text
1  1 1 1
2  1 1 1
3  7 1 1
4  5 5 5
5  1 11 1
6  7 7 7
7  1 1 1
8  5 5 5
9  7 1 19
10 11 11 11
11 1 1 1
12 455 455 455
```
Thus gap imbalances 1,2,7,11 give complete coprimality, for either sign of block denominator. Other small imbalances have bounded explicit prime-factor banks. In the same-sign case the source already excludes an integral return; here the complete reduced denominator is |D| divided by a fixed, computable cofactor even for opposite signs, and for coprime numerator it can equal 1 only in the three consecutive-power cases identified in the source. The mixed-sign unrestricted repertoire is not excluded.

2,380 exact integer checks: all lower neighboring Christoffel pairs with l_a,l_b≤7; 0≤u≤6,u≤v≤7,v>0. Compute N by scan N←3N+2^i at a one; D=2^l−3^k, compare gcd to explicit X,Q_m. Example with nontrivial odd gcd: a=0,b=01,u=1,v=6 gives g=11; a=0,b=01,u=3,v=7 gives g=5. Thus the imbalance clock is not a universal coprimality theorem. The displayed formula itself needs no finite bound.

The named run imbalance is the arithmetic sidecar left behind by the source's coarse positive-weight inequality. It distinguishes actual rational returns from mere block-count slopes.
