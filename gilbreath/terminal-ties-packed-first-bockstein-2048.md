# One mod-four lift recovers all 2,048 labels at 71,387

This extends [the scalar divided-row audit](terminal-ties-first-bockstein-recovers-missing-parity.md). At the same actual prime endpoint, fix every earlier label and erase the final 2,048. The 3,576 supplied signed tie rows have binary rank **1,860**. The first divided observation has full rank **188** on all 188 missing directions. Thus the signed matrix recovers all 2,048 labels; the Smith valuations at two are exactly 1,860 zeros and 188 ones.

The calibration is explicit: each missing depth residue u supplies initial perturbation `x^u_j=[u⊆j]`. Propagate the perturbations in parallel in Z/4 using two bitplanes, low L and high U, indexed by missing residue. For subtraction a−b the low bit is a_L XOR b_L, and the high bit is a_U XOR b_U XOR (b_L AND NOT a_L). Choose orientation from the actual comparison, choosing either orientation at equality. At an actual terminal tie all low bits vanish. XOR the high plane with that of the first tie of the same residue. These differences are exactly rows of the first Bockstein, and are reduced over F₂. This is a finite certificate from actual primes, not a conjecture about all endpoints, a claim of maximal recoverable width, or a prediction of future ties.

```js
const P=[],B=new Uint8Array(71388);for(let p=2;p<B.length;p++)if(!B[p]){P.push(p);for(let j=p*p;j<B.length;j+=p)B[j]=1;}
const N=P.length-1,S=2048,H=new Int32Array(N+1);
for(let n=0;n<=N;n++){let x=P[n],y=H[0];H[0]=x;for(let d=1;d<=n;d++){let t=H[d],z=Math.abs(x-y);H[d]=z;x=z;y=t;}}
let D=Array.from(H,(_,d)=>d).filter(d=>d&&H[d]===0);
let seen=new Set(D.map(d=>d&(S-1))),miss=Array.from({length:S},(_,i)=>i).filter(i=>!seen.has(i));
const init=Array.from({length:S},(_,j)=>miss.reduce((a,v,i)=>(j&v)===v?a|(1n<<BigInt(i)):a,0n));
const A=new Int32Array(N+1),L=Array(N+1).fill(0n),U=Array(N+1).fill(0n);
const first=new Map(),rows=new Map();let nonzero=0;
for(let n=0;n<=N;n++){
 let x=P[n],y=A[0],j=N-n,bl=init[j]??0n,bh=0n,al=L[0],ah=U[0];A[0]=x;L[0]=bl;U[0]=bh;
 if(j>=S){for(let d=1;d<=n;d++){let t=A[d],z=Math.abs(x-y);A[d]=z;x=z;y=t;}continue}
 for(let d=1;d<=n;d++){
  const t=A[d],pl=L[d],ph=U[d],s=x>=y;
  const z=s?x-y:y-x,cl=bl^al,ch=bh^ah^(s?(al&~bl):(bl&~al));A[d]=z;L[d]=cl;U[d]=ch;
  if(n===N&&z===0){let i=d&(S-1);if(cl)throw Error('odd');if(!first.has(i))first.set(i,ch);else{let e=first.get(i)^ch;if(e)nonzero++;while(e){let pivot=e&-e;if(!rows.has(pivot)){rows.set(pivot,e);break}e^=rows.get(pivot);}}}
  x=z;y=t;bl=cl;bh=ch;al=pl;ah=ph;
 }
}
console.log({N,S,ties:D.length,nullity0:miss.length,rank1:rows.size,nonzero,rankBound:seen.size+rows.size});
```

Replay: `{"N":7068,"S":2048,"ties":3576,"nullity0":188,"rank1":188,"nonzero":1716,"rankBound":2048}`.
