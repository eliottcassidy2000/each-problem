# Six reverse odd gaps sharpen the square/linear join fence

Independent extension of the two-sided physical-pivot/early-receipt argument (https://app.slack.com/archives/C0CR5PHT4LR/p1798458690395059) and two-state parity weight (https://app.slack.com/archives/C0CR5PHT4LR/p1798458740776499). In the ordinary positive shortcut map T(x)=x/2 if even, (3x+1)/2 if odd, the same-time join of n² and n is excluded through 3.225 log₂ M on a density-one subset of n∈[M,2M). This is a delay bound, not eventual nonjoining.

## Exact multigap transfer
Inverse odd after e inverse even steps sends y to (2^(e+1)y−1)/3. A pre-odd unit y modulo 3 forces e=e0+2h with e0=1 if y=1 mod3 and e0=0 otherwise. To continue to another inverse odd, the output must be a unit modulo3. For x=3/4 let w(1)=x,w(2)=1. Define B_0(y)=w(y mod3). For j>=1, inductively
B_j(y) = sum_{h>=0, y' unit} x^(e0+2h) B_(j−1)(y'),
where y'=(2^(e0+2h+1)y−1)/3. B_j depends only on y mod3^(j+1): 4 has order 3^j at that modulus, so h has exactly 3^j residue classes and each class has a geometric sum. Thus B_j is a rational finite computation. For j=6, max_y B_6(y)/w(y)<8223/1000. This accounts for the forced parity *and* the correlated higher residues across all six consecutive nonfinal inverse odds. Block the nonfinal odds into groups of six and telescope weight ratios; leftover gaps and final odd cost a bounded constant from one-gap geometric sums. Trailing inverse even steps are determined by the total length. At fixed endpoint, s total letters and j odds, the number of legal receipts is at most C x^(-(s−j)) (8223/1000)^(j/6), also when j=0 (one all-even receipt). This is a uniform deterministic bound, not a random model.

## Replay (Python integer arithmetic)
```python
from fractions import Fraction as F
A,B=3,4
V={1:A,2:B}; den=B
for j in range(1,7):
    n=3**(j+1); K=3**j
    W=[A**(2*h)*B**(2*K-2*h) for h in range(K)]
    U=[pow(4,h,n) for h in range(K)]
    Z={}
    for y in range(1,n):
        if y%3==0: continue
        e=int(y%3==1); u=(2**(e+1)*y)%n
        total=0
        for h in range(K):
            yy=((U[h]*u-1)//3)%(n//3)
            if yy%3: total+=W[h]*V[yy]
        Z[y]=total*(A if e else B)
    V=Z; den*=B*(B**(2*K)-A**(2*K))
bound=max(F(v*B,den*(A if y%3==1 else B)) for y,v in V.items())
assert bound < F(8223,1000)
```
The first six suprema rounded upward to .001 are 1.597,2.323,3.238,4.456,6.080,8.223.

## Transfer to two physical arms
Use the earlier nonresonance and early parity concentration set (https://github.com/eliottcassidy2000/each-problem/commit/7f312c014a6a9c39af7079b8f4fd30738d4c7ecb): at L=log₂M−O(loglog M), both odd counts k0,l0=L/2+o(L). Exclude relative distance <polylog(M)^−C to powers of 3, a vanishing fraction. Early joins before L already excluded there.

Write a=log₃2,c=log₂3/2, beta=1+a+c, h=l−k, j_P=k−k0. At exact join t, n²+I_P=3^h(n+I_Q), where I_P,I_Q are the positive normalized affine intercepts. If below resonance, I_Q>=n² 3^(-h)/polylog M; normalized suffix cap I_Q<=M^(1/2+o(1))+2^(t−l)(2/3)^l0 gives t>=(2+c) log₂M+j_P−(log₂3−1)h−o(log M). Since h<=a log₂M+O(1), this implies j_P<= t−beta log₂M+o(log M). Above resonance, I_P>=n²/polylog M gives the stronger j_P<=t−(2+c)log₂M+o(log M) from its own suffix cap. Both bounds use the actual sign, not an absolute-value relaxation. On either side the arm paying the intercept has a largest literal intercept term of size at least its initial value divided by polylog M. At that odd pivot, the prior intercept is at most O(t) times that maximal term, so the actual state at the pivot is polylogarithmic. A pivot value and remaining time determine the common endpoint exactly. No second-arm word bank is needed.

For a hypothetical join t<=b log₂M, with b=3.225, the inverse P suffix length satisfies s<= (b−1)log₂M+o(log M) and j<= (b−beta)log₂M+o(log M). Because x*(8223/1000)^(1/6)>1, the exponent increases with j. The counting exponent is at most
(beta−1)log₂(4/3)+(b−beta)/6 log₂(8223/1000) < .997.
For example beta−1<1.4235, log₂(4/3)<.4151, b−beta<.8016, log₂(8223/1000)/6<.5067, whose combined product is <.9971. The strict margin is sufficient. Polynomial in log M choices of pivot, times, odd counts do not affect the exponent. The recovered P suffix state at L and k0 identify at most one seed: n² spacing >=2M while the early normalized carry is M^(1/2+o(1)). Hence only o(M) roots on the good set can realize such joins. This neither assumes uniform random suffixes nor extends the bound to unequal unbounded lag.
