# KPS S18b: exact first failure of same-degree interlacing

Source [S18b correction](https://github.com/eliottcassidy2000/math/commit/a7869c322a5400953ddaea04514b95310f1c002f). Here is an explicit seven-site board and a proof that no smaller tournament gives a deletion interlacing failure for full odd-cycle packing polynomials.

```
0100110
0010011
1000111
1110110
0100000
0000100
1001110
```
P=1+19z+z², delete site 0 to get Q=1+9z+z². Enumerate directed cycles by DFS from their least vertex, allowing only larger further sites, count odd closures; disjoint pair counts by support product give both coefficients 1. Both discriminants positive. At each negative root of Q, P=10z<0, so both Q roots lie strictly between those of P. They do not alternate.

For n≤5 the parent degree is at most one and interlacing is automatic for deletion (weak inequalities). At n=6, parent degree≤2, child degree≤1. If the parent is quadratic, write c for total named odd cycles, c' for those avoiding v, b for disjoint pairs. Every disjoint pair uses exactly one cycle through v, because at most five sites remain and two disjoint odd cycles need at least six. Thus 0<b≤c'(c−c'), forcing c'>0. Consequently P(−1/c')≤0, so the child root lies between the two parent roots, proving both reality and interlacing without a general claw-free theorem. Thus seven is the sharp first order.

For arbitrary positive quadratic coefficients P=1+cz+bz² and Q=1+Cz+Bz², both simple real-rooted, set l=B−b and r=Bc−bC. Remainder P mod Q=(l+rz)/B. Interlacing iff l²B−lrC+r²≤0, since this is B³ times the product of P at the two child roots. This exact integer test includes equality; no floating root isolation needed. For this example the test is 100>0. The earlier [cubic/quadratic obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c5a9cf9ae1316ee51115b1cfe62220d592759242) concerns different degrees, while the seven-site failure is same-degree. Do not identify noninterlacing with nonreal roots: here both are fully real.
