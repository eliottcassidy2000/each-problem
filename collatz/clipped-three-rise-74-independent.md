# Three-rise input (74,90): independent broad replay
The [112-minimum extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798308164314359) uses (74,90). Independently enumerating without its optimized pruning verifies this entry with 6,543,790 tested cards, none surviving. Start with n<2^74, and require the first three marked minima to be strictly above 2^71. In u=n+1 use the conservative upper bound u<=2^74 and even lower bound u>=2^71+2. The following enumerates the first two odd runs and halving lengths, stopping each halving loop at the floor even for the largest source. The congruence for at least max(1,91−k−k1) subsequent odd steps is the [peer clipped block receipt](https://github.com/eliottcassidy2000/each-problem/commit/9b33401ae4212b7bdd212f71c9086eddd3660ac8). A surviving residue would refute the entry; none occurred.
```js
const N=74,B=90,F=(1n<<71n)+2n,U=1n<<BigInt(N),P=[1n];
for(let i=1;i<=2*N;i++)P.push(P.at(-1)*3n);
const pow=e=>1n<<BigInt(e);
let checked=0;
function inv3(A,t){const mask=pow(t)-1n;let v=1n;for(let i=1;i<t;i*=2)v=v*(2n-A*v)&mask;return v;}
for(let k=1;k<=N;k++)for(let l=1;;l++){
 const A=P[k],D=k+l,J0=pow(D)-pow(k),U1=(A*U+J0)>>BigInt(D);
 if(U1<F)break;
 let G=((F<<BigInt(D))-J0+A-1n)/A;if(G<F)G=F;
 for(let k1=1;k1<U1.toString(2).length;k1++)for(let l1=1;;l1++){
   const e=k1+l1,S=D+e,C=A*P[k1],J=J0*P[k1]+((pow(e)-pow(k1))<<BigInt(D));
   if((C*U+J)>>BigInt(S)<F)break;
   let low=((F<<BigInt(S))-J+C-1n)/C;if(low<G)low=G;
   const t=S+Math.max(1,B+1-k-k1),M=pow(t)-1n,c=-J*inv3(C,t)&M;
   checked++;if(low+((c-low)&M)<=U)throw Error("survivor");
 }
}
if(checked!==6543790)throw Error("card total");
```
This does not independently certify the other grid points, Diophantine inputs, or the whole 112-exclusion proof.