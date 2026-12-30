# Seven-shortcut inverse forest: shared-lift BBB exclusion

Here L means a seven-shortcut block with at most three odd steps; B means exactly four. We now pay all histories without BBB, including repeated BBL, at exponent 63/64. For every root y>12, sum over all such legal inverse histories (including empty) of (x−12)^(-63/64) is less than 291/(y−12)^(63/64).

This extends the two-state adjacent-B exclusion at [9d7fb8f9](https://github.com/eliottcassidy2000/each-problem/commit/9d7fb8f9f88d4bf6f5aeb90724115c11c54d91aa). Use the same affine block convention p=3^o, x=(128z−b)/p. The prior height inequality gives (z−12)/(x−12)≤p/128 and increasing inverse heights. State s=0,1,2 records the consecutive previous B count. L sends every state to zero, B sends s<2 to s+1.

For an upper vector F_s on residues modulo N=6561, sum all legal branches at the SAME lift z=y+Nt (0≤t<81), then maximize over lifts. All legality and child-residue tests depend only on z mod 81N. The max of sums is an upper transfer; it improves over sum of independent maxima. With S=100000000 and rounded upper weight numerators U=[8428,24854,73291,216130,637354] over 1000000, the checks U_o^64*128^63≥1000000^64*3^(63o) certify the weights.

Independent integer replay:

```js
const N=6561,S=1e8,U=[8428,24854,73291,216130,637354],den=1e6;
let words=[[],[]];
for(let o=0;o<5;o++)if(BigInt(U[o])**64n*128n**63n<1000000n**64n*3n**BigInt(63*o))throw Error("weight");
for(let mask=0;mask<128;mask++){
 let b=0,o=0;
 for(let i=0;i<7;i++)if(mask>>i&1){b=3*b+2**i;o++}
 if(o>4)continue;
 let p=3**o,z=0;while((128*z-b)%p!==0)z++;
 words[o===4?1:0].push({p,z,x:((128*z-b)/p%N+N)%N,w:U[o]})
}
let F=[0,1,2].map(()=>new Float64Array(N).fill(S)),sum=0;
for(let i=0;i<44;i++){
 sum+=Math.max(...F.map(f=>f.reduce((a,b)=>Math.max(a,b),0)));
 function tab(arr,ws,M){
  let a=new Float64Array(M);
  for(let {p,z,x,w} of ws)for(let v=z;v<M;v+=p){
   a[v]+=w*arr[x];x=(x+128)%N;
   if(!Number.isSafeInteger(a[v]))throw Error("overflow")
  }return a
 }
 let l=tab(F[0],words[0],27*N),b1=tab(F[1],words[1],81*N),b2=tab(F[2],words[1],81*N);
 let next=[0,1,2].map(()=>new Float64Array(N));
 for(let z=0;z<81*N;z++){
  let y=z%N,a=l[z%(27*N)];
  if(!Number.isSafeInteger(a+b1[z])||!Number.isSafeInteger(a+b2[z]))throw Error("overflow");
  next[0][y]=Math.max(next[0][y],a+b1[z]);
  next[1][y]=Math.max(next[1][y],a+b2[z]);
  next[2][y]=Math.max(next[2][y],a)
 }
 for(let f of next)for(let y=0;y<N;y++)f[y]=Math.ceil(f[y]/den);
 F=next
}
let max=Math.max(...F.map(f=>f.reduce((a,b)=>Math.max(a,b),0)));
console.log({max,sum,bound:sum/(S-max)});
```

Replay: max=73178199, sum=7794808005. Monotonicity and positive homogeneity of the unrounded transfer, with rounding only upward in certification, imply total ≤7794808005/(100000000−73178199)<291. This uniform bound holds in all three states. In particular the new mixed bank no longer requires isolated B. It does not pay the whole 7/4 forest or force any integer's descent.

Archive connections: the named restriction kernel (dfdb9be32c9f40a69a22b16ca304561a69c0d261), three-strand Pascal/Baer charts (213abb58b3d710bbc6766e0fc6f3518c33cc74aa), and signed Collatz seam (a20d58060414f7fe446434721283eb7002af3835) suggest retaining the common residue lift through the whole row rather than allowing incompatible branchwise choices.
