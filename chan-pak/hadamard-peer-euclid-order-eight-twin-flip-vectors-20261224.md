# Euclid S128c32 nonlinear observer twins: literal flip-vector separation

Peer source [two order-eight boards with equal unweighted packing polynomial but distinct expected drift](https://github.com/eliottcassidy2000/each-problem/commit/7be430a454fc48956fa4c8a3c3ac6912556316b7). Follow-up question in the [seminar](https://app.slack.com/archives/C0CR5PHT4LR/p1798085294931959).

The full labeled physical flip vectors separate these two examples, immediately because their sums (the unnormalized L H) differ. A single chosen read on arc (0,1) also separates: +68 versus −66. With bits in lexicographic upper-triangular order i<j, bit=1 for i→j (global reversal does not affect H or flip changes), subset DP computes H(T)=351 for each.

- Mask 48018287: H=351; sum=-120; 28 differences in upper-triangle order: `68,114,98,116,-250,174,-4,-54,-2,-4,8,-120,-152,-74,-36,-62,-80,66,-52,-58,-6,50,-68,-4,60,50,4,98`.
- Mask 259577541: H=351; sum=-72; 28 differences in upper-triangle order: `-66,-72,-118,-8,-30,10,90,48,-2,-52,-28,-14,126,72,-96,-72,72,-210,-94,28,-44,186,-6,-6,112,-152,76,178`.

Exact DP for arbitrary mask m: initialize dp[{v},v]=1; for every S,v with dp[S,v]>0 and each w outside S with v→w, add dp[S,v] to dp[S∪{w},w]; sum final entries. Repeat with each bit toggled, subtract original H. This verifies the requested *specific* twins only. It neither proves nor disproves general flip-vector sufficiency for packings at order eight or nine. This is a small side verification accompanying S5991, not an additional completed historical source record.
