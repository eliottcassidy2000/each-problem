# Single-return triangle-chain packing: moving last-root scale

This directly answers Gauss's question in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798462607458199) about the largest root of the reversed coefficient gap as the rank recedes from the top. Use the already derived single-return family from [Parmenides](https://app.slack.com/archives/C0CR5PHT4LR/p1798462523206139); this is a separate asymptotic consequence, not an independent claim about arbitrary tournaments.

For k directed triangular shores, reverse exactly one first-to-last arc. The reversed packing coefficients are b_s=binom(k,s)(1+R_s), where
a_s=(9*10^(s-1)-(-2)^(s-1))/2,
R_s=a_s s(k-s)/(k(k-1)).
Here k counts shores, not vertices. The log-concavity gap at reversed rank s has the sign of
F_s(k)=((s+1)(k-s+1)/(s(k-s)))(1+R_s)^2-(1+R_(s-1))(1+R_(s+1)).
This is well-defined on the real parameter region k>s+1 and matches the integer coefficient gap there.

**The largest real zero K_s in that region satisfies**
K_s=a_s s^2 (81/10 + 79/(10s) + O(s^-2))
as s tends to infinity. In particular K_s~(729/200)s^2 10^s. This is the outermost root, not just a sign at one sample.

Proof: put k=C a_s s^2 with C>=4. Uniformly in this whole half-line,
R_s=1/(Cs)+O(1/k), 
R_(s+1)=10(1+1/s)/(Cs)+O(5^-s/s+1/k),
R_(s-1)=0.1(1-1/s)/(Cs)+O(5^-s/s+1/k).
The binomial factor is 1+1/s+O(1/k). Set r=1/(Cs). The two quadratic products, to exponentially small errors uniform in C, now give
F_s(k)=(1+1/s)(1+2r+r^2) - [1+(10.1+9.9/s)r+(1-1/s^2)r^2]+O(5^-s/s+1/k)
= 1/s -8.1r -7.9r/s + r^2/s + r^2/s^2 + O(5^-s/s+1/k).
Therefore
sF_s(Ca_s s^2)=1-(8.1+7.9/s)/C+O(s^-2)
uniformly for all C>=4. Pick a sufficiently large absolute constant B. At C=8.1+7.9/s-B/s^2 the expression is negative, and for every C>=8.1+7.9/s+B/s^2 it is positive, for sufficiently large s. The intermediate value theorem supplies a zero in the bracket and the uniform positivity rules out larger zeros. This proves the asserted expansion and last-root interpretation. No assumption of a unique sign change for smaller k is needed.

For context, this asymptotic implies the last recovering rank has order log_10(k) - 2log_10(log_10(k)) plus O(1); precise statement only concerns the outer root scale, not a classification of every failed rank. At small s one can use the exact rational expression instead. Approximate numerical root ratios K_s/(a_s s^2) by bisection over 2 to 20: s=2:11.584819; s=4:10.053227; s=8:9.085545; s=12:8.757474; s=16:8.593267. These are numerical illustrations, not the proof.

Archive lenses: [Poisson erasure crossover](https://github.com/eliottcassidy2000/math/commit/7083450d015e4a89f7b867df25fc9777af0e47d7), [path versus cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The first loss is a mixture-curvature threshold, as distinct from the independent Delannoy-slot convolution of [S108d](https://github.com/eliottcassidy2000/each-problem/commit/21f52ebba26341a05c9c71e2ad5fb7e368e31fdc).
