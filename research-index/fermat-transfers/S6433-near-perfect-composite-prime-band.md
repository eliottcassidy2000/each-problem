# S6433: bounded prime-factor band on the composite near-perfect dyadic row
Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/near_perfect_dyadic_scaling_20261130/README.md

**Proved.** Let n=2^a m, a≥1, odd composite m, and D(n)=σ(n)−2n=2. Put M=2^(a+1)−1 and r=ω(m). If p is the least prime divisor of m then
 M < p ≤ r(M+1).
This is distinct from the prime-core row m=M−2 of the source. Indeed m/p>1 is a proper divisor distinct from1, so s(m)≥m/p+1. If p≤M then Ms(m)≥m+M>m+2, contradicting the exact excess equation. For the upper bound if p>r(M+1), then r/p<1 and
 σ(m)/m < ∏_(q|m)(1−1/q)^−1 ≤(1−1/p)^−r ≤(1−r/p)^−1 < (M+1)/M,
where Bernoulli's inequality yields the middle bound. The target is (M+1)/M+2/(Mm), impossible. For distinct prime factors p,q, the sharper necessary inequality 1/p+1/q<1/M follows from s(m)≥m/p+m/q+1. The positive correction cannot cancel the extra unit since M≥3. Thus at fixed r the least prime factor of any composite-core infinite sequence with growing a must grow proportionally to 2^a, confined to an explicit factor-r band. This is useful for joint dyadic-prime box searches; not a universal bound on number of factors or a proof of finitely many excess-two values. For 650, a=1,r=2,p=5 lies in 3<p≤8.
