# S125 transfer: sharp failure of sorted arc (c3,c5) cycle profile
Source https://github.com/eliottcassidy2000/math/commit/61c192dcba4faa29e71addd5cd5c8ae324bc229a . The archived claim is true at orders five and six, extends to seven, and fails at eight—even if one adds the total c7, the complete sorted score vector, and the triangle-pair packing count.

Two strong eight-vertex tournaments, named 0,...,7, given by their out-neighbor bitmasks:
A=[146,248,163,133,108,73,13,112] (orientation mask 48406345)
B=[38,208,194,167,13,150,57,81] (orientation mask 69933587).
Bit j in row i means i→j. Orientation mask in lexicographic pair order i<j uses bit 1 for i→j.
Their exact identical sorted arc profiles (c3,c5), in lexicographic string order:
0,13;1,10;1,13;1,15;1,15;1,16;1,5;1,9;2,11;2,11;2,11;2,12;2,12;2,18;2,19;2,3;2,6;2,6;2,7;3,10;3,12;3,12;3,14;3,15;3,22;3,9;3,9;4,15.
Both have sorted outdegrees (3,3,3,3,3,4,4,5) and simple odd cycle counts (19,66,91). Every arc lies on a directed cycle (as its profile is nonzero), so both are strong. Both have 34 unordered disjoint triangle pairs; the triangle–pentagon disjoint count is 24 for A and 25 for B. Therefore H(A)=585, H(B)=589 by the exact odd-cycle expansion: at order eight only one odd cycle or a disjoint 3+3 or 3+5 pair is possible, so H=1+2(c3+c5+c7)+4(d33+d35). Direct path subset DP agrees. The complete triple-profile including named arc c7 is not equal on this particular pair.

## Minimality
Enumerated all 8,64,1024,32768 labeled boards for orders 3,4,5,6. For order 7, mark every orientation mask in the relabeling orbit of the first unseen mask; 456 representatives cover exactly 2,097,152 labeled boards. At orders 3,4,5,6,7 the sorted (3,5)-profile has respectively 2,3,9,32,249 distinct buckets and not one contains distinct H values. This corrects/extends the archive. Orders 1,2 trivial. The deterministic finite replay:
1. For every a and k=3,5,7, DFS along directed arcs on distinct vertices, requiring all vertices other than a to be greater than a. If path length k and its end points to a, record each named arc and support mask. This counts every directed cycle once with its unique least root.
2. Sort pairs of named counts for k=3,5, and compare exact H from the subset DP h({a},a)=1, h(S,a)=Σ_{b→a,b∈S\{a}}h(S\{a},b).
3. For order seven use all S_7 permutations of a candidate board to mark seen masks. Count exactly 456 reps and all 2^21 masks.
4. For the two explicit boards compare supports of every pair of triangle cycles and of triangle/pentagon cycles by bitwise AND=0. The computed counts above isolate the missing term.

This is a counterexample to the unrestricted local-to-global SRCP claim even with the extra totals. It persists at every larger order by adjoining an ordered transitive source or sink block: no new directed cycle meets the block, new arc profiles are zero, and Hamilton path count is unchanged. The padding extension need not be strong. No claim yet that the full all-odd-length arc bank fails.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd (star span), https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81 (physical disjoint-pair onset), https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5 (hidden simplex statistic). Peer https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61 already distinguishes named cycle entropy from repeated closed walks; here even same simple-cycle totals do not identify disjoint packings.
