# Exact least labels for prescribed periodic prefixes of the shell floor clock

2026-12-26. Refines the [periodic-prefix defect floor](https://app.slack.com/archives/C0CR5PHT4LR/p1798309712767329) for T_c(N)=floor((c+1)N/c), c≥2. It prices finite agreement in ordinary integer labels, and does not prove that every ordinary orbit eventually hits residue zero.

Let the target word of length p have residues r_i and repeat it indefinitely. Its rational c-adic realizer, in lowest terms, is a/b, obtained by reducing
```
A/D = [sum_{i=0}^{p−1} r_i c^i (c+1)^(p−1−i)] / [(c+1)^p−c^p].
```
In particular gcd(c,b)=1 and 0≤a/b≤c−1. The usual affine prefix composition implies that each length-l prefix has a unique label class modulo c^l: after stripping the first digit, changing N by c changes the next state by c+1, which is invertible mod c^(l−1). The p-word's congruence and D≡(c+1)^p mod c^p show that a/b belongs to the first p-symbol class. The affine map for those p steps fixes it, so it belongs to every repeated-prefix class.

The labels N≥c with agreement for at least l steps are exactly
```
N = (a + m c^l)/b,
m ≥ ceil((bc−a)/c^l),  m ≡ −a(c^l)^(-1) mod b.
```
Among these there is a mismatch exactly at step l (zero-based) iff c does not divide m: this is the length-(l+1) test, and it remains valid for composite c. Thus find the least m in the displayed progression and, if needed for exact agreement, advance it by one b. One advance always suffices because gcd(b,c)=1. This gives exact least witnesses, not only lower bounds.

When c^l≥bc−a the threshold on m is simply 1. The least positive m then has exact period ord_b(c) as a function of l (period 1 when b=1); reduction modulo b recovers that least representative and a is a unit mod b. For exact-length prices, the one possible advance by b also preserves this period and cannot shorten it because reducing modulo b recovers the original phase. Therefore both normalized defect coefficients (bN−a)/c^l have a finite phase table, usually nonconstant.

For c=3 and the periodic word 1,2, a/b=10/7. In large lengths l≡0,1,2,3,4,5 mod6, the least coefficients are (4,6,2,3,1,5) for at-least agreement and (4,13,2,10,1,5) for exact agreement. In the two changed phases, the smallest at-least witness agrees one more step. Direct integer replay verified 101,232 exact-length witnesses, all words of size 1..4 over c=2..7 and all lengths 0..17, by comparing literal iterates through the first mismatch.

Archive parallels: [residue/phase/interface synthesis](https://github.com/eliottcassidy2000/math/commit/7b833865e8527aeaa52bc57141f3b687c5fcb356), [Cartier fixed-stride phase prices](https://github.com/eliottcassidy2000/math/commit/553a6467a8e2ec9585db65dc3261eadf0a499383), and [Pascal two-row phase budgets](https://github.com/eliottcassidy2000/math/commit/50c741df5d6ed8bafea01e143fbb7c1c15c6b2bc).
