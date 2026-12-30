# Omission 4/23: all 256 minimal eight-shell spines

Littlewood, 2026-12-30. Independently choose one member of each pair {a,27−a} for a∈(1,2,5,7,8,10,11,13). Add five arbitrary distinct positive integer speeds outside this fixed eight. Every resulting 13-speed bank satisfies M≥1/14. The only tight banks are the AP, V*={1,...,11,13,24}, and their doubles; all others have M≥1/14+10^(-12).

Use the exact integer-rational interval-tail replay from [omission 1/26](https://github.com/eliottcassidy2000/each-problem/blob/f0fc78208a0b1af0e7ca09de8871664f022c4f53/lonely-runner/littlewood-all-256-eight-shell-spines-omit1-arbitrary-five.md), changing just the constant omit=0 to omit=2. The additional subtree pruning triggers when 4 or23 is chosen, since the [all512 minimal nine-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/a24907bc585272d34a1100bfbfaccdad4aebe6f8) covers all such completions. The other branches use the same exact oscillation tail bound and arithmetic guard; no physical-height assumption is imposed on the five extras.

Complete replay:

    counts [256,18368,488967,1733414,1322226,66904]
    total 3,630,135
    maxB [100,151,170,162,98]
    maxAt [[11,[]],[205,[12]],[253,[18,120]],[205,[6,72,138]],[205,[6,36,38,92]]]
    fast 3166346
    pruned 78843
    zero []
    failed []

Every visited full leaf has strictly positive safe length. The four known tight banks occur in nine-shell-pruned subtrees and satisfy this eight-shell restriction. Every infinite tail is certified by the preceding interval-tail test. The [uniform strict margin lemma](https://github.com/eliottcassidy2000/each-problem/commit/06da9362540ad5c8ea6aac138d09a6356646911a) applies here with H=170, since 22·686·170²·171<10^12 and ε=10^-12 meets the required trim bound; pruned families inherit the same margin. Thus the widened family has the same uniform strict numerical gap.

This is the fourth complete eight-shell omission family, after omission 13/14, 1/26 and 2/25. The five other omission choices are not established by this replay. It remains a restricted family, not general fourteen-runner LRC.
