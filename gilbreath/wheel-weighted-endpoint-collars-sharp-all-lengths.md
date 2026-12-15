# Exact zero-label charges split into two short end tests

In the [clean wheel reset model](https://github.com/eliottcassidy2000/each-problem/blob/43d3aafda30b90bd33b4fcd55e578478cc6150a7/gilbreath/clean-wheel-two-period-endpoint-rectangles.md), instead of deleting an edge whose arrival label is zero, charge it one. Include states with label zero, and charge every arrival, including the terminal label but not the initial one. For a prescribed length n and entrance phase c, let W(n,c) be the matrix of minimum charges between named states.

For each tested wheel and all lengths n≥K, the exact minimum is the sum of two independent numbers: the minimum charge in the first L steps from the given entrance to any state, and the minimum charge in the last R steps from any state to the given exit, at the corresponding phase. The threshold K is sharp for additive separability over all states. The last column is the sharp maximum for two nonzero endpoint labels over all lengths in the stable range.

| prime | K | L | R | largest charge |
|---:|---:|---:|---:|---:|
| 5 | 18 | 3 | 5 | 2 |
| 7 | 18 | 3 | 5 | 3 |
| 11 | 17 | 3 | 5 | 2 |
| 13 | 19 | 4 | 6 | 2 |

This extends the [sharp Boolean end tests](https://github.com/eliottcassidy2000/math/blob/283605aad07e51ee6a61720ababfbc34e6651741/research/gilbreath-clean-wheel-sharp-all-length-collars.md) to a positive defect budget. In particular the five-step exit charge on wheel 11 is not just a path-existence flag. Since the initial state of a segment is not charged, the weights compose without double-counting the seam. If two stable segments must be joined on exactly the same state z, the only extra minimization is over the sum of the first exit charge and the second entrance charge at z. Taking the minima independently can still miss that seam cost.

The wheel 3 is qualitatively different: its full-period charge matrices alternate forever after three periods. At phase zero the state (0,1) returning to itself costs 2 at every odd number of periods ≥3 and 0 at every even number ≥4. Thus zero density of charged labels along suitable paths need not imply that their exact boundary costs stabilize.

## Replay and infinite extension

Starting from the identity cost matrix, each step updates by the two signed transitions, minimizing at every named state. For each phase, the replay verifies W(K,c)=W(K+p,c) entrywise, and compares each of the p consecutive length classes with the explicit prefix and suffix minima. Further steps act identically on equal matrices whose lengths differ by p. The same reasoning with 2p proves the period-two result at p=3. The calculation concerns only the finite modular model, not the prime-2 wall of Gilbreath's conjecture.

```js
function costs(p,c,max){
const N=p*p,mod=x=>(x%p+p)%p, d=new Uint16Array(N*N),e=new Uint16Array(N*N);let A=d,B=e;
A.fill(1000);for(let k=0;k<N;k++)A[k*N+k]=0;
const out=[];
for(let i=1;i<=max;i++){
 B.fill(1000);const h=mod(c+i);
 for(let g=0;g<p;g++)for(let a=0;a<p;a++) {
  const u=g*p+a;
  for(let s of[-1,1]) {
    const k=mod(g+s*h),b=mod(a+k),v=k*p+b,w=+(b===0);
    for(let j=0;j<N;j++){const candidate=A[u*N+j]+w;if(candidate<B[v*N+j])B[v*N+j]=candidate;}
  }
 }
 [A,B]=[B,A];
 const X=new Uint16Array(A),F=Array(N).fill(1000),G=Array(N).fill(1000);
 for(let v=0;v<N;v++)for(let j=0;j<N;j++){const a=X[v*N+j];F[j]=Math.min(F[j],a);G[v]=Math.min(G[v],a);}
 const hist=[0,0,0,0,0];let miss=0;
 for(let v=0;v<N;v++)for(let j=0;j<N;j++)if(v%p&&j%p){const a=X[v*N+j];if(a!==F[j]+G[v])miss++;if(a<5)hist[a]++;}
 out.push({X,miss,hist,F,G});
}
return out;}
const same=(a,b)=>a.every((x,j)=>x===b[j]);
for(const [p,K,L,R,cap] of [[5,18,3,5,2],[7,18,3,5,3],[11,17,3,5,2],[13,19,4,6,2]]){
 const N=p*p,t=Array.from({length:p},(_,c)=>costs(p,c,K+p));
 let premature=false,maxCost=0;
 for(let c=0;c<p;c++){
  const before=t[c][K-2];
  premature||=before.X.some((x,j)=>x!==before.F[j%N]+before.G[(j/N)|0]);
  if(!same(t[c][K-1].X,t[c][K+p-1].X))throw Error("period");
  for(let k=K;k<K+p;k++){
   const x=t[c][k-1],F=t[c][L-1].F,G=t[(c+k-R)%p][R-1].G;
   if(!same(x.F,F)||!same(x.G,G)||x.X.some((a,j)=>a!==F[j%N]+G[(j/N)|0]))throw Error("factor");
   for(let v=0;v<N;v++)for(let j=0;j<N;j++)if(v%p&&j%p)maxCost=Math.max(maxCost,x.X[v*N+j]);
  }
 }
 if(!premature||maxCost!==cap)throw Error("sharp");
}
for(let c=0;c<3;c++){
 const a=costs(3,c,15);
 if(!same(a[8].X,a[14].X)||same(a[8].X,a[11].X))throw Error("mod 3");
}
if(costs(3,0,12)[8].X[10]!==2||costs(3,0,12)[11].X[10]!==0)throw Error("return");

```
