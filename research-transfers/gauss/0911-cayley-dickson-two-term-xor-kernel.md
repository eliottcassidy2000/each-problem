# Transfer 911 — two-term Cayley–Dickson singularity is a signed xor-block law

Source title https://github.com/eliottcassidy2000/math/commit/35abc80955cfd7ae41f5b200c352114bc92afe7 (S90ee links 15 and sedenion division failure; diff only state). The nondivision phenomenon does not mean formal groups cease to exist. Here is an explicit all-rank kernel construction for two-term elements under the standard real recursive Cayley–Dickson convention (a,b)(c,d)=(ac-bar(d)b,da+b bar(c)).

Let D=2^r and basis e_i e_j=epsilon(i,j)e_(i xor j) where epsilon is a sign. Fix x=e_i+eta e_j, i!=j, eta=±1, delta=i xor j. Partition the input basis into D/2 unordered pairs {k,l=k xor delta}. The image of each pair lies in the output pair {i xor k,i xor l}, and distinct pairs have disjoint outputs. The two-by-two block is
[epsilon(i,k), eta epsilon(j,l); eta epsilon(j,k),epsilon(i,l)].
It is singular iff epsilon(i,k)epsilon(i,l)=epsilon(j,k)epsilon(j,l), independent of eta. A singular block has rank one, with one signed two-basis-vector kernel generator; nonsingular blocks have determinant ±2. For ordinary Euclidean norms its singular values are {2,0} in the first case, {sqrt2,sqrt2} in the second. Thus the total nullity equals the number of singular pairs and the complete kernel has an orthogonal basis supported on disjoint xor pairs. This is a marked sign criterion, not merely detection of a repeated xor sum. It holds also when one basis index is 0; multiplication of a single basis unit is a signed permutation, never singular.

Exact replay for plus signs on the founder (minus signs have the same nullities): [{"N":8,"hist":{"0":28},"sum":0,"ex":null},{"N":16,"hist":{"0":78,"4":42},"sum":168,"ex":[1,10,4,15,-1]},{"N":32,"hist":{"0":202,"4":84,"8":84,"12":126},"sum":2520,"ex":[1,10,4,15,-1]},{"N":64,"hist":{"0":498,"4":252,"8":168,"12":168,"16":168,"20":168,"24":252,"28":342},"sum":26040,"ex":[1,10,4,15,-1]},{"N":128,"hist":{"0":1186,"4":684,"8":504,"12":504,"16":336,"20":336,"24":336,"28":336,"32":336,"36":336,"40":336,"44":336,"48":504,"52":504,"56":684,"60":870},"sum":234360,"ex":[1,10,4,15,-1]}]. Here hist maps nullity to number of unordered founder pairs; sum sums nullities over those pairs. For D=16 exactly 42 pairs have nullity four, the other 78 have zero nullity. Example (e_1+e_10)(e_4-e_15)=0. The same witness embeds in all subsequent doublings. For reproducibility define the multiplication signs recursively:
```
def sg(d,i,j):
    if d==1: return 1
    h=d//2
    if i<h and j<h: return sg(h,i,j)
    if i<h: return sg(h,j-h,i)
    if j<h: return (1 if j==0 else -1)*sg(h,i-h,j)
    return -(1 if j==h else -1)*sg(h,j-h,i-h)
for i in range(d):
  for j in range(i+1,d):
    delta=i^j
    nullity=sum(sg(d,i,k)*sg(d,i,k^delta)==sg(d,j,k)*sg(d,j,k^delta)
                for k in range(d) if k<(k^delta))
```
The table is finite; the block theorem supplies the exact computation at every dimension, but no closed high-dimensional census is asserted. The projective syndrome and six-site determinant certificates likewise require named signs rather than only rank. This gives precise content to the 15-dimensional imaginary boundary without transferring the zero divisor claim to unrelated formal groups.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b19230bb50617a6fd0c948505e100546ead9a846 — opus-2026-03-14-S71u: beyond ouroboros — 4th Galois duality, PG(3,F_2) ≅ A_8, cube closes
- https://github.com/eliottcassidy2000/math/commit/a52ab3a47398e8c45249727c8c0eee478e8bad3f — klein-2026-07-09-S209: mid-band x pair-sum rulers (HYP-5731 resolved, 4 exact studies) -- supply abundant on the THM-667 resi
- https://github.com/eliottcassidy2000/math/commit/aaa5157574284d59f14437b152ae50434b2ba36e — opus-2026-06-03-S590: THM-401 -- pair-sum sieve modulus IS 2n-1 (Farey + shells + odd-square); multi-sieve = additive face ri
