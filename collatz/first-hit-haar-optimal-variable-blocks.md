# Optimal short stopping rules for Haar Collatz inverse budgets

The [minimum-root block compiler](https://github.com/eliottcassidy2000/each-problem/commit/f2afa9d25570f57a14c8138c532b7868b8b7570d) and [the variable-block ceiling 2](https://app.slack.com/archives/C0CR5PHT4LR/p1798355029211619) price worst addresses. A different question has an exact finite answer: select a length K≥k≥1 by reading base-three digits until stopping, charge the unpaired cost c_k, and minimize expected cost divided by expected length for a Haar root. Horizon 6 already gives 5719/2871<2. The optimal ratio at horizon 12 is

    10001569 / 5295672 = 1.88863075356….

No eligible initial alternate is used. This is not an improved worst-address ceiling, a bound on the residues of all minimum roots, or a conclusion on ordinary Collatz convergence.

## Exact stopping proof

At a prefix x mod 3^k, stop for c_k(x)−λk or continue for the arithmetic mean of the three child values. Take the minimum of these two. There is no stop at level zero. At level K one must stop. The value at the root is min_policy E(C−λD), with C the cost and D the consumed depth. Each E D is positive, so the unique zero is the minimum ratio E C/E D. Randomizing cannot improve this value. To certify a candidate p/q, just evaluate the recursion at that rational and check that the root value is exactly zero. The code uses pairs of integer sums over terminal descendants rather than probabilities. It returns (5719,2871) and (10001569,5295672), respectively, in units of 3^(−K) at the root.

## Why a block restarts with fresh Haar input

At a stopping leaf a mod 3^k, fix one minimum-cost legal witness in the unpaired compiler (a finite affine word). On x=a+3^k z its output is y(a)+2^c z, where c is its cost: each inverse P_e divides by 3 once and multiplies by 2^e; a G move multiplies by 4 and does not divide by 3. Thus the conditional pushforward from that leaf is Haar in Z₃, since 2^c is a unit. The leaf decision uses only the digits already inspected. Repeating this policy gives independent identically distributed (D,C) and a fresh Haar tail after each block. This is exact, not an independence ansatz for ordinary forward parities.

For a prescribed total r, continue only while the remaining depth is at least K. Fill the final <K with the elementary unpaired greedy witness of cost at most 4 per inverse stage. Fix λ>10001569/5295672. The probability that the resulting cost exceeds λr is O_λ(exp(−c_λ r)). Indeed the centered iid variables C−ρD for ρ=E C/E D are bounded and have mean zero. At the random completed block count n≤r, the total error needed to exceed λr is at least (λ−ρ)r−4K. Hoeffding for each fixed n≤r and a union bound give the result. The finite-r event is determined by x mod 3^r, because all prefix queries and the final greedy steps use only the remaining digits needed to reach depth r. Thus the same exponentially small exceptional proportion holds for literal residue classes, and transfers to any complete interval of length 3^r. This does not control a hand-picked root at each depth or the much shorter integer windows relevant to a pointwise descent argument.

## Exact small replay

```js
const A=[new Uint8Array(1)];
for(let k=1;k<=12;k++){
  const C=A[k-1],m=C.length,M=3*m,D=new Uint8Array(M);
  let x=0,f=254;
  for(let i=-(4*k+4);i<M;i++){
    const r=x%3,e=3-r;
    const g=r?e+C[((2**e*x-1)/3)%m]:254;
    f=Math.min(g,f+2);
    if(i>=0)D[x]=f;
    const y=x-1; x=(y+((-y*(M&3))&3)*M)/4;
  }
  A.push(D);
}
function certificate(K,p,q){
  const N=3**K,C=Float64Array.from(A[K]),D=new Float64Array(N).fill(K);
  let m=N;
  for(let k=K-1;k>=1;k--){
    m/=3;
    const size=N/m;
    for(let x=0;x<m;x++){
      const cp=C[x]+C[x+m]+C[x+2*m], dp=D[x]+D[x+m]+D[x+2*m];
      const cs=size*A[k][x], ds=size*k;
      if(q*cs-p*ds<=q*cp-p*dp){C[x]=cs;D[x]=ds;}
      else {C[x]=cp;D[x]=dp;}
    }
  }
  const c=C[0]+C[1]+C[2],d=D[0]+D[1]+D[2];
  if(c!==p || d!==q || BigInt(c)*BigInt(q)!==BigInt(d)*BigInt(p))throw Error("certificate failed");
}
certificate(6,5719,2871);
certificate(12,10001569,5295672);
```

All products in the dynamic program are exact as Number integers: the per-leaf cₖ is at most 4K, and the terminal mass sums have at most 3^K leaves. The cyclic warmup bound and exact recurrence are from the cited compiler.

## Archive parallels

- [OCF currents and the quasi-fixed tiling counterexample](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9362-L9369): a good quotient on one observer is not a blanket statement about all boards. Here the restart law is for disintegrated Haar leaves, not all roots.
- [Carathéodory–Toeplitz and Verblunsky phase diagnostics](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41611-L41620): they suggest identifying the parameter from a separate scalar test. Here the sign change of E(C−λD) is exact, rather than inferred from a few cost means.
- [The 1/28 non-AP measure gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58076-L58080): an almost-everywhere statement and genuine exceptions coexist. Here the exponentially small exceptional bank must not be discarded in the pointwise question.
