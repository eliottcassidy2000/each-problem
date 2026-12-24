# One disjoint odd-cycle pair: complete all-order coefficient spectrum and high-base rescue

Transfer Opus S86, [THM-4940](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/packing_bases_repunits_20261108/README.md). Let A be the intercyclic spectrum (alpha_2=0), and A_1 the alpha_1 values with alpha_2=1. Here alpha_i counts sets of i disjoint directed odd cycles (cycles considered modulo rotation). We classify A_1 completely. Consequently the top half of the base rescue bank, b>m/2 for alpha-sum m, has an all-order exact arithmetic test.

## 1. Structure

Suppose exactly one disjoint odd-cycle pair exists. Each cycle in that pair must be a directed triangle: a longer directed odd cycle contains a directed triangle on a proper subset (otherwise its induced tournament would be transitive), creating a different pair. Name the two cyclic triangles A,B. Then outside B the tournament has exactly one directed triangle A, else another triangle disjoint from B. Likewise outside A. In a tournament with only one directed triangle A, any exterior vertex has uniform direction to A: if both types of arcs occur, a crossing arc around the cyclic three vertices creates a directed triangle using that vertex. The remaining vertices are transitive; their directions to A form one cut in that transitive order, since an inversion otherwise creates another triangle. Thus this induced tournament is precisely transitive prefix -> A -> transitive suffix, with no other nontrivial cycles.

Apply this separately to A,B. All remaining vertices form a transitive chain and each triangle has one insertion cut on it. Common prefix/suffix vertices are singleton components and do not affect cycle counts. Removing them, and interchanging names A,B if necessary, leaves exactly A -> T_t -> B with arbitrary 3x3 cross block between A and B (T_t transitive). This describes all possible boards including t=0.

If t>=2 and the reverse B->A arcs include two with disjoint endpoints, two distinct middle vertices produce disjoint mixed triangles. Therefore the reverse-edge bipartite graph has matching number <=1, i.e. is empty or one star. The empty reverse block gives only A and B, alpha_1=2. Conversely for a nonempty star, every mixed directed cycle contains its hub (every crossing from B back to A uses a reverse edge), and meets both A and B. Cycles not mixed are just A and B. Thus the unique disjoint pair is exactly {A,B}. This is necessary and sufficient for t>=2.

## 2. Closed cycle count for a star

By converse symmetry put the hub a in A, with j=1,2,3 vertices of B returning to it. A mixed cycle uniquely starts at a, follows a nonempty directed path in A, then an optional increasing subset of T_t, then a nonempty directed path in B ending at a reverse neighbor of a; close to a. Since all reverse arcs have hub a, no multiple crossing is possible in a simple cycle. Each length 1,2,3 path in a cyclic triangle starting at (or ending at) a given vertex is unique. The generating polynomial by cycle length is therefore
    j(z+z²+z³)²(1+z)^t - z*[j z + binom(j,2) z² + binom(j,2) z³].
The subtracted cases are the empty middle and A path of size 1, with the B path both beginning and ending in the reverse-neighbor set, since a cannot point to its first vertex. For B paths of size 2 or 3 there is exactly one direction for each distinct endpoint pair; size 1 has j choices. Evaluate odd coefficients: for t>=1 the first term contributes half its z=1 value, because z=-1 gives zero. The second loses binom(j,2) odd cycles. Including A and B,
    alpha_1 = 2 + 9j 2^(t-1) - binom(j,2).
For t>=2 these are the three infinite rays 2+9*2^s, 1+18*2^s, -1+27*2^s, s>=1. The t=1 star examples give 11,19,26.

## 3. Exact finite boundary

For t=0 and t=1 enumerate all 512 cross matrices, maintaining fixed oriented A=(0,1,2), B=(3,4,5), mask bit 3i+j set means j+3 -> i; for t=1 the middle vertex 6 has A->6->B. Enumerate odd cycles by rooting at their least vertex, extending distinct directed paths with all later vertices greater than root, and recording the occupied mask whenever length odd >=3 and the closing arc exists. Count pairs of recorded cycles with disjoint masks (different cycles with identical masks remain distinct). Retain precisely pair count 1.

Below each entry alpha_1 : number of labeled cross matrices : one decimal witness mask.
```
t=0: 2:2:0; 6:18:1; 9:36:3; 11:12:7; 12:54:10; 13:36:11; 14:36:14; 16:36:30; 19:36:85; 20:6:84
t=1: 2:1:0; 11:9:1; 19:18:3; 26:6:7; 47:1:511
```
Therefore
    A_1={2,6,9,11,12,13,14,16,19,20,26,47}
        union {2+9*2^s, 1+18*2^s, -1+27*2^s : s>=1}.
All values are actual realizations. The enumeration is only on six and seven vertices, while the reduction handles every order, including arbitrary singleton padding. In particular A_1 is logarithmically sparse, rather than merely a finite census.

## 4. Base rescue

For H_b=1+b m, m=alpha_1+b alpha_2+b² alpha_3+... and b>=2, if b>m/2 then alpha_2<=1 and alpha_3=0 (a triple would also imply >=3 pairs). Thus for every m not in A, a rescue base b>m/2 exists exactly when m-b lies in A_1. This classifies all high-base rescues with a single explicit union of exponential sequences, independent of the intercyclic enumeration beyond membership m notin A. The number of such rescue bases per m is O(log m). No statement about smaller bases or Chan-Pak follows. At m=10, b=8 is the unique high-base rescue (m-b=2); the lower base b=4 is the separate two-cycle carry from the source.

## Archive connections
- [Repunit block criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/packing_bases_repunits_20261108/README.md#1-odd-cycle-packing-counts-in-every-base-thm-4940), now one digit above the carry-free block.
- [Named overlap versus cycle support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), disjoint pairs rather than total cycles.
- [Matching of physical spare slots](https://github.com/eliottcassidy2000/each-problem/commit/435f93413706a0c2f8977b424fe595dac7fe474e), a similar distinction between the position capacity and the endpoint-matching obstruction.
- [Hardy's signed multicut](https://github.com/eliottcassidy2000/each-problem/commit/68812cc1e8c8f225e7253de8a974740a2b234f56), generating functions for joins but with actual starts and ends retained here.
