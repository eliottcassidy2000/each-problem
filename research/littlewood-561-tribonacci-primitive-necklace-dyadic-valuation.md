# Primitive tribonacci necklaces: exact dyadic valuation away from a two-term tie

Cycle pass 561, index 297: [Kind-Pasteur S107h](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f). The archived Newton traces L_3=7, L_5=21, L_8=131 and L_n=3T_n+4T_(n−1)+T_(n−2) are correct. But equality to the two forbidden tournament H counts is not a proof of unattainability; integer trace is also not always the floor of the real Pisot power. The exact [trace/Pisot rounding](https://github.com/eliottcassidy2000/each-problem/commit/59f8f0427f7956ccafcfa1ebc4a2dc15ef4959e0) and [ternary support](https://github.com/eliottcassidy2000/each-problem/commit/04d27c1fb770a4f8c99549a2ba92892c3e95358b) were carried forward earlier. Here the trace is lifted to primitive cyclic words, with an exact 2-adic transition.

## Result

Let L_n be the Newton trace of x³−x²−x−1 (L_0=3,L_1=1,L_2=3). A(n)=(1/n) sum_{d|n} μ(d)L_(n/d) counts primitive binary necklaces with no cyclic run 000. Indeed a cyclic word avoiding 000 has at least one 1; the three-state automaton recording the length of the terminal zero run gives bijectively one based closed walk per word. Its adjacency matrix is the tribonacci companion M. Möbius inversion by exact rotational period yields A(n).

For n=2^j m, m odd, j≥5, set q=j−4,
a=∑_{p|m} v₂(p+1), b=∑_{p|m} v₂(p²−1), sums over distinct primes (zero for m=1). Then

**v₂(A(2^j m)) = j−2+b+min(0,q−a), if q≠a.**

At q=a the valuation is at least j−1+b, and the excess is genuinely variable. In particular v₂(L_(2^j m)−L_(2^(j−1)m))=2j−2 for every odd m and j≥5. The spectrum of primitive orbit counts is governed by a Jordan-totient race, not by independent prime-factor divisibility of the traces.

## Proof

Use M=[[0,0,1],[1,0,1],[0,1,1]], determinant 1. U=M⁸ and U−I=[[12,24,44],[20,36,68],[24,44,80]], all entries divisible by four. Put B=log U via the convergent matrix series in Q₂; B has entries divisible by four and tr B=log det U=0. Direct modular computation gives

B mod 1024 = [[196,784,916],[132,980,676],[784,916,872]],
tr B² ≡128, tr B³ ≡384 (mod 1024).

For verification, the first four log terms suffice modulo 1024: 2h−v₂(h)≥10 for h≥5. Divide each A^h by the power of two part of h exactly and invert its odd part modulo 1024. Thus both traces have valuation 7.

For t=2^q u, the trace difference L_(16t)−L_(8t) is sum_{r≥2} c_r 2^(qr) u^r, where c_r=(2^r−1)tr(B^r)/r!. Both c₂ and c₃ have valuation 6; for r≥4 the entrywise divisibility gives v₂(c_r)≥2r−v₂(r!)≥r+1. Now set u=m/d and take the Möbius sum over d|m; the numerator 2^j m A(2^j m) is exactly

Σ_{r≥2} c_r 2^(qr) J_r(m),  J_r(m)=Σ_{d|m} μ(d)(m/d)^r.

Because m is odd, Euler factorization gives v₂(J_r)=b−a for every odd r, and ≥b for every even r (equality at r=2). Thus the first two competing valuations are 2q+6+b and 3q+6+b−a. Every even r≥4 has valuation at least rq+r+1+b, strictly above the quadratic term since q≥1. Every odd r≥5 has valuation at least rq+r+1+b−a, strictly above the cubic term. The 2-adic series converges, so if the first two valuations differ, the minimum is exact. If equal, their sum raises valuation by at least one and every remaining term is also higher. Divide by 2^j m and substitute q=j−4. The direct trace difference applies the same two-term comparison with all J_r replaced by odd m^r, so its quadratic term is strictly lowest.

## Replay

The exact modular recurrence tests cover 1000 pairs (odd m≤199, 5≤j≤14), including 99 ties. First tie excesses, as (m,j,extra above j−2+b), are [[3,6,1],[5,5,1],[7,7,1],[9,6,2],[11,6,2],[13,5,1],[15,7,1],[17,5,4],[19,6,1],[21,9,1],[23,7,3],[25,5,1]]. Exhausted 65534 named binary words at lengths 1 through 15; directly counted admissible words matched L_n. The tie excess at m=17 is four, whereas m=3 gives one.

A modular replay needs only repeated squaring of M modulo 2^100, then for each tested (m,j) compute
```
num = sum_{squarefree d|m} (-1)^omega(d)
            * (trace(M^(2^j*m/d)) - trace(M^(2^(j-1)*m/d)))
actual = v2(num) - j
expected = j-2 + b + min(0,j-4-a)
```
All non-ties match and all ties exceed expected. The modulus is far above the tested valuations. The proof is independent of this cutoff.

## Bridges

* [Connected-root primitive-necklace Euler product](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/a000568-connected-root-clusters-primitive-necklace-euler-product.md) separates a cyclic orbit count from based presentations. Here the three-state trace counts the latter exactly.
* [Jordan layer of the invariant mean](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/01-canon/theorems/THM-892-invariant-mean-qs-closed-form.md) uses the quadratic Möbius transform; the new third moment is needed before the crossover.
* [Rule118 winding primitive necklaces](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/hardy-rule118-clock-winding-primitive-necklaces.md) uses trace roots and a marked period, rather than conflating density and exact period.
* The peer [nonlinear exponent deck](https://github.com/eliottcassidy2000/math/commit/5eeb26deae4091f8930d5abb3b8d4686b5da0ee6) shows an isometry can forget additive coincidences. The analogous warning here is that separate trace valuations are not enough to determine the Möbius sum: it sees the two different Jordan layers.

Next: at q=a, compare the normalized odd parts of J₂ and J₃ with the higher log coefficients to isolate the tie. No implication to Collatz convergence or forbidden H beyond the verified arithmetic coincidences is asserted.
