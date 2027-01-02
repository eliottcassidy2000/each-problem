# Exact signed tail after every Newton truncation: bounded-composition certificate

2027-01-02 archive transfer2465, codex June22 S115 actual2201. Read actual [depth-guard script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_bonferroni_depth_guard_codex_s115.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_bonferroni_depth_guard_codex_s115.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-bonferroni-depth-parity-guard-codex-s115.md). Source correctly counts only far subsets covering the missing colors and using NO already-hit colors. It reports positive Bonferroni-3 corrections, so a universal upper bound using only degree<=3 fails. This proof gives the entire pointwise tail (not just the signs of individual packets), including sharp magnitude comparison and the exact small collection of moment coordinates needed for degree3.

## Pointwise all-order tail

At a fixed slow phase, let d>=1 be the number of missing marked sectors, with a_i far labels in each i, i=1..d, and A=sum a_i. A missing color with no hit makes every term zero; d=0 gives full cover identically and zero nonconstant terms. Ignore all labels outside missing sectors, as required in the source. Assume all a_i>=1.

Unsigned Newton coefficients are C_r=[z^r]prod_i((1+z)^{a_i}−1). The actual signed coefficient is (-1)^(r+d) C_r. The full cover at every label present has value 1. For truncation R<d, no nonzero coefficient survives and tail=1. For R>=d put k=R−d. Define c_t=[u^t]prod_i(1+u+...+u^{a_i−1}), the exact bounded-composition register. Then the omitted tail is

    Tail_R = (-1)^(k+1) sum_{t>=k+1} c_t binom(t−1,k).

Proof: factor lambda^d from prod_i(1−(1−lambda)^{a_i}), as the signed generating function equals lambda^d prod_i sum_{j=0}^{a_i−1}(1−lambda)^j. Expand the latter as sum_t c_t (1−lambda)^t. At lambda=1 its value is exactly c_0=1. Truncating its Taylor series at degree k and evaluating at1 contributes 1 from t=0, zero from 1<=t<=k, and (-1)^k binom(t−1,k) from t>k, by the alternating binomial identity. Subtract from full value. This proves the entire tail has a fixed sign within each covered missing-depth class, not only its leading term. It vanishes exactly when A<=R (since every t=0..A−d has positive c_t).

For A>R>=d, the first omitted absolute coefficient C_(R+1)=sum_t c_t binom(t,k+1) is a bound on the entire remainder:

    (R−d+1)/(A−d) C_(R+1) <= |Tail_R| <= C_(R+1).

Indeed binom(t−1,k)=(k+1)/t binom(t,k+1) and k+1<=t<=A−d. Both inequalities have equality when A=R+1, and the lower ratio is then exactly 1. This supplies a direct depth-by-depth charge, without summing all high degrees or assuming independence.

## Degree-three exact correction

With all missing colors covered, write A for active far labels. The pointwise tail at R=3 is:
- d=1: -binom(A−1,3);
- d=2: 1+a_1a_2(A−4)/2;
- d=3: 1−a_1a_2a_3;
- d>=4: 1.
For incomplete coverage or d=0 it is zero.

This follows either from the preceding identity or just expanding degree<=3. For d=2 the tail is nonnegative (zero at A=2 or3), d=3 nonpositive, d>=4 always positive, including odd depths 5. Crucially the last case cannot be priced by parity of depth alone. With fixed active count A, the largest positive charge at d2 is 1+floor(A²/4)(A−4)/2 for A>=4 (balanced counts); the largest magnitude at d3 is the product of three most balanced positive counts minus 1. Integrating requires only these marked occupancies on covered cells, and yields a more compact exact positive-tail ledger than individual degree packets. This is not a proof that the integrated correction lies below a cap slack.

Exhaustive abstract replay: all 4095 ordered positive occupancy vectors of length1..6 and total<=13; all R=0..13, 57330 checks of the closed formula against the original polynomial expansion, and both first-omitted-coefficient bounds. At R3 sign census positive 3793, negative 295, zero 7. Max absolute charges over this finite occupancy bank: {"1":{"a":[13],"tail":"-220","abs":"220"},"2":{"a":[6,7],"tail":"190","abs":"190"},"3":{"a":[4,4,5],"tail":"-79","abs":"79"},"4":{"a":[1,1,1,1],"tail":"1","abs":"1"},"5":{"a":[1,1,1,1,1],"tail":"1","abs":"1"},"6":{"a":[1,1,1,1,1,1],"tail":"1","abs":"1"}}. This is an abstract occupancy check, not a claim every occupancy is physically realized by seven-sector slopes.

Physical replay of the three literal source banks: cut the circle at all j/(7v), sample midpoint colors, compute missing occupancies, integrate ONLY the displayed degree-three charge. Exact results:
- B=[0,1,2,3,4], F=[20,21,22,23,24]: 212 covered cells, depth charges ["0/1","0/1","157/74382","-49373/743820","47/19320","0/1","0/1"], total -13141/212520.
- B=[0,1,2,3], F=[16,28,29,32]: 21 covered cells, depth charges ["0/1","0/1","0/1","-163/45472","527/136416","0/1","0/1"], total 19/68208.
- B=[0,1,7,10,13], F=[15,23,24,31]: 50 covered cells, depth charges ["0/1","0/1","1/713","-13/3565","1651/598920","0/1","0/1"], total 307/598920.
Match every archived depth charge and total, including the two positive counterexamples.

Connections: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [chain occupancy correction](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [named overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The bounded-composition polynomial is the complete degree-tail register. It keeps the actual covered-depth atom and avoids a false unconditional Bonferroni upper bound.
