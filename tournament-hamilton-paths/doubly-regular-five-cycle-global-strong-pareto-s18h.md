# S18h transfer: global five-cycle extremum for doubly regular tournaments; corrected strong-wrapper Pareto ladder

The [historical S18h](https://github.com/eliottcassidy2000/math/commit/61a2d8f2c59990a7d90871794b4e452c9486c3cf) correctly found that the doubly regular Paley seven minimizes disjoint triangle pairs within regular boards while maximizing 5-cycles. Its assertion that every five-card is regular is false; the all-length or Hamilton extremal conclusion does not follow. This transfer proves a global five-cycle statement, then continues [Euler's strong wrapper](https://app.slack.com/archives/C0CR5PHT4LR/p1798472617965449) on the [fixed-score Pareto ladder](https://github.com/eliottcassidy2000/each-problem/commit/a66f35b7f9c1e592badaf53b69def7c0ee977ff7).

## 1. All-order global c5 maximum when a doubly regular tournament exists

Write n≡3 mod4, n≥7; S skew adjacency, s=S1, λ_e number of directed triangles using unordered edge e, μ=(n+1)/4. A regular tournament with every λ_e=μ is precisely doubly regular: for each arc i→j the number of common outneighbors is (n−1)/2−λ_e=(n−3)/4. Conversely common-out regularity gives these λ. Let M=binom(n,2), C_n=n(n²−1)(n²−9)/160. The earlier [exact trace correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) is
c5+2o2=C_n+(||Ss||²−(n²−6)||s||²)/32.
Here 2o2=Σ_e λ_e(λ_e−1). Also c3=n(n²−1)/24−||s||²/8, so Σ_e(λ_e−μ)=−3||s||²/8. Set δ_e=λ_e−μ and c5*=C_n−M μ(μ−1), the doubly regular value. Expanding the edge squares gives the exact *global* deficit

c5*−c5(T) = Σ_e δ_e² + [(n²−6n)||s||²−||Ss||²]/32.

A real skew matrix's nonzero singular values occur in equal pairs, so ||Ss||²≤n(n−1)||s||²/2. Consequently
c5*−c5(T) ≥ Σ_e δ_e² + n(n−11)||s||²/64.

For n≥11 the right side is nonnegative, vanishing only when δ=0 (then the sum relation also forces s=0). Thus whenever a doubly regular tournament exists at n≥11, its directed 5-cycle count is the global maximum, with equality **only** on doubly regular tournaments, not just within regular score classes. The formula is an upper bound even if no DRT exists. At n=7, exhaust the 2^21 orientations using the trace formula, obtaining global max c5=42 on 240 regular boards; the irregular max is 35. This establishes the extension for all relevant n≥7 with the small order exact replay. For regular boards the precise gap simplifies to Σδ_e² at every order.

The historical five-card explanation is not valid: in a DRT of order 4t+3, remove endpoints of any arc. The common out- and in-neighbors each number t; the 2t+1 mixed vertices lose one outgoing edge. The remaining scores are (2t−1)^t,(2t)^(2t+1),(2t+1)^t. For t=1 this is (1,2,2,2,3), not the regular 5-tournament. Their cycle counts may still be uniform; it is the triangle incidence identity that proves the global five-cycle maximum. Nothing here proves Hamilton or all-length cycle maximality.

Order-seven replay: for mask in [0,2^21), set lexicographic pair bits, evaluate scores, triangle common-neighbor masks and ||Ss||², then evaluate c5=84+(||Ss||²−43||s||²)/32−2o2. Integer arithmetic, no cycle sampling.

## 2. The extra L-runs in the strongly connected wrapper
Let A be the ordered join of k regular seven-blocks, with j Paley blocks and k−j interval blocks. Write P=H(A), Q=Σ_(M⊆V(A))H(A[M])H(A−M)=C₂(A)+2H(A), where C₂ counts ordered covers by two nonempty directed paths. Ordered joins multiply both P and Q, since each of the two possibly empty named paths concatenates its block components. Define p=P'/P and q=Q'/Q where prime denotes the sum over one-site deletions. The same product rule makes p and q additive. Independent subset replay and Euler's values give:

interval: H=175,Q=1988,p=41/25,q=728/497;
Paley: H=189,Q=2016,p=5/3,q=3/2.

Wrap A in the cycle A→x→L→A with singleton x and transitive L of r≥1 sites. Every resulting tournament is strong, with the same full score sequence for fixed k,r independent of j. For r>1 the L block can also be visited twice; it has ordered two-path covers c=2^r−2. The allowed macro words are the three one-visit rotations, A x L A, L A x L, and L A x L A. These exhaust because x occurs once and the block transitions follow the cycle. Therefore

H_r=(3+c)P+(1+c)(Q−2P) = (3−2^r)P+(2^r−1)Q.

At r=1 this agrees with Euler. For r=2 the two extra words contribute; for k=1 the corrected interval and Paley H are 5789 and 5859 (rather than a constant 2163,2205). Deleting x gives P; deleting an L site gives H_(r−1) if r≥2, or P if r=1. Deleting a founder vertex preserves the same linear formula with the corresponding P,Q card. In particular
R_r=[a P p+b Q q+P+r H_(r−1)]/H_r,
where a=3−2^r, b=2^r−1 and H_0 is defined as P for the deletion calculation only. For k=1,r=2 the two numerators are 12950 and 13356, and R strictly increases.

## 3. Every one of the k+1 tradeoff points survives in this strong family
P=175^(k−j)189^j and Q=1988^(k−j)2016^j. Both increase with j; C₂=Q−2P is also nondecreasing since ΔQ/ΔP=(Q/P)(7/497)/(2/25)≥2: for k=1 equality at j=0; for k≥2 Q/P≥(32/3)^k>1988/175. Thus H_r strictly increases.

For the ratio, put x=P/Q, d=p−q>0. We have x≤(3/32)^k, d<k/5, q'=35/994 with respect to continuous j, p'=2/75, d'<0, x'=Lx for L=log((27/25)/(504/497))<0.07. At r=1,
R_1=q+(d+2)x/(1+x),
which strictly increases since q'+d'=p'>0 and x'>0. For r≥2,
R_r=q+r/2+[(a d+1+3r/2)x−r/2]/(b+a x).

Here a≤0, |a|<b. The partial derivative of the correction in d is nonpositive, so d'<0 contributes nonnegatively. The partial derivative in x is bounded below by −d/(1−x)²: its numerator is b(a d+1+3r/2)+a r/2≥−b²d, while denominator ≥b²(1−x)². The possible negative contribution to dR/dj is at most
d L x/(1−x)² < (k/5)·0.07·(3/32)^k/(1−3/32)² < 0.002,
using k(3/32)^k≤3/32. This is smaller than q' >0.035. Thus R_r strictly increases for every k,r, with no finite cutoff.

Consequently the strong wrappers have exactly k+1 pairwise non-dominating points in their constructed same-score family (maximize H, minimize R) at every order 7k+r+1, including arbitrary r≥1. They are not asserted to exhaust the Pareto frontier of their whole score class. This corrects the missing L visits while extending the whole ladder instead of just the two founders.

## Archive connections
- [S116 Eisenstein splitting example](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e): prime geometry should not be substituted for a graph obstruction. The BIBD five-cycle extremum is certified by a squared incidence residual, not a coincidence of prime seven.
- [S306 one-step peel](https://github.com/eliottcassidy2000/math/commit/4e498660392669b25ecbd5f3c6b5f917df0e4efd): keeping the safe and unsafe residual regimes distinct motivates treating r=1 separately from the two-visit L regime.
- [S403 paired real and p-adic determinant gates](https://github.com/eliottcassidy2000/math/commit/33b8a93554cea76af78d9c01c23ba23fc48d6360): combining a separate size bound with an algebraic correction closes a gap; here the skew singular-pair bound and incidence-square identity work together.

Next: construct a growing *regular* rather than merely strong fixed-score Pareto family, or prove a seventh-cycle extremum on the DRT class. The trace identity and wrapper monotonicity do not solve Hamilton extremality or Chan–Pak.
