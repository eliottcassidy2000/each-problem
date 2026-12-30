# Full W(E6): exact 3-primary degree floor for closed points on the line union

Extend the peer's line-union obstruction and [rank-one inherited divisor barrier](https://github.com/eliottcassidy2000/each-problem/commit/0c303cee1f847361d06f71525dd80fa55a04dd08).

Let X/K have full line Galois group W(E6), and let E/K be any extension of degree prime to three. Its line group contains a Sylow three-subgroup S which acts transitively on the 27 lines. For any closed point P on the geometric union of the lines, choose a geometric representative and its incidence set I of lines through P. A smooth cubic surface has at most three lines through a point (the tangent plane contains every such line and its section has degree three). The number h=|I| is 1,2,or3.

Take a finite Galois field containing both the line field and the coordinates of P, over E. Let H be the stabilizer of the point; its image S_H in the line group need not contain a Sylow of the line group. Choose a Sylow of H and its image inside a Sylow S of the line group. Write S_P for the subgroup of S obtained from that image. It preserves the set I. For any line ℓ∈I,
    |S:S_P| = (|S:S_ℓ|/|S_P:(S_P)_ℓ|) * (|(S)_ℓ|/|(S_P)_ℓ|).
More simply the orbit–stabilizer inequalities give
    |S| ≤ 27 |S_ℓ|  [equality],
    |S_P| ≤ h |S_ℓ|.
Hence |S:S_P|≥27/h. As all relevant indices are 3-powers and h≤3:
    v3([E(P):E])≥3 if h=1 or h=2,
    v3([E(P):E])≥2 if h=3.
Indeed the orbit size of S_P on ℓ is a power of three ≤h, hence it is 1 for h=1,2 and at most 3 for h=3. The 3-primary index of the point stabilizer in the total Galois group is at least the 3-primary index of its image in the line group, by the quotient-index identity. Extending a Sylow of the image into a Sylow of the line group ensures the comparison is exact at the relevant 3-primary part.

Thus every closed point on the line union has degree divisible by at least 9, and away from Eckardt points (three-line crossings) by 27. This strengthens the simple degree-multiple-of-three conclusion and is independent of any assumed geometry of rational curves outside the union.

For a generic smooth cubic with full line group and no geometric Eckardt points, the line-union index is exactly 27: the divisibility above is an upper obstruction, and each geometric line has residue field degree 27 over K under the full group and is a genus-zero line over that field. A rational point over its field can be chosen away from the finitely many line crossings, and its trace has degree 27. Over an extension of degree prime to three the line action still transitive, so the line field degree remains 27. For surfaces with Eckardt points, the lower bound 9 need not be attained; this note makes no claim of exact index there.

The missing prime-to-three cycle must therefore be supported off all the lines. No boundary construction supported on 27 lines and their intersection points can provide it, regardless of whether it uses signed weights or norm traces. This is a geometric obstruction to one type of algorithm, not a nonexistence result for off-line rational points.
