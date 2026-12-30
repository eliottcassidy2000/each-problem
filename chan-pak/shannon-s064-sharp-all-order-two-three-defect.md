# S64: sharp all-order 2–3 supermultiplicativity defect, with an independent-pair threshold

Source [S64](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) derives a degree-two defect in terms of a1,a2 and reports sample gaps. Here we extend the exact 2–3 comparison to every degree, not just seven-site tournaments. The result is valid for the independence polynomial of ANY finite graph, so applies in particular to the odd directed-cycle conflict graph.

Let I(t)=sum a_k t^k be an independence polynomial with a0=1. Put H=I(2), D=I(2)I(3)−I(6), and c=(H−1)/2. Expanding the exact defect by coefficient gives

D=(H−1)+sum_(k≥1) a_k 3^k(H−2^k).

Since an independent set of k elements contributes all of its subsets, a_k>0 implies H≥3^k. Define E=D−(H−1)(3H−4)/2. Then

E=sum_(k≥2) a_k [3^k(H−2^k)−3·2^(k−1)(H−2)].

For k=2 the bracket is exactly 3H−24, nonnegative and in fact ≥3 whenever a2>0 (H≥9). For k≥3, 3^k≥3·2^k−4, so H−2^k≥(2/3)(H−2); the bracket is at least [(2/3)3^k−3·2^(k−1)](H−2)≥6(H−2)>3H−24. Consequently

D≥(H−1)(3H−4)/2=6c²−c,

with equality exactly when there is no independent pair (degree≤1). If there IS a disjoint odd-cycle pair, then the stronger bound

D≥(H−1)(3H−4)/2+3H−24

holds, with equality iff a2=1 and every a_k for k≥3 vanishes. It is sharp as a universal first defect at H=9: take two disjoint directed triangles in an ordinal sum, I=(1+t)², D=95 versus base92. The minimum bound is attained on every one-apex tournament (all cycles meet the apex), including arbitrarily large values. We do not claim the stronger threshold is attained at every fixed H; that depends on actual tournament realization.

More precisely E≥(3H−24)a2 and any nonzero higher pack gives strict additional cost. At H≥9 an exact E<3H−24 certifies there are no disjoint cycle pairs; exact E=3H−24 certifies exactly one pair and no triple. Thus the I(3),I(6) read has a quantitative, all-order separation beyond H, and not just a positive supermultiplicative defect. This is a direct inequality for the odd packing coefficients, not the GLMY path homology.

Independent finite control: a2=0 gives I=1+ct and D=6c²−c. For independent graph on k vertices I=(1+t)^k, H=3^k and D=12^k−7^k. For k=1,2,3 the values D=5,95,1385 respectively verify the formula and the first gap. Arbitrary finite graphs follow from the subset argument, not an extrapolation from a Monte Carlo H-gap table.

S64's older H=21 question is already settled in the literature and in the repository's later corrections; no novelty claim. The main Chan–Pak coverage question remains open. S63's [universal modular reset](https://github.com/eliottcassidy2000/each-problem/commit/3e283caa935691041963fdb0dd7c982cf7561c2f) lies on exactly the degree-one equality branch. The [sharp two-read collision](https://github.com/eliottcassidy2000/each-problem/commit/205c3397fa70fe14a4308cd612a470faef25688f) shows that H and I3 alone can alias degree three; this quantitative defect uses the actual product read at 6.

Three archive lenses: [cyclotomic signed returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). Retaining all subsets of a realized independent pack is the precise budget that makes the higher-degree inequality possible.