# A one-sided terminal majority clock and monotone atomic upper certificates

Credit [Shannon's single terminal bit and summable register](https://github.com/eliottcassidy2000/each-problem/commit/d7b0ada8f48033e40ed7d2df8647b320ac549d00), and the [shorter lifted majority clock](https://app.slack.com/archives/C0CR5PHT4LR/p1798677051800449). The previous bits converge to the failure indicator for each fixed i; they can still have false negatives at finite clock. A different threshold fixes that direction uniformly. Use the [physical 2000 coverage](https://github.com/eliottcassidy2000/each-problem/commit/24c5c6bc4b00e7a1923aace8a72f6cd16692b3dd) and [density-free atomic transfer](https://github.com/eliottcassidy2000/each-problem/commit/94e5b80e768f1bef0ff0ab739adce0b55a091c9e).

Let shortcut T halve even inputs and send odd x to (3x+1)/2. For i>=1, m>=0, put L_i=ceil(log2 i), u=5L_i+4m+1, C_u=2J_u-u, where J_u counts odd steps on the actual trajectory of 2000i. Set b_m(i)=1[C_u>m].

**Theorem.** Every finite bit b_m(i) dominates the nonconvergence indicator. If 2000i converges, b_m(i)=0 eventually. There is no dyadic lift needed. A lifted input 2000*2^k*i with known k has exactly the same terminal test at time k+u using C_(k+u)+k>m. Thus this compensated clock can have arbitrary diverging extra depth above the known k-prefix. This is a different observer from testing the sign of the uncompensated credit.

Let a_m(i)=min_{0<=j<=m} b_j(i) and
```
U_m = sum_(i=1)^m a_m(i)/[i(i+1)] + 1/(m+1).
```
Then U_m is a primitive-recursively computable rational sequence, monotonically nonincreasing, and U_m->nu(failures). Every finite value U_m is an upper bound on the entire atomic failure measure; Collatz is equivalent to lim U_m=0. In addition mu(failures)<= (2^44/50015625) U_m at every finite m. There is still no established rate forcing U_m to vanish.

## Proof of one-sided finite certification

Direct finite verification of starts 1..2000 reaches 1 (max shortcut stopping time 115 at 1161). A nonconvergent trajectory therefore has all states >2000. For y=2000i, any such prefix satisfies
```
2000 < T^u(y) <= y 2^(-u)(3+1/2000)^(J_u).
```
The integer comparison 6001^5 < 2^8*2000^5 gives log2(3+1/2000)<8/5. Consequently J_u >=(5/8)(u-log2 i), and C_u >=u/4-(5/4)log2 i >= m+1/4. Thus b_m(i)=1 for every nonconvergent input, not merely eventually. Contrapositively a zero bit is already a genuine convergence certificate, as otherwise the height inequality would fail. It certifies that some prefix state is <=2000; it need not show the particular hitting time of 1.

On a convergent trajectory, the shortcut cycle 1,2 has zero net majority credit and hence C_u is bounded above by a constant depending on that fixed trajectory. Since m->infty, b_m(i) eventually becomes zero. The k-prefix consists of exactly k known even steps, proving the compensated lift identity.

Each a_m(i) is pointwise decreasing and converges to the true failure indicator. It is bounded by 1. The terminal tail weights telescope to 1/(m+1). Monotonicity of U follows because the new term i=m+1 is <=1/[(m+1)(m+2)], exactly the reduction in the tail allowance, while all old terms can only decrease. Dominated convergence proves the limit. The finite coverage of all canonical roots by 2000i gives the equivalence; the atomic transfer gives the bound on mu. Neither the convergence theorem nor computability of the limit follows from computability of this decreasing rational sequence. A proof of U_m->0 would be an actual Collatz proof.

The clock coefficient 5 in the logarithmic starting-index term is chosen for the rational height bound 8/5. A better verified finite base improves the exact constant, and a rational lower than 5 but greater than log2(3)/(2-log2(3))≈3.819 is available by using that sharper height bound and choosing the threshold-growth term accordingly. These are costs for this sufficient height-only test, not a general lower bound on arbitrary orbit-testing algorithms.

Replay of finite base and strict inequality:
```js
let max=0,root=0;for(let n=1;n<=2000;n++){let x=BigInt(n),t=0;while(x!==1n&&t<10000){x=x%2n?(3n*x+1n)/2n:x/2n;t++}if(x!==1n)throw Error("base");if(t>max){max=t;root=n}}if(max!==115||root!==1161||!(6001n**5n<2000n**5n*256n))throw Error("bound");
```

The archive's [shared-majority Pascal bank](https://github.com/eliottcassidy2000/math/commit/8fbc430bfb9894392cc11463c2586a9d943fbce6) is a useful comparison: a majority score can read a named finite block without reading individual signs, but joint quotas require separate controls. The present majority score has one-sided soundness from the physical height inequality, not from an independent parity model.
