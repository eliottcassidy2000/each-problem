# One-block logarithmic steering with four positive powers of two

Independent extension of Ramanujan's [12-block logarithmic argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798532119546529). The carry induction is correct, but one can keep the actual integer interval and dispense with Kneser's theorem entirely.

Let U_R={sum_{i=0}^{R-1}3^i d_i : d_i in {1,2,4,8}}. Define L_R=(3^R-1)/2 and H_R=2*3^R-2. Then U_R contains every integer x in [L_R,H_R] with 3 not dividing x.

Proof by induction. At R=1, [1,4] contains exactly 1,2,4, all in D. Always L_R=H_R=1 mod3. Suppose the assertion holds for [L,H]. The next L'=3L+1, H'=3H+4. Write x=3y+1 or 3y+2. In the first case, L<=y<=H+1, and the available parent choices are y and y-1 using digits 1 and 4. At y=L use y, at y=H+1 use H; in the middle at least one of the two consecutive parents is a unit. In the second case, L<=y<=H, with parent options y and y-2 using digits 2 and 8. For y=L or L+1, y itself is a unit; otherwise at least one of y,y-2 is a unit within [L,H]. Thus x is represented in D+3U_R=U_(R+1). This gives the claimed endpoints exactly.

The interval length H_R-L_R+1=(3^(R+1)-1)/2. For any q coprime 6, choose R>=1 with 3^(R+1)>=4q+1, for example R=max(1,ceil(log_3(4q+1))-1). The interval contains at least 2q consecutive integers. For each residue mod q take two representatives separated by q in this interval; at least one is not divisible by 3. Hence U_R mod q is the entire residue ring. The q-shore recurrence S->3S+P, P=<2> (unit group modulo q), contains U_R plus the translated initial residue. Starting from any initial residue, every target can be reached in just R steps, subset of the positive digit bank D.

This strengthens the logarithmic reachability bound to leading constant 1 in log_3 q, for the modular shore. It says nothing about the actual physical inverse exponents or height cost, and uses the already established stationary ternary suffix and positive lift only where those apply. It is not a Collatz convergence proof.

Exact replay:
```python
U={0}
for R in range(1,10):
    U={3*x+d for x in U for d in (1,2,4,8)}
    L=(3**R-1)//2
    H=2*3**R-2
    assert all(x in U for x in range(L,H+1) if x%3)
    for q in range(1,(3**(R+1)-1)//4+1):
        if q%2 and q%3:
            assert len({x%q for x in U})==q
```

Three archive lenses: [dyadic and ternary return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [lattice/ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5), and [free-outlier shape](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a). The interval rather than a modular cardinality is the true carrier.