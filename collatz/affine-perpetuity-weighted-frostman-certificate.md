# A two-trit weighted Frostman improvement

Use the positive lift S and stationary residue densities f_k from the [twelve-block certificate](https://github.com/eliottcassidy2000/each-problem/commit/c8879f700b5a3ae698a9659b018eb054138d359c). The constant positive test can be replaced by w=f_11. A finite comparison on the named lifts modulo 3^13 gives

    986/1000 * w <= S²w = f_13 <= 1011/1000 * w.

Positivity of S iterates both inequalities, and the remaining single step is bounded above and below by fixed factors (f_11 and f_12 are strictly positive and depend on finitely many residues). Thus all 3-adic unit balls of depth k satisfy, with absolute constants independent of their centers and k,

    c * 3^-k * .986^(k/2) <= nu(ball) <= C * 3^-k * 1.011^(k/2).

Consequently the Hausdorff dimension of nu is at least 1-log_3(1.011)/2 > 0.99502. The lower ball estimate also bounds the upper local dimension at every unit by 1-log_3(.986)/2. Neither estimates absolute continuity or proves that the densities stay bounded. This is the arithmetic metric on the contracting affine perpetuity, not the raw-time visual dimension of an inverse graph.

## Exact replay

Use Q divisible by 7 so f_1 is represented exactly. Bound the unrolling of the geometric recurrence at y=1 by 80 terms with last-value bounds 0 and 6Q. The upper bound 6Q holds whenever the previous input is at most 2Q. Propagate each interval backwards once around the doubling cycle by rounding outward, which introduces no unbounded truncation error. Every modular class is checked.

```js
const Q=70000000, f1=Int32Array.of(0,6*Q/7,8*Q/7);
function grow(f,upper) {
  const N=f.length,M=3*N,F=new Int32Array(M),seq=[1];
  for(let i=1;i<80;i++) seq.push(2*seq.at(-1)%M);
  const step=(z,y)=>{
    const s=y%9,a=(s===2||s===8)?f[((2*y-1)/3)%N]:0;
    return Math.floor((3*(z+a)+(upper?3:0))/4);
  };
  let z=upper?6*Q:0;
  for(let i=79;i>=0;i--) z=step(z,seq[i]);
  F[1]=z;
  let y=(M+1)/2;
  while(y!==1) {
    z=step(z,y); F[y]=z;
    y=(y+(y%2)*M)/2;
  }
  return F;
}
let lo=f1,hi=f1,lo11,hi11;
for(let d=2;d<=13;d++){
  lo=grow(lo,false); hi=grow(hi,true);
  for(let j=1;j<hi.length;j++)if(j%3 && (lo[j]<=0||hi[j]>2*Q))
    throw Error("anchor");
  if(d===11){lo11=lo;hi11=hi}
}
for(let j=1;j<hi.length;j++)if(j%3){
  const k=j%hi11.length;
  if(1000*hi[j]>1011*lo11[k] || 1000*lo[j]<986*hi11[k])
    throw Error("comparison");
}
```

The bounds are all exact integer arithmetic within the exact range of JavaScript numbers. The method uses no unverified continuation from finitely many dense-looking martingale levels: the two-trit transfer inequalities are the all-level certificate.
