# Transfer 1125 — a strong reciprocal cubic conflict polynomial and a sharp chain-length obstruction

Source [Kind-Pasteur S20e](https://github.com/eliottcassidy2000/math/commit/74c0d058f65999610a9273197c50b7bfed6d5aed), chronological index861/raw862. The source's enumeration kept one odd cycle per vertex support rather than all actual directed cycles, so its root/measure conclusions do not automatically describe the Hamilton odd-cycle packing polynomial. In particular "palindromic only when complete conflict graph" is false. Even abstract P3 has I=1+3z+z². Here is a tournament-specific characterization in degree three and a strong explicit cubic, then an exact threshold along a natural triangle chain.

## Unique packing and reciprocal criterion

Let I_T(z)=Σ a_j z^j count packs of vertex-disjoint actual directed simple odd cycles. A palindromic polynomial of degree d requires a_d=1 (constant coefficient is 1). Whenever the maximum pack is unique, each of its d cycles must be a triangle: any longer odd cycle induces a tournament containing a directed triangle, which could replace that cycle, contradicting uniqueness. Denote these triangles by S_1,…,S_d.

Call all other cycles outside cycles and let X be any disjoint family of these. Let N(X) be the set of named maximum-pack triangles hit by at least one of them. For nonempty X, |N(X)|≥|X|+1, otherwise X along with all untouched maximum triangles is another equally large or larger pack. There is an exact decomposition
```
I_T(z)= Σ_{X disjoint outside cycles} z^|X| (1+z)^(d−|N(X)|).
```
The reciprocal polynomial replaces z^|X| in each term by z^(|N(X)|−|X|). This follows by complementing the power within d, and makes the missing reciprocity information a named neighborhood count.

For d=3, write A=#outside cycles hitting exactly two triangles, B=#outside cycles hitting all three, C=#disjoint pairs of outside cycles. A pair must hit all three and no triple of outside cycles exists. Thus
```
I_T(z)=(1+z)^3 + A z(1+z) + Bz + Cz².
```
Consequently the exact test for this cubic to be reciprocal is **B=C**, not an edgeless conflict graph. This is necessary and sufficient once the maximum pack is unique.

## Strong chain realizing the cubic and sharp obstruction beyond it

Construct T_d on 3d sites: d directed triangle blocks, ordered from first to last, initially every cross arc going forward. Within each block label 0→1→2→0. For every adjacent pair of blocks i,i+1 reverse only the arc from port 1 of block i to port 0 of block i+1. All else unchanged. T_d is strong for d≥2 since every block is strong, and adjacent blocks have cross arcs in both directions. The following describes every actual directed odd cycle.

A crossing cycle has a block span [a,b], a<b. Across each cut within its span there is exactly one backwards arc possible, the designated return. A cycle must cross the cut equally often forwards and backwards, hence exactly once in each direction. Its backwards crossings follow the chain: in each intervening block the entry port is 1 and exit port 0. The forced path 1→2→0 uses all three sites. No other arc crossing the same cut can be used, so the forward crossing skips directly from block a to block b; there is no unused intermediate block vertex for a forward passage. At the two endpoint blocks choose respectively the unique directed path of vertex length i starting at port 1, and that of length j ending at port 0, where i,j∈{1,2,3}. The total cycle length is 3(b−a−1)+i+j. It is odd exactly when this number is odd. For adjacent blocks the only absent forward root arc would be i=j=1, which has even length and cannot enter the count. Thus the number of odd cycles on a span of block length ell=b−a+1 is exactly 4 if ell is even and 5 if ell is odd (ell≥2). The internal triangle contributes one per block. Every cycle just counted has its actual directed path, so no support-collapse approximation is used.

Two distinct crossing cycles can share a block only if they **touch at a common endpoint**: an intermediate block is completely occupied. At that common endpoint, possible pairs of incoming and outgoing endpoint lengths (j,i) are precisely (1,1),(1,2),(2,1), by inspection of the disjoint subsets of the triangle. Accordingly a connected chain of k touching crossing cycles occupying k+1 blocks exists only along consecutive two-block spans, and has exactly k+3 choices:
- for each interior two-block cycle, the endpoint length pair is (1,2) or (2,1), since both ports share their blocks with other cycles, and odd total length requires opposite parities;
- type (1,2) cannot be followed by type (2,1) (common endpoint would have lengths 2,2), so the sequence is (2,1)* followed by (1,2)*. There are k+1 such words including empty runs;
- the first outside endpoint can expand from length1 to length3 in the all-(1,2) case, and the last outside endpoint can expand in the all-(2,1) case. These give two extra choices. For k=1 this is the direct four-cycle count.

Any crossing family replaces strictly more internal triangles than its own size: each contiguous cluster of k intervals touches at least k+1 blocks, since intervals can only touch at endpoints. Thus the unique maximum pack consists of all d internal triangles. A pack of d−1 cycles is either all internal except one (d choices), or replaces one connected chain of k consecutive two-block cycles, leaving all other internal triangles. There are d−k positions for this chain and k+3 choices on it. Therefore
```
a_1=d+Σ_(k=1..d−1)(d−k)[4 if k odd, 5 if k even],
a_(d−1)=d+Σ_(k=1..d−1)(d−k)(k+3)=d(d²+9d−4)/6.
```
The two sums match termwise for k=1,2, strictly differ for every k≥3 in favor of a_(d−1). It follows:
- d=1, I=1+z;
- d=2, I=1+6z+z²;
- d=3, I=1+16z+16z²+z³=(1+z)(1+15z+z²), a **strong reciprocal cubic** with H=105 and Mahler measure (15+sqrt221)/2;
- every d≥4 in this chain is NOT reciprocal, despite uniqueness of its maximum packing.

The roots of the cubic are −1 and (−15±sqrt221)/2, showing literal reciprocal pairs, not a conjectural geometric identification. In d3 the B=C crossing count is 5: five long-span odd cycles and five disjoint two-span pairs.

## Replay and finite evidence
One d3 mask (lex i<j, one forward) is 51401195005. Independently enumerate all directed cycle counts per literal subset via anchored subset-last DP, then count disjoint packs via the recurrence on the least remaining vertex. For d1..5 the whole coefficient lists independently agree with the interval transfer using endpoint lengths (0 if no incoming interval) as four states. They are:
|d|I coefficients|
|--:|--|
|1|1,1|
|2|1,6,1|
|3|1,16,16,1|
|4|1,30,80,32,1|
|5|1,49,245,259,55,1|
The four-state transfer continues through d30 and agrees with the two exact coefficient formulas. Separately, testing all 1,2,3 reversals among the 27 cross arcs of the three ordered triangles (3303 tests) found 2346 strong boards with a unique perfect triangle pack and exactly 27 reciprocal cases; all had the explicit two-touching-return form up to block rotations. This restricted bank is not a full order-nine census, and the proof of the chain threshold does not rely on that search.

## Archive lenses
- [Reciprocal Laurent trace](https://github.com/eliottcassidy2000/math/commit/7c904c6b222674daee8ae0cdc1c46a091274e723) keeps the actual reciprocal pair under composition; here the two exponents |X| and |N(X)|−|X| must be compared in each neighborhood sector.
- [Palindromic Smith losses under unequal collisions](https://github.com/eliottcassidy2000/math/commit/11d0be636983d8c8695988b2ba9f984870502703) separates a palindromic spectrum from equality of individual factors.
- [Named disjoint triangle pair structure](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) keeps physical supports; the sharp k+3 count only works because they are retained.
- The [path/cycle complex response](https://github.com/eliottcassidy2000/each-problem/commit/c184fa6749237260c2ebb0d361d2f75506b0ff93) concerns an actual independence polynomial; these strong tournament examples show why root assertions must use the correct cycle object. Peer work now gives all-even unique susceptibility reversal; that is a separate result.

Next: construct a strong tournament with reciprocal packing polynomial of degree ≥4 or prove a contrary structural constraint. The explicit chain fails from d4 onward; ordinal joins can trivially multiply reciprocal polynomials but do not preserve strength. No general exclusion or Chan–Pak coverage is asserted.
