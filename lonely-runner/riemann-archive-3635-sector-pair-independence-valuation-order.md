# Archive continuation 3635 — full sector-pair independence versus scalar coincidence, all moduli

**Source:** [Opus S221](https://github.com/eliottcassidy2000/math/commit/909ac5456b0c8dd407de7cb54c17adab44bbca32). The source reformulates the degree-two target as 4m1-m2=25/4-[(E N-5/2)^2+Var N], N the number of unoccupied sectors (0 included as a stationary offset). The algebra is correct, but the proposed identification of m2 with the sum of probabilities that pairs of runners occupy the same sector is not. Below is an exact obstruction and a stronger all-order independence theorem on the physical phases. This does not prove global progression extremality or relate it equivalently to unrestricted LRC.

Let q>=2 be any integer. For positive integer offset a, let X_a=floor(q{a t}), t uniform on R/Z. Marginal law is uniform on {0,...,q-1}. For a,b replace them by coprime A=a/g, B=b/g, g=gcd(a,b); dilation preserves their joint law.

## 1. Exact scalar coincidence and named zero-sector law

Put k=q/gcd(q,A-B), r={Ak/q} and u={A/q}, v={B/q}. Then
P(X_a=X_b)=1/q + q r(1-r)/(A B k^2).
P(X_a=X_b=0)=1/q^2 + min(u,v)(1-max(u,v))/(A B).

Proof: for the first sector interval [0,1/q), the Fourier coefficient at nonzero n is (1-exp(-2pi i n/q))/(2pi i n). Translating by j/q multiplies it by exp(-2pi i n j/q). In a pair integral nonconstant resonances are (n,m)=(B l,-A l) for nonzero l. Summing over the common label j restricts l to multiples of k. On these indices the two exponential phases are the same; the coefficient product is sin^2(pi Ak l'/q)/(pi^2 A B k^2 l'^2). Its sum over nonzero l' is r(1-r)/(A B k^2), by the elementary Fourier series of the periodic quadratic Bernoulli polynomial. Factor q for the label sum. In the named sector-zero integral there is no restriction on l. The same Bernoulli series gives [B2(0)-B2(u)-B2(v)+B2({u-v})]/(2AB), which simplifies to min(u,v)(1-max(u,v))/(AB). The pair resonance sum is absolutely convergent, validating termwise integration.

Consequently the scalar diagonal is exactly flat iff gcd(q,A-B)=1: gcd(A,gcd(q,A-B))=1, and r=0 iff that gcd is one. At a prime q=p this says either distinct p-valuations or different first nonzero base-p digits in a common valuation layer. For a collection with the flat scalar deck, within each valuation layer the nonzero digits must be distinct (at most p-1 per layer). The same condition holds for every prime divisor of a composite q, irrespective of its exponent.

## 2. Stronger theorem: full pairwise sector independence IMPLIES mutual sector independence, for every q

For a pair, **all** q^2 probabilities are uniform iff q divides A or q divides B. Necessity: the named zero-sector formula is strictly positive above 1/q^2 unless u or v=0. Sufficiency: then every nonzero resonance has at least one Fourier coefficient on a nonzero multiple of q, identically zero for every named sector.

Write q=product p^e. This pairwise criterion means that for each pair, either v_p(a)>=v_p(b)+e for **every** prime power p^e||q, or the reverse inequality holds for every such p. Thus these valuation vectors are totally ordered with strict gaps >=e simultaneously in all components.

For any nonempty resonant support, choose the uniquely minimal valuation vector in this total order. For a frequency relation sum n_i a_i=0, reduce separately at each p after dividing by the minimum p-valuation. Every other term is divisible by p^e, so p^e divides the frequency n_min. Hence q divides n_min; its nonzero sector coefficient vanishes. No nonconstant full-support resonance survives. Multiply Fejer-smoothed interval indicators first (finite Fourier polynomials, bounded by 1); then let truncation grow, using dominated convergence away from finitely many endpoints. This proves exact factorization of every joint sector law.

In particular at prime p, all sector variables from arbitrary unit multiples at distinct p-valuations behave as independent uniform p-ary digits, even though they are deterministic functions of one circle time. It is not necessary that the velocities be pure p-powers. For general q the prime-vector common ordering is the condition, not simply distinct gcds with q.

## 3. Genuine flat-diagonal counterexamples to the proposed m2 reduction

For q=7 compare each packed core E below to the corresponding lacunary core {0,1,7,7^2,...,7^(k-2)}. Both have all named scalar pair coincidences exactly 1/7, including the stationary 0 pairs (marginals uniform). The lacunary core has the exact independent occupancy law from section 2. In contrast packed cores have substantial coherent fluctuations:

| packed core | packed Phi | independent Phi | packed 4m1-m2 | independent 4m1-m2 |
|---|---:|---:|---:|---:|
|0..6|11/42|5760/117649|251/70|650994/117649|
|0..7,14|3977/8820|138240/823543|4243/1470|28592034/5764801|
|0..7,14,21|4547/8820|1387440/5764801|1301/490|183270954/40353607|

At k9 the packed m2=3677/1470 but lacunary m2=11718750/5764801; at k10 respectively 2573/1470 and 58593750/40353607. These are literal runner sets, not abstract probability aliases. Every scalar pair coincidence is known, not just an aggregate, but neither m2 nor Phi nor B is determined.

Actual m_j concerns ordered *missing sector labels*: sum over j distinct labels of the probability that **all** runners avoid all these labels. The runner-pair coincidence statistic instead computes the expected number of colliding pairs, sum over sectors C(occupancy,2). It sees multiplicity beyond occupancy and cannot identify missing labels. Sector histogram N for independent k-1 uniform draws starting with stationary 0 has the exact recurrence p'_j=((q-j)p_j+(j+1)p_(j+1))/q, initialized p_(q-1)=1. This closes the source's Phi cap on the full pairwise-independent branch for the relevant k at q7 (k8 follows by direct same recurrence). Distinct prime valuation ordering is an exact certificate of this branch, with no height bound. Flat scalar coincidence alone does not certify it.

## 4. Exact verification and archive bridges

8,580 exact pair checks: q=2..12, 1<=a<b<=40. Partition [0,1] by j/(qa),j/(qb); use exact midpoint labels and lengths. Verify both formulas above. The packed distributions are obtained by the same full-core rational boundary sweep. The independent comparison uses the recurrence, avoiding a huge lacunary boundary enumeration. These are tests of the identities in addition to the proofs.

Three fresh support roots:
- [Reduced orbit coefficients, two 350-row Fano carriers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/reduced-orbit-coefficients-carrier-isomorphism.md): a positive-cone equality can retain physical bank information; a coincidence sum here does not even identify the occupancy law.
- [Squarefull primitive-layer weight clock](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s163-sieve-weight-to-prime-power-layer.md): valuation layer labels must stay marked, not replaced by a single inverse-unit weight.
- [65-hypotenuse common 49-fold vs degree-11 spectral delay](https://github.com/eliottcassidy2000/numerology/blob/main/49/transitive-spectral-delay-vs-pythagorean-square-sum-fold.md): the 49 here is the named pair probability denominator, whereas the old 49 is a gcd of 63^2 and 56^2. The usable structural analogy is that normalization by the common gcd exposes primitive geometry; numerical equality alone is not a proof.
- Fermat [S6049 Walsh-support cancellation](https://github.com/eliottcassidy2000/each-problem/commit/a3dae6a646984105d0b76c9b01ca8b276ab70c96) eliminates odd path components through physical reversal. Here the unique minimum prime-valuation coordinate eliminates every nonconstant mixed-support Fourier term, giving exact mutual independence rather than only a two-point identity.

Next: near-independent blocks with repeated valuation, recover their actual named joint transfer rather than using the scalar deck.