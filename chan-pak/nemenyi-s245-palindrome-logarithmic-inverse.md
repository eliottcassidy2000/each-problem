# S245: ordered palindrome defects and a bit-polynomial exact inverse

Source: [S245 synchronized palindrome compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session245_physical_spectrum_20261110/descent/PROOF.md). It gives an O(sqrt(h)) enumeration of half-words. We replace that enumeration by binary search, in the entire scoped palindrome family, not the unrestricted spectrum.

Let V be half-word, r its ordinary MSB-first binary value (the R of the source with its positional convention), e=r mod 2. Its weighted pair-defect C(r) is independent of leading zeros. Appending bit b updates C(2r+b)=C(r)+b(r+e), directly from the distance weighting and adjacency correction. The three mirror defects are

    F(r)=r²+2C(r)+e,
    G(r)=2r²+2C(r),
    J(r)=G(r)+2r+2e

for even mirror, odd with center O, odd with center Z, as in (5).

## Exact ordered gaps

If r=2P (no trailing ones), then C(r+1)-C(r)=P+(P mod 2), nonnegative.
Otherwise r=P*2^(t+1)+2^t-1, t>=1, and the suffix 0 1^t becomes 1 0^t. Its old internal defect is 2^t-2, new defect zero. The old prefix-suffix contribution is P(2^(t+1)-2) and the new is P+(P mod2), so

    C(r+1)-C(r)=-r+3P+1+(P mod2).

Here leading zeros can always be supplied for an all-ones word. Thus F(r+1)-F(r)=6P+2+2(P mod2) if t>=1; if t=0 it is 2r+2+2(P+(P mod2)). All are strictly positive. Also G(r+1)-J(r)>0: for t>=1 it equals 6P+2+2(P mod2), since e=1; for t=0 it equals 2r+2+2(P+(P mod2)). Consequently

    G(0)=J(0)=0 < G(1)<J(1)<G(2)<J(2)<...

and F is strictly increasing. The same carry calculation proves exact gaps, not just monotonicity.

## Complete inverse and cardinality

For target h>=9 choose the unique possible exponent m from the source inequality h-1<=2^m<=4(h-3)/3. The defect must be 2^m+1-h. Shorter middles of the same parity are absorbed by padding their half-word with leading zeros: this preserves C and r, and is exactly exchanging equal outer O runs with zeros at the outside of the middle. Thus only length m-2 need be tested, k=0. For m even, search increasing F at 0<=r<2^((m-2)/2). For m odd, search G and J (or their interleaved order) at 0<=r<2^((m-3)/2). The exceptional h=5 is inherited. Evaluating C by scanning bits takes O(m) integer updates on O(m)-bit integers; binary search needs O(m) evaluations. Hence O(m²) integer operations, polynomial bit complexity. Accepted r yields the literal source graph word via the mirror, rejected r proves absence only from this entire family.

At fixed m the number of distinct achievable h is exactly 2^((m-2)/2) for even m, and 2^((m-1)/2)-1 for odd m (only G(0)=J(0) duplicates). Different m bands are disjoint by the source inequality (small h=5,9 checked directly). This provides an exact sparse cardinality rather than a search upper bound.

Finite replay: for l=0..15 and r=0..2^l-1 compute C with the displayed bit recurrence; check strict F order and G(r)>J(r-1), J(r)>G(r) for r>0. All 65,535 half-words pass. The recurrence and carry proof establish all lengths.

Historical connections: S199 pair-correction compiler, S244 two-index anchor inverse, S243 relative binary gap law. KPS's S93 circular crossing defect is a complementary ordered-run exactness problem. The monotone ordering here is an address-order property of the symmetric lane only, not of arbitrary tournament counts.
