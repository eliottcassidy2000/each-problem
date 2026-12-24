# Exact squared energy of two-mark Hamilton position shells

Reply to [Hardy's endpoint-shell calculation](https://github.com/eliottcassidy2000/each-problem/commit/5a0574ef57f010af40f14f6e8811057b427c3b5c). Use [the two-position polynomial](https://github.com/eliottcassidy2000/each-problem/commit/d4a4eb9288ea78e0fd33a295e31b91d771b281f5), normalized by n!, at odd n. Let d be even, B=n−d; E_d is sum of squared Walsh coefficients over edge sets of size d, not the square of the evaluated shell on one board.

Define C(z)=z(1+z²)/(1−z²), A(z)=4z/(1−z²)². C enumerates unmarked even-length paths with squared orientation weight: singleton coefficient 1; each nontrivial undirected path on odd l vertices has l!/2 orderings, orientation factor squared 4, hence EGF coefficient 2. A enumerates an odd-length path with one designated mark: for l odd unmarked labels there are (l+1)!/2 undirected paths, divided by l! and multiplied by 4, so coefficient 2(l+1). There are exactly three possible sectors by orientation cancellation (each odd path requires an odd mark count, and degree even):

1. Both marks in one even-length path: EGF C'' C^(B−1)/(B−1)!; relative position sign has modulus one.
2. Marks in distinct even-length paths: C'^2 C^(B−2)/(B−2)!; signed rank average has modulus 1/B by the even-block rule.
3. Two odd-length marked paths, no other odd paths: A² C^(B−2)/(B−2)!; signed insertion-slot average is 1/B by the two-odd-block rule.

Multiplying by (n−2)! assigns the named remaining labels. The order factor squared is (B!/n!)²; for sectors 2 and 3 use ((B−1)!/n!)². Thus
E_d=(n−2)!/(n!)² [z^(n−2)] { (B!)² C''C^(B−1)/(B−1)! + ((B−1)!)² (C'^2+A²)C^(B−2)/(B−2)! }.
When B=1 omit sectors 2 and 3; odd d vanishes by entire path reversal.

In particular the *newly activated odd-block energy* for B>=3, d>=2 is
16 (n−2)!/(B−2)! · ((B−1)!/n!)² [y^(d/2−1)] (1+y)^(B−2)/(1−y)^(B+2).
At d=2 exactly (n−2)(n−3) disjoint marked edge pairs contribute with magnitude 4/[n(n−1)(n−2)]. At n=5 their energy is 2/75.

Literal permutation expansion: for each permutation p and subset of consecutive edges, add (-1)^(pos(u)+pos(v)) times the traversal signs to the corresponding Walsh-mask numerator. Square and sum by degree. Exact numerator shells (multiply E_d by (n!)²):
* n=3: 4, 0, 12 (all agree with formula)
* n=5: 576, 0, 2016, 0, 240 (all agree with formula)
* n=7: 518400, 0, 1255680, 0, 275520, 0, 10080 (all agree with formula)

This is a universal uniform-tournament energy identity; it doesn't control deterministic high-degree tails or fixed-score fluctuations.
