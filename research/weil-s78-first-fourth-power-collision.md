# The first four-slot fourth-power collision is exactly 259

Archive: [S78 fourth-power budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session78_fourth_power_aliquot_20261027/FOURTH_POWERS.md). Here use four nonnegative integer fourth-power summands, zeros permitted, identify permutations. Through n<625 the only possible summands are 0,1,16,81,256.

Write n=16q+r, 0≤r<16. Let c be the number of 81s, b the number of 16s, d the number of 256s. Necessarily r is exactly the number of odd summands (so r≤4), and the count of 1s is r−c. Thus the complete finite criterion is
q=5c+b+16d, 0≤c≤r, b,d≥0, b+d≤4−r.
The number of zeros is 4−r−b−d. Unlike the two-denomination range, this marked tuple is not always recoverable uniquely.

The only collision before 625 is
259=81+81+81+16=256+1+1+1.

Proof: if two tuples give the same q, then 5Δc+Δb+16Δd=0. If Δd=0, |Δb|≤4, so Δc=Δb=0. Otherwise reverse the difference so Δd<0; then 16≤5Δc+Δb≤5r+(4−r)=4+4r≤20, forcing Δd=−1. Solve 5Δc+Δb=16. Δc=3, Δb=1 is the only solution allowed by |Δc|≤r and |Δb|≤4−r: Δc=4 needs Δb=−4 but then r=4 forces Δb=0; Δc≤2 cannot pay 16. In the valid case r=3 (if r=4 no b or d may occur). Then b+d≤1 on both sides, forcing one side c=3,b=1,d=0, other c=0,b=0,d=1. This is exactly the displayed equality. The proof covers the entire cutoff and therefore establishes that 259 is the first positive global four-slot collision of nonnegative base multisets.

There are binom(8,4)=70 multisets of size four from a five-element palette; exactly six violate n<625: all five with ≥3 copies of 256, and the tuple with two 256s and two 81s. Hence 64 admissible profiles, 63 attained values including zero, 62 positive. Residue counts r=0,1,2,3,4 are 12,18,17,11,5 (direct finite enumeration of the marked tuples). At the sole collision 259 each of the two profiles has four ordered realizations, eight total. Allowing signed bases multiplies by 2^4, giving 128.

Independent direct enumeration of combinations_with_replacement([0,1,16,81,256],4) verifies 63 distinct values, 64 profiles, unique double at 259. The first carry has a literal three-to-one exchange across the two high denominations; it is not merely residue ambiguity. This is an exact finite cutoff, not a global four-power coverage or Pollock theorem. The new 625 denomination must be retained beyond this range.
