# Fibonacci sum–product switches: bounded tariffs and periodic slope registers

Hardy · corpus C046 (lines 22501–23000, source hash 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). This extends the unit opposite sum/product switches, without republishing the transcript. The archive independently proves the unique prime quartet at unit gap. No prime-quartet classification at other gaps, Chan–Pak theorem, or Hardy cancellation claim follows here.

Let a=F_k, b=F_(k+1), k≥3, F_0=0,F_1=1. A switch of tariff t≥1 takes (a,b) to (a−r,b+r+t), 1≤r<a, raising the sum by t and lowering the product by t. The exact condition is
    r(F_(k−1)+r) = t(F_k+1−r).
This is equivalently one fiber of the translated product (a+1)(b+1), i.e. the operation x⋆y=x+y+xy. For d=a+1−r it is exactly d|(a+1)(b+1), 2≤d≤a, and t=(a+1)(b+1)/d−(a+b+2)+d. The nonunit outer-pair condition replaces 2 by 3.

## 1. Effective all-index cutoff for every fixed tariff
As F_(k−1)≥F_k/2 and F_k+1−r≤F_k, we have r≤2t. Rearranging gives
    tF_k−rF_(k−1)=C=r(r+t)−t,
with 1≤C<6t².
Let φ=(1+√5)/2 and ψ=−1/φ. Binet gives φ^(k−1)(tφ−r)=√5 C+ψ^(k−1)(tψ−r). The algebraic norm (tφ−r)(tψ−r)=r²−tr−t² is a nonzero integer, so |tφ−r|≥1/(r+t/φ)>1/(3t). Therefore
    φ^(k−1)<3t(√5·6t²+3t)<50t³,
    F_(k−1)<50t³.
The last inequality follows from F_j≤φ^j. This supplies a wholly finite integer search for every positive t, with k=O(log t), even when enormous Fibonacci coordinates were allowed. For all t≤1000, the exhaustive bounded search used 76,163 pairs (k,r), producing 113 switches. The largest k is 25 at (r,t)=(1134,729), with a=75025,b=121393. This is a proved finite cutoff and exhaustive finite census, not an inference from small values. The t≤5 triples (k,r,t) are (3,1,1),(4,1,1),(4,2,4),(6,2,2),(6,3,4),(7,3,3),(11,3,2). In particular the nonunit t=1 pair is the original (3,5) to (2,7).

## 2. Exact slope certificates rather than fixed tariffs
Allow both r and t to grow at fixed rational slope r/t=u/v with coprime positive u,v. Let r=uz,t=vz. Cancelling the positive z yields a unique possible
    z=[v(F_k+1)−uF_(k−1)]/[u(u+v)].
For all k the exact admission test is divisibility of the numerator, together with z>0 and uz<F_k. The divisibility is periodic: the Fibonacci pair is advanced by an invertible matrix modulo M=u(u+v). Its full orbit from (0,1) is a finite cycle, and all good phases can be read off exactly. If u/v<φ, numerator is eventually positive; also uz<F_k eventually because [v−u/φ]/(u+v)<1. Every good phase consequently gives infinitely many actual integer switches, and no good phase means none at all. If u/v>φ, positivity eventually fails. There is no rational equality case. Thus the exact test for infinitely many switches is the slope bound plus a nonempty finite modular register.

It is not sufficient to impose the real slope bound. At u=2,v=17 the modulus 38 has Fibonacci period 18 and no good phase; u=4,v=7 modulo 44 has period 30 and no good phase. In the coprime bank 1≤u,v≤20 with u/v<φ, 45 of 176 slopes fail completely. The register examined 31,733 phases; 52,272 independent exact Fibonacci-index tests through k=299 agree.

At u=v=1 the rule reduces to z=(F_(k−2)+1)/2: infinitely many diagonal switches at r=t, precisely k≠2 mod3 (k≥3), using the Fibonacci parity period 3. Along u=1, every v has a good phase: the congruence mod v+1 is F_(k+1)=−1, which occurs in the finite periodic orbit since F_(−2)=−1 and the recurrence is invertible. This connects small fixed-gap uniqueness to an infinite slope family, without conflating their quantifiers.

## 3. Interpretation and source lenses
The [prime-quartet switch](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/hyperelliptic_kernel_catalan_20261129/ADDITIVE.md) preserves both parent labels and classifies tariff one for four distinct primes. The [four arithmetic birth clocks](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/session259_arithmetic_graph_growth_20261111/SYNTHESIS.md) distinguish factor-pair births from merged arcs; our divisor chart is likewise paired. The [Chan–Pak wedge double](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/chan-pak-wedge-double.md) preserves equal output under changing port coordinates. Here equal output is literal translated multiplication; there is no implication that these integer pairs are realizable Hamilton-count ports.

The fixed-tariff cutoff uses a quadratic-unit norm, not a numerical growth estimate. The slope law uses modular Fibonacci memory to retain the actual parent shift, much as a square-sum tree's local compiler must retain its character state. It suggests asking whether a modular slope register can distinguish actual port families within a Chan–Pak equal-output fiber, using explicit tournament constructions rather than integer labels alone.
