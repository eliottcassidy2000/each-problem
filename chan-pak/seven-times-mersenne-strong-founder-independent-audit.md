# Independent audit of the strong seven-times-Mersenne founder

Every 7(2^r−1) for r≥3 is the Hamilton path count of a strongly connected tournament. For r≥6 an explicit family uses order r+4. The 7 and 21 exclusions are the previously known ones; no general Chan–Pak realization follows. This note independently checks the ten-site founder and gives a direct two-run coefficient identity, so the infinite proof does not infer a coefficient from a few inflated boards.

Use outgoing masks [678,160,1018,1011,995,960,899,768,515,2]. The marked vertex v=9 has sole outneighbor w=1. Replace v by a transitive t-vertex interval F, t≥1. Write U for the nine exterior vertices, H(B) for their induced path count (empty count 1), and H_start and H_end for the corresponding endpoint-restricted counts.

A Hamilton path can have at most two nonempty maximal F-runs: the only possible exterior successor of a nonterminal F-run is w, so if two runs appear then the second one is terminal. A two-run exterior skeleton decomposes as a path on S followed by the first F-run, then a path on U\S starting at w, then the terminal F-run. Necessarily w∉S and U\S contains another vertex. Conversely all such pairs of exterior paths work: every exterior vertex other than w beats every fiber vertex. The exact count of exterior skeletons is therefore
`C2 = Σ_(S⊂U−w, S≠U−w) H(S) H_start(w,U−S)=224.`
Read by |S|, its integer contributions are (6,20,25,18,13,26,56,60). Each skeleton admits exactly 2^t−2 assignments of the labeled fiber vertices to its ordered nonempty runs. For one run there is only one assignment, and its skeleton count is H(v∪U). Terminal one-run paths number H(U)−H_end(w,U)=193−29=164. The nonterminal case adds C2+H(U−w)=224+53=277, because its post-fiber path may now consist of w alone. Thus the founder count is independently 441, and the inflated count is
`441+224(2^t−2)=7(2^(t+5)−1).`
All inflated boards are strong: the founder is strong, and a directed route entering/exiting the contracted vertex lifts through any chosen fiber member. Between two fiber members that are not connected directly in the desired direction, lift a directed cycle through the contracted vertex.

## Exact replay

```js
const F=[678,160,1018,1011,995,960,899,768,515,2];
function paths(A,start=-1){
  const n=A.length,N=1<<n,D=new Array(N*n).fill(0n),H=new Array(N).fill(0n);
  H[0]=1n;
  for(let v=0;v<n;v++)if(start<0||start===v)D[(1<<v)*n+v]=1n;
  for(let S=1;S<N;S++)for(let v=0;v<n;v++){
    const q=D[S*n+v]; if(!q)continue;
    H[S]+=q;
    for(let b=A[v]&~S;b;b&=b-1){
      const c=b&-b,w=31-Math.clz32(c); D[(S|c)*n+w]+=q;
    }
  }
  return {H,D};
}
function strong(A){
  return A.every((_,i)=>{
    let s=1<<i;
    for(let j=0;j<A.length;j++)for(let v=0;v<A.length;v++)if(s>>v&1)s|=A[v];
    return s===(1<<A.length)-1;
  });
}
function validate(A,h){
  for(let i=0;i<A.length;i++)for(let j=0;j<A.length;j++)
    if(i===j ? A[i]>>j&1 : ((A[i]>>j&1)+(A[j]>>i&1))!==1)throw Error("orientation");
  if(!strong(A)||paths(A).H.at(-1)!==h)throw Error("literal count");
}
const U=F.slice(0,9).map(x=>x&511),P=paths(U),Q=paths(U,1);
let C2=0n;
for(let S=0;S<512;S++)if(!(S&2)&&S!==509)C2+=P.H[S]*Q.H[511^S];
if(C2!==224n||P.H[511]!==193n||P.D[511*9+1]!==29n||P.H[509]!==53n)throw Error("skeleton");
for(let t=1;t<=5;t++){
  const n=9+t,A=Array(n).fill(0);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&
    (i>=9&&j>=9?i<j:((F[Math.min(i,9)]>>Math.min(j,9))&1)))A[i]|=1<<j;
  validate(A,7n*(2n**BigInt(t+5)-1n));
}
validate([122,80,107,2,76,26,40],49n);
validate([40,89,83,52,65,86,9],105n);
validate([184,125,225,100,76,16,33,122],217n);
// Two independent shorter witnesses for the next rungs:
validate([86,120,162,229,12,17,52,115],441n);
validate([430,156,464,68,233,142,163,8,250],889n);
```

The literal inflated counts checked are 441,889,1785,3577,7161. Scope: this establishes the signed rail for the odd multiplier seven and is not a claim about all odd multiples of seven or the full conjecture.
