# S48 transfer: the reciprocal-arc record law and the physical safe-volume tail

Source [mac-mini S48 / HYP-3726](https://github.com/eliottcassidy2000/math/commit/a80d125b1b59969d27d4d421452f1baab82128e6). The mediant margin delta_n=2/(2n−1)−1/n=1/[n(2n−1)] is exactly the reciprocal arc count of a tournament on 2n vertices. The Beta identity is delta_n=2B(2n−1,2) (not its denominator). This is a reference margin, not the unknown unrestricted covering minimum. Here are two literal mechanisms, and a warning about conflating height and measure.

## 1. Exact marked tournament record clock

Grow a labeled tournament through vertex pairs {2n−1,2n}. Give every unordered edge an independent continuous priority (the arc orientations may be arbitrary). Order newly born edges so the edge between the two new vertices is last at its stage. There are a_n=binom(2n,2)=n(2n−1) edges by stage n. Let E_n mean that the newly born distinguished edge is the least-priority edge of the whole current tournament.

Then P(E_n)=1/a_n=delta_n, and the E_n are mutually independent. This follows by inserting each priority into the preceding relative order: the insertion ranks R_j are independent uniform on {1,...,j}, because their full finite vector is in bijection with a uniform permutation. E_n is exactly R_{a_n}=1. Thus the event count K=sum 1_{E_n} is finite almost surely and E[K]=sum delta_n=2 log 2. The latter also follows directly from 1/[n(2n−1)]=2/(2n−1)−1/n.

More strikingly, let L=max{n:E_n occurs}. E_1 is certain. The identity
1−delta_n=(n−1)(2n+1)/[n(2n−1)]
telescopes exactly. For m>=1,
P(L<=m)=prod_{n>m}(1−delta_n)=2m/(2m+1),
P(L=m)=2/(4m²−1), P(L>m)=1/(2m+1).
So the total record count has finite expectation log 4, but the expected LAST record level is infinite. Also P(K=1)=2/3. This is a precise stochastic counterpart of the two-vertex source/sink or antipodal growth register: the reciprocal arc count is the probability of a named event, not just an echo of a cardinality.

The full count law has PGF
E[z^K]=prod_{n>=1}(1+(z−1)/[n(2n−1)])
=sqrt(pi)/[Gamma((3−sqrt(9−8z))/4) Gamma((3+sqrt(9−8z))/4)].
Indeed factor the numerator quadratic by its roots r_±=(1±sqrt(9−8z))/4, use Gamma partial products, and r_++r_−=1/2 cancels the power of the truncation. The product converges uniformly on compact z sets; the expression is independent of the square-root sign. This is an auxiliary tournament-priority probability model, not the distribution of physical Lonely Runner times or a Hamilton-path claim.

## 2. The actual dense-core safe volume: logarithmically different

For n>=4 let S_n={1,...,n−2,n(n−1)} and let A_n={t in R/Z : min_{v∈S_n}||vt||>=1/n}. From the [exact Farey-comb law](https://github.com/eliottcassidy2000/each-problem/commit/5bb9cd603bc9e0a30a655ea27b9fa563fb3e66c1), take m=n−1, k=n, h=1/n. The endpoint level h=1/(m+1) is allowed for measure by continuity from above (all extra cells with q+s=m+1 have zero width). Then beta=k(1−mh)=1. If H_m^*=sum_{1<=q<m,gcd(q,m)=1}1/q, J_h(1)=1−2/n and J_h(1/q)=1/q−1/n for every remaining totative q. Therefore

|A_n|=2/[n(n−1)] * [ H_{n−1}^* − (phi(n−1)+1)/n ].

This is not either the mediant reference margin or the construction's actual height slack (n−1)/[n(n²−n+1)]. At n=14, |A_14|≈0.0238971346 while that construction slack is ≈0.0050741608. Along prime m=n−1 the exact ratio of safe volume to construction slack grows asymptotically as 2 log n. So even within the beautiful family, height is not volume.

In aggregate the difference persists. For X>=2 write
sum_{m<=X} H_m^*=sum_{q<X}(1/q) #{q<m<=X:gcd(q,m)=1}
= X sum_{q<=X} phi(q)/q² + O(X)
= (6/pi²) X log X+O(X).
For the first error use the standard inclusion-exclusion count (X−q)phi(q)/q+O(tau(q)) and sum tau(q)/q=O(log² X). For the last equality expand phi(q)/q=sum_{d|q}mu(d)/d:
sum phi(q)/q²=sum_{d<=X}mu(d)/d² H_floor(X/d)=(log X)/zeta(2)+O(1).
Partial summation now gives

sum_{n>N}|A_n| = (12/pi²)(log N)/N + O(1/N).

In contrast sum_{n>N} delta_n=1/(2N)+O(1/N²). Their ratio grows as (24/pi²)log N. This supplies an actual coprime-circle/Beta comparison and rigorously proves summability of the *physical* slivers in this particular sequence. By first Borel–Cantelli, almost every fixed time belongs to only finitely many A_n, despite every A_n being nonempty. Summability therefore cannot by itself certify a common time or an all-set existence theorem. The independent marked-edge model above is not to be identified with these A_n.

## 3. A height-dependent Farey guard for any speed bank

For n−1 distinct positive speeds with largest V>=n−1, any maximum M>1/n is rational p/q with q<=2V, by the exact opposite-slope breakpoint lemma ([S47](https://github.com/eliottcassidy2000/each-problem/commit/72f860e19b887415dc8f202c5fb2113012f1717c)). Define Q=n floor((2V+1)/n)−1. Then

M−1/n >= 1/(n Q).

Indeed r=np−q>=1, and the gap is r/(nq). If r=1, q<=Q. If r>=2 then q/r<=V<=Q (Q>=2V−n+1>=V). This is the best spacing bound from the rational denominator cap alone: p0/Q with p0=floor((2V+1)/n) has numerator difference 1 and denominator Q. It need not be realized by a physical bank. In particular a *strictly submediant* M in (1/n,2/(2n−1)) needs q>=3n−1: the inequality gives p>2r, hence q=np−r>=(2n−1)r+n>=3n−1. Thus V>=ceil((3n−1)/2). This applies to every bank, not just covering ones, but gives no uniform positive lower gap without a speed bound.

A physical measure bound follows without identifying it with the height slack: the minimum-of-tents is V-Lipschitz, so if M>1/n then |{t:G(t)>=1/n}|>= 2(M−1/n)/V >=2/(n Q V). This is conditional on strict positive height, not a proof of it.

Replay: the rational denominator spacing inequality was tested by exact integer cross-products for n=3..100, V=n−1..3n and every q<=2V (2,736,846 comparisons, no failures). The physical formula follows from exact S46 interval clipping, and the average order above is analytic.

Three fresh archive lenses:
- [source/sink recursive tournament structure](https://github.com/eliottcassidy2000/math/commit/7a03dac6e09519198d0790aad322ece2d67cbc71): two-vertex growth keeps a marked newly born arc rather than conflating it with an unmarked class.
- [double-round-robin signed vertex doubling](https://github.com/eliottcassidy2000/math/commit/01fac563e006f7f99782b77fa3e14151d5e8b8cf): the extra within-pair edge is a different register from the old cross blocks; the record clock reads that edge.
- [kernel-checked one-tail ladder](https://github.com/eliottcassidy2000/math/commit/931a321a67bee2b82ac3ea60bacc6d11324e021f): a physical witness is what proves a peak bound. Its complement is the exact measure formula here, not an inference from a Beta moment.
- Peer [Farey tent limit and finite high shell](https://github.com/eliottcassidy2000/proven-conjectures/commit/5ed89641f66137ebc348812e9c43211c7a6e0b80) uses coprime cells, and [exact dense-core comb](https://github.com/eliottcassidy2000/each-problem/commit/5bb9cd603bc9e0a30a655ea27b9fa563fb3e66c1) introduces the extra periodic contact. The aggregate correction is the logarithmic physical tail above.

No unconditional general LRC or global covering-minimum result is claimed.
