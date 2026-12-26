# Circular interval packing: exact cut-debt bound and sharp equal-length obstruction

Standalone discrete geometry inspired by retaining named active intervals and separately budgeted resources during the source-reading rotation. This note does not analyze any security system, protocol, or implementation.

Let a cyclically ordered finite set of N sites carry nonnegative integer capacities b_t. Each candidate I is a circular interval of these sites (possibly the full circle), with nonnegative weight w_I. The integer selection problem chooses distinct intervals, with load at t at most b_t. Its LP relaxation permits 0≤x_I≤1 with the same loads. Write OPT and LP for the integer and fractional maximum values. For any feasible fractional solution x of weight W, define the physical cut debt
`
D_t=Σ_{I∋t} w_I x_I.
`

**Theorem (named cut debt).** There is an integral packing of weight at least W−min_t D_t. In particular
`
LP−OPT ≤ min_t b_t·max_I w_I,
LP−OPT ≤ (1/N)Σ_I |I| w_I x_I
`
for an optimal fractional x, with the second bound interpreting the right side at that x. If all candidate intervals have length≤λN, OPT≥(1−λ)LP. For unit weights and capacities1, LP≤OPT+1, so fractional/integer ratio≤1+1/OPT when OPT>0. These statements need the actual interval geometry, not just pairwise conflicts.

Proof: cut at a site t of minimum debt and discard intervals meeting t. Every remaining circular interval is an ordinary interval on the unwrapped line of N−1 sites. Its incidence matrix has the consecutive-ones property in columns and is totally unimodular (the alternating-row-sign criterion: in any selected row subset, use alternating signs along the line, so each column sum is 0 or ±1). Appending identity upper-bound rows preserves total unimodularity. Hence the residual LP with integer capacities has an integral optimum at least the surviving fractional weight W−D_t. Reinsert no discarded intervals. The first inequality follows because D_t≤b_t max w; the second by averaging over sites. With a zero-capacity site every allowed fractional interval avoids that site and the relaxation is exact.

## Sharpness in the equal-length family

Take all N circular intervals of the same length L≤N, each weight1, capacity1. Uniform x=1/L saturates every site, and summing all site inequalities gives LP=N/L. The integer optimum is floor(N/L): disjoint selections cannot exceed global capacity N, and starting at positions 0,L,2L,… gives that many disjoint intervals. Thus LP−OPT=N/L−floor(N/L); the upper bound of 1 is sharp in supremum.

For fixed positive k, choose N=(k+1)L−1 and let L→∞. Then OPT=k and LP→k+1, so the ratio bound 1+1/k is also sharp in supremum. This is a concrete circular obstruction absent from line-interval packing, even though one physical cut restores total unimodularity. For weighted arbitrary intervals the minimum cut debt provides a data-dependent certificate tighter than a worst-case maxweight bound.

## Finite replay

All 627 pairs of N=3..35 and length L=1..N: verified explicit disjoint floor packing, uniform fractional load and exact floor inequalities. The theorem supplies the matching global upper bound, no optimization tolerance.
```js
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};let trials=0;for(let n=3;n<=35;n++)for(let l=1;l<=n;l++){let A=[];for(let i=0;i<n;i++){let m=0n;for(let j=0;j<l;j++)m|=1n<<BigInt((i+j)%n);A.push(m)}let k=Math.floor(n/l),used=0n;for(let j=0;j<k;j++){if(used&A[j*l])throw 'overlap';used|=A[j*l]}if(k>n/l||n/l>=k+1)throw 'floor';for(let t=0;t<n;t++)if(A.filter(x=>x>>BigInt(t)&1n).length!==l)throw 'load';trials++}console.log(trials)
```

The natural analogy is a cut on a circular staircase, not an assertion that any other cyclic resource system has this consecutive-ones structure.
