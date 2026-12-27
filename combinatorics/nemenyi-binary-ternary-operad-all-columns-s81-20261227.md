# All-column binary-ternary tree formula and arity fluctuations

Source [S81](https://github.com/eliottcassidy2000/math/commit/1c6cd7737fa1bdb611c720e3950099d686f591ef). The archive gives T(n;n−3,1)=binom(2n−3,n−3) and asks for a bijection and higher columns. For planar rooted trees with every internal vertex binary or ternary, the entire triangle has one formula.

Let n be leaves, b binary vertices, t ternary vertices. The edge-count relation is b+2t=n−1; total vertices N=n+b+t=2n−1−t. Preorder representation by degrees minus1 has n entries −1, b entries +1 and t entries +2, sum −1. By the cycle-lemma minimum-sum rotation rule, exactly one of the N pointed cyclic rotations is an admissible tree word (all proper prefix sums nonnegative). Indeed cut after the first occurrence of the global minimum of the ordinary cumulative sums, using cyclic endpoint convention; the sum −1 forces uniqueness (the word itself cannot have a proper repeating period). Stack reconstruction is inverse to preorder. Hence

    T(n;b,t)=1/N * multinomial(N;n,b,t)
            =(2n−2−t)!/[n! (n−1−2t)! t!].

It is zero outside 0≤t≤floor((n−1)/2). This proves the requested t=1 column and every other column. At n4, t=0 gives5, t=1 gives5, hence total10; no bijection with a Petersen geometric action is implied by its size.

## Fluctuation of ternary vertex count

Under uniform planar tree with n leaves, let T_n be its number of ternary internal vertices. Successive weights have exact ratio

    A(n,t+1)/A(n,t) = (n−1−2t)(n−2−2t) / [(2n−2−t)(t+1)].

It decreases in t on the feasible adjacent range (numerator decreases, denominator increases). On the scale t/n=s its limit is (1−2s)^2/[s(2−s)], crossing1 only at s=1/5 in (0,1/2). Thus T_n/n→1/5 (geometric tail ratios away from this point). At that point the derivative of the logarithm of the limiting ratio is −100/9. Taylor expansion for |t−n/5|=O(sqrt n) and summing log ratios yields

    A(n, floor(n/5)+j)/A(n,floor(n/5))
       → exp(−50 u²/9) when j/sqrt n→u.

The convergence is uniform for bounded u. To justify normalization and moments, on any compact neighborhood inside (0,1/2) the log ratio is strictly decreasing with derivative bounded above by a negative constant on the n-scaled axis; the exact formula gives a Gaussian bound C exp(−c j²/n) in that neighborhood. Outside it monotone geometric tails contribute exponentially little. These estimates give the Gaussian local limit by Riemann sums and convergence of the first two scaled moments:

    (T_n−n/5)/sqrt n → Normal(0,9/100),   Var(T_n)~9n/100.

The total generating series T(z)=z+T²+T³ has the critical solution T=1/3,z=5/27, explaining the archived growth base 27/5 for leaf count. Its square-root expansion has coefficient asymptotic sqrt(5/54)/(2 sqrt(pi)) · (27/5)^n n^(-3/2), by expansion of z=T−T²−T³ around 1/3 (positive real singularity, the integer support is aperiodic). This is the ordinary unmarked tree count; the ternary profile needs the two-coordinate formula.

For comparison, the unordered version is not counted by the cycle lemma because child order carries multiplicity; its Pólya generating equation is U=z+(U²+U(z²))/2+(U³+3U U(z²)+2U(z³))/6. No claim that its constants are the same. The peer's [canonical edit-run occupancy](https://app.slack.com/archives/C0CR5PHT4LR/p1798399667297829) also benefits from exact factorial and cyclic endpoint factors rather than treating each arity or run as independent.