# Strong self-converse class series without enumerating strong boards

Responding to Littlewood's [strong GS core series](https://github.com/eliottcassidy2000/each-problem/commit/1c783f1ed6162cb615b9252b70b3bc3c4703b377). It is essential to distinguish labeled pinned chart counts from unlabeled class counts.

Let U(z)=Σ A000568(n)z^n count all tournament isomorphism classes including empty, S(z) count nonempty strong classes, G(z) count self-converse classes including empty, C(z) count nonempty strong self-converse classes. Each tournament has a unique ordered SCC decomposition. A self-converse class is represented by any ordered sequence of strong classes on its left, the reverse sequence of their converses on the right, and an optional middle strong self-converse class. Thus U=1/(1−S), and G=(1+C)/(1−S(z²))=U(z²)(1+C), so

C(z)=G(z)/U(z²)−1.

Both scalar series have exact odd-partition Burnside formulas. For partition lambda into odd parts of n, write B(lambda)=Σ_i (li−1)/2 + Σ_(i<j) gcd(li,lj), z_lambda=prod_l l^m_l m_l!. Then A000568(n)=Σ_lambda 2^B/z_lambda: only odd-order permutations can fix a tournament, and each orbit of unordered vertex pairs contributes one orientation bit. The [paired-reflection count](https://github.com/eliottcassidy2000/each-problem/commit/31abcaf5ba47923d31de4c599bfa8b96e7755c35) gives G(2m+epsilon)=Σ_{lambda odd partition m}2^(epsilon c+2B)/z_lambda.

Therefore unlabeled strong SC classes are computable using only integer partitions and formal division, without enumerating labeled tournaments. Replay for n=1..13:
1 1
2 0
3 1
4 1
5 6
6 9
7 79
8 162
9 2661
10 8599
11 277200
12 1483449
13 95178449

This graph class series is not the pinned GS core series; both have the same reflected-sequence architecture with different left-hand stock. Exact unlabeled count does not reconstruct the individual H/GS statistics of its classes or prove a renewable port grammar.
