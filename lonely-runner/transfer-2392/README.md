# Transfer 2392 — physical Krawtchouk negativity, strict dual gap, and the actual Delsarte object

Actual source: [mac-mini June21 S11](https://github.com/eliottcassidy2000/math/commit/d27cf232cd0ffb805df4e52efe2f06235eb8544f), [actual Krawtchouk script](https://github.com/eliottcassidy2000/math/blob/d27cf232cd0ffb805df4e52efe2f06235eb8544f/04-computation/lrc_delsarte_lp_macwilliams_mac-mini-2026-06-21-S11.py). Its basis expansions and pointwise moment-dual inequality are correct. But nonnegative Krawtchouk coefficients in a test polynomial do not establish that the physical one-point occupancy depth distribution is a Delsarte distance distribution, nor that consecutive clocks saturate the pointwise dual. Both proposed identifications fail strictly. We give actual integer counterexamples, a universal quantitative slack certificate, and the corrected positive-type autocorrelation construction.

Let E be a set of distinct nonnegative integer clock labels containing 0, with k labels. For uniform x on [0,1], let X in F_2^6 indicate which nonzero sectors of floor(7ex) mod 7 are missing. Write N=|X|, p_t=P(N=t). The binary Krawtchouk polynomial is K_j(t)=Σ_i (−1)^i binom(t,i)binom(6−t,j−i). Put T_j=E K_j(N). A genuine Delsarte pair-distance law has nonnegative transform T_j, from sums of squared characters. An arbitrary one-point law need not.

## 1. An actual iid physical family disproves the claimed scheme

Take E={0,1,7,7²,...,7^(k−2)}. Under Lebesgue measure the k−1 nonzero sectors are exactly successive independent base-seven digits. This is a true integer runner chart, not a random surrogate or far-height limit. For any j selected nonzero sectors, the signed product of their miss bits expands by inclusion-exclusion, giving

    T_j=binom(6,j) Σ_{s=0}^j binom(j,s)(−2)^s ((7−s)/7)^(k−1).

Direct integer evaluation yields the following sign vectors T_0 through T_6:

|k|Signs|An exact negative numerator over 7^(k−1)|
|---:|---|---:|
|8|+++--++|T_4: −453615|
|9|+++---+|T_3: −2993660|
|10|++++---|T_4: −21999615|
|11|+++++--|T_5: −64538634|
|12|+++++--|T_5: −113741478|
|13|++++++-|T_6: −189258419|

Thus every binding size k=8,...,13 has an actual chart outside the Delsarte positive cone. At k=8 even a mode used by the proposed nonnegative dual, K_4, is negative; at k=9 the used K_3 is negative. For this iid family all transform coordinates are positive at k=14,...,17 by exact substitution and for k≥18 also by the elementary bound E[product of j miss signs]≥1−2j(6/7)^(k−1)>0. The exact persistent positivity onset is k=14 in this family alone.

## 2. Sharp full bounded-bank negative-band census

Independently evaluate all 9893 anchored E⊆[0,14] with k=8,...,13 using the literal wall grid D=7 lcm(1,...,14)=2522520 (448 open cells). For every cell, the integer midpoint occupancy gives the exact N for each mask; its width is an integer/D. Count signs of every unnormalized T_j and the dual slack. There are 19,162 negative coordinates across these real physical laws, even in this bounded bank.

|k|Counts of negative T_1,...,T_6|min T_4|minimum dual slack|consecutive slack|
|---:|---|---:|---:|---:|
|8|0, 0, 2594, 3115, 2876, 1812|-947/441|3/175|38/1225|
|9|0, 0, 20, 1874, 2255, 2076|-452957/210210|315179/4127760|29/378|
|10|0, 0, 0, 99, 947, 1180|-608071/630630|2083/31752|2083/31752|
|11|0, 0, 0, 0, 41, 273|39307/42042|32/315|32/315|
|12|0, 0, 0, 0, 0, 0|751391/210210|877/10584|104849/1164240|
|13|0, 0, 0, 0, 0, 0|1914581/315315|84937/1164240|84937/1164240|

For example, k8 E={0,1,2,3,4,7,9,12} has T_4=−947/441 (the exact minimum in that bank). At k9 T_3 reaches −34523/42042 at E={0,1,2,6,8,9,11,13,14}. The bounded k12 and k13 banks happen to have all T_j positive, but the digit chart in §1 disproves extending that to arbitrary heights.

The [standalone replay](https://github.com/eliottcassidy2000/each-problem/blob/5a7a3bc93ff870f9143c516ce461593ec937f343/lonely-runner/transfer-2392/replay.js) records all exact minima, minimizers and sign counts. This census is for the full circle, not the six-cell restriction.

## 3. No physical finite chart saturates any of the three moment duals

The source's duals have integer readouts on t=0,...,6,
   
    10g8=(10,0,0,1,0,0,10)
    18g9=(18,5,0,0,2,3,0)
    6g11=(6,3,1,0,0,1,3),

where g9 applies k9,10 and g11 k11,12,13. The pointwise inequality is correct without any Delsarte premise. Define h(t)=g(t)−1[t=0]. The gap L_y−p0=E h(N) is nonnegative. In fact if m=max E then

    L_y−p0 ≥ 1/(7m)    (k=8)
    L_y−p0 ≥ 5/(63m)   (k=9,10)
    L_y−p0 ≥ 5/(42m)   (k=11,12,13).

Proof: pair x and 1−x for x in (0,1/m); the two intervals are disjoint up to endpoints. In band r/(7m)<x<(r+1)/(7m), the positive-label hitmask M is a subset of {0,...,r} containing r (fastest clock hits r, none has wrapped). The positive and reflected full masks are {0}∪M and {0}∪{6−s:s in M}; the anchor is not reflected. For each r=0,...,6 enumerate the 2^r possible M and minimize h(N(x))+h(N(1−x)). In the integer scales 10,18,6 the respective minima are

    (10,0,0,0,0,0,0)
    (3,5,2,0,0,0,0)
    (4,1,0,0,0,0,0).

Integrating the seven bands gives exactly the stated lower bounds. This is a universal lower bound from a mask relaxation, not a claim that any one chart attains it. Thus a proof by equality or complementary slackness against these test polynomials cannot work: *even the archived consecutive candidate strictly misses equality*, as its explicitly measured gaps in §2 show. The inequality itself still may be useful with separate moment bounds.

## 4. The correct Delsarte lift and the price of positivity

Let μ be the actual probability law of the named miss mask X. Take two independent phases and form their xor D=X⊕X'. For each subset S of the six sectors the Walsh character χ_S is multiplicative under xor. Therefore

    E K_j(|D|) = Σ_{|S|=j} (E χ_S(X))² ≥ 0,
    P(D=0)=Σ_x μ(x)² ≥ p_0².

This is an actual positive-type pair-distance law on the binary Hamming cube, unlike the one-point N. If the masks are independently radialized first (randomly permute the six named sectors), every degree-j transform coordinate is T_j/binom(6,j), and the resulting distance law has exact transform

    T_j^pair = T_j²/binom(6,j),
    P(D=0)=Σ_t p_t²/binom(6,t).

Without radialization the first formula becomes a lower bound by Cauchy-Schwarz. Thus any Krawtchouk-positive polynomial g=Σ c_j K_j dominating the zero atom, including the archived g, yields a valid but *different* two-sample bound p_0²≤Σ c_j T_j²/binom(6,j) in the radialized setting. This neither equals the original linear inequality nor determines p0 from pair information alone. In particular, on abstract radial probability laws replace p_t by p_{6−t} (xor every sample with the all-ones mask): the entire pair-distance law is unchanged and the odd T_j change sign, while p0 and p6 are swapped. This is an obstruction of the distance-model read, not a claim that both abstract distributions necessarily arise from physical runners.

The relation lattice, occupancy one-point law and binary pair distance law are distinct objects. A true pair-distance LP requires retaining the marked physical link or accounting for its loss, not just verifying nonnegative coefficients of the polynomial. These exact obstructions and the positive-type repair leave the unrestricted LRC(14) conjecture open.
