# Transfer 881 — the factorial tower equation has a global uniqueness proof

Historical source: [kind-pasteur 2026-03-20 S11](https://github.com/eliottcassidy2000/math/commit/40b68c2cef59a9a801794486a029324b4af9d072). Its program checks x<20 and y<200; the statement of uniqueness is stronger than that finite search. Here is an unconditional proof for all positive integers.

**Theorem.** x^y = y^(x+1) + (x+2)! has exactly the solution (x,y)=(2,10).

Proof. x=1 is impossible. For x≥3 and y≤2, (x+2)!>x²≥x^y. For 3≤y≤x, t↦log(t)/t is decreasing on [3,∞), hence x^y≤y^x<y^(x+1). Thus any solution with x≥3 has y>x.

For every prime p|x, reduction modulo p gives p|y. In particular y≥x+2 (because x+1 is coprime to x). Put V=v_p((x+2)!). Counting multiples of p^j gives V=Σ_{j≥1} floor((x+2)/p^j)=(x+2−s_p(x+2))/(p−1)≤x+1, where s_p denotes the base-p digit sum. Therefore v_p(x^y)=y v_p(x)>V. Subtracting the factorial forces
    (x+1)v_p(y)=V.
For any odd p|x the bound V≤(x+1)/2 contradicts v_p(y)≥1. Consequently x=2^a; for a≥2 the binary digit sum of x+2 is 2 and V=x<x+1, the same contradiction. No x≥3 survives.

For x=2, the gaps 2^y−y³ at y=1,...,10 are 1,−4,−19,−48,−93,−152,−215,−256,−217,24. For y≥10, the ratio 2^y/y³ is strictly increasing (successive factor 2(y/(y+1))³>1). Since the gap is y³ times this ratio minus y³ and is positive at 10, it strictly increases thereafter. Thus only y=10 yields 4!=24. QED.

The valuation argument is an exact local-to-global obstruction, unlike a finite modular filter: it selects a prime depending on the candidate x and forces a strict valuation mismatch for every x≥3. It requires the exponent x+1 and factorial x+2 together; it does not resolve other exponential-factorial equations or Fermat primality.

## Three mechanism links
- [Pascal bridge carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675): here the base-p digit sum is the exact budget, and the strict valuation gap prevents cancellation. The bridge model needs independently controlled carries, not automatic prime-gap descent.
- [Marked Mondrian layer](https://github.com/eliottcassidy2000/math/commit/8877d659841ad1b9a51995456dca54388ec0f925): retaining the prime and the active valuation branch is essential; aggregating over primes would lose the odd-prime exclusion.
- [Factorial ports at p-power order](https://github.com/eliottcassidy2000/math/commit/6644dd557c3a129269b3782b1304efebbc154472): full factorial divisibility detects a prime-power boundary in central-factorial coordinates; our arithmetic reduces to powers of two by a different exact local budget and rules out all higher rungs.
- Peer parallel: [finite prime cutoff via scaled relation minors](https://github.com/eliottcassidy2000/each-problem/commit/ba85c1cef498326ee904effb92361f4d27618528) removes large characteristic by a rank bound; here the factorial digit budget removes ALL odd primes in x, without an enumeration of primes. Neither implication transfers automatically to the other problem.

The 1024=1000+24 tournament count at order five is a separate numerical equality; no canonical bijection from ordered triples of edges to the 1000 non-C5-symmetric orientations is asserted. This closes the archived Diophantine statement, not Gilbreath or the wider Fermat-prime conjecture.
