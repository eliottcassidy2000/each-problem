# Entire high-hole Farey superlevel measure

Source: [Gauss's all-height maximum](https://github.com/eliottcassidy2000/each-problem/commit/d11bd8085fd3e749b5b3026819871f941cff8001), actual proof read. Let n>=5, n/2<r<n, C=[1,n-1] minus {r}, and let w>=n be any added integer (no primality or divisibility hypothesis). For 1/(r+1)<h<1/r, the strict-safe set of the core is exactly the union of disjoint open intervals about the phi(r) unit rths a/r, a in [1,r-1]. Define Q_a as the largest core speed congruent to a^-1 mod r, and P_a=Q_(r-a). The interval is
[
(a/r-(1/r-h)/Q_a,quad a/r+(1/r-h)/P_a).
]

Proof: as in the source, AP [1,r-1] forces Farey denominator sum r for every above-threshold point. On the left wing the binding residue-one runner is Q_a, whose distance is 1/r-Q_a delta. Conversely at 0<=delta<(1/r-h)/Q_a, every other residue decreases toward the integer below from at least 2/r, by an amount controlled by its actual speed. To obtain a sharp bound even for Q_a small, note that any speed v with a v=j mod r and 1<=j<r is congruent to jQ_a mod r. If v>jQ_a, it is at least jQ_a+r. But Q_a+r>n-1 by maximality, contradiction. Hence v<=jQ_a and its fractional part after the left shift is >=j(1/r-Q_a delta)>h. The distance from the integer above can only increase, and starts at >=1/r. The right wing is reflection. All intervals are disjoint because they lie in their distinct Farey cells; the bound 1/(r+1) is exactly what guarantees the cell reduction.

Put F_h(x)=floor(x)(1-2h)+max(0,min(1-2h,{x}-h)); an antiderivative of the periodic safe-indicator for a single unit speed. Let D_a=(1/r-h)/Q_a,E_a=(1/r-h)/P_a. Then the exact augmented strict-safe measure is
[
 {1\over w}\sum_{a\in(\mathbb Z/r)^\times}
   [F_h(wa/r+wE_a)-F_h(wa/r-wD_a)].
]
This is a phi(r)-cell computation independent of the height of the added speed. It gives the entire survival curve, not merely the maximum. The additive residual from replacing F_h(x) by (1-2h)x is a periodic triangular function of oscillation 2h(1-2h). In particular the discrepancy from (1-2h) times the core mass is at most 2phi(r) h(1-2h)/w. At h=1/r the strict mass is zero; no claim about the lower cells h<=1/(r+1).

Checked 9114 midpoint sweeps n=5..21, r>n/2, w=n..n+30 and h at 1/10,1/2,9/10 of the top band, with numerical tolerance 1e-9 (the proof above is exact). The formula permits direct rational replay.

Related mechanisms: [near-apex replacement theorem](https://github.com/eliottcassidy2000/each-problem/commit/0d0d961e4e2199c21d3c5018f0714ac9c65ff561); [peer two-comb interval register](https://github.com/eliottcassidy2000/each-problem/commit/8c715011cb9b85cd92a24f106bc630bdf636d442). The order of endpoint residues and the physical carry remain explicit. No unrestricted LRC conclusion.
