# Transfer 2390 — exact signed Schur layer, prime-sector sign transition, and the separated-block correction

Actual source: [mac-mini June 21 S9](https://github.com/eliottcassidy2000/math/commit/9343752ff57ed01394c9623b4ce2afa2fd002e20), [the actual Schur cross-block lever code](https://github.com/eliottcassidy2000/math/blob/9343752ff57ed01394c9623b4ce2afa2fd002e20/04-computation/lrc_schur_crossblock_lever_macmini.py). The source rightly distinguishes complex conjugation from tournament sign reversal, but its claim that cross-block Schur triples disappear with separation is contradicted by its own literal counting function. It overlooks a low summand plus a high summand equaling another high vertex. We give the sharp count and cross-energy bounds. More importantly we evaluate the actual signed height-one support-three Fourier contribution to sector cover (not just its magnitude proxy), for every odd prime number of sectors. It exhibits a later sign reversal, so even this leading layer has a different extremum at enough sites.

## 1. Separated blocks retain their low-to-high difference triples

Let B,A be integer sets in [0,W], 0 in B, and E=B∪(M+A), M>2W. Write p=|B|, b=p−1, r=|A|. A nontrivial Schur triple here has distinct positive labels u,v,w with u<v and u+v=w; these index the height-one relation and its negative. Within the near block they are the ordinary triples in B. There are none entirely within the high block, and no two near labels sum to a high one. The **mixed** triples are precisely h+(M+a)=M+a+h with 0<h in B and a,a+h in A. Thus their count is the literal difference register

    C(B,A)=Σ_{h in B−{0}} r_A(h),   r_A(h)=#{a in A:a+h in A}.

This is independent of M, not zero. The source's ordered cross-counting function also counts 0+a=a and a+0=a; it returns exactly 2r+2C for sufficiently separated blocks. In its two width-four consecutive blocks example it returns 20 for every M≥7, not zero (6 genuinely distinct mixed triples). The mixed term 1+M=M+1 is already a universal counterexample to the historical disappearance assertion for those blocks.

For any b different positive differences and r-set A, the sum of their overlap counts is bounded by Σ_{j=0}^{r−1}min(b,j): order the r sites and at site j count possible earlier named differences; at most b or j. Set l=min(b,r−1). Then C≤lr−l(l+1)/2, sharp for B={0,t,...,bt}, A any r-term AP of step t. If 1≤b<r−1, equality forces these AP shapes: each of the first b+1 sites in A has all earlier differences in B. Their differences to the first site exhaust the b labels of B, so subtracting the least positive difference t=a_1−a_0 from every remaining prefix site lands at an earlier prefix site. The prefix is an AP. Every later site must have all b predecessors, in particular its t-predecessor, so the progression continues. If b≥r−1 the equality condition is just that B contain all positive A differences, not necessarily be an AP.

The near-block Schur count on b positive labels is at most floor((b−1)²/4) for b≥1, zero if b=0. Indeed for each target of rank j (j=1,...,b) the other two summands come from the first j−1 labels, pairing injectively, so there are ≤floor((j−1)/2) pairs. Summing gives the expression, attained by the positive AP. Both the near and mixed bounds are achieved simultaneously by common-step progressions. For arbitrary k-site anchored nonnegative sets the same near bound with b=k−1 gives the exact maximal height-one Schur count floor((k−2)²/4). This proves the magnitude-proxy maximum at this particular height; it is not a bound on all support-three heights.

## 2. The separated cross-additive-energy floor is sharp

The ordered pair-sum ranges B+B, M+(B+A), 2M+(A+A) are disjoint for M>2W. The script's cross energy therefore equals exactly

    E_cross=4Σ_s r_{B+A}(s)²=4[p r+2Σ_{h>0} r_B(h)r_A(h)].

(The sum count in the first expression is one from each block, not both orders.) The factor 4 is from the two possible orderings of each mixed pair. Thus this too stays nonzero at infinite separation. Its sharp upper bound is

    E_cross≤4[p r+2Σ_{j=1}^{min(p−1,r−1)}(p−j)(r−j)].

Proof: the argument in §1 shows that the decreasingly sorted positive-difference overlap vector of a p-set is weakly majorized by (p−1,p−2,...,1), with zero padding. Rearrangement then two applications of Abel summation against decreasing nonnegative weights give the displayed bound. For p,r≥2 equality forces both sets to be APs with the same step: in the second majorization against the strict staircase, the first coordinate must saturate r−1; a difference attaining r−1 makes the r-set a single chain, hence an AP. Its reduced staircase is then strict, forcing the first coordinate of the p-set to saturate p−1 too. Rearrangement aligns their unique maximum difference classes. The width-four example has mixed energy 176 at every M≥7. This never implies a bound on the signed coverage discrepancy without a separate estimate linking energy to that discrepancy.

## 3. Actual signed coefficient of each height-one Schur relation

Let q≥5 be an odd prime, k≥4, and let q equal sectors of the unit circle include the marked sector 0 from an anchor e=0. For T a subset of sectors containing 0, let f_T be its union indicator, and z_T=Σ_{j∈T} ζ^j with ζ=exp(−2πi/q). Inclusion-exclusion gives

    p0(E)=Σ_{T contains 0} (−1)^(q−|T|) ∫_0^1 ∏_{e in E−{0}} f_T(e x) dx.

The zero relation is the iid cover probability (with the anchor fixed; by rotation symmetry this equals the unanchored iid cover mass). For Fourier mode 1, the coefficient is h z_T with h=(1−exp(−2πi/q))/(2π i); −1 is its conjugate, zero is |T|/q. Each distinct positive Schur triple u+v=w gives two actual relation vectors supported on its three sites, (1,1,−1) and its negative. Their total signed inclusion-exclusion coefficient is

    W_q(k)=2 Re(h)|h|² q^(−m) F_q(m),   m=k−4,
    F_q(m)=Σ_{t=1}^{q−1} (−1)^(q−t) S_q(t) t^m,
    S_q(t)=Σ_{|T|=t, 0 in T} z_T |z_T|².

This evaluates a finite marked Fourier layer: one can derive it first from finite Fejér-regularized expansions and then take the fixed-mode limit. No absolute-convergence or partition-of-infinite-tail assertion is needed. It excludes height two and above, support-two modes, and all other support sizes.

**Exact prime-sector polynomial.**

    Σ_t S_q(t) z^t = z(1+z)^(q−4) [1+(2q−4)z+z²].

Proof: cyclic translation of T gives the identity q S_q(t)=Σ_{|T|=t}|z_T|⁴. To compute the fourth moment, classify ordered quadruples (i,j,l,h) by their number d of distinct indices. The total counts V_d are (q)_d Stirling(4,d). The counts with i+j=l+h modulo q are respectively q, 2q(q−1), 2q(q−1), q(q−1)(q−3) for d=1,2,3,4. For d=2 only two distinct equal-multiset pairs contribute (2 is invertible); for d=3 exactly one pair coincides on one side, leaving the other two distinct and summing to twice that repeated index; for d=4 subtract from the total q³. All nonzero residues have identical counts by multiplication by units (q prime). Thus the character sum for distinct-count d is (q N_d−V_d)/(q−1), i.e. q, q(2q−7), q(12−4q), 2q(q−3). Each tuple lies in binom(q−d,t−d) t-subsets. Divide the fourth moment by q and sum over t, obtaining the polynomial by elementary expansion.

For q=7 this gives the coefficients t=1,...,6:
   
    S_7 = (1,13,34,34,13,1).
    F_7(m)=1−13·2^m+34·3^m−34·4^m+13·5^m−6^m.

The coefficient has **positive** sign for k=7,...,17 and **negative** sign for k≥18. At k=7, F_7(3)=48, at k=13 F_7(9)=7062600, at k=17 F_7(13)=580845720 and at k=18 F_7(14)=−7982858520. For k=4,5,6 it is zero, as it should be because there cannot be full seven-sector coverage. Thus for the archived k≤13 question the *signed* height-one layer is indeed maximized by consecutive labels, by §1. But for k≥18 on seven sectors the same layer favors the absence of Schur triples (e.g. powers of two); the consecutive set minimizes it. This does not order the whole p0 statistic.

## 4. One sign transition for every odd prime q, with asymptotic location

Since S_q(t)>0 for each t=1,...,q−1, F_q is an exponential polynomial with q−1 nonzero terms. Such a sum has at most q−2 real zeros counted with multiplicity: divide by its first exponential and differentiate, then apply Rolle inductively.

The polynomial implies F_q(j)=0 for integers j=0,...,q−5. Indeed the exponential generating function −P(−e^x), with P(z) the polynomial in §3, vanishes to order q−4 at x=0. Its first nonzero coefficient there is positive: F_q(q−4)=(q−4)!(2q−6). Also F_q(m)→1 for m→−∞, while

    F_q(−1)=∫_0^1 (1−u)^(q−4)[1−(2q−4)u+u²] du
            = [−1+2/((q−2)(q−1))]/(q−3)<0.

There is one negative root. For m→+∞ the last negative term dominates, so there is a root m_q>q−4. Counting these with the q−4 integer zeros already uses all q−2 possible zeros. All are simple, and m_q is the unique late root. For integers k≥q, W_q(k) has positive sign when k−4<m_q and negative sign when k−4>m_q (equality if the root is integral).

The location has a universal second term:

    m_q=(q−1)(log q+log 2+o(1))     (q→∞ through primes).

Indeed reindex t=q−1−j. By palindromicity of the polynomial after removing z, S_q(q−1−j)=S_q(j+1), and for each fixed j this is asymptotic to (1+2j)q^j/j!. At m=(q−1)(log q+c), divide F_q by (q−1)^m. The ratio of t^m to (q−1)^m is at most q^(−j)e^(−cj) and asymptotic to that value for fixed j. The binomial coefficient expression bounds S_q(j+1) by q^j(1+2j+j(j−1))/j!, giving a summable dominating sequence for fixed c. Dominated convergence then yields

    F_q(m)/(q−1)^m → −Σ_{j≥0}(−1)^j(1+2j)e^(−cj)/j!
                    = (2e^(−c)−1)exp(−e^(−c)).

The unique late root is therefore bracketed by c=log2±epsilon for every epsilon>0 eventually. The q-log-q scale is for one actual signed Fourier layer, not for a critical number of runners or a proof of LRC.

Exact sign windows from the integer polynomial, examples:
|q|last positive k|first negative k|
|---:|---:|---:|
|5|10|11|
|7|17|18|
|11|32|33|
|13|40|41|
|17|58|59|
|19|67|68|
|23|85|86|
|29|115|116|
|37|156|157|
|53|244|245|
|71|348|349|
|97|507|508|

## 5. Verification and scope

[Standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/0bd495231784020df6f0a23c0bd0973f1138b573/lonely-runner/transfer-2390/replay.js): 5,200 anchored masks for q=5,7,11,13 with 1,936,064 literal cubic tuple reads, plus 65,536 ordered B,A pairs in [0,8] for both separated count and energy identities and inequalities, including 128 nontrivial equality checks, and exact sign transitions for all primes 5–97. All arithmetic was executed in the independent replay. The reverse-pair identity gives 2Re(K), not necessarily a positive contribution or a theorem that cancellation is literally impossible. The source's whole carrier energy inequality and full-support signed tail remain open; the corrected mixed layer can persist at arbitrarily large separation. The count and signed-layer theorem are the rigorous part of the proposed tournament cycle-space analogy.
