# Mass six: four explicit nontrivial 3-torsors, unconditional insolubility via rank zero and no flex

30 December 2026. Completes the arithmetic exclusion of the [four locally soluble flexless projective classes](https://github.com/eliottcassidy2000/each-problem/commit/39919cd03b8556dfe68fef8a36d462d7e9b04131) (12 marked equations). Independently reproduces Ramanujan's Hessian identification and uses only known conductor data and standard modularity/Kolyvagin, not the tabulated ranks or Sha orders, for the rank-zero proof.

## Exact Jacobian recognition

For an original ternary cubic U, put Hown=det Hess(U)/8. Fisher's [The invariants of a genus one curve, §7.2](https://www.dpmms.cam.ac.uk/~taf1000/papers/g1inv.pdf) uses Hpaper=−det Hess(U)/2=−4Hown. Substituting its Hessian-pencil identity with λ=1 and μ=−t/4 and dividing the result by −4 gives:
  coefficient t in Hown(U+t Hown) = 3 c4 U/16 = −9 A U,
  coefficient t³ = (3 c4²/256) U + (c6/32) Hown
                 = 27 A² U −27 B Hown,
where A=−c4/48 and B=−c6/864. Fisher's genus-one invariant theorem identifies the Jacobian by c4,c6, equivalently the short equation with coefficients A,B.

I expanded these two identities coefficient-by-coefficient in all twelve cubics (integer polynomial Hessians with final rational scale). The exact c4,c6 and associated integral models are:

| (c4,c6) | model [a1,a2,a3,a4,a6] | conductor label |
|---|---|---|
| (48,19008) | [0,0,0,-1,-22] | 209024 d 1 |
| (-176,8200) | [0,-1,1,4,-11] | 42067 a 1 |
| (433,27863) | [1,0,0,-9,-33] | 402294 e 1 |
| (-96,21600) | [0,0,0,2,-25] | 270512 w 1 |

The labels are Cremona labels. Literal exact coefficients and conductors appear in [209024d1](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allbigsha/allbigsha.200000-209999), [42067a1](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allbigsha/allbigsha.40000-49999), [402294e1](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allbigsha/allbigsha.400000-409999), and [270512w1](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allbigsha/allbigsha.270000-279999). These files happen to contain rank/Sha data, but only the exact minimal equation and conductor are used below.

Literal mapping, coefficient order constant,x,y,x²,xy,y²,x³,x²y,xy²,y³:
```
1,-1,-1,0,0,0,-1,0,-1,1 | -176/1 | 8200/1
1,-1,0,0,-1,0,-1,0,0,-2 | 433/1 | 27863/1
1,-1,0,0,0,-1,-2,0,0,-1 | -96/1 | 21600/1
1,-1,0,0,0,-1,-1,0,-1,-1 | -176/1 | 8200/1
1,-1,0,0,0,-1,1,0,0,-2 | 48/1 | 19008/1
1,-1,0,0,0,0,1,-1,0,-2 | -96/1 | 21600/1
1,0,0,-1,0,0,-1,0,1,-2 | 48/1 | 19008/1
1,0,0,0,-1,1,-2,0,0,-1 | 433/1 | 27863/1
1,0,0,1,0,1,-1,-1,0,1 | -176/1 | 8200/1
2,-1,0,0,0,0,1,-1,0,1 | 48/1 | 19008/1
2,0,0,0,-1,0,-1,-1,0,-1 | 433/1 | 27863/1
2,0,0,0,0,1,-1,-1,0,1 | -96/1 | 21600/1
```
Independent point counts at good primes agreed between each representative and its identified Jacobian in the entire stored signature bank.

## Rank zero by rigorous modular arithmetic

For each integral minimal equation, compute a_p=p+1−#E(F_p) counting the actual reduced curve including its point at infinity; at odd p count y roots using square-character tables, at p=2 enumerate directly. Use a_(p^j)=a_p a_(p^(j−1))−p a_(p^(j−2)) for good p, and a_p^j at bad p, extending multiplicatively through K=16000. For q=e^(−kπ/√N), k=1,2,4, use a common fixed-point scale M=10^30. Rigorous π bounds come from Machin's formula 16 arctan(1/5)−4 arctan(1/239) with alternating sums, sqrt bounds from integer square root, and exponential bounds from alternating Taylor sums. Propagate the powers of q by outward integer rounding and sum with the correct sign. The universal |a_n|≤2n follows from the standard elliptic modular coefficient bound. Subtract tails for undivided sum bounded by 2(K+1) q^(K+1)/(1−q)^2 and divided-by-n sum by 2 q^(K+1)/(1−q). The exact strict lower bounds (rounded further down here) are:

| N | f(i/(2√N)) | f(2i/√N) | Σ a_n exp(−2πn/√N)/n |
|---:|---:|---:|---:|
| 209024 | 277.2 | 69.3 | 6.443 |
| 42067 | 189.255 | 47.313 | 8.084 |
| 402294 | 211.378 | 52.844 | 5.598 |
| 270512 | 293.349 | 73.337 | 6.543 |

The Fricke transform relates the first two newform values by a real multiplier whose sign is the L-function root number. Since both are rigorously positive, the sign is +1. Thus the final column bounds L(E,1)/2 from below. Each L(E,1) is nonzero. By modularity and Kolyvagin, each E(Q) has rank zero. No analytic Sha order or BSD assumption enters.

Raw fixed-point lower bounds and tail terms (all integer units of 10^-30):
```
209024 | 277200309452230674834805040863621 (tail 99634313555) | 69300077363057668708724601621822 (tail 1567349073) | 6443807409997571747334646964630 (tail 10697)
42067 | 189255831303239416531092796210973 (tail 9002765827) | 47313957825809854132775304936066 (tail 144974544) | 8084070212507203924040009760667 (tail 2188)
402294 | 211378791955799421153692459361318 (tail 264802768513) | 52844697988949855288485158034186 (tail 4157776901) | 5598234615145612697650307808480 (tail 20493)
270512 | 293349931588657312615786327049811 (tail 146485263248) | 73337482897164328153980900891440 (tail 2302500260) | 6543558014198682487165779311414 (tail 13825)
```

## Nontrivial period-three torsors, not merely bounded-height failures

The previous marked certificate verifies every curve has a point at every completion of Q, and no rational flex (its F and Hessian have no common projective zero mod a particular good prime p≥5). It additionally exhibits a good prime with #C(F_p)=#E(F_p) not divisible by three, so E(Q)[3]=0.

If C had a rational P, the rational hyperplane class H−3P would give an element of E(Q). Rank zero and trivial rational 3-torsion make multiplication by 3 a bijection of E(Q). Hence choose Q∈C(Q) with 3Q linearly equivalent to H, so Q is a rational flex. Contradiction. Thus each of the twelve plane cubics has **no rational point**, although it is everywhere locally soluble. Each has a rational hyperplane divisor of degree3, so its period divides 3; absence of a rational point forces its period exactly 3. Its class in the Tate–Shafarevich group has exact order 3. This last statement does not assume the group's finiteness or that its order is 9. This is a genuine Hasse-principle failure at coefficient mass six.

The four Jacobians have distinct j-invariants, so the four classes are not isomorphic over Q even without their embeddings. This closes only the no-infinity bank, not all mass-six forms or the general primitive-recursive decision problem.

## Exact replay routines

```js

const mon=[[0,0,3],[1,0,2],[0,1,2],[2,0,1],[1,1,1],[0,2,1],[3,0,0],[2,1,0],[1,2,0],[0,3,0]];
const key=m=>m.join(","),P=F=>new Map(mon.map((m,i)=>[key([...m,0]),BigInt(F[i])]).filter(([k,v])=>v));
function add(P,Q,s=1n){let R=new Map(P);for(let [k,v]of Q){let a=(R.get(k)||0n)+s*v;if(a)R.set(k,a);else R.delete(k)}return R}
function mul(P,Q){let R=new Map;for(let [k,v]of P)for(let [l,w]of Q){let m=k.split(",").map((a,i)=>Number(a)+Number(l.split(",")[i])),u=key(m);R.set(u,(R.get(u)||0n)+v*w)}return R}
function scale(P,s){return new Map([...P].map(([k,v])=>[k,v*s]))}
function deriv(P,j){let R=new Map;for(let [k,v]of P){let m=k.split(",").map(Number),a=m[j]--;if(a)R.set(key(m),v*BigInt(a))}return R}
function Hess(P){let H=[0,1,2].map(i=>[0,1,2].map(j=>deriv(deriv(P,i),j))),D=new Map;
 for(let [p,s] of [[[0,1,2],1n],[[1,2,0],1n],[[2,0,1],1n],[[2,1,0],-1n],[[1,0,2],-1n],[[0,2,1],-1n]])D=add(D,mul(mul(H[0][p[0]],H[1][p[1]]),H[2][p[2]]),s);return D}
const abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),Q=(a,b=1n)=>{let d=gcd(a,b);if(b<0n)d=-d;return [a/d,b/d]},mulQ=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),subQ=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function invariants(F){let f=P(F),g=Hess(f),tg=new Map([...g].map(([k,v])=>[k.slice(0,-1)+"1",v])),h=Hess(add(scale(f,8n),tg));let coef=(m,t)=>Q(h.get(key([...m,t]))||0n,4096n);
 let j=F.findIndex(Boolean),A=mulQ(coef(mon[j],1),Q(-1n,9n*BigInt(F[j])));
 for(let i=0;i<10;i++)if(!eq(coef(mon[i],1),mulQ(A,Q(-9n*BigInt(F[i])))))throw Error("A check");
 let k=mon.findIndex(m=>g.get(key([...m,0])));let B=mulQ(subQ(mulQ(mulQ(A,A),Q(27n*BigInt(F[k]))),coef(mon[k],3)),Q(8n,27n*(g.get(key([...mon[k],0]))||0n)));
 for(let i=0;i<10;i++){let z=subQ(mulQ(mulQ(A,A),Q(27n*BigInt(F[i]))),mulQ(B,Q(27n*(g.get(key([...mon[i],0]))||0n),8n)));if(!eq(coef(mon[i],3),z))throw Error("B check")}
 return {A:A.map(String),B:B.map(String),c4:mulQ(A,Q(-48n)).map(String),c6:mulQ(B,Q(-864n)).map(String)}}

```

```js

const M=10n**30n,abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
function isqrt(n){let l=0n,r=1n;while(r*r<=n)r*=2n;while(r-l>1n){let m=(r+l)/2n;if(m*m<=n)l=m;else r=m}return l}
function frac(a,b=1n){let d=gcd(a,b);if(b<0n)d=-d;return [a/d,b/d]}
const add=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>frac(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]];
function atanBounds(d,K=50){let sum=[0n,1n];let lo,hi;for(let i=0;i<=K;i++){let t=frac(i%2?-1n:1n,BigInt(2*i+1)*BigInt(d)**BigInt(2*i+1));sum=add(sum,t);if(i===K-1)lo=sum;if(i===K)hi=sum}return [lo,hi]}
const [l5,h5]=atanBounds(5),[l239,h239]=atanBounds(239),piLo=add(mul([16n,1n],l5),mul([-4n,1n],h239)),piHi=add(mul([16n,1n],h5),mul([-4n,1n],l239));
const PI=[fl(piLo[0]*M,piLo[1]),ce(piHi[0]*M,piHi[1])];
function expEval(x,K){let sum=[1n,1n],t=[1n,1n];for(let i=1;i<=K;i++){t=mul(t,frac(-x,M*BigInt(i)));sum=add(sum,t)}return sum}
function qBounds(N,k){let s=isqrt(BigInt(N)*M*M),xl=fl(BigInt(k)*PI[0]*M,s+1n),xh=ce(BigInt(k)*PI[1]*M,s);if(xh>=M)throw Error("small x");let a=expEval(xh,25),b=expEval(xl,26);return [fl(a[0]*M,a[1]),ce(b[0]*M,b[1])]}
function coeff(A,N,K){let [a1,a2,a3,a4,a6]=A,spf=new Int32Array(K+1),ps=[];for(let p=2;p<=K;p++){if(!spf[p]){spf[p]=p;ps.push(p);for(let j=p*p;j<=K;j+=p)if(!spf[j])spf[j]=p}}let av=new Int32Array(K+1);for(let p of ps){let m=x=>(x%p+p)%p,ap=0;if(p===2){let n=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(m(y*y+a1*x*y+a3*y-x*x*x-a2*x*x-a4*x-a6)===0)n++;ap=p+1-n}else{let chi=new Int8Array(p).fill(-1);chi[0]=0;for(let y=1;y<p;y++)chi[y*y%p]=1;for(let x=0;x<p;x++)ap-=chi[m((a1*x+a3)**2+4*(x*x*x+a2*x*x+a4*x+a6))]}av[p]=ap}
 let a=new Int32Array(K+1);a[1]=1;for(let n=2;n<=K;n++){let p=spf[n],u=n,e=0;while(u%p===0){u/=p;e++}let b0=1,b1=av[p];if(N%p===0)a[n]=b1**e*a[u];else{for(let j=2;j<=e;j++){let b2=av[p]*b1-p*b0;b0=b1;b1=b2}a[n]=b1*a[u]}}return a}
function cert(a,N,k,divide){let [ql,qh]=qBounds(N,k),lo=M,hi=M,S=0n,K=a.length-1;for(let n=1;n<=K;n++){lo=fl(lo*ql,M);hi=ce(hi*qh,M);let z=BigInt(a[n])*(a[n]>=0?lo:hi);S+=divide?fl(z,BigInt(n)):z}
 hi=ce(hi*qh,M);let tail=divide?ce(2n*hi*M,M-qh):ce(2n*BigInt(K+1)*hi*M*M,(M-qh)**2n);return {qlo:ql.toString(),qhi:qh.toString(),sum:S.toString(),tail:tail.toString(),lower:(S-tail).toString(),decimal:Number(S-tail)/Number(M)}}

```
For each model, run coeff(model,N,16000), and cert(a,N,1,false), cert(a,N,4,false), cert(a,N,2,true). Match the result with the table. Previous local/flex proofs and runnable local certificates are in the linked four-class paper.

Three cross-links: [native Jacobian conductor data](https://github.com/eliottcassidy2000/abstract-structures/commit/41a8790d19281bf19396099b95d2a4a3fb317076) keep the marked local point; [Fricke fixed-point arithmetic](https://github.com/eliottcassidy2000/math/commit/23bc252130b44830c51dcc679bb518d87e2eb24a) suggests the off-midpoint sign guard; [named torsion support](https://github.com/eliottcassidy2000/math/commit/97353a41503e68504b96b565d1d8015e5732cc66) distinguishes the full period obstruction from an isomorphism of unmarked Jacobians.
