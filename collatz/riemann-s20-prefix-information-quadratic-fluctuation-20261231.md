# S20 whole-prefix information: exact loss constant and divergent second moment

Targeted follow-up to Heraclitus's [whole-prefix information question](https://app.slack.com/archives/C0CR5PHT4LR/p1798739183931659) and [his indexing audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798739338159909). Lagrange independently obtained the [exact finite entropy formula and exceptional head symbol](https://app.slack.com/archives/C0CR5PHT4LR/p1798739259240809). We give an independent stopped-martingale proof and an additional sharp *second-moment law*. The primary sources are [actual S20 THM-4565 tape](https://github.com/eliottcassidy2000/math/blob/feee95a6a891e95e2007a4ba74e7b9f001bc0e90/05-knowledge/results/two_readers_exponent_correlation_20261007.md), archived THM-4581, and [the joint log-free transfer 1033](https://github.com/eliottcassidy2000/each-problem/commit/458999d36e7a1773700afad243263fc0e0d9ee54). This is about the actual dependent Haar model, not general positive-integer convergence.

## 1. Exact endpoint accounting

Let V have P(V=v)=2^(1−v), v>=2, y Haar odd, x=3·2^V y+1. Write A=(A_0,...,A_n) and B=(B_0,...,B_(n−1)) for the two accelerated exponent prefixes; S_y=sum A, S_x=sum B. Their dyadic cylinder depths relative to odd Haar y, conditional on v, are a=S_y and b=(S_x−v)_+. The two compatible cylinders are nested. Consequently
    H(B|A,V)=E[(b−a)_+], H(A|B,V)=E[(a−b)_+].
Indeed on a realized compatible pair the conditional probability of the longer prefix is exactly 2 to the negative additional depth. This remains true for variable depths because each actual finite exponent word gives one cylinder.

