# Transfer 1143 — signed overlap pyramid and variance transform
Source https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15 (S106).

Fix the identity Hamilton order (1,...,n), let τ range over all permutations. Let a(τ) count occurrences i→i+1 and b(τ) count reverse occurrences i+1→i in consecutive positions. Define F_n(u,v)=Στ u^a v^b. Exact formula:
F_n(u,v)=n!+Σ_{k=1}^{n−1}(n−k)! Σ_{c=1}^{min(k,n−k)} binom(n−k,c) [x^k] (Σ_{l≥1} ((u−1)^l+(v−1)^l)x^l)^c.
Proof: expand each marked adjacency factor into 1 plus its indicator times u−1 or v−1; any selected run of consecutive underlying edges must be directed consistently or cannot fit a path. A run of l has the two direction weights shown. For k total selected edges and c runs, a fixed composition of lengths has binom(n−k,c) placements via gaps; merging runs leaves n−k distinguishable blocks, whose permutations are free. This is an exact conflict-aware transform.

At u=2,v=0 only even runs remain, recovering the earlier Walsh variance formula independently. Define K_n=(2^(2n−2) Var(H))/n!, an integer. With factorial formal series F(z)=Σ_{k≥0}k! z^k, the exact ordinary formal generating function is
Σ K_n z^n = F(z(1+z²)/(1−z²))−F(z).
Indeed K_n=F_n(2,0)−n!; at n=k+2r the contribution is k! binom(k,c) 2^c binom(r−1,c−1), summed over r≥c≥1. Summing the positive length compositions gives (1+2z²/(1−z²))^k−1. Consequently every odd prime factor of n! survives in the reduced numerator of Var(H); denominator always a power of two. This explains the automatic small-prime part, with no Von Staudt denominator analogy needed. Exact reduced variance factors n=3..14:
[{"n":3,"p":"3","q":"4","pr":[["3",1]]},{"n":4,"p":"3","q":"1","pr":[["3",1]]},{"n":5,"p":"285","q":"16","pr":[["3",1],["5",1],["19",1]]},{"n":6,"p":"585","q":"4","pr":[["3",2],["5",1],["13",1]]},{"n":7,"p":"206325","q":"128","pr":[["3",2],["5",2],["7",1],["131",1]]},{"n":8,"p":"371385","q":"16","pr":[["3",4],["5",1],["7",1],["131",1]]},{"n":9,"p":"108849825","q":"256","pr":[["3",4],["5",2],["7",2],["1097",1]]},{"n":10,"p":"309681225","q":"32","pr":[["3",4],["5",2],["7",2],["3121",1]]},{"n":11,"p":"549367278075","q":"2048","pr":[["3",4],["5",2],["7",1],["11",1],["3523279",1]]},{"n":12,"p":"4557990712275","q":"512","pr":[["3",5],["5",2],["7",1],["11",1],["13",1],["727",1],["1031",1]]},{"n":13,"p":"2856096227009025","q":"8192","pr":[["3",5],["5",2],["7",2],["11",1],["13",1],["863",1],["77747",1]]},{"n":14,"p":"32591303766096075","q":"2048","pr":[["3",6],["5",2],["7",2],["11",1],["13",2],["67",1],["79",1],["3709",1]]}]
(Trial division up to 10^6; all listed residual factors through this bank are below the square threshold, hence prime.) The same 131 at n7,8 is actual; archive's 47/911 were artifacts of the incorrect sign-free formula. There is not yet a theorem classifying the large residual primes.

At u=1,v=0, the only selected constraints are reversed adjacencies, giving
F_n(1,0)/n! = Σ_{k=0}^{n−1} (−1)^k(1−k/n)/k! = e^(−1)(1+1/n)+O(1/n!).
Thus the compatible-pair fraction tends to 1/e, not a persistent 44%. This exact formula resolves the conflicting overlap normalization.
