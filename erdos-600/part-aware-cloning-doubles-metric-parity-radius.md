# Part-aware cloning doubles the half-interval parity repair radius

The [median interval repair](https://github.com/eliottcassidy2000/math/blob/4bd190fe21c2f143b6b6e28eea378fe294df6b6c/research/erdos600_progression_approximate_parity_cut_median_offset_20261214.md) tolerates mean displacement up to N/16 when the restored vertices are sampled uniformly across all three surviving parts. Keep the parts marked during the cloning step and the sufficient threshold becomes **N/8**, with relative gain 1/3−(8/3)B/N−O(1/N). No assumption of independence between old page defects is needed.

Use the same regular tripartite cap-one host on three parts of size N, with all AB shifts in a fixed nonempty D. Mark h=floor(N/2) sites in an interval in A and its translated counterpart in B, none in C. Let B be the mean circular displacement from alignment. The [exact metric calculation](https://github.com/eliottcassidy2000/each-problem/blob/0dc66009b621e73ad59d2657c90dfb9e95c206a5/erdos-600/approximate-parity-progression-aligned-intervals.md) clears touched packets and leaves edge fraction 1−h/N−B/N. Because each surviving triangle still owns its three edges, the three joins have exactly equal surviving edge counts even if their vertex degrees now vary.

Now choose h surviving vertices independently and uniformly in each of the first two parts and duplicate them. Do not clone C. This restores the original part sizes exactly, and is feasible since h≤N−h. For edges in AB the average multiplier is (N/(N−h))², because the two samples are in separate parts. For AC and BC it is N/(N−h). Thus the exact expected edge ratio is

    (1−h/N−B/N)·[(N/(N−h))²+2N/(N−h)]/3.

Every resulting edge sees one or two pages: a triangle must project to an old triangle, and its third vertex has multiplicity one or two. At h=N/2 the expression is exactly 4/3−(8/3)B/N; odd N contributes only O(1/N). Therefore B<(1/8−ε)N gives a positive proportional gain for fixed ε. The two-tag progression hosts have B≤5 max(S)+1 with a centered choice of translate. This can already give a margin in the usual no-wrap regime with N a sufficiently large fixed multiple of max S; no exact parity codeword is required.

## Optimal allocation among part-uniform choices at this mark size

In fact for any two equal marks of size h≤N/2 in A and B, using no marks in C, this cloning allocation is optimal among independent part-uniform samples with specified clone counts. Let t=h/N. At a fixed number of clones assigned to A and B together, balance their counts: the AB edge term is their product and the remaining two terms depend only on their sum. In a continuous relaxation let a be the fraction cloned in each of those parts and b=2t−2(1−t)a the fraction cloned in C. After clearing, the edge multiplier times three is

    (1+a)² + 2(1+a)(1+b).

Its derivative in a is decreasing when t≤1/2 and at a=t/(1−t) equals 2t/(1−t)≥0. Hence allocating all 2h clones to A and B and balancing is optimal, and the optimal allocation is integral. The core distinction is this: the three joins keep equal **edge** mass, but do not have the same surviving **vertex** budgets. Uniform cloning forgets that mark.

This is an interval-template repair and not a solution of unrestricted Erdős #600. It neither asserts optimum among arbitrary placements within a part nor forces the required shift concentration in extremizers.
