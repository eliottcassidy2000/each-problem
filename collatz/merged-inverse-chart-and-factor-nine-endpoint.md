# One marked inverse chart across odd totals, and a factor-nine endpoint bound

2026-12-25. Refines [the two-sheet finite inverse closure](https://github.com/eliottcassidy2000/each-problem/commit/fb788d5c63b09321d9f739d6639524c3ec13289b), using its certified bounds of seven tagged starts and five starts on sheet one for each finite mechanical word and fixed terminal tagged integer. No new closure census is required.

**Results.** Below the factor-nine wall the bound is seven actual confined predecessors in total, rather than eight, on the same horizon a<=c_C X. At the exact wall C=9 there are absolute c,gamma>0 for which the uniform bound is 42 for a<=c X^gamma. At the endpoint gamma may be taken as 1/(B+1) for any valid lower bound ||j log_3 2|| >= c0 j^(-B). This follows from [Matveev's linear-form bound](https://doi.org/10.1070/IM2000v064n06ABEH000314) for 2 and 3. The bound 42 is not claimed sharp.

## The different odd totals are in a single chart

Write beta=log_3 2, fix y_a=y, and let k be the total odd count. The ideal logarithmic height at time j is
```
u_j=log_3(y/X)+(a-j)beta + k_j-k,
```
equal to log_3(y_j/X) plus the unspent positive suffix log correction. Its fractional part theta_j is independent of the path and of k. Put eta_j=floor(u_j). Then eta_(j+1)-eta_j=b_j-a_j, where b_j is physical parity and a_j is 0 or 1 according as subtracting beta from theta_j does not or does wrap. Thus a_j is one mechanical word for all k, not a word per odd total. Also eta_a=floor(log_3(y/X)) is fixed, since the suffix correction is empty there. Consequently the terminal tagged register (3^(1-eta_a)y,eta_a) is common. Below nine, choose the source horizon as before so 0<=u_j<2. Run the two-sheet certificate just once, with both initial sheets allowed. Every actual start appears in its seven tagged outputs. A possible ambiguity of k only chooses which initial sheet is used; it does not require a second inverse bank.

## Only one extra-sheet site at the endpoint

At C=9, 0<=u_j<=2+epsilon with epsilon=a/(3X ln 3). A third sheet eta_j=2 can appear only at phases theta_j in [0,epsilon]. If two indices have such phases, ||(j-i)beta||<=epsilon. For 1<=j-i<=a the lower bound c0 a^(-B) rules this out provided a^(B+1)<3 c0 ln(3) X. Choose c strictly inside that inequality, and small enough for epsilon<min(beta,1-beta). All other sites then use the same two-sheet chart, independent of histories.

If a third sheet is used at an interior index j, then its adjacent mechanical letters are 0,1: theta_j is near zero, so theta_(j-1)=theta_j+beta<1, and the next step wraps. Since actual parities are 0 or 1, entering eta=2 forces eta_(j-1)=1 and b_(j-1)=1, while leaving forces eta_(j+1)=1 and b_j=0. Inverting the corresponding two physical steps across the exception is a single candidate, y_(j-1)=(4 y_(j+1)-1)/3, subject to integrality. The right ordinary block has at most five candidate starts on sheet one at j+1. Each resulting y_(j-1) on sheet one yields at most seven initial candidates from the left ordinary block. Thus at most 35 histories use that third sheet; histories not using it contribute at most seven. At j=0 only the even exit remains, giving at most five additional starts from the right block. At j=a only the odd entrance remains, giving at most seven starts from the left. These covers include zero-length blocks, and the set of exceptions is common to every path from the same fixed target.

Archive lenses: [Pascal boundary price mixtures](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) distinguish one common carrier from a sum over counters; [literal far-runner interval sections](https://github.com/eliottcassidy2000/math/commit/24f98b5b055a0b2d08634283cd8fa72447517fce) retain the narrow exceptional phase window; [figurate reciprocal shells](https://github.com/eliottcassidy2000/math/commit/7ef65b738747327c4af142f6b098429cafddc5f6) suggest pricing the true reciprocal suffix, whose whole error here fits in that single window. These are confined inverse multiplicity bounds, not a single-orbit duration or stopping-time theorem.
