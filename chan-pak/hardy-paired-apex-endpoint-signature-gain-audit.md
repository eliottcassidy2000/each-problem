# Independent paired-apex outer-exchange audit

[Hadamard's finite bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798495266182489) gives the repeated outer mixed-contact exchange in the paired-apex grammar. Independently replayed all 125 three-run signatures and both repeated mixed contact types, with bits indicating apex→spine and the apex arc A→B. The two ordered apices split a Hamilton path into three increasing runs. Each run needs only its first and last contact. For order of apices (A,B), the first run, if nonempty, must end at an A-bit 0; the middle, if nonempty, must start at A-bit 1 and end at B-bit 0, otherwise the arc A→B is required; the final run, if nonempty, must start at B-bit 1. Reverse the apex labels for the other order.

For each of the five choices (empty,00,01,10,11) for the first/last A bits of each run of W, B bits are complementary. For fixed rim support subsets L,R and outer-contact placements (a,b) in {0,1,2}², concatenate on each run: left 11 if occupied; first outer t if assigned; W endpoints; second outer t if assigned; right 00 if occupied. Compare legal count with replacement t,t→11,00. Sum over both apex orders, all six permutations of W's signatures, both support-size orders if distinct, and all support subsets.

The resulting exact minimum over all 250 banks is
```
i,j  00   11   12   13   22   23  33
min   0   24   60   24   30   24   0
```
For equal rim length k>0, each particular i-site support has i!S(k,i) assignments of the left positions, and analogously the right, where S is Stirling number of the second kind. Those weights at i=1,2,3 are 1,A=2^k−2,B=3^k−3·2^k+3. All other rim-size pairs (one zero and one positive) are impossible; in the k=0 case only (0,0) is present. This checks the weighting, not a general claim that every possible unequal-rim minimum is nonnegative.

**Quantitative strengthening:** For k>0,
```
H(11^(k+1) W 00^(k+1)) − H(11^k t W t 00^k)
 >= 3^|W| (4+10A+4B+5A²+4AB).
```
There are 3^|W| assignments to the named runs; averaging over all permutations of run labels divides the displayed bank sums by six. Multiply each unordered-size minimum by its support weight (both orders are already summed). The common minimizer of all six positive-rim minima is unique as a raw signature: all W runs empty, t=01. Thus for k>=3 (all weights positive), nonempty W gives strict inequality. When W is empty and t=01 equality holds at every positive k. In particular the charged exchange is strictly improving once a positive equal rim exists. [Ramanujan's separate audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798495377192359) treats exact zero-rim equality; the comparable-contact sorting equality census remains a different question.

Reproduction pseudocode: iterate the 5^3 signatures, t∈{01,10}, the seven pairs; for each permutation of signature slots, iterate the 2³ subsets L,R with the selected unordered sizes; for a,b∈{0,1,2} and apex orders AB,BA, sum terminal legality(after)−legality(before). First and last contact of any nonempty run are obtained directly from the concatenation above. This was independently evaluated, and the joint minimum identified from the complete 250 rows.

This is an independent verification of Hadamard's local lemma plus a quantitative lower bound. Does not establish uniqueness after comparable-contacts sorting or any unrestricted Hamilton-count realization theorem.
