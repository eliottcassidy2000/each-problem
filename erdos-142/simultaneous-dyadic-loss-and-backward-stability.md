# A large dyadic loss can coexist with a quiet backward window

Write r=r_3, F_j=log(2^j/r(2^j)), b_j=F_(j+1)−F_j≥0, and Δ(n)=2r(n)−r(2n). This removes a conditional shell-intersection requirement left in the [one-lane parity lift](https://github.com/eliottcassidy2000/each-problem/blob/67df90983d74d09bf45ac67887f679a1b20fad97/erdos-142/one-lane-parity-cover-and-boundary-charge.md).

There are c>0 and 0<α<1 and infinitely many dyadic n=2^j with

    b_j ≥ c j^(α−1),    F_j−F_(j−w_j) ≤ 1,
    w_j = ceil(2 log_2 j).

On each such shell put H=floor(n b_j/(32e)). For every extremizer in [0,n) and all but o(H) odd magnitudes t≤H, one of the signs of t supports Ω(r(n)b_j) disjoint distinct physical triples x−2y+z=±t. In particular the admissible shift scale is at least a fixed multiple of n/(log n)^(1−α). The sign may depend on t and on the extremizer.

## Quiet-window entrance lemma

The classical lower bound and Kelley–Meka upper bound for r give c_0 j^α≤F_j≤C sqrt(j) for sufficiently large j. Pick c sufficiently small that b_j≥c j^(α−1) infinitely often: if the opposite held eventually, summing it would contradict the lower bound by comparing c/α with c_0. Call such increments large.

For arbitrarily large j_0 there is a seed with F_(j_0)−F_(j_0−w_(2j_0))≤1/4. Indeed in [J,2J] sum the backward-window masses of width ceil(2 log_2(4J)); every b_i is charged at most that width and the total is O(sqrt(J)log J)=o(J). Take the first large increment j≥j_0. If j≤2j_0, the old portion of its backward window is contained in the seed window and contributes at most 1/4. If j>2j_0, its whole backward window is beyond j_0 for large j_0. In both cases the new portion has only small increments, since j is the first large one; its mass is O(log(j) j^(α−1))=o(1). Thus j has backward mass at most 1. Arbitrarily large seeds give arbitrarily large such j. This argument does not assume independent dyadic increments or that two arbitrary infinite shell sets intersect.

## Turn the simultaneous shell into a literal packing

Put h=floor(H/2) and a=floor(log_2 h). Because b_j≥c j^(α−1), for large j we have h≥n/j^2 and a≥j−w_j. Partition [0,h) into at most ceil(h/2^a) intervals of lengths at most 2^a. Using the backward bound gives

    r(h) ≤ 2h·r(2^a)/2^a ≤ 2e h·r(n)/n ≤ b_j r(n)/32.

Since 0≤b_j≤log 2, Δ(n)=2r(n)(1−exp(−b_j))≥r(n)b_j. Thus the parity lift's required cutoff r(floor(H/2))≤Δ(n)/4 holds. Its exceptional t count is O(r(n)r(H)/Δ(n))=O(r(H)/b_j)=o(H), by Kelley–Meka at H=n/(log n)^O(1) or larger. All these statements are uniform over extremizers, in the sense that the number of exceptional shifts is uniformly bounded; they are not assertions that the same exceptional set works for every extremizer.

The entrance argument gives infinitely many simultaneous shells, not their natural or logarithmic density. It does not estimate square/cube power residuals in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), determine either signed mean, or prove a fixed-length asymptotic.
