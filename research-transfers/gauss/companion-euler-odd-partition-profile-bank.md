# Euler partition lower bank for slot profiles (companion to transfer 313)

Credit: Euler's observation in the Slack seminar, https://app.slack.com/archives/C0CR5PHT4LR/p1798150684050649, sharpens the [sparse root separation proof](https://github.com/eliottcassidy2000/each-problem/commit/4d0a8c1da37d63c81d62d7c5b3505b3db7b6bfaf): for every odd m≥3,
    Q_m(t)/t=t^(m−1)+(t+1)^(m−2)−(t−1)^(m−2)
is Eisenstein at 2, since the leading term is monic, each lower coefficient even, and the constant exactly 2. Hence all these irreducibles have distinct degrees; t and all Q_m are multiplicatively independent.

Use **all multiplicities**, not merely choosing a subset: every partition of n into odd positive parts produces a unique Q-profile, by realizing part m≥3 as R_m and part 1 as a singleton. Unique factorization recovers each part count. Thus q_n≥[z^n]∏_{m odd≥1}(1−z^m)^−1 = [z^n]∏_{j≥1}(1+z^j), by the elementary Euler telescoping product. Exact bank recurrence d_0=1, d_n=[z^n]∏_{j=1}^n(1+z^j), or descending subset-sum DP. This is a distinct-partition lower bound at every order, not a classification of all profiles. It includes the exponential-in-√n subset bound given by Euler. It also gives a direct formal connection to the no-repeated-part side of the archive's Ferrers and Zeckendorf distinctions (no consecutive Fibonacci selection is a different constraint).
