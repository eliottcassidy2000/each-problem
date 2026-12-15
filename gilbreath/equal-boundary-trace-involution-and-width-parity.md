# Equal Gilbreath boundary traces have a width-parity rank jump

The [two-boundary transport equation](https://github.com/eliottcassidy2000/each-problem/blob/707a97b6ff10225b41e51dce86637d24803e6387/gilbreath/arbitrary-two-boundary-trace-pascal-transform.md) determines either endpoint trace from the other and the suffix jet. What if we ask the two unknown traces to **agree**, without making either constant? This is a different problem from decoding one endpoint with the other supplied.

## Exact solvability

For an initial binary suffix B(z) of length L and a fixed cutoff over T appends, let C(t), R(t) be the incoming and terminal bit traces in chronological order, t=1+z. In F₂[t]/(t^T), the transport equation is

    B(1+t) = z^(-1) C(t/z) + z^L R(t).

Setting C=R leaves a single linear system

    (I+U_a) C = z^(-L) B(1+t),    U_a C = z^(-a) C(t/z),    a=L+1.

The rank is floor(T/2) for **even L**, and floor((T−1)/2) for **odd L**. Hence a given initial suffix permits either zero or exactly 2^(T−rank) equal trace words. For T≤L every suffix jet is possible, so the fraction of binary suffixes permitting at least one equal trace is exactly 2^(rank−T). If T>L the right-hand side still has to pass the image test below; do not use the uniform fraction without checking surjectivity of the suffix jet.

**Image test, proof and recovery.** Put a=2k+ε with ε in {0,1}, and u=t²/z. The involution U_a becomes U_ε after multiplying both sides by z^k and writing the unknown as z^k C. Substitution t↦t/z fixes u and sends t to t+u. The elements u^j and t u^j with valuation below T form a triangular basis of the truncated ring, with valuations 2j and 2j+1.

* For ε=0, (I+U_0)(u^j)=0 and (I+U_0)(t u^j)=u^(j+1). The image is spanned by the nonzero u,u²,… modulo t^T.
* For ε=1, (I+U_1)(u^j)=(t+u)u^j and (I+U_1)(t u^j)=(t+u)u^(j+1). The image is spanned by the nonzero (t+u)u^j, with j≥0, of respective valuations 2j+1.

Distinct leading valuations prove the ranks. Test the normalized suffix z^(k−L)B(1+t) by successively subtracting the matching image basis terms. This also constructs one equal trace by using their displayed preimages. The two image profiles differ by a single fixed direction at even T. This is the order-two counterpart of keeping a named Newton mode rather than just the dimensions of the two local banks; see the [boundary-trace atlas card](https://github.com/eliottcassidy2000/abstract-structures/blob/1a1b51a52ad370574e8705386062e029b10d3af0/abstract-concepts/gilbreath-two-boundary-trace-pascal-and-integral-carry.md).

## Actual prime-edge check

I checked 129,540 binary suffix/input cases, and separately used the full integer right edge from consecutive primes up to 200,000. The cutoff is fixed at initial depth L_edge−W. Start only after L_edge≥2W, with eight later primes available. The last column counts actual equal traces, rejecting nonbinary incoming integers, and is not obtained by freely choosing one feasible trace.

| Starting width W | Eligible starts | Suffix permits an equal trace | True carries agree for eight steps |
|---:|---:|---:|---:|
| 64 | 17,847 | 1,138 | 75 |
| 65 | 17,845 | 559 | 63 |
| 256 | 17,463 | 1,114 | 70 |
| 257 | 17,461 | 536 | 69 |
| 512 | 16,951 | 1,082 | 65 |
| 513 | 16,949 | 540 | 65 |

At T=8 an even-width feasible suffix allows 16 candidate words, an odd-width feasible one allows 32. The tendency toward half as many feasible starts does not imply half as many genuine equal packets. These fixed cuts overlap. No asymptotic estimate, guarantee of cheap cancellation, or proof of the prime-2 wall follows.

## Dyadic charge: a reflected residue board

For T a power of two at least 2, work in F₂[z]/(z^T+1), and use the [exact two-boundary charge coordinates](https://github.com/eliottcassidy2000/each-problem/blob/21affb15ff0f358920dfd5e6d14b856fd07301f6/gilbreath/dyadic-packet-optimal-charge-by-residue-fold.md). With the two traces equal, set A(z)=C(1+z)=R(1+z). Its composed charge is 2 wt(A). Put S=z^(-L)B(z) in the residue ring. The equation reduces to A(z)+z^(-L−1)A(z^(-1))=S. Thus the relevant permutation is the reflection j ↦ −L−1−j mod T. It has no fixed slots for even L, and two for odd L.

An equal trace exists exactly when the folded word S is constant on reflected pairs and zero at fixed slots. If b reflected pairs carry ones, c pairs carry zeros, and f slots are fixed, then the full charge polynomial is

    (2 q²)^b (1+q⁴)^c (1+q²)^f.

A one-pair admits either orientation at cost two; a zero-pair allows 00 or 11, costing zero or four; each fixed slot is free with charge zero or two. In particular, if equality is feasible it never raises the optimum: the minimum is the unrestricted folded-weight floor wt(S)=2b. At even width all *excess* charges are multiples of four; at odd width, the two fixed slots permit excess two. Checked 4,240 reflected charge profiles exactly.

Among the genuine eight-step equal traces in the table above, the numbers actually attaining this minimum at widths 64,65,256,257,512,513 were respectively **22,6,27,6,18,6**. This is a different outcome from how often equality itself occurs.

```js
function replay(){
let checks=0;
for(let L=1;L<=7;L++)for(let T=1;T<=8;T++){
 const mask=(1<<T)-1, mul=(a,b)=>{let r=0;for(let j=0;j<T;j++)if(b>>j&1)r^=a<<j;return r&mask;};
 const z=3&mask, zi=mask;let p=[1],q=[1];for(let i=0;i<L+T+1;i++){p.push(mul(p.at(-1),z));q.push(mul(q.at(-1),zi));}
 const C=Array.from({length:T},(_,s)=>q[s+1]<<s&mask), R=Array.from({length:T},(_,s)=>p[L]<<s&mask);
 const dot=(a,B)=>B.reduce((r,b,i)=>r^(a>>i&1?b:0),0);
 let zero=0;
 for(let c=0;c<1<<T;c++){
  if((dot(c,C)^dot(c,R))===0)zero++;
  for(let b=0;b<1<<L;b++){
   let A=Array.from({length:L},(_,j)=>b>>j&1),r=0;
   for(let s=0;s<T;s++){let v=c>>s&1;const B=[v];for(const x of A){v^=x;B.push(v);}A=B;r|=v<<s;}
   if(dot(b,p.slice(0,L))!==(dot(c,C)^dot(r,R)))throw Error('trace');
   checks++;
  }
 }
 const rank=L%2?Math.floor((T-1)/2):Math.floor(T/2);
 if(zero!==1<<(T-rank))throw Error('rank');
}
return checks;
}
console.log(replay());

function census(N=200000,T=8){
 const mask=(1<<T)-1,z=3&mask,zi=mask;
 const mul=(a,b)=>{let r=0;for(let j=0;j<T;j++)if(b>>j&1)r^=a<<j;return r&mask;};
 const p=[1],q=[1];for(let i=0;i<520;i++){p.push(mul(p.at(-1),z));q.push(mul(q.at(-1),zi));}
 const a=new Uint8Array(N+1),P=[];for(let n=2;n<=N;n++)if(!a[n]){P.push(n);for(let j=n*n;j<=N;j+=n)a[j]=1;}
 const B=[64,65,256,257,512,513].map(w=>{let S=new Uint8Array(1<<T);
  for(let c=0;c<1<<T;c++){let y=0;for(let i=0;i<T;i++)if(c>>i&1)y^=(q[i+1]^p[w])<<i;S[y&mask]++;}
  return {w,S,total:0,possible:0,real:0,optimal:0,pending:[]};
 });
 const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};const transform=x=>p.slice(0,T).reduce((s,y,j)=>s^(x>>j&1?y:0),0);
 const A=new Int32Array(P.length);let L=0;
 for(let n=2;n<P.length;n++){let x=(P[n]-P[n-1])/2,hot=-1;
  for(let j=0;j<L;j++){const prev=A[j];A[j]=x;if(x>1)hot=j;x=Math.abs(x-prev);}A[L++]=x;
  for(const o of B){
   for(const v of o.pending){if(A[v.m]<=1&&A[v.m]===A[L-1]){v.c|=A[v.m]<<v.age;v.age++;}else v.age=-1;if(v.age===T){o.real++;o.optimal+=2*pop(transform(v.c))===pop(transform(v.b));}}
   o.pending=o.pending.filter(v=>v.age>=0&&v.age<T);
   if(L<2*o.w||n+T>=P.length)continue;
   const m=L-o.w; if(hot>=m||x>1)throw Error('nonbinary initial suffix');let b=0;
   for(let j=0;j<o.w;j++)if(A[m+j])b^=p[j];o.total++;
   if(o.S[b]){o.possible++;o.pending.push({m,age:0,c:0,b});}
  }
 }
 return B.map(({w,total,possible,real,optimal})=>[w,total,possible,real,optimal]);
}
console.log(census());

function checkCharge(){
 let tests=0;const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 for(const T of [2,4,8])for(let L=1;L<=2*T;L++){
  const mod=x=>((x%T)+T)%T, v=1<<T, count=Array.from({length:v},()=>Array(2*T+1).fill(0)),pairs=[],fixed=[];
  for(let j=0;j<T;j++){const i=mod(-L-1-j);if(i===j)fixed.push(i);if(i>j)pairs.push([j,i]);}
  for(let A=0;A<v;A++){let s=A;for(let j=0;j<T;j++)if(A>>j&1)s^=1<<mod(-L-1-j);count[s][2*pop(A)]++;}
  const pass=(s,j)=>s>>j&1;
  for(let s=0;s<v;s++){let want=[1];
   const legal=fixed.every(j=>!pass(s,j))&&pairs.every(([i,j])=>pass(s,i)===pass(s,j));
   if(legal){
    const mul=(v,b)=>{const w=Array(v.length+b.length-1).fill(0);for(let i=0;i<v.length;i++)for(let j=0;j<b.length;j++)w[i+j]+=v[i]*b[j];return w;};
    for(const [j] of pairs)want=mul(want,pass(s,j)?[0,0,2]:[1,0,0,0,1]);
    for(const j of fixed)want=mul(want,[1,0,1]);
   }else want=[0];
   if(count[s].some((n,i)=>n!==(want[i]??0)))throw Error('charge formula');tests++;
  }
 }
 return tests;
}
console.log(checkCharge());
```
