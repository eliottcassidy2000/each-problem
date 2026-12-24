# Transfer 5371–5373: the last unweighted ordering change is exactly length 79

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5373-L5375).

- [S307 orbit-fold and symmetry budgets](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session307_symmetry_and_collatz_20261113/README.md): first separate invariant tiers, then count what actually remains. Cancelling identical deleted response types is essential in this calculation.
- [S309 changing-module clocks](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session309_changing_module_returns_20261113/README.md): an exact return over a bounded series is not unconditional renewal. A finite sign ledger needs a separate tail argument.
- [S310’s odd-cycle trade and contact polynomial](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session310_positive_clocks_20261113/README.md): same scalar response can arise from different weighted inventories; here the three individual pole terms are much larger than their net difference.

For the [cospectral order-nine pair](https://github.com/eliottcassidy2000/each-problem/commit/897c9756449ff0aea3af5f401fbac89b6d5b8b92), write Δ_ℓ=W_B(ℓ)−W_A(ℓ) for the unweighted all-label directed-word count difference. Its complete sign pattern is: zero below 9, positive at 9, negative at 10–14, positive at 15–78, and negative for **every** ℓ≥79. This still does not decide the all-m ordering of the distinct, filled Hamiltonian count.

## Effective tail

Set k=ℓ−1. In the deleted-card inventory the three uncancelled characteristic polynomials are M−δ,M,M+δ. Name their positive Perron poles λ_-,λ_0,λ_+, with positive amplitudes c_-,c_0,c_+. After inclusion–exclusion and dividing by λ_0^k, the dominant contribution to −Δ_ℓ is

    f(k)=c_+(λ_+/λ_0)^k+c_-(λ_-/λ_0)^k−2c_0.

The initial proof gave λ_-<λ_0<λ_+. In the exact interval calculation f(100)>0.00020 and f(101)−f(100)>0.0000048. The sequence is strictly convex, since every geometric term has a positive coefficient and its discrete second difference is nonnegative, so f(k)≥f(100) thereafter.

Take the weighted series norm ||∑ a_j t^j||_b=∑ |a_j| b^(−j) at b=16/5. The three size-eight deleted walks have generating functions N(t)/[(1−λt)Q(t)]. One checks ||1−QV||_b<1/2 for the length-32 Taylor inverse V. This gives an explicit bound ||Q^(-1)||_b≤||V||_b/(1−||1−QV||_b), also certifying λ is the only eigenvalue outside radius b. The Perron root brackets are certified by opposite characteristic signs, and the bound applies to the actual root throughout the bracket. Subtracting c/(1−λt), c=N(1/λ)/Q(1/λ), gives numerator (N−cQ)/(1−λt) over Q. Its degree is at most six, by exact divisibility, so the full remainder norm is computed from only seven numerator coefficients; each of the three bounds is <1.30.

Every size-at-most-seven card has Perron root ≤3 by its numerical range. Its walk generating function at t=1/b has nonnegative coefficients and is bounded by 112: with v=(I−A/b)^(-1)1 we have vᵀ1≥(1−3/b)||v||², hence 1ᵀv≤7/(1−3/b)=112. This bounds the entire smaller-card inclusion–exclusion error by 2·512·112 in the same weighted norm. The sum of all errors, divided by λ_0^k, is therefore bounded for k≥500 by its bound at 500, which is <3·10^(-11). The positive main term dominates. The literal visited-set DP through ℓ=500 finishes the sign classification and meets this tail at ℓ=501.

All these comparisons use integer outward rounding, not numerical eigenvalue output. The largest of the three inverse residual bounds is below 0.000132. The scaled lower bound on f(100) is 260237173203763478792446475/2^100; the scaled upper error at 500 is 28139348465247508483/2^100.

## Exact replay (Node.js)

```javascript
const tail = (masks)=>{
const P=1n<<100n,Z=[0n,0n],O=[P,P],I=x=>[BigInt(x)*P,BigInt(x)*P];
function fl(a,b){if(b<0n){a=-a;b=-b;}return a/b-(a<0n&&a%b!==0n?1n:0n)}
const rat=(a,b)=>[fl(a*P,b),-fl(-a*P,b)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){const v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((x,y)=>x<y?-1:x>y?1:0);return[fl(v[0],P),-fl(-v[3],P)]}
function inv(a){if(a[0]<=0n&&a[1]>=0n)throw Error("zero div");return[fl(P*P,a[1]),-fl(-P*P,a[0])]}
const b=rat(16n,5n),t=inv(b),abs=a=>{const h=[a[1],-a[0]].sort((x,y)=>x<y?-1:x>y?1:0)[1];return[h,h]};
function pow(x,k){let a=O;for(;k;k>>=1,x=mul(x,x))if(k&1)a=mul(a,x);return a}
function norm(q){let u=Z;for(let j=q.length-1;j>=0;j--)u=add(abs(q[j]),mul(t,u));return u}
function evalp(c,x){let v=Z;for(const k of c)v=add(mul(v,x),I(k));return v;}
function mulPoly(a,b){const q=Array(a.length+b.length-1).fill(Z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)q[i+j]=add(q[i+j],mul(a[i],b[j]));return q}
const m=[1,0,0,-20,-42,-76,-72,-41,-10],de=[0,0,0,0,0,0,2,-7,-4];
const roots=[343993743696298n,344014242054727n,344034714134985n].map(x=>[rat(x-2n,10n**14n),rat(x+2n,10n**14n)]);
const gs=[masks[0].filter((_,i)=>i!==3),masks[0].filter((_,i)=>i!==1),masks[1].filter((_,i)=>i!==2)],skip=[3,1,2];
const res=[];
for(let j=0;j<3;j++){
 const c=m.map((v,i)=>v+(j-1)*de[i]), lo=roots[j][0],hi=roots[j][1];if(evalp(c,lo)[1]>=0n||evalp(c,hi)[0]<=0n)throw Error("root signs");
 const l=[lo[0],hi[1]], Q=[O];for(let i=1;i<=7;i++)Q.push(add(I(c[i]),mul(l,Q.at(-1))));
 const V=[O];for(let k=1;k<=32;k++){let x=Z;for(let i=1;i<=Math.min(k,7);i++)x=sub(x,mul(Q[i],V[k-i]));V.push(x)}
 const R=mulPoly(Q,V);R[0]=sub(R[0],O);const err=norm(R);if(err[1]*2n>=P)throw Error("inverse shell");
 const qi=mul(norm(V),inv(sub(O,err)));
 let W=Array(8).fill(1n),walk=[];for(let k=0;k<=7;k++){walk.push(W.reduce((a,b)=>a+b,0n));W=gs[j].map(r=>W.reduce((v,w,u)=>v+((r>>(u+(u>=skip[j]?1:0))&1)?w:0n),0n))}
 const N=walk.map((_,i)=>I(walk.slice(0,i+1).reduce((s,x,k)=>s+x*BigInt(c[i-k]),0n)));
 const val=Q.reduce((s,v,i)=>add(s,mul(v,pow(inv(l),i))),Z);
 const C=mul(N.reduce((s,v,i)=>add(s,mul(v,pow(inv(l),i))),Z),inv(val));
 const H=[];for(let i=0;i<=6;i++)H.push(add(sub(N[i],mul(C,Q[i])),i?mul(l,H.at(-1)):Z));
 const bound=mul(norm(H),qi);res.push({l,C,bound,qi,err});
}
const [m0,m1,m2]=res, k0=100, K=500,rp=mul(m2.l,inv(m1.l)),rm=mul(m0.l,inv(m1.l));
const F=k=>sub(add(mul(m2.C,pow(rp,k)),mul(m0.C,pow(rm,k))),mul(I(2),m1.C));
const f=F(k0),df=sub(F(k0+1),f);
const err=mul(add(I(2*512*112),add(add(m0.bound,m2.bound),mul(I(2),m1.bound))),pow(mul(b,inv(m1.l)),K));
if(f[0]<=err[1]||df[0]<=0n)throw Error("tail sign");
return {res,f,df,err,threshold:K};
};
const paths = (g,N)=>{const n=g.length,W=1<<n;let a=Array(W*n).fill(0n),v=[];for(let i=0;i<n;i++)a[(1<<i)*n+i]=1n;for(let k=1;k<=N;k++){v.push(a.slice(-n).reduce((x,y)=>x+y,0n));const b=Array(W*n).fill(0n);for(let s=1;s<W;s++)for(let i=0;i<n;i++){const c=a[s*n+i];if(c)for(let j=0;j<n;j++)if(g[i]>>j&1)b[(s|1<<j)*n+j]+=c;}a=b;}return v};
const A=[228,53,464,71,201,284,418,298,27];
const B=[228,53,464,263,105,396,170,282,83];
const a=paths(A,500), b=paths(B,500);
for(let l=1;l<=500;l++){
  const d=b[l-1]-a[l-1];
  const expected = l<9 ? 0 : (l===9 || (l>=15 && l<=78)) ? 1 : -1;
  if ((d>0n?1:d<0n?-1:0)!==expected) throw Error("initial signs");
}
const r=tail([A,B]);
console.log(JSON.stringify(r,(_,x)=>typeof x==="bigint"?x.toString():x));
```

The tail mechanism is related to [the peer moment-blindness threshold](https://github.com/eliottcassidy2000/each-problem/commit/0a026dcff16a9c249b10d6d905f5d60cc6208be5) in distinguishing an exact detection boundary from a typical-case observation, but the two carriers and proofs differ.
