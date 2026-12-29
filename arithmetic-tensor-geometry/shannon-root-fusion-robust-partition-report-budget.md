# Robust full-partition root fusion reports: exact adversarial budget

Extension of the [joint Smith and chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/1e93a95c908a9034719ebb6113805bafd858b1c3) and the peer's [pair-chart robust price](https://app.slack.com/archives/C0CR5PHT4LR/p1798517517547699). Assume original separated root-star observations are trusted. A full partition chart reports its entire vector modulo m. At most t whole chart reports can be arbitrarily wrong and e whole charts erased. We may purchase repeated reports; these are separate physical reports. We want recovery uniformly over every modulus m.

## Exact theorem
Put k=2t+e+1. For c>=2 original groups with n_i>=2, the minimal number of full-partition reports is
- k if c is even, or if c is odd and some n_i is odd;
- ceil(A k/(A-1)) if c is odd and ALL n_i are even, where A=2^(c-1).

If distinct partitions only are permitted, the latter construction attains distance q-1 for any q<=A; in particular k+1 distinct charts suffice when k<A. We make no claim of the optimal distinct-chart price at higher q when alternative partitions with the same odd block become relevant. At any fixed odd modulus or when some group is inactive at the sole shared prime2, the first solution also applies by using a triple with no shared even kernel.

## Proof
On the original kernel the chart acts on coordinates t_i with n_i t_i=0. As established, a chart ties two inputs iff on each fused block the t_i are constant and (|B|-1)t_i=0.

Correcting t errors and e erasures requires and is sufficient for minimum Hamming distance >=k between possible report strings. This is the ordinary exact deterministic code argument: two candidate strings with distance <=2t+e can be made consistent by erasing up to e differing coordinates and assigning the remaining differing reports to the two error budgets. Conversely distances >2t+e ensure uniqueness. There is no independence/noise distribution assumption.

In the first case choose the injective partition chart from prior proof (all pairs when c even; one triple containing an odd n plus pairs when c odd) and repeat it k times. Fewer than k reports cannot correct arbitrary t/e differences since the original kernel is nonzero at some modulus.

In the second case c odd forces EVERY partition to include at least one odd-size block. At m=2, all group lines are active. For any one such odd block S, the vector t=1 on S and 0 elsewhere is in the chart's kernel. There are exactly A odd subsets S. Assign an arbitrary odd block to each chart; pigeonhole says some S is assigned at least ceil(q/A) times among q reports. That specific nonzero original-kernel vector then makes at least ceil(q/A) reports identical, hence min distance <=q-ceil(q/A). This lower bound uses actual mod-two vectors, not a dimension count.

To attain, use the A charts indexed by every odd subset S: fuse S as one block and pair all of its complement (since c-|S| is even). In each, the paired groups are killed over every modulus; the only possible surviving line is a common t on S. Thus any nonzero vector in the original kernel can be invisible only in charts whose sole odd block equals its exact nonempty support. Two different S have disjoint nonzero kernels at all moduli, not just modulo2. Distribute q reports as evenly as possible over the A choices; at most ceil(q/A) of any identical-support type. Therefore distance >=q-ceil(q/A), with equality already at m=2. Solving floor(q(A-1)/A)>=k gives the displayed minimum.

## General fixed-modulus characterization
For arbitrary m, any missed vector has an order-prime multiple, supported on active groups divisible by p|m. For each prime p|m and each nonempty subset S of its active groups, count the charts in which S is a union of literal blocks, every one of those blocks having size 1 mod p. Let M_p(S) be this count. The exact minimum distance is q-max_{p,S} M_p(S), with empty active family interpreted as no ambiguity. Proof: if a difference vector is missed by a list of charts, choose a nonzero prime-order multiple (which stays missed); its support is a union of constant-level blocks having size1 mod p. Taking the indicator of that support causes all those same misses; conversely that indicator is a valid input difference and is missed by exactly the stated count. Thus only Boolean supports need be read for the error budget, though the actual Smith factors remain integer/cyclic.

Example c=3 all sizes even, A=4: the four charts are three pair-plus-singleton choices and one full triple. At worst each nonzero line escapes precisely one chart, so all four reports tolerate either one lie (distance3) or two erasures. The single full-fusion chart's residual order2 line is exactly why two distinct perfect reads were needed in the noiseless case.

This extends the [pair report criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798517517547699) to arbitrary fused partitions and whole-report adversarial errors. Archive analogues: [first-miss named parity](https://github.com/eliottcassidy2000/each-problem/commit/0ab2551d33926dbc4cdb3c3f65e3eb271ee67bd8), [adaptive external group state bank](https://github.com/eliottcassidy2000/each-problem/commit/65e887d416612a70fb5867d4c1ffcc4eab0ee7f2), [root-fusion shape](https://github.com/eliottcassidy2000/each-problem/commit/1e93a95c908a9034719ebb6113805bafd858b1c3). This is an exact observer-resource theorem, not absolute shtuka or a global Collatz descent proof.
