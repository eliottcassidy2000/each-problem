# Equal Gilbreath traces at several cuts: exact simultaneous test

The [one-cut equal-trace law](https://github.com/eliottcassidy2000/each-problem/blob/059d787184ef15a25e388f1d1bf089ffeeeb1400/gilbreath/equal-boundary-trace-involution-and-width-parity.md) depends on the width parity; the [sliding register](https://github.com/eliottcassidy2000/math/blob/af4fa3ebc39a2ab68a1333a793c374dc235524df/research/gilbreath-dyadic-packet-cut-sliding-register.md) computes the charge at nearby cuts. A stronger question is whether **one and the same packet**, with the same terminal trace, matches more than one cut. It is not enough to solve each cut using a separately chosen incoming word.

## Exact simultaneous test and dimension

Use T growing binary rows, z=1+t in F₂[t]/(t^T), a leftmost cut at width W, initial suffix B(z), and shifts 0<d<W going deeper into the same suffix. Let b_i be the initial suffix bits, and P_d(z)=Σ_(0≤j<d)b_j z^(d−1−j) the reversed removed prefix. If C(t) is the common trace, the exact system is

    B(1+t) = J(C) + z^W C,         J(C)=z^(-1) C(t/z),
    (1+z^d) C = P_d(z)             for every named shift d.

The first line matches the original terminal by the transport identity. For the others, the binary update at depths j and j+1 is a spatial XOR of the previous and current times at j. Hence their chronological trace polynomials obey C_(j+1)=z C_j+b_j modulo t^T, so C_d=z^d C+P_d. This proves necessity and sufficiency. Equivalently, if G is the starting suffix past d, the two one-cut identities have difference B+G=(z^W+z^(W−d))C. This is the same system because B=Σ_(j<d)b_j z^j+z^d G and J(C) is shared.

For a named shift d put h_d=min(T,2^v₂(d)), and let h be their minimum. Each shift equation is either impossible or fixes a single residue of C modulo t^(T−h_d); test those residues for mutual agreement before doing the first line. Indeed the order of 1+z^d at t=0 is 2^v₂(d), by extracting the odd part of d. If the whole system is feasible, its dimension is exactly

    h − floor(h/2)       if W+1+T−h is odd,
    h − floor((h−1)/2)   if W+1+T−h is even.

To see this, the homogeneous shift constraints require a perturbation t^(T−h)D. Divide the homogeneous first equation by z^W; after removing t^(T−h), the remaining operator on D is I+U_(W+1+T−h), where U_a D=z^(-a)D(t/z). The one-cut rank formula at depth h applies. The dimension depends on the *lowest* two-adic order among the shifts, not on how many cuts are tested. Their consistency conditions still depend on every named prefix.

**A power-of-two shift is rigid.** For d=2^j≤T the shifted equation is t^d C=P_d(1+t). The right side has degree <d, so simultaneous matching requires the first d initial bits to be zero and the first T−d bits of the shared trace to be zero. Conversely these two zero strips guarantee matching at d whenever the original cut matches. At adjacent cuts and T=8, the first seven carries must be zero; only the last can be nonzero. With any odd shift, a compatible initial suffix always has exactly two candidate common words, but the early seven bits need not be zero for shifts other than one.

## Exact checks and actual primes

There were 387,576 direct binary comparisons across 18,456 suffix/width/cut/duration systems. Then I kept the original fixed-cut setup and ran the full integer right edges through prime 200,000. Every counted packet used a binary initial corridor and true binary carries at its base cut. A second cut is a simultaneous match, not a substitute chosen after discarding the base.

| Initial width | Base equals terminal | Also equals at shifts 1,2,3,4,5,6,7,8 | At least one extra cut |
|---:|---:|---|---:|
| 64 | 75 | 3,0,0,0,0,0,0,0 | 3 |
| 256 | 70 | 1,0,0,0,0,0,0,1 | 2 |
| 512 | 65 | 0,1,1,0,0,0,0,0 | 2 |

At 32,941 the width-256 cut and the cut eight cells deeper both match the terminal, with chronological trace 10011000. At 56,633 width 512 matches the terminal also at shift three, with trace 10110110. Neither finite count estimates an infinite supply or controls the odd prime-2 edge.

```js
function polys(T,W){
const mask=(1<<T)-1, mul=(a,b)=>{let r=0;for(let j=0;j<T;j++)if(b>>j&1)r^=a<<j;return r&mask;};
const p=[1],q=[1];for(let i=0;i<W+T;i++){p.push(mul(p.at(-1),3&mask));q.push(mul(q.at(-1),mask));}
const read=(a,start=0)=>a.slice(start).reduce((s,b,i)=>s^(b?p[i]:0),0);
const J=x=>q.slice(1,T+1).reduce((s,v,j)=>s^(x>>j&1?v<<j:0),0)&mask;
return {mul,p,read,J,mask};
}
function test(){
let checks=0, systems=0;
for(let W=2;W<=8;W++)for(let T=1;T<=6;T++){
 const {mul,p,read,J,mask}=polys(T,W);
 for(let d=1;d<W;d++){
  const t=mask+1, h=Math.min(T,d&-d),k=T-h,b=(W+1+k)&1;
  const countExpected=2**(h-(b?Math.floor(h/2):Math.floor((h-1)/2)));
  for(let seed=0;seed<1<<W;seed++){
   const A0=Array.from({length:W},(_,i)=>seed>>i&1),F=read(A0),G=read(A0,d),P=read(A0.slice(0,d).reverse());let count=0;
   for(let C=0;C<t;C++){
    const pred=(J(C)^mul(p[W],C))===F&&mul(p[W]^p[W-d],C)===(F^G);
    let X=A0,good=true;
    for(let i=0;i<T;i++){let c=C>>i&1,y=c;X=[c,...X.map(b=>(y^=b))];good&&=X[d]===c&&X.at(-1)===c;}
    if(pred!==((J(C)^mul(p[W],C))===F&&mul(1^p[d],C)===P))throw Error('prefix');
    if(pred!==good)throw Error('cut equations');count+=pred;checks++;
   }
   if(count&&count!==countExpected)throw Error('count');systems++;
  }
 }
}
return {checks,systems};
}
console.log(test());

function census(N=200000,T=8){
 const P=[],s=new Uint8Array(N+1);for(let p=2;p<=N;p++)if(!s[p]){P.push(p);for(let j=p*p;j<=N;j+=p)s[j]=1;}
 const A=new Int32Array(P.length),R=[64,256,512].map(W=>({W,base:0,counts:Array(8).fill(0),bank:[],some:0,all:0,example:null}));
 let L=0;
 for(let n=2;n<P.length;n++){let a=(P[n]-P[n-1])/2,hot=-1;
  for(let j=0;j<L;j++){const v=A[j];A[j]=a;if(a>1)hot=j;a=Math.abs(a-v);}A[L++]=a;
  for(const r of R){for(const v of r.bank){
   if(A[v.m]>1||A[v.m]!==a){v.dead=true;continue;}v.trace|=a<<v.age;
   for(let d=1;d<=8;d++)if(A[v.m+d]!==a)v.ok&=~(1<<(d-1));
   if(++v.age!==T)continue;r.base++;r.some+=v.ok!==0;r.all+=v.ok===255;
   for(let d=1;d<=8;d++)if(v.ok>>(d-1)&1)r.counts[d-1]++;
   if((v.ok&1)&&(v.b0||v.trace&((1<<(T-1))-1)))throw Error('adjacent rigidity');
   if(v.ok&&!r.example)r.example=[v.prime,v.trace,v.ok];
  }
  r.bank=r.bank.filter(v=>!v.dead&&v.age<T);
  if(L>=2*r.W&&n+T<P.length){const m=L-r.W;if(hot>=m||a>1)throw Error('initial binary suffix');r.bank.push({m,age:0,ok:255,trace:0,prime:P[n],b0:A[m]});}
 }}
 return R.map(({bank,...x})=>x);
}
console.log(census());
```
