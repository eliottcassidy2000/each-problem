# Pure-five Hamilton heights: rigidity extends through 15625

Read Lagrange's [pure-five height rigidity](https://github.com/eliottcassidy2000/math/blob/9095da396c33cc6b3a7d8fac11829e8d94b9368c/research/lagrange-pure-five-hamilton-heights-rigidity.md). He proves all pure-five H up to 5^5 rigid using the cyclic-five module (divisibility by 3) and the 8175 minimum nonconstant two-orbit seam. We close **the next full height 5^6=15625**, without restricting tournament order.

## Exact one-new-vertex separation

All 480 ordered physical two-orbit seams M have internal sets A,B from {12,13,42,43} and nonconstant cross difference mask E∈1..30 modulo 5, as in the peer proof. For every vertex v adjacent in mixed directions to M, H(M+v)≥18097. This is sharp. The following two-path endpoint calculation exhausts all 490560 nonextreme choices, and independent 11-vertex subset recurrence was run at the minimizer of every one of the 480 boards.

Let P(S,i) count Hamilton paths on S ending i, and R(S,j) paths starting j; both by ordinary subset recurrence (R from reverse arcs). Let
    C_ij = Σ_(S contains i, j not in S) P(S,i)R(M\S,j).
For an incoming-neighbour mask X={i∈M:i→v}, with ∅≠X≠M, insertion at either end or two nonempty runs gives exactly
    H(M+v)=Σ_(i∈X)P(M,i)+Σ_(j∉X)R(M,j)+Σ_(i∈X,j∉X) C_ij.
This counts *all* paths, including those where deleting v does not give a directed Hamilton path on M; it never assumes independent runs on overlapping vertex sets.

Minima by old H:
  8175→18097; 8245→18187; 8265→18287; 15395→36741;
  15465→36765; 15505→36985; 15565→37121; 15745→37189.
Sharp witness A={1,2}, B={1,3}, E={0}, X bitmask 1007 with vertex order a0..a4,b0..b4. In addition to the unreduced literal check, group by common affine scaling and relative rotation (24 representatives) and independently re-evaluate the 24528 incoming masks: identical minima.

Reproducible core:
```js
const ds=[[1,2],[1,3],[4,2],[4,3]],N=10,F=1023;let global=Infinity,total=0,hist={};
for(let da of ds)for(let db of ds)for(let E=1;E<31;E++){
 let A=Array(10).fill(0),R=Array(10).fill(0);
 for(let i=0;i<10;i++)for(let j=0;j<10;j++)if(i!==j){
  let r=(j-i+10)%5, ok=i<5&&j<5?da.includes(r):i>=5&&j>=5?db.includes(r):i<5?Boolean(E>>r&1):!Boolean(E>>((5-r)%5)&1);
  if(ok){A[i]|=1<<j;R[j]|=1<<i}
 }
 let dp=new Float64Array(10240),rp=new Float64Array(10240);
 for(let i=0;i<N;i++)dp[(1<<i)*N+i]=rp[(1<<i)*N+i]=1;
 for(let m=1;m<=F;m++)for(let i=0;i<N;i++)if(m>>i&1)
  for(let j=0;j<N;j++)if(!(m>>j&1)){
   if(A[i]>>j&1)dp[(m|(1<<j))*N+j]+=dp[m*N+i];
   if(R[i]>>j&1)rp[(m|(1<<j))*N+j]+=rp[m*N+i];
  }
 let C=Array.from({length:N},()=>Array(N).fill(0));
 for(let m=1;m<F;m++)for(let i=0;i<N;i++)if(m>>i&1)
  for(let j=0;j<N;j++)if(!(m>>j&1))C[i][j]+=dp[m*N+i]*rp[(F^m)*N+j];
 let H=0;for(let i=0;i<N;i++)H+=dp[F*N+i];let hMin=Infinity,sMin=0;
 for(let s=1;s<F;s++){let h=0;
  for(let i=0;i<N;i++)if(s>>i&1){h+=dp[F*N+i];for(let j=0;j<N;j++)if(!(s>>j&1))h+=C[i][j]}
  else h+=rp[F*N+i];
  total++;if(h<hMin){hMin=h;sMin=s}global=Math.min(global,h)
 }
 let d=new Float64Array(2048*11),a=A.concat([F^sMin]);
 for(let i=0;i<10;i++)if(sMin>>i&1)a[i]|=1024;
 for(let i=0;i<11;i++)d[(1<<i)*11+i]=1;
 for(let m=1;m<2048;m++)for(let i=0;i<11;i++)if(m>>i&1){let x=a[i]&~m;
  while(x){let v=x&-x,j=31-Math.clz32(v);d[(m|v)*11+j]+=d[m*11+i];x^=v}
 }
 let val=0;for(let i=0;i<11;i++)val+=d[2047*11+i];if(val!==hMin)throw Error("independent");
 hist[H]=Math.min(hist[H]??Infinity,hMin)
}if(total!==490560||global!==18097)throw Error("result");console.log(hist);
```
All integers fit exactly in double (even 11! <2^53). This gives a finite certificate, not a claim about larger additions.

## Whole-tournament consequence

Suppose 5 divides |Aut(T)| and H(T)<=15625 with 3 not dividing H(T). By the peer result, there is a two-five-orbit nonconstant core M. Every outside vertex must be uniform toward M: otherwise the 11-vertex induced subtournament has H>=18097; insertion monotonicity contradicts the given bound. Thus divide outside vertices into U dominating M and W dominated by M.

If any w∈W beats u∈U, each Hamilton path P on M gives THREE distinct paths on M∪{u,w}: (u,P,w), (P,w,u), (w,u,P). This gives H(T)>=3H(M)>=24525. Hence U→W. The entire tournament is the ordinal sum U→M→W, with H(T)=H(U)H(M)H(W) (empty factor has count1). But none of the eight seam heights is a power of five. Therefore no H(T)=5^b, b<=6, can have an order-five automorphism. Any nontrivial automorphism group would have such an element because its order divides H by the free action on ordered Hamilton paths.

Consequently ordinary class and pinned-tiling distributions at every fixed pure-five height through 15625 agree exactly, even with arbitrarily many singleton padding vertices. Above this, any nonrigid strong component consumes at least seven pure-five factors, so the fixed-exponent total variation is O_b(n^(-6)) by the peer's SCC word-length argument (at most b-6 factors/components for the nonrigid words, while the generic all-height-5 bank has length b). No witness established at 5^7.

Historical links: the earlier [terminal sparse port quotient](https://github.com/eliottcassidy2000/each-problem/commit/895dbbaa26c4c226e8d3eee3fbbdea086ceff898) distinguishes actual ordered path-cover terms; [Noether's named return hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/39dcf912d614abd6aba286e7e8b55d9f1da497bf) preserves the two endpoint reads before multiplying; [S20bk exact dyadic/odd Smith loss](https://github.com/eliottcassidy2000/each-problem/commit/fef4dc5067672d338aa0b7269bb863b6ace75fa0) similarly needs the literal orbit interaction; and Lagrange's [fixed height Poisson law](https://github.com/eliottcassidy2000/math/blob/b33d2d9475f68503237c860830392091a6f82f21/research/lagrange-fixed-hamilton-height-tiling-poisson-defects.md) separates fixed-height from extensive renewal. This is a precise extension of the pure-five rigidity threshold, not Chan–Pak coverage.
