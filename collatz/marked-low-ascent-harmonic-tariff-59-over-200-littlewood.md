# Physical harmonic summability for the low-ascent sector up to 59/200 unit-edge frequency

This is a genuine exponent-ONE refinement motivated by the hyperbolic heptagon's marked ternary inverse tree. The [heptagon/3-adic isometry](https://github.com/eliottcassidy2000/each-problem/commit/f230c86a5fbefe1a63b238d39f2cc890927e6f62) distinguishes the inverse k=1 edge (forward ascent) from the monotone edges. The independent [six-row theorem](https://github.com/eliottcassidy2000/each-problem/commit/c92fc19236efe5a1134d77eecf9eabfb30a4fa6e) already pays all record words with k1 fraction at most1/28. By retaining nine ternary digits in the weighted transfer we extend this to **59/200=29.5%** at first-power reciprocal height. No paper-dependent D2 estimate is needed.

For an inverse odd path of depth d, let L=count of k=1 steps and G=3^d/2^K. Put z=9/20. On target residues i mod N=3^9, consider the full one-step legal operator with discount z on k=1:
\[
Q_z F(i)=\max_{b=0,1,2}
\sum_{\substack{k>=1\\2^k(i+bN)\equiv1\ (3)}} 2^{-k}\,z^{1[k=1]}F(((2^k(i+bN)-1)/3)\bmod N).
\]
F is positive on units, zero on nonunits. This is the same ternary marked lift as in the [cube certificate](https://github.com/eliottcassidy2000/each-problem/commit/15b33968b6b55bc6a512451497e1cdb770ceb6b4), now discounting the actual adverse branch at first power rather than increasing the power. The exact verified upper row is Q_z F<=2633/10000 F.

## Reproducible finite certificate

On M=3N the primitive doubling orbit length is C=2N. Write h(x)=F((x−1)/3) if x=1 mod3, zero otherwise. First calculate the ordinary half-weight cyclic tail H(x)=Σ_(k>=1)2^-k h(2^k x), satisfying H(x/2)=(H(x)+h(x))/2. Then the discounted row at x/2 equals H(x/2)−11h(x)/40, since the k=1 term is reduced by 1−z=11/20. Upward rounding the H recurrence before subtracting the exact correction preserves an upper bound. Float candidate generation is not the proof; all final row inequalities and contraction comparisons are exact integers.

```js
const N=3**9,M=3*N,C=2*N,z=9/20,S=2**30;
let f=new Float64Array(N);for(let i=1;i<N;i++)if(i%3)f[i]=1;
for(let it=0;it<120;it++){
  let q=new Float64Array(N),v=1,H=1;
  for(let j=0;j<2*C;j++){
    let h=v%3===1?f[(v-1)/3]:0;
    v=(v%2===0?v:v+M)/2;
    H=(H+h)/2;
    if(j>=C){const i=v%N,val=H-(1-z)*h/2;if(val>q[i])q[i]=val}
  }
  let max=0;for(let i=1;i<N;i++)if(i%3)max=Math.max(max,q[i]);
  let mx=0;
  for(let i=1;i<N;i++)if(i%3){f[i]=Math.sqrt(q[i]/max*f[i]);mx=Math.max(mx,f[i])}
  for(let i=1;i<N;i++)if(i%3)f[i]/=mx;
}
const F=Int32Array.from(f,x=>Math.round(x*S));
let minF=S,maxF=0;
for(let i=0;i<N;i++){
  if(i%3===0){if(F[i]!==0)throw Error('nonunit');continue}
  if(F[i]<=0)throw Error('nonpositive unit');
  minF=Math.min(minF,F[i]);maxF=Math.max(maxF,F[i]);
}
if(minF!==28601223||maxF!==S)throw Error('weights');
let v=1,H=maxF;
for(let j=0;j<2*C;j++){
  const h=v%3===1?F[(v-1)/3]:0;
  v=(v%2===0?v:v+M)/2;
  H=Math.ceil((H+h)/2);
  if(j>=C && 10000*(40*H-11*h)>40*2633*F[v%N])throw Error('row');
}
if(v!==1)throw Error('orbit');
if(!(7899n**200n*20n**59n<9n**59n*10000n**200n))throw Error('drift');

```

All integer operations are well below 2^53. Every one of 39,366 unit-lift rows is checked. The observed maximum rounded ratio is .26320166852989096 (lift 26851), versus rational upper .2633.

## First-power physical conclusion

For d>=1 let T_d(v) be the sum of G z^L over full legal reverse paths of depth d into the named integer target v. Final nonunit predecessor is allowed; any intermediate target must be a unit since a nonunit has no odd inverse. One step has total weight at most3 (summing all 2^-k); F on units has positive min. Induction with the verified operator gives
\[
T_d(v)\le(3/\min F)\,(7899/10000)^{d-1}\,F(v\bmod N).
\]
For paths with L<=59d/200, undo the discount by the factor z^(-59d/200). The final exact integer comparison says (7899/10000)z^(-59/200)<1 (raise to exponent200), with numerical rate .9997108884. Thus the entire all-depth formal gain bank in this marked low-frequency sector is uniformly summable, with a geometric tail.

On an actual suffix-record path into positive odd v>=3, the earlier uniform offset c0<3 gives v/u<=G/(1−c0/v), and physical legal histories have distinct actual predecessors. Therefore the reciprocal height of all such actual low-ascent record ancestors is <=C/v with one finite absolute constant. Summing this bound over the unconditional harmonically summable no-return seed set S pays every bad odd endpoint of this sector; summing any initial even-power lifts pays the corresponding directed failures with a finite factor, as in the earlier physical CRT theorem. The same inequality bounds the reciprocal-debt price on a hypothetical escaping component through its exact gain identity.

This improves the arithmetic sector considerably beyond a monotone inverse tree or the six-row 1/28 cutoff. It leaves paths with **more than 29.5% k=1 valuations**, and does not show that the residual actual first birth has a low-frequency incoming owner. It is an unconditional first-power partial transport theorem, not a proof of full Collatz or a claim of an unweighted harmonic row bound over all paths. The heptagon phase is retained through the underlying named 3-adic target, but the new force comes from discounting an actual signed Busemann edge and enforcing its physical frequency.
