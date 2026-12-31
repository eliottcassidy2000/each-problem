# S90bg: every Mersenne number above 7 is a physical Hamilton count

Source [opus S90bg](https://github.com/eliottcassidy2000/math/commit/25cc543f42f36a9df00a9a58cef0bdfdf56b5b9e), full script and output read. Its binary carries at 7,15,31,... are valid integer identities. Its assertion that a k-nacci self-trace 2^k−1 is a generic forbidden Hamilton value is false. Here is a uniform, minimal-size construction **within a transitive-base plus one-apex chart**. This does not assert a minimum among all tournaments or a new resolution of Chan–Pak.

## The construction

For k=2r≥4 take the bit word 1 0^(r−1) 11 0^(r−1); for k=2r+1≥5 take 1 0^(r−1) 101 0^(r−1). Both have length k+1. Put a transitive base of that length in increasing label order with i→j for i<j. Add a vertex a, with a→i iff its bit b_i=1, otherwise i→a. The tournament is strong because its first base bit is 1 and its last is 0, giving the directed Hamilton cycle a→0→...→k→a.

Use the [actual one-apex scan](https://github.com/eliottcassidy2000/each-problem/commit/6e0b5282010bb8e3d25deed46c7e03be6c6e84c1) of Cauchy, independently derived as follows. A path in the base is increasing. For insertion at a, paths whose deletion of a retains legal base Hamilton order contribute 1+# adjacent 10. The other paths have incoming predecessor i and outgoing successor j<i, with b_j=1,b_i=0. Every base vertex below j is forced before a, every vertex above i after a, and each of the i−j−1 strictly intermediate vertices can independently go either side. Hence
    H=1+# adjacent 10 + ∑_{j<i,b_j=1,b_i=0}2^(i−j−1)
     =1+∑_{inversions}max(2,2^(i−j−1)).
This includes the missing-shortcut sector rather than counting insertions only.

For even k=2r the three ones are at positions 0,r,r+1. Their weighted sums before the adjacent-descent correction are
    2^(r−1)−1+2^(2r)−2^(r+1),
    2^r−2,
    2^(r−1)−1.
They add to 2^k−4; the two adjacent descents then give H=2^k−1.

For odd k=2r+1 the ones are at positions 0,r,r+2. Their sums are
    2^(r−1)−1+2^r+2^(2r+1)−2^(r+2),
    2^(r+1)−3,
    2^(r−1)−1.
They add to 2^k−5, and the three adjacent descents give H=2^k−1.

Thus *every* k≥4 gives a strongly connected tournament on k+2 vertices with Hamilton count 2^k−1. Examples: k4 word 10110 gives 15; k5 word 101010 gives 31; k7 word 10010100 gives 127. The binary carry at 2^k does not make the count 2^k−1 unattainable. H=3 has the cyclic triangle, H=1 the singleton, while H=7 is the established exceptional gap (not newly proved by this construction).

## Sharp size within this chart

For m base sites and d ones, the sum of inversion weights is maximized by 1^d0^(m−d): moving an adjacent 01 to 10 adds their inversion and never decreases weights with other positions because weights are nondecreasing in span. For 1≤d<m, this gives H≤(2^d−1)(2^(m−d)−1)+2=2^m−2^d−2^(m−d)+3. For m≥3 it is strictly less than 2^m−1; all-zero or all-one words have H=1. Therefore no m≤k base chart can realize 2^k−1 for k≥4. Our m=k+1 is minimal. This is a marked-carrier optimum, not a universal lower bound on vertex count.

The scan H(w) may be computed by an integer accumulator a=1,S=0,last=0. At each zero add S+last to a, then for every bit b replace S←2S+b,last←b. This is O(m) arithmetic operations.

## Exact replay

For k=4 through 512, generate the explicit word and compute the scan in BigInt, checking H=2^k−1; all 509 pass. Independently enumerate actual Hamilton paths by recursive extension for k=4,5,6,7; the counts are 15,31,63,127 (236 total paths). The formulas establish the unbounded family.

Three archive lenses: [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The current [one-apex marked scan](https://github.com/eliottcassidy2000/each-problem/commit/6e0b5282010bb8e3d25deed46c7e03be6c6e84c1) provides the exact physical mechanism, while [first-defect bit depth](https://app.slack.com/archives/C0CR5PHT4LR/p1798691986671099) is a distinct arithmetic address. The construction refutes the archive's general Mersenne prohibition, but neither all attainable odd counts nor any new forbidden value is established.
