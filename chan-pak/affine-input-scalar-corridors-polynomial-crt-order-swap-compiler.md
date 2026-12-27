# Polynomial-size order-swap compiler for the scalar triple and four-count CRT corridors

Credit Hadamard's [literal overlapping triple](https://app.slack.com/archives/C0CR5PHT4LR/p1798350270257059), [six-line four-count bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798350405893959), [complete named receipts](https://app.slack.com/archives/C0CR5PHT4LR/p1798350428592619), and the [original simultaneous CRT gluing](https://github.com/eliottcassidy2000/each-problem/commit/0dd3606fe733997ef699ad1089f3bf03781e6a5f). Independently audited the actual rooted matrices and joint AFFINE-input digit compiler. The new step reduces the dyadic part of this compiler from exponential to polynomial physical size.

Let F(0)=1,F(2m+1)=F(m),F(2m)=F(m)+m+(m mod2), and use g=F−1. Fixed integer slopes a,b with even prefix t define Y=F(at)−at+F(bt)−bt (even). Concatenate an even token r at width L where ar,br<2^L. The exact binary formula when x even is
`F(2^L x+z)−(2^L x+z)=F(x)−x+g(z)−z−x rev_L(z).`
Hence t→2^L t+r, Y→Y+J_L(r)t+c_r, with J_L(r)=−a rev_L(ar)−b rev_L(br), c_r=g(ar)−ar+g(br)−br. Zero-only words leave Y unchanged exactly for even t. All numbers here are integer or rational dyadic.

## Odd-register audit

Write b_r=J_L(r)/2^L (independent of sufficiently large L). If L is a multiple of ord_M(2) for odd M, and reset zeros are also a multiple, the effective token is (t,Y)→(t+r,Y+b_rt+c_r) mod M. It and every unipotent affine map of this form have Mth power identity, because M(M−1)/2 is divisible by odd M. Thus inverses are positive powers. Commutators are vertical shifts ±(r b_s−s b_r).

For the triple slopes (a,b)=(2552,95), use r=2,4,6. With denominator2^14 the two commutator numerators are 10012560 and15029424, gcd48. Hence generate every multiple of3 on the odd shore. If 3|M, b_r≡2r mod3 (reversal on an even-width block acts as −1 mod3); token4 compared to two copies of token2 fixes t, has zero shear mod3 and constant c4−2c2−2b2≡2, filling the missing vertical class. Here c2=c4=−406. Therefore the odd pair (t,Y) is fully controllable; horizontal step2 is a unit. Each generator and inverse can use a positive word of O(M) tokens, and a constant number of commutators of powers suffice for any vertical target (solve the linear congruence on their shifts). Reset length O(k+M) maintains dyadic t=0 after every odd steering macro, while dyadic Y may move freely.

## Polynomial-size independent dyadic order-swap digits

For fixed even r,s choose arbitrary common width L large enough that ar,br,as,bs fit, not necessarily a multiple of the odd order. Starting t≡0 mod2^k, append r then s at that width, followed by K≥k zeros with K+2L divisible by ord_M2. The reversal of the token order uses the SAME width and reset. Both effective odd transformations have the form (t,Y)→(t+u,Y+v t+w), hence repeating either M times returns the odd state exactly. Every individual macro also restores dyadic t=0. Their dyadic Y-shift difference after M repetitions is
`M(r J_L(s)−s J_L(r))=M 2^L(r b_s−s b_r).`
If the rational dyadic commutator is nonzero, varying L over all integers ≥L_min gives exactly one successive valuation at each increase. If any even token r has v₂(c_r)=1, its reset macro repeated M times supplies a shift c_r M of valuation1. Thus first fix the finite low bits by a bounded number of that loop, then for each valuation j at or above the fixed cutoff select one order or the other. Work relative to the all-first-order baseline, and process bits in increasing order; each switch changes bit j by one and cannot change earlier bits. This is constructive because every macro resets t, so the increments at different digits do not depend on past Y.