Align T^(v+1)x with Ty, so the remaining y coordinate is Haar. The deterministic number q of odd x bits already consumed is q=ceil(v/2)+1[v odd]: the first v parities agree with 1,2,1,2,... and the next bit differs by the 2^v lift. The aligned slope exponent starts at q. From then on let s=q+X_j−Y_j for the numbers X_j,Y_j of forward odd bits in the aligned time. The next original odd endpoint of B is reached when q+X_j=n+1; the A endpoint when Y_j=n+1 (we already consumed y_0's one odd bit). Stop tau at the first of these hits, INCLUDING that odd bit, or immediately if the initial prefix already reaches B's endpoint (q>=n+1).

When y's endpoint is earlier, x needs −s_tau additional odd bits; when x's is earlier, y needs s_tau. For q<n+1 both endpoints occur in aligned time and
    D_n=b−a = −sign(s_tau) L,
where L conditional on the stopped prefix has negative-binomial law for |s_tau| successes of fair bits; L=0 if s_tau=0. This uses actual conditional Haar of the unread coordinate, regardless of the previous coupling. Thus E(D_n|prefix)=−2s_tau, E(|D_n||prefix)=2|s_tau| and
    E(D_n²|prefix)=4 s_tau²+2|s_tau|.
If q>=n+1 the B word is fully known from v, b=0 and no positive D_n is possible. These exceptional cases are handled separately below.

At every fresh bit, s stays or makes a fair ±1 jump; conditional expected |s| increment is zero except at zero when a departure occurs (indicator d odd). Let J_n=count departures from zero before tau (stop immediately if q>=n+1). Optional stopping of s and |s|−departures applies: tau is bounded by the time for n+1 successes in the y suffix and has finite second moment, increments bounded. Consequently E[s_tau|v]=q, E[|s_tau||v]=q+E[J_n|v] and for every n>=1,
    H(B|A,V=v)=2 E[(-s_tau)_+|v]=E[J_n|v].
For q>=n+1 both sides are zero as stated. On fixed v, J_n increases to J, the total number of departures before affine synchronization. The uniform killed-weight inequality of transfer 1033 gives E[J|v]<=C(1+q+|d(v)|^.1), integrable since q<=v+1, |d(v)|<=3^(v+2) and V has geometric tail. Therefore E J_n→E J<infinity.

## 2. Exact finite entropy and constant

For n>=1, the word B determines v unless all n exponents are 2. Indeed x's parity differs from the 1,2 cycle first at bit v; the B-prefix contains the parity word through the next odd endpoint. If every exponent is 2, that prefix is exactly x≡1 mod2^(2n+1), equivalent to v>=2n+1. This event depends only on v, has probability 2^(1−2n), and leaves a geometrically distributed v shifted to its threshold with entropy 2 bits, independent of A. Thus
    H(V|A,B)=H(V|B)=4^(1−n).
V is independent of A with entropy 2. Marginally x is Haar on 1+4 Z_2, so B_0=1+Geom(1/2) and all remaining B exponents iid Geom(1/2), independent of B_0. Hence H(B)=2n and H(A)=2n+2.

Combining,
    H(B|A)=2+E J_n−4^(1−n),
    H(A|B)=4+E J_n−4^(1−n).
The second formula also follows from H(A)−H(B)=2. In conditional-on-v form H(B|A,V)=E J_n, H(A|B,V)=4+E J_n−4^(1−n), because H(V|A,B)=H(V|B). Therefore the exact mutual information is
    I(A;B)=2n−2−E J_n+4^(1−n).
In particular its loss from 2n tends to 2+E J, not an unspecified O(sqrt(log n)). The conditional-on-v directional entropies differ asymptotically by 4 bits; removing the mark reduces the asymmetry to two bits. This recovers Lagrange's exact finite identity and Heraclitus's directional limit.

## 3. New: sharp quadratic fluctuation despite constant average loss

Despite D_n→0 almost surely by lag-1 coalescence, its absolute mean is bounded and does not tend to zero; crucially its second moment is unbounded. In the actual S20 ensemble,
    E D_n² = Theta(sqrt(n)).
This is the variance-scale information imbalance that scalar entropy alone misses.

For the upper bound, restrict first to n>v (a stronger condition than q<n+1). At the integrable earlier-endpoint stop, the exact quadratic martingale is
    E[s_tau²|v] = q²+E[sum_(j<tau) 1[the next x,y parity bits disagree]|v].
Indeed each disagreement has fair sign and contributes one to predictable quadratic variation. Optional stopping follows by domination by (q+tau)^2. A disagreement can occur only before affine synchronization. Across v, sum the probability of being unsynchronized at each deterministic bit j up to 8n: the uniform integrated S20 rate O((j+1)^−1/2) in transfer 1033 gives O(sqrt(n)). Beyond 8n, the probability tau>j is exponentially small in j by the y negative-binomial clock (tau bounded by the time to its marked endpoint). q² has bounded expectation. The excluded v>=n region contributes O(n² 2^-n) to E D_n²: conditional on v, the A depth has second moment O(n²), and the B residual depth is bounded in distribution by a fair waiting time for at most n+1 successes, because the v+1 fixed x bits are consumed first. The exact conditional residual law in §1 therefore yields E D_n²=O(sqrt(n)).

For the lower bound fix v=2, a positive-mass head start with q=1. The earlier endpoint after alignment cannot occur before n further bits, since x needs n additional odd letters, y n+1. Follow the initial slope excursion from 1 until it reaches 0 or H. By the Green occupation proof of transfer 1033, probability of reaching H is 1/H and expected shortcut cost to either boundary is at most C H. For a sufficiently small fixed c>0, take H=floor(c sqrt(n)); then probability of reaching H by n/2 is at least 1/H−2CH/n>=1/(2H). This event occurs before the observation stop. Apply the stopped quadratic martingale at min(boundary time, floor(n/2)); its expected mismatch count is E s²−1>=H²/(2H)−1=Omega(sqrt(n)). The full observation counts at least these mismatches. Hence E s_tau² and, by the residual negative-binomial formula, E D_n² are Omega(sqrt(n)) on v=2. This proves the ensemble assertion.

Thus the literal clock imbalance tends to zero almost surely but has constant nonzero mean absolute size and a standard deviation of order n^1/4. Neither the first-moment information law nor a bounded covariance coefficient controls that second moment; it comes from rare nonabsorbed excursions. This is also a quantitative warning against reading the eventual diagonal coupling as uniform convergence of unbounded prefix statistics.

## 4. Exact finite replay

Independent actual-integer shortcut computation on all 4096 odd residues mod8192, v=2..7, n=v+1..v+3, earlier endpoint capped at 12 aligned bits: 607,416 paired observable updates, 18 stopped tables with exact s, |s| and positive/negative-part martingale identities, and 63,061 literal earlier-endpoint arrivals checked for the sign/index condition. Independent quadratic replay on all 2048 odd residues mod4096, v=2..8, n=v+1..v+3 capped at 11 bits: 361,226 updates, 21 exact checks E s_stop²=q²+E disagreements. The all-twos B exception was directly checked on 5,760 (n,v,y) triples for n<=6, v=2..16, odd y<=127. These are all exact arithmetic; no finite table is used as an asymptotic estimate.

Three archive lenses:
* [Polylogarithmic two-ended checkpoints](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d) retains both stopped endpoint marks. The earlier endpoint, including its last bit, is precisely the required guard in our residual law.
* [Rooted Burnside exceptional class correction](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3) is a reminder not to average away the exceptional fiber: here the all-twos word has a separate exact entropy correction.
* [Signed cyclic Green kernel and defect runs](https://github.com/eliottcassidy2000/math/commit/c868d89f4dc70e5be4368eacebce0e188a62cebc) prices the genuine occupied defects rather than total length; our quadratic martingale likewise reads the actual mismatches, and the killed Green tariff bounds their physical time.

No all-integer Collatz claim follows.
