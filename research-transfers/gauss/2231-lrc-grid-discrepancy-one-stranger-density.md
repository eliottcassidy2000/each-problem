# Transfer 2231 — exact grid discrepancy and uniform one-stranger singular-series floor

Source https://github.com/eliottcassidy2000/math/commit/30e345e2e0ffd69fbe6a1e02b4ef4265e5e9cbaa (KPS June14 S6, THM-501). The archived L(S) limit needs no moving-resonance argument: the strict witness set G(S)={t mod1: all ||v_i t||>1/14} is a finite union of open intervals. Every interval has endpoint discrepancy at most 2/q on the uniform q-grid. There are at most 2 sum v_i physical boundary points (each individual forbidden set has 2v_i endpoints), so
|D(q,S)-q L(S)| ≤ 4 sum v_i
with L(S)=Lebesgue(G(S)). This includes exact equality boundaries by using open intervals. Since the minimum-distance function is continuous, strict witness existence is equivalent to L>0. Vanishing is equivalent to M≤1/14, called tight only if the lower bound M≥1/14 has also been established in that class. Transfer 2227 already proved uniform absolute convergence of the exact relation expansion.

**Primitive numerator grid.** Let D*(q) count good a/q with gcd(a,q)=1. Mobius inversion by reduced denominators gives D(q)=sum_{d|q}D*(d). Thus D*(q)=φ(q)L+O(2^ω(q) sum v_i), with explicit constant4. In particular any sufficiently large prime has a good unit whenever L>0. No claim of uniform shell cutoff independent of speeds.

**Uniform positive floor for a genuine dilated core with one stranger.** Suppose S=d{1,...,12}∪{r}, d>=2, gcd(d,r)=1. For the undilated core A={1,...,12}, each t=j/13, 1<=j<=12, has all distances >=1/13. The Lipschitz constants <=12 imply all remain >1/14 on each open radius epsilon=1/(182*12)=1/2184 neighborhood, which are disjoint. Hence L(A)≥24/2184=1/91. For any t with dt mod1∈G(A), write its d lifts as (u+j)/d, j=0,...,d−1. Since r is coprime to d, stranger phases are a full uniform d-grid translated by r u/d. A forbidden interval of length1/7 hits at most floor(d/7)+1 grid points, at most d/2 for all d>=2 (direct for d=2,3; bound d/7+1≤d/2 for d>=3). Thus at least half of the lifts survive for each u∈G(A), and
L(S) ≥ L(A)/2 ≥ 1/182.
No dependence on d or r. This proves positive infimum on exactly that genuine primitive one-stranger family, not arbitrary primitive multiple-of-14 speed sets or the conjectural claim that it contains all extremizers. The actual core measure may improve the constant. Unlike the previous named q=13p clock, the bound also holds when 13 divides d.

For nonprimitive configurations, divide gcd(d,r) globally, leaving the same measure; if the resulting d'=1 the argument no longer applies. If multiple strangers share the same d-grid, union bounds replace the single-stranger loss; no independence is assumed. This is analogous to Riemann's all-prime lift certificates: exploit an actual finite phase grid instead of relying on mean-field densities.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/60c906268062cac92c540f868bdef2c469ece6f6 — mac-mini-2026-06-22-S42: stabilize session state and document cluster progress (commit ddbdf8fb)
- https://github.com/eliottcassidy2000/math/commit/aca89f21ccae1e6c91b3b028c9ee4467c42680f2 — mac-mini-2026-06-30-S80: reflection + SESSION-LOG + memory (Kaczmarz/Christoffel/Blaschke merge; deep-well = Diophantine rigidity, HYP-3796)
- https://github.com/eliottcassidy2000/math/commit/2398f9b3fd7fa97f30d6ae19fe7c27d32ad4ec6d — mac-mini-2026-07-06-S31: HYP-4612 -- the gap is the defect-0 -> defect-1 jump; min-M stratified by defect count (d0->1/13, d1->2/25, d>=2->>=2/23); (G)=AP-rigidity 'M<2/25=>AP'; re