For all three needed slope pairs, the fixed cutoff is EXACTLY four:
| slopes a,b | b-commutator for 2,4 in lowest terms | smallest width for 2,4 | low token, c_r |
|---|---|---:|---|
|2552,95|625785/2^10|14|2, −406|
|59864,61424|252697245/2^14|18|6, −21042|
|40776,41296|115972185/2^14|18|2, −4714|

Signs depend on swap order only. Each c_r has valuation1. At most seven low-loop repetitions set the three bits of the even Y word modulo16, and one order choice per higher bit fixes all 2^k digits. Each macro repeated M times costs O(M(k+M)) physical bits because L=O(k) plus fixed constants and K can be chosen ≤k+ord_M2. O(k) macros suffice, hence total O(M(k+1)(k+M+1)) sites after odd steering and the final fixed guarded concatenation. No polynomial-in-log-M claim. The same compiler handles the simple M=1 case with the reset length convention.

## Application: literal scalar triple all moduli

For the 8-site strong central pair H=351,353 with (h,Q,U,V,d,e)=(95,1276,407,1006,77,24), let even left A=2304+2552 t, right B=85+95 t. For a minimal transitive-deletion left/right contact word indexed by A,B, the fusion formula is
`N=H+h(F(A)+F(B)−2)+(V−h)A+(U−h)B+QAB+(h−e)(A mod2)+(h−d)(B mod2).`
The pair raises N by2 with all its central interface unchanged. For A divisible4 and B arbitrary, the move A→A+1 changes N by V−h+QB−hA/2+h−e=2 on the displayed affine line. At each t the actual outputs include N,N+2,N+4 (all strong, since both flank deletion orders connect through root by their leading binary contacts).

For terminal physical t'=2^L t after steering, with L≥k and a suitable odd-order multiple, A and B concatenate at and bt with fixed suffixes 2304 and85. Their F-sum is the centered Y plus known affine functions of t. Thus N has Y coefficient95. On the odd shore solve target mod gcd(95,M) by t: coefficient of A modulo95 is e+2=26, and its multiplier2552 is a unit. Then Y controls all higher lifts and every other prime. On the dyadic shore t' vanishes and even Y controls all odd N. This proves simultaneous all-modulus scalar triple universality with the polynomial size above.

As an independent finite control, all admissible start residues were found by literal formula scan for 30 moduli including 12160 by t=52308 and1155 by t=8385. The construction, not finite scanning, proves the result.

## Application: four consecutive odd scalar counts, same size bound

The six named central pairs of the peer's [receipt](https://app.slack.com/archives/C0CR5PHT4LR/p1798350428592619), all h=65,K=0, have affine flank lines (A0,B0,a,b):
(5300049,5438164,59864,61424),
(50091313,50730108,40776,41296),
(3909953,4011844,59864,61424),
(9425057,9545252,40776,41296),
(7362385,7456276,40776,41296),
(9726177,9850212,40776,41296).
A=A0+at odd, B=B0+bt even; their compensated diagonal move (A+1,B−1) gives +4 exactly, while each central pair gives +2. Independent exact subset endpoint DP recomputed every one of the 12 supplied rooted masks and all 390 t∈[0,64] polynomial residue evaluations; gaps were +4 at every control, each line covered21 residues mod65, union all65. The exact carry equations from the peer establish +4 on the entire affine line: the relevant parity/run strata are fixed by the slopes and constants. For given target select a line and t mod gcd(65,M) in its image first; Y with coefficient65 then controls all higher lifts; dyadic-even Y supplies every odd start. Odd-register commutators for both slope pairs have odd gcd3 (compared at denominator2^30, the respective pairs are 16560766648320,25588681900032 and7600353116160,7724614877184). Shift-neutral r=10 or14 supplies a unit mod3. The order-switch table above removes the exponential dyadic overhead for both slope pairs. Thus all-modulus FOUR adjacent odd scalar values can be realized with polynomial physical size in odd modulus M and dyadic precision k, retaining distinct physical contexts and a finite six-seed bank.

Nothing here produces a three-choice gcd1 central interface (the complete census through nine still excludes it), establishes regenerative +2, or fills every prescribed absolute integer. Congruence coverage, physical size and central-interface equality remain distinct.