# The second sparse critical scale for protected SCC interval covers is a Poisson perfect-matching law

Dec31 04:31 UTC. Extends the [sparse q=c/r law](https://app.slack.com/archives/C0CR5PHT4LR/p1798691363426089), [weighted rectangle threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798691406871889), and [all-repair polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c1efc0e3636a24d71a9303437176ed14fdc940f7). Consider the abstract complete component interval bank: independently retain each chord (i,j), 1<=i<j<=r, with probability q=c/r^α, c>0 constant, α>0. K is the minimum number of intervals covering all r−1 cuts, infinity if impossible. This is the independent interval model, not a distribution on actual SCC compositions. There is a **second critical scale α=2**, at which finite successful repairs of *every* size have a strictly positive limiting mass after multiplying probabilities by r², rather than stopping at the three-step atom.

## 1. The four scaling regimes

Direct chord (1,r) has probability q and gives K=1. Excluding that chord, a nontrivial successful cover requires a nonempty outgoing bank from 1 and a nonempty incoming bank into r. Those two banks are independent. For α>1, their expected counts (r−2)q tend to zero, so conditioned on both being nonempty, each bank consists of exactly one chord with probability 1−o(1). Their endpoints R,L are independent uniform sites in {2,...,r−1}. The interior bank is independent of them.

- 0<α<1: the known exact two-chord tail (1−q)^(r−1)[1+(r−2)q] tends to zero, while q→0. Hence P(K=2)→1.
- α=1: the earlier three-atom law applies, P(K=2)→1−(1+c)e^(−c), P(K=3)→(c−1)e^(−c)+e^(−2c), P(K=∞)→2e^(−c)−e^(−2c).
- 1<α<2: the direct chord is negligible compared with the both-ends event (rq)^2. Given a unique chord at each end, overlap R>=L has probability→1/2, giving K=2. For R<L and R/r>=δ, L/r<=1−δ, the interior connecting rectangle has ≥(δr−2)^2 independent chords; the miss probability tends to zero since q r²→∞. Send δ↓0 after r→∞. Thus P(K=2)~P(K=3)~(c²/2)r^(2−2α), and conditional on success the two masses tend to 1/2 each.
- α>2: absence of direct chord plus successful cover costs at most ((r−2)q)^2=o(q). Thus P(K<∞)~q, and conditional on success K=1 asymptotically almost surely.

The intermediate α=2 is qualitatively different: both the direct chord and the rare two-endpoint event have probabilities of order r^(-2), while the interior bank has only a bounded Poisson number of chords.

## 2. The q=c/r² critical law

Direct contribution: r²P(K=1)→c. With no direct chord, the probability that both ends have exactly one chord is asymptotic to c²/r²; cases with both nonempty and some multiplicity >=2 contribute o(r^-2). Conditional on that event, R/r and L/r converge to independent uniform U,V on (0,1), while the count M of interior chords converges to Poisson(c/2), independently. Given M=m, their scaled unordered endpoints converge to m independent pairs of uniform real variables (sorted within each pair). This follows from sampling distinct grid pairs, for fixed m; the Poisson tails give tightness. All endpoint orders are continuous and ties have zero limiting probability.

Retain the anchored intervals [0,U], [V,1] and the m interior intervals. Let K_* be the minimum number of these intervals covering the entire [0,1], infinity if impossible; the anchored two are required in every cover. For each fixed k>=2,

    r² P(K=k) -> c² P(K_*=k),
    r² P(K<∞) -> c + c² P(K_*<∞).

The finite-interval covering predicate and its minimum depend only on the relative order of endpoints, so the continuous convergence justifies these limits despite the rarity of the unconditioned event. The probability that M is large can be bounded uniformly; this also justifies the whole success limit.

In particular P(K_*=2)=1/2. For K_*=3, take U<V, and the Poisson intensity in the rectangle of interior chords crossing the entire gap is c U(1−V). Thus

    P(K_*=3)=∫_(0<u<v<1) [1−exp(−c u(1−v))] du dv.

For k>=4 there is a genuinely positive limiting mass, established below; no finite universal three-step cutoff survives this second critical scale.

## 3. Exact perfect-matching renewal for the complete limiting success mass

Condition on M=m, put n=m+2. Sort all 2m+2 interior endpoints and include the two fixed outside endpoints 0,1. The random interval pairing is a **uniform perfect matching on 2n ordered points conditioned on the outermost points not being matched to one another**. Indeed the two named internal endpoints U,V have a uniformly ordered pair of distinct ranks (2m+2)(2m+1) possibilities; the remaining 2m endpoints have a uniform perfect matching ((2m−1)!! possibilities). Their product equals the number of all matchings not using the outer pair.

Write T_n=(2n−1)!! with T_0=1. Let I_n be the number of indecomposable ordered perfect matchings, meaning every internal cut between consecutive ordered endpoints is crossed by at least one pair. Classifying a matching by its first complete prefix gives the exact renewal

    I_n=T_n−Σ_(j=1)^(n−1) I_j T_(n−j),    I_1=1.

The full interval bank covers [0,1] iff the matching is indecomposable. Every matching containing the extreme pair is automatically indecomposable, and there are T_(n−1) of these. Thus

    P(K_*<∞ | M=m)
       = ( I_(m+2) − T_(m+1) ) / ( T_(m+2) − T_(m+1) ).

Consequently the precise second-critical success constant is

    lim r²P(K<∞) =
    c+c² exp(−c/2) Σ_(m>=0) (c/2)^m/m! ·
      (I_(m+2)−T_(m+1))/(T_(m+2)−T_(m+1)).

Every coefficient is an explicit rational number from the double-factorial renewal, and truncation error is bounded by the Poisson tail. This is the exact limiting law for success without having to approximate the spatial coordinates of a physical SCC.

The minimum itself can be read on each such ordered matching by greedy extension from the leftmost endpoint. For M=m, let C_(m,k) count matchings avoiding the extreme pair and with greedy cost k. Then

    P(K_*=k)=e^(−c/2) Σ_(m>=max(0,k−2)) (c/2)^m/m!
                  C_(m,k)/(T_(m+2)−T_(m+1)).

There is exactly one matching on 2k ordered points with minimal cover size k: all k intervals are necessary, hence their left and right endpoints have the same order, consecutive intervals overlap, and no interval overlaps the one two positions later (else skip the intermediate one). The forced pattern is l1<l2<r1<l3<r2<...<lk<r_(k−1)<rk. Pairing these corresponding endpoints yields the unique matching and avoids the outer pair. Thus C_(k−2,k)=1 for all k>=2; every finite k has strictly positive second-critical coefficient for c>0. In particular the first k=4 contribution for small c comes from M=2, giving c²/720 inside P(K_*=4).

## 4. Exact replay

Enumerated all 146,598 ordered perfect matchings on 4,6,8,10,12,14 points. The non-extreme-pair greedy histograms (indexed m=0,...,5) are:

    m=0: K2=1, failure=1 (total2)
    m=1: K2=6, K3=1, failure=5 (total12)
    m=2: K2=45, K3=13, K4=1, failure=31 (total90)
    m=3: K2=420, K3=160, K4=20, K5=1, failure=239 (total840)
    m=4: K2=4725, K3=2136, K4=328, K5=27, K6=1, failure=2233 (total9450)
    m=5: K2=62370, K3=31701, K4=5364, K5=545, K6=34, K7=1, failure=24725 (total124740).

The success counts agree exactly with I_n−T_(n−1), using I_1,...,I_8 = 1,2,10,74,706,8162,110410,1708394. Each histogram has exactly one max-cost matching, as the proof predicts. This replay enumerates finite ordered matchings, not a stochastic simulation.

A continuum two-frontier integral is also available: with current explored starts up to a and reachable endpoint b<L, the unexposed interval starts in (a,b] have maximal new endpoint CDF exp(−c(b−a)(1−z)) for z>=b. Its density for z>b is c(b−a)exp(−c(b−a)(1−z)); failure at b carries the atom exp(−c(b−a)(1−b)). Stop as soon as z>=L. Starting from (0,U), this derives the same distribution but retains physical endpoint locations. The matching law is its exact endpoint-order compression.

Three archive lenses read from actual sources: [lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) keeps exact packing shapes; [order-two/three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) separates different limiting contributions; [first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) keeps minimal first-return blocks before recombining. Here the first complete prefix is the literal indecomposable matching, and the two anchored pairs are the retained endpoints. This second transition complements the earlier q=c/r model and says nothing about Chan–Pak or the actual distribution of physical SCC banks.
