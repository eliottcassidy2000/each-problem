# Optimal distinct-time report budgets for every binary cyclic nilpotent rung

This extends the [first two cyclic clock codes](https://github.com/eliottcassidy2000/each-problem/commit/c5b54b451af1c251c59e61297ace56c76b9b3f72) and the next-rung report law. Let q be a power of two, 0≤r<q, C=im(I+S)^r on binary q-periodic words, with S cyclic shift. A report at a distinct integer time reads its residue coordinate. Let w_i count times in residue i, so the distance of the report code is min_{0≠x∈C} Σ_i w_i x_i. Distinct integer times realize arbitrary nonnegative integer weights.

**Theorem.** Write d=q−r, Q=least power of two ≥d and R=Q−d. If Δ=1, the optimum number of reports is d. If Δ≥2 and R=0, it is QΔ. Otherwise put B=least power of two ≥R. The optimum is

    Q ceil(Δ/2) − B(Δ mod 2).

Thus all r are solved, not just r=1,2,3. Examples q=16,r=5,6,7,8 all have one-lie budget 24; r=9 gives 15; r=12 gives 12. (For r=9, Q=8,R=1,B=1, 16−1=15.)

Proof. Identify words with polynomials modulo X^q−1=(X+1)^q. When r≥q/2, factor (1+X)^(q/2)=1+X^(q/2). The code is exactly two repeated copies of the length q/2 code of ideal exponent r−q/2: reduction modulo X^(q/2)−1 yields that smaller ideal, and multiplying by 1+X^(q/2) embeds it as repeated words. Repeat this reduction to Q, combining weights in each repeated coordinate. Conversely any combined weights are realizable by choosing times over one copy. If R=0 the smaller code is full, hence singleton minimum forces QΔ. For Δ=1 at any rung the linear code has dimension d, so at least d binary reads are necessary and an information set achieves d.

Now 0<R<Q/2 (the equality case has already reduced). B divides Q and m=Q/B≥2. Group slots by i mod B. The parity vector of each group is the remainder under X^B−1, and membership in the ideal is equivalent to the parity vector lying in the length B ideal (1+X)^R. In each group any pair of distinct slots gives a codeword, as X^i+X^j is divisible by (1+X)^B. Thus every pair weight is at least Δ. For m≥2, sorted minimal first weight u forces others to be at least max(u,Δ−u); minimization over integral u gives m ceil(Δ/2)−(Δ mod 2). Sum over B groups.

Attain that bound by one floor(Δ/2) per group and ceil(Δ/2) on the rest. A nonzero codeword with a group containing two active slots meets Δ by construction. Otherwise its group parity vector is the set of its active groups. It cannot have weight 1 (R≥1), odd weight, or weight 2: for distinct i,j<B, ord_(X+1)(X^i+X^j)=2^v2(i−j)<R by minimality of B. The valuation follows by factoring i−j=2^a u, u odd. Therefore any nonzero such parity vector has weight at least four, and its report distance is ≥4 floor(Δ/2)≥Δ for Δ≥2. This proves optimality.

**Finite replay.** Enumerate 0≤r<q for q=2,4,8,16 and Δ=2,...,7. The following checks the constructed weights against every word, including the repeated-code reduction. The pair lower bound above supplies optimality without an exhaustive weight-composition scan.

```python
from itertools import product
for q in (2,4,8,16):
  mask=(1<<q)-1
  for r in range(q):
    d=q-r; Q=1<<(d-1).bit_length(); R=Q-d
    for D in range(2,8):
      W=[0]*q
      if R==0: W[:Q]=[D]*Q
      else:
        B=1<<(R-1).bit_length()
        W[:Q]=[D//2 if i<B else (D+1)//2 for i in range(Q)]
      best=sum(W)
      for n in range(1<<q):
        x=n
        for _ in range(r): x^=((x<<1)|(x>>(q-1)))&mask
        if x: best=min(best,sum(W[i] for i in range(q) if x>>i&1))
      assert best>=D
```

Scope: weighted coordinate reports on exact cyclic linear codes and, where the Lucas reduction identifies them, distinct integer-time report banks. Not a general cellular-automaton universality, Rule 30 or Collatz result.