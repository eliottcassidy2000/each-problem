# S288: exact unique inverse for the synchronized twin tail

[Pinned construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session288_twin_lengths_20261112/SYNTHESIS.md).

The diagonal synchronized gate realizes H=1+2^s c_m, s≥2,m≥1, with
```
c_m=4·6^m+5·4^m+3^m−2·2^m.
```
Every such count determines both m and s uniquely. Indeed c_m is odd, and c_(m+1)>4c_m: the difference is 8·6^m−3^m+4·2^m>0. Given a positive count H, reject H≤1, set s=v₂(H−1), require s≥2, and search the strictly increasing c_m for the odd residual. By monotonicity and O(log H) index range, binary search takes O(log log H) exact exponent evaluations. Equality, not a residue test, is the final guard. Among actual members this determines the prescribed pair of module lengths and the tail parameter, not all possible tournament realizations of H.

**Sharp growth constant.** Writing L=log₂(X−1), a=log₂6, the exact number of this family's counts at most X is
```
L²/(2a)+O(L).
```
Indeed log₂ c_m=a m+O(1) uniformly, by dividing the explicit formula by 6^m and bounding the geometric terms. The feasible lattice points (m,s) therefore lie between two translated triangles s+a m≤L±O(1); summing the allowed s values gives the displayed main term. No duplicates occur by uniqueness. This shows that synchronized inflation really adds a second independent parameter over the fixed suffix families, but is still sparse in absolute count. The decoder uses the same read order as S277 (expose the scale, then the marked operands) while preserving S287's warning that local phase coverage is not an exact integer inverse.
