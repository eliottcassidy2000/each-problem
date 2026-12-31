# A twelve-block Frostman bound for the raw affine perpetuity

Let nu be the unique stationary law on 3-adic units of y->y/2 with probability 3/4 and y->(3y+1)/2 with probability 1/4. Uniqueness follows from a same-symbol coupling (each odd map reduces distance by 1/3 and even maps preserve it). Write f_k for its normalized density modulo 3^k relative to Haar on units. The density recursion, found by taking inverse branches with their Haar masses, is
```
f_k(y)=(3/4)f_k(2y)+(3/4)1[y=2 or 8 mod 9] f_(k-1)((2y-1)/3).
```
Here f_1=(6/7,8/7). Call S the positive operator that solves this recursion for its left side on input f_(k-1); the solution is the convergent geometric series. The same S acts on all bounded functions on units, increases finite observation precision by at most one trit, and its m-fold sup norm is exactly ||S^m 1||_infty. Thus row bounds for twelve successive precision steps can be iterated at all levels. They are not extrapolations from the stationary martingale at depth 13.

**Exact bound:** ||S^12 1||_infty <= 172868808/100000000. Define V(y) as the scaled rounded upper envelope solving the recurrence for one level, starting from 6 times the scale. If the previous input is at most 2 times the scale then that constant supersolution is valid before iteration. Round upward at every step, so 80 iterations give an upper bound, regardless of convergence error. At each new level the resulting maximum is below 2 times the scale. The following replay uses exactly represented nonnegative integers (all intermediate values are less than 2^32).

```js
const Q=10**8;
let f=Int32Array.from([0,Q,Q]);
for(let d=1;d<=12;d++){
  const M=3*f.length;
  const a=new Int32Array(M);
  let u=new Int32Array(M),v=new Int32Array(M);
  for(let y=1;y<M;y++)if(y%3){
    const s=y%9;
    a[y]=(s===2||s===8)?f[((2*y-1)/3)%f.length]:0;
    u[y]=6*Q;
  }
  for(let j=0;j<80;j++){
    for(let y=1;y<M;y++)if(y%3)
      v[y]=Math.floor((3*(a[y]+u[(2*y)%M])+3)/4);
    [u,v]=[v,u];
  }
  let max=0;
  for(let y of u)max=Math.max(max,y);
  if(max>2*Q || (d===12 && max!==172868808))throw Error("bound");
  f=u;
}
```

Consequently ||f_k||_infty <= C (172868808/100000000)^((k-1)/12), by whole blocks plus a bounded residual depth. A mod-3^k unit ball has Haar mass 1/(2*3^(k-1)), so the stationary law satisfies a uniform ball-mass (Frostman) bound at exponent 1-log_3(172868808/100000000)/12 > 0.95848. This certifies a lower bound on the Hausdorff dimension of the probability measure in the **3-adic metric**, not on the raw-time visual dimension of an inverse Collatz tree. It does not prove bounded stationary density or absolute continuity. A subexponential row norm in the block length would give full arithmetic dimension by exactly the same criterion, but the fixed twelve-block calculation does not establish that.
