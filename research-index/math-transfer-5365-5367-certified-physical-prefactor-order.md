# Transfer 5365–5367: strict eventual ordering of the cospectral equal-block pair

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5367-L5369).

- [S299’s reversible versus irreversible steps](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session299_three_and_two_holes_20261113/README.md): analytic nonvanishing is not a sign certificate, just as an insertion lower bound is not an inverse constructor.
- [S302’s strong ternary recurrence](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md): two block coordinates are retained until physical gluing. In the saddle calculation, the phase and boundary amplitude are likewise both retained until Gaussian contraction.
- [S303’s peelable triangle normal form](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session303_ternary_normal_form_20261113/README.md): using only one path-count scalar can erase the exterior matching guard. Our exact sign uses all terms of the first correction rather than the observed cubic alone.

For the [nine-type pair and correction formula](https://github.com/eliottcassidy2000/each-problem/commit/d23a17d03a215f72e7fbb3c95f897770fb20ee4c), let N=9m. The exact outward-rounded enclosure at the physical z=log(5/4) gives

    0.01546162629040917 < C_B(z)−C_A(z) < 0.01546162629040918.

In particular B eventually has strictly more Hamilton paths, and N(H_B(m)/H_A(m)−1) converges to the number enclosed above. This is not an effective bound on the first m after which the ordering never reverses.

## Certificate

All scalar endpoints in the replay are integer multiples of 2^(-100). The input log uses
log(5/4)=2∑_(k≥0) 9^(-(2k+1))/(2k+1).
After 24 terms, the positive tail is bounded by 162/(80·49·9^49), via geometric domination. Determinant subset coefficients are computed by exact scaled-integer Bareiss elimination. Every multiplication and division in the subsequent Taylor and Wick calculation uses floor or ceiling to the same dyadic grid. A pivot interval must exclude zero. The final scaled endpoints are

    C_A: -10646516056610572780367828087193 to -10646516056610572780364995657663
    C_B: -10626916116763031017156850814814 to -10626916116763031017154009979360
    difference: 19599939847541763208144842849 to 19599939847541763213818107833

Comparing these endpoints to the two decimal rationals by integer cross multiplication gives the stated enclosure. This complements [the sharp finite observation horizon](https://github.com/eliottcassidy2000/each-problem/commit/9124d662be48e5749e63fe6c5a7243597e780972): the finite certificate here decides a continuation sign, but it does not bound the asymptotic remainder at a particular finite block size. No unrestricted spectrum claim.

## Node.js replay

```javascript
const correction = (g,bits)=>{
const n=g.length,h=n-1,d=h/2,S=1n<<BigInt(bits);
const Z=[0n,0n],O=[S,S],M=x=>typeof x==="number"?[BigInt(x)*S,BigInt(x)*S]:x;
const A=(a,b)=>{a=M(a);b=M(b);return [a[0]+b[0],a[1]+b[1]];};
const N=a=>{a=M(a);return[-a[1],-a[0]]};
const floor=(a,b)=>{if(b<0n){a=-a;b=-b;}return a/b-(a<0n&&a%b!==0n?1n:0n);};
const rat=(a,b)=>[floor(a*S,b),-floor(-a*S,b)];
const X=(a,b)=>{a=M(a);b=M(b);const x=a[0]*b[0],y=a[0]*b[1],z=a[1]*b[0],w=a[1]*b[1];let u=x,v=x;for(const k of [y,z,w]){if(k<u)u=k;if(k>v)v=k;}return [floor(u,S),-floor(-v,S)];};
const nz=x=>x&&(x[0]>0n||x[1]<0n);
const any=x=>x&&(x[0]!==0n||x[1]!==0n);
function inv(a){a=M(a);if(!nz(a))throw Error("zero divisor interval");return [floor(S*S,a[1]),-floor(-S*S,a[0])];}
let zz=Z;
for(let k=0;k<24;k++)zz=A(zz,rat(2n,BigInt(2*k+1)*9n**BigInt(2*k+1)));
zz=[zz[0],zz[1]+rat(162n,80n*49n*9n**49n)[1]];
const Kd=k=>{let x=(k&0x0f0f0f0f)+((k>>>4)&0x0f0f0f0f);return (x&255)+((x>>>8)&255)+((x>>>16)&255)+(x>>>24)};
const empty=()=>Array.from({length:7},()=>new Map());
const one=empty();one[0].set(0,O);
const t=Array.from({length:n},(_,i)=>{const z=empty();if(i<h)z[1].set(16**i,O);return z;});
function add(a,b,c=1,L=6){const r=a.map(x=>new Map(x));for(let i=0;i<=L;i++)for(const [k,v]of b[i]){let u=A(r[i].get(k)||Z,X(v,c));if(any(u))r[i].set(k,u);else r[i].delete(k);}return r}
function term(a,i){const r=empty();r[i]=a[i];return r}
function mul(a,b,L){const r=empty();for(let i=0;i<=L;i++)for(let j=0;j<=L-i;j++){const row=r[i+j];for(const [k,v]of a[i])for(const [u,w]of b[j]){const x=k+u;const z=A(row.get(x)||Z,X(v,w));if(any(z))row.set(x,z);else row.delete(x);}}return r;}
function det(T){let a=T.map(row=>row.map(x=>{if(x[0]!==x[1]||(x[0]*BigInt(d))%S)throw Error("not exact dyadic");return x[0]*BigInt(d)/S;}));let q=1n,sg=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return Z;if(j!==i){[a[j],a[i]]=[a[i],a[j]];sg=-sg;}const c=a[i][i];for(let r=i+1;r<n;r++)for(let k=i+1;k<n;k++){const v=a[r][k]*c-a[r][i]*a[i][k];if(v%q)throw Error("not exact Bareiss");a[r][k]=v/q;}q=c;}return rat(sg*a[n-1][n-1],BigInt(d)**BigInt(n));}
const y0=inv(d),v0=X(d+1,y0),z2=X(zz,zz),z3=X(zz,z2),y=[y0,X(v0,zz),X(X(v0,zz),X(A(1,zz),inv(2))),X(X(v0,zz),X(A(A(1,X(3,zz)),z2),inv(6))),X(X(v0,zz),X(A(A(A(1,X(7,zz)),X(6,z2)),z3),inv(24)))];
const data=[];for(let b=0;b<1<<n;b++){const set=[];for(let i=0;i<n;i++)if(b>>i&1)set.push(i);if(set.length>4)continue;let c=[0,1].map(e=>det(g.map((r,i)=>g.map((_,j)=>{const u=(r>>j&1)+e;return (b>>j&1)?M(-u):A((i===j?1:0),N(X(u,y0)))}))));data.push([set,c]);}
function vec(K,L){return t.map(x=>{const v=add(x,K,-1,L);let a=empty(),b=empty(),w=one;for(let j=0;j<=L;j++){if(j){w=mul(w,v,L);a=add(a,w,y[j],L);}if(j+1<y.length)b=add(b,w,X(j+1,y[j+1]),L);}return[a,b]})}
function fun(V,L,ix,rad=false){let r=empty();for(const [s,c]of data){if(!any(c[ix])||s.length>L+(rad?1:0))continue;for(const a of rad?s:[-1]){const u=s.filter(x=>x!==a);let z=one;for(let i=0;i<u.length;i++)z=mul(z,V[u[i]][0],L-(u.length-1-i));if(rad)z=mul(z,V[a][1],L);r=add(r,z,c[ix],L)}}return r}
const r0=fun(vec(empty(),0),0,0,true)[0].get(0),ri=inv(r0);let K=empty();
for(let k=1;k<=4;k++)K=add(K,term(fun(vec(K,k),k,0),k),ri,k);
if(fun(vec(K,4),4,0).some(r=>[...r.values()].some(nz)))throw Error("nonzero K residual");
const V=vec(K,2),E=fun(V,2,1),R=fun(V,2,0,true),U=add(add(empty(),R,ri,2),one,-1,2);
const B=mul(add(empty(),E,inv(E[0].get(0)),2),add(add(one,U,-1,2),mul(U,U,2),1,2),2);
const corr=add(add(add(add(empty(),term(B,2),-1),mul(term(B,1),term(K,3),4)),term(K,4)),mul(term(K,3),term(K,3),6),N(inv(2)));
const G=Array.from({length:h},(_,i)=>Array.from({length:2*h},(_,j)=>j<h?X(K[2].get(16**i+16**j)||Z,i===j?2:1):M(Number(i===j-h))));
for(let i=0;i<h;i++){let j=i;while(j<h&&!nz(G[j][i]))j++;if(j===h)throw Error("singular Hessian");[G[i],G[j]]=[G[j],G[i]];const c=inv(G[i][i]);G[i]=G[i].map(x=>X(c,x));for(j=0;j<h;j++)if(j!==i){const a=G[j][i];G[j]=G[j].map((x,k)=>A(x,N(X(a,G[i][k]))));}}
const memo=new Map([[0,O]]);function moment(k){if(memo.has(k)) return memo.get(k);let i=0;while(!(15&(k>>>(4*i))))i++;let z=k-16**i,s=Z;for(let j=0;j<h;j++){const a=15&(z>>>(4*j));if(a)s=A(s,X(X(a,G[i][j+h]),moment(z-16**j)));}memo.set(k,s);return s}
return corr.reduce((v,r)=>[...r].reduce((w,[k,a])=>A(w,X(a,moment(k))),v),Z);
};
const A=[228,53,464,71,201,284,418,298,27];
const B=[228,53,464,263,105,396,170,282,83];
const a=correction(A,100), b=correction(B,100);
const low=b[0]-a[1], high=b[1]-a[0], S=2n**100n;
if (!(low*10n**17n>1546162629040917n*S
   && high*10n**17n<1546162629040918n*S)) throw Error("bad enclosure");
console.log(a,b,[low,high]);
```
