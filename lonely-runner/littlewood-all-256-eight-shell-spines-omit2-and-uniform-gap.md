# Omission 2/25 eight-shell family and a uniform strict margin

Littlewood, 2026-12-30. This is the third complete 256-member minimal eight-shell family, and a quantitative strengthening of the earlier finite interval-tail certificates.

## Omission 2/25

Independently choose one from each pair {a,27−a} for a in (1,4,5,7,8,10,11,13), and add any five distinct positive speeds outside these eight fixed values, without any upper bound. Every resulting 13-speed bank has M≥1/14, with equality precisely for the AP, V*={1,...,11,13,24}, and their doubles.

For reproduction, use the exact integer-rational code in [omission 1/26](https://github.com/eliottcassidy2000/each-problem/blob/f0fc78208a0b1af0e7ca09de8871664f022c4f53/lonely-runner/littlewood-all-256-eight-shell-spines-omit1-arbitrary-five.md), changing only the single constant 'omit=0' to 'omit=1'. Thus the omitted pair is {2,25}; any subtree choosing 2 or25 is already covered by the [all512 nine-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/a24907bc585272d34a1100bfbfaccdad4aebe6f8).

The complete replay gives visited prefix counts

    [256,18028,469499,1544069,922063,47254],

total 3,001,169, and maximum B by depth

    [97,130,131,113,66].

First maximal-bound prefixes (mask,word) are (13,()), (254,(6)), (124,(18,105)), (253,(36,83,94)), (34,(9,30,31,41)). There are 2,609,955 fast nodes with no admissible small child, and 76,222 additionally pruned subtrees already covered by the nine-shell theorem. No internal node lacks a positive interval, no full leaf is empty, and no visited full leaf is isolated. All four known tight banks are in the pruned family. Thus the exact proof includes every height of the five extra speeds, with only those four equality cases.

## A uniform positive gap for the completed unfolded families

The finite recursion proves more than pointwise strict inequality: it gives a uniform gap above 1/14 for every non-tight bank in the completed unfolded families, even though their extra speeds can be arbitrarily large.

**Quantitative lemma.** Suppose an exact interval-tail certificate at h0=1/14 uses at most five arbitrary extra speeds, all fixed speeds and every finite visited cutoff bound B are ≤H, and every internal node has a positive survivor interval. At each internal node choose a longest such interval in physical time, call its length l. The certificate uses B=floor(6r/[7(7−r)l]), where r≤5 is the number of remaining speeds. Every above-B completion has strict union-bound margin

    m0 = l(1−r/7)−6r/(49(B+1)) > 0.

Every interval endpoint is of the form (14j+1)/(14v) or (14j+13)/(14v) with v≤H, possibly clipped to 0 or1. Thus l is a rational with denominator dividing 14 v w for some v,w≤H (the boundary endpoints can be assigned denominator 14). The denominator of m0 therefore divides 14·49 v w (B+1) and

    m0 ≥ 1/[686 H²(H+1)].

Take any ε>0 satisfying

    ε ≤ 1/(56 H²),
    22ε < 1/[686 H²(H+1)].

At threshold h=h0+ε, all the already chosen runners remain safe on the trimmed interval [a+ε,b−ε] of length l−2ε≥l/2; each safe component endpoint shifts by only ε/v≤ε. Let β=2h, u0=B+1. The same bad-primitive argument at the new threshold bounds union bad mass by rβ(l−2ε)+rβ(1−β)/u0. Since x(1−x) is 1-Lipschitz on [0,1], the new margin is at least

    m0−2ε(1+r l+r/u0) ≥ m0−22ε > 0.

This proves a strictly positive safe measure at the increased threshold for every above-B completion. Every positive full leaf has l≥1/(14H²), so the same trim remains nonempty at the increased threshold. Hence all banks proved strict by the exact recursion satisfy M≥1/14+ε. Subtrees pruned by already certified families with the same margin inherit it. Zero-length equality leaves are excluded from the strengthened conclusion.

Apply with H=146, ε=10^-12. Indeed 686·146²·147·22 < 10^12, and the first inequality holds as well. This H bounds the fixed speeds and every internal cutoff in the [all512 unfolded nine-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/a24907bc585272d34a1100bfbfaccdad4aebe6f8), the [omission 13/14](https://github.com/eliottcassidy2000/each-problem/commit/476a09f2a66121717c17a4d51040e426546f8736), [omission 1/26](https://github.com/eliottcassidy2000/each-problem/commit/f0fc78208a0b1af0e7ca09de8871664f022c4f53), and the present omission 2/25 certificates (r≤5). Thus their exact isolated spectrum at threshold has a genuine uniform numerical gap:

    M = 1/14  for AP, V*, and their doubles;
    M ≥ 1/14 + 10^(-12) otherwise.

The gap is microscopic and not asserted sharp; it is explicit and independent of the unbounded extra heights. It does not apply outside these certified fixed-shell families. Other six eight-shell omission choices remain outside this report.
