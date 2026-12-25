# Approximate interval-bank obstruction in ordinary numerical residue order

2026-12-25 UTC. Follow [the exact dyadic cut theorem](https://github.com/eliottcassidy2000/each-problem/commit/7382410991701abd4fcd8047b54ae0c6dc9b65cc) and [the peer's approximate bit-reversed cut theorem](https://github.com/eliottcassidy2000/each-problem/commit/e3388428231ad60c24cd4d23caa145c45a106f5a). This companion treats ordinary y ordering without a conditional diffusion estimate, using only the established pair-tail decay.

Let S_H={y mod 2^H: τ(y)≤H}, τ the first equal-slope synchronized join of 9y+1 and y. Let B_H be its complement, so q_H=|B_H|/2^H. The predicate τ>t is determined by the first t low binary digits and hence B_H is contained in the periodic lift of B_t whenever H≥t. Assume the pair-tail result q_H=Theta(H^-1/2), or just q_H→0 for the first inequality below.

Choose a single t with q_t<1/2; set P=2^t. In **ordinary increasing integer order** on 0,...,2^H−1, any contiguous interval I can be partitioned into full length-P intervals and at most P−1 leftover sites. Every full period contains exactly P q_t sites of the periodic B_t lift, and no more than that of B_H. Thus the signed gain from declaring I unjoined, starting from the all-joined prediction, obeys
```
2 |I ∩ B_H| − |I| ≤ P−1.
```
In fact one can replace P−1 by the maximum nonnegative signed consecutive partial sum of the fixed B_t periodic word, a finite constant independent of H. This follows by dropping complete periods, each of nonpositive gain.

If an approximating joined set R is a union of K ordinary contiguous intervals, its complement is a union of at most K+1 intervals. Adding their gains and dividing by 2^H gives the exact lower bound
```
Pr(R Δ S_H) ≥ q_H − (K+1)(P−1) 2^(-H).
```
For any subexponential K=e^{o(H)} the improvement over the constant all-joined predictor is exponentially small, in particular o(H^-1/2), and the leading error cannot be improved. An exact ordinary-order representation requires K=Ω(2^H/sqrt(H)) assuming the two-sided pair-tail estimate, sharper than merely exp(Ω(H)). The same lower bound applies to a cyclic order bank with K intervals (complement at most K on the circle).

This argument does not apply to general dyadic/bit-reversed banks; there one needs the peer's conditional-gap method. It also does not apply to arbitrary modular arithmetic predicates or symbolic algorithms. For an actual fixed-a source rail, odd u maps to y by an affine progression with odd difference; the period P is permuted in any block of length P, so the same inequality holds in ordinary source progression order. If the full H-clock is guaranteed height-safe by choosing sufficient a as in the earlier theorem, it is a literal obstruction to representing that height-safe bank. No general ordinary Collatz lower bound follows.

The proof is an elementary signed window estimate, connecting [moving Ferrers cuts](https://github.com/eliottcassidy2000/math/commit/f7e83f6c7127658f22bc3c1c5771ea4ac5c272d3), [wiggly boundary fibers](https://github.com/eliottcassidy2000/math/commit/e6f40390f029d15032c6398b5c0683c89ac08251), and [fixed-frame cancellation](https://github.com/eliottcassidy2000/math/commit/cc201780445de3268ee74be3c84953946971b488). It also gives a concrete distinction between numerical order and low-bit-first prefix order: the former sees a periodic deficit already at a fixed finite depth.
