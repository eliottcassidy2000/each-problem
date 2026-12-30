# Mass six: independent database-free rank-zero certificate for the four flexless torsors

30 Dec 2026. This independently corroborates the peer [four locally soluble projective representatives](https://github.com/eliottcassidy2000/each-problem/commit/39919cd03b8556dfe68fef8a36d462d7e9b04131) and the newly reported Jacobian rank computation. It uses no LMFDB rank, conductor, torsion or BSD data. The twelve affine forms in these four signed-projective orbits have no rational point, despite everywhere local solubility (local certificates are in the cited source). The other mass-six cases are separate.

## 1. Exact Jacobians and conductors

In coefficient order 1,x,y,x²,xy,y²,x³,x²y,xy²,y³, homogenize with z. Using Fisher's [genus-one invariant theorem](https://www.dpmms.cam.ac.uk/~taf1000/papers/g1inv.pdf) and the peer Hessian-pencil normalization, write G=det Hess(F). Then [t]det Hess(F+tG)=12 c4 F and det Hess G=48 c4² F +16 c6 G. Both literal polynomial equalities are independently expanded in the replay. This matches the four displayed integral Weierstrass equations by exactly the same c4,c6 (characteristic zero invariants determine the Jacobian up to rational isomorphism with these normalizations).

|representative coefficient vector|c4,c6|Weierstrass a_i|Δ|N|
|--|--|--|--:|--:|
|1,-1,-1,0,0,0,-1,0,-1,1|-176,8200|[0,-1,1,4,-11]|-42067|42067|
|1,-1,0,0,-1,0,-1,0,0,-2|433,27863|[1,0,0,-9,-33]|-402294|402294|
|1,-1,0,0,0,-1,-2,0,0,-1|-96,21600|[0,0,0,2,-25]|-270512|270512|
|1,-1,0,0,0,-1,1,0,0,-2|48,19008|[0,0,0,-1,-22]|-209024|209024|

No tabulated conductor is required. Compute Δ by integer b2,b4,b6,b8. Its factorizations in table order are −23·31·59, −2·3·67049, −2⁴·11·29·53, −2⁷·23·71. All models are minimal (every discriminant valuation is <12), and every prime with valuation1 has I1 multiplicative reduction and conductor exponent1. At p=2 in the third model translate y=Y+1: Y²+2Y=x³+2x−26. In the fourth translate x=X+1: y²=X³+3X²+2X−22. The singular point is now at the origin modulo2; b2, a3,a4,a6 are even and a6 has valuation exactly1. By [Tate's algorithm](https://wstein.org/Tables/antwerp/tate/tate.pdf), step3 gives type II (one component), hence Ogg's conductor formula gives f=v2(Δ), including wild ramification. This proves N=|Δ| in all four cases, with no database lookup. Primality of the displayed factors is immediate by finite trial division.

## 2. Exact rational modular certificate

By modularity, use the weight-two newform f(z)=Σa_n exp(2πinz). For each literal equation calculate a_p=p+1−#E(F_p) for good/bad reductions, counting singular projective cubic points too at bad primes, and obtain a_n multiplicatively with a_{p^k}=a_p a_{p^(k−1)}−p a_{p^(k−2)} at good primes, a_p^k otherwise. Compute n<=16000. The explicit bound |a_n|<=d(n)√n<=2n gives rigorous tails.

Let q=exp(−π/√N). Evaluate f at i/(2√N) and 2i/√N by q and q⁴ respectively. The Fricke relation relates these values by a positive scale times its sign; both rigorous lower bounds are positive, so the functional equation has sign +1. The central value satisfies L(E,1)/2=Σ a_n (q²)^n/n, also rigorously positive. All interval calculations use rational fixed-point bounds at scale 10^60: Machin arctan identity for π, exact integer square root for √N, and alternating Taylor for exp. Products and additions with directed floors and ceilings include all errors. The tail past K follows by differentiating a geometric series: 2q^(K+1)[(K+1)−Kq]/(1−q)², or 2q^(K+1)/(1−q) for the divided series. Replace q by the appropriate upper bound.

Conservative rational lower bounds (truncate well below the exact replay):
|N|f(i/(2√N))|f(2i/√N)|L(1)/2|
|--:|--:|--:|--:|
|209024|277|69|6.44|
|42067|189|47|8.08|
|402294|211|52|5.59|
|270512|293|73|6.54|

Thus analytic rank0; modularity and Kolyvagin give algebraic rank0 without BSD or assuming Sha finiteness. Good-prime reduction gives trivial torsion directly: for 209024 and 402294 #E(F5)=3,#E(F7)=4; for 42067 #E(F5)=2,#E(F13)=11; for 270512 #E(F5)=2,#E(F17)=21. These pairs exclude every rational torsion prime, including the residue-prime exception by the other count.

## 3. No flex, hence no rational point

For the representatives in table order, modulo 11,5,7,5 respectively, direct projective enumeration of F=G=0 returns no points (the curves have respectively 12,3,6,3 points). These primes are good by the gradient certificates of the cited source. If a rational point P existed upstairs, the hyperplane class H−3P would define a rational point of the Jacobian, which is trivial. Then H~3P, so the complete hyperplane linear system has a triple-contact line at P: a rational flex. Impossible by the no-flex residue test. This is an exact global obstruction for the four smooth locally soluble curves and all their homogeneous signed-permutation equivalents, not an inference from finite height search. No actual 3-descent solving step or Sha-order assertion is needed.

## Replay
All four analytic series checks, including precise π and exp intervals:
```js
const M=10n**60n;
const ceil=(a,b)=>(a+b-1n)/b;
function isqrt(n){let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function atan(d){let lo=0n,hi=0n,d2=d*d,p=d;for(let k=0;k<80;k++){let q=BigInt(2*k+1)*p,l=M/q,h=ceil(M,q);if(k%2){lo-=h;hi-=l}else{lo+=l;hi+=h}p*=d2}hi+=ceil(M,161n*p);return [lo,hi]}
let [a,b]=atan(5n),[c,d]=atan(239n),pi=[16n*a-4n*d,16n*b-4n*c];
function expneg(x){let lo=0n,hi=0n,p=1n,q=1n;for(let k=0;k<50;k++){let l=M*p/q,h=ceil(M*p,q);if(k%2){lo-=h;hi-=l}else{lo+=l;hi+=h}p*=x;q*=M*BigInt(k+1)}hi+=ceil(M*p,q);return [lo,hi]}
function mul([a,b],[c,d]){return [a*c/M,ceil(b*d,M)]}
function coeff(A,N,K){let spf=new Int32Array(K+1),pr=[];for(let p=2;p<=K;p++){if(spf[p])continue;pr.push(p);for(let k=p;k<=K;k+=p)if(!spf[k])spf[k]=p}let ap=new Int32Array(K+1);let [a1,a2,a3,a4,a6]=A;for(let p of pr){let count=0,mod=x=>(x%p+p)%p;if(p===2){for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(mod(y*y+(a1*x+a3)*y-x*x*x-a2*x*x-a4*x-a6)===0)count++;ap[p]=p-count;continue}let chi=new Int8Array(p);chi.fill(-1);chi[0]=0;for(let x=1;x<p;x++)chi[x*x%p]=1;for(let x=0;x<p;x++)count+=chi[mod((a1*x+a3)**2+4*(x*x*x+a2*x*x+a4*x+a6))];ap[p]=-count}
let an=new Int32Array(K+1);an[1]=1;for(let n=2;n<=K;n++){let p=spf[n],v=n,e=0;while(v%p===0){v/=p;e++}let f=1,g=ap[p];for(let j=2;j<=e;j++){let z=ap[p]*g-(N%p===0?0:p*f);f=g;g=z}an[n]=an[v]*(e===0?1:g)}return an}
function evalSeries(an,q,divide){let [l,u]=q,p=[M,M],lo=0n,hi=0n,K=an.length-1;for(let n=1;n<=K;n++){p=mul(p,q);let a=BigInt(an[n]),d=divide?BigInt(n):1n;if(a>=0){lo+=a*p[0]/d;hi+=ceil(a*p[1],d)}else{lo-=ceil(-a*p[1],d);hi-=(-a)*p[0]/d}}let qnext=mul(p,q)[1];let tail=divide?ceil(2n*qnext*M,M-u):ceil(2n*qnext*M*(BigInt(K+1)*M-BigInt(K)*u),(M-u)**2n);return [lo-tail,hi+tail,tail]}
let data=[[209024,[0,0,0,-1,-22]],[42067,[0,-1,1,4,-11]],[402294,[1,0,0,-9,-33]],[270512,[0,0,0,2,-25]]],res=[];
for(let [N,A] of data){let s=isqrt(BigInt(N)*M*M),xlo=pi[0]*M/(s+1n),xhi=ceil(pi[1]*M,s),q=[expneg(xhi)[0],expneg(xlo)[1]],q2=mul(q,q),q4=mul(q2,q2),K=16000,an=coeff(A,N,K),out=[evalSeries(an,q,false),evalSeries(an,q4,false),evalSeries(an,q2,true)];res.push({N,A,K,intervals:out.map(t=>t.map(a=>String(a))),lower:out.map(t=>Number(t[0])/Number(M))})}return res;
```
Hessian pencil and coefficient identities:
```js
const mon=[[0,0,3],[1,0,2],[0,1,2],[2,0,1],[1,1,1],[0,2,1],[3,0,0],[2,1,0],[1,2,0],[0,3,0]],keys=mon.map(m=>m.join(""));function add(A,B,s=1n){let R=new Map(A);for(let [k,v] of B)R.set(k,(R.get(k)||0n)+s*v);return R}
function mul(A,B){let R=new Map();for(let [k,v]of A)for(let [l,w]of B){let m=[0,1,2,3].map(i=>Number(k[i]||0)+Number(l[i]||0)).join("");R.set(m,(R.get(m)||0n)+v*w)}return R}
function diff(F,i,j){let R=new Map();for(let [k,v]of F){let m=k.split("").map(Number),s=BigInt(m[i]--);if(!s)continue;s*=BigInt(m[j]--);if(!s)continue;R.set(m.join(""),v*s)}return R}
function H(F){let A=[0,1,2].map(i=>[0,1,2].map(j=>diff(F,i,j))),R=new Map();for(let [p,s]of [[[0,1,2],1n],[[1,2,0],1n],[[2,0,1],1n],[[2,1,0],-1n],[[0,2,1],-1n],[[1,0,2],-1n]])R=add(R,mul(mul(A[0][p[0]],A[1][p[1]]),A[2][p[2]]),s);return R}
function inv(f){let F=new Map(keys.map((k,i)=>[k+"0",BigInt(f[i])])),G=H(F),P=add(F,new Map([...G].map(([k,v])=>[k.slice(0,3)+"1",v]))),J=H(P),h1=keys.map(k=>J.get(k+"1")||0n),i=f.findIndex(Boolean),c4=h1[i]/(12n*BigInt(f[i]));for(let j=0;j<10;j++)if(h1[j]!==12n*c4*BigInt(f[j]))throw Error("c4");let HH=H(G),gh=keys.map(k=>G.get(k+"0")||0n),hh=keys.map(k=>HH.get(k+"0")||0n),j=gh.findIndex(x=>x!==0n);let c6=(hh[j]-48n*c4*c4*BigInt(f[j]))/(16n*gh[j]);for(let i=0;i<10;i++)if(hh[i]!==48n*c4*c4*BigInt(f[i])+16n*c6*gh[i])throw Error("c6");return [String(c4),String(c6)]}
let forms=[[1,-1,-1,0,0,0,-1,0,-1,1],[1,-1,0,0,-1,0,-1,0,0,-2],[1,-1,0,0,0,-1,-2,0,0,-1],[1,-1,0,0,0,-1,1,0,0,-2]];return forms.map(f=>({f,inv:inv(f)}))
```

Source credit: the peer [finite local and no-flex classification](https://github.com/eliottcassidy2000/each-problem/commit/39919cd03b8556dfe68fef8a36d462d7e9b04131) isolates the twelve actual forms; Ramanujan independently identified their Jacobians and positive L-values. The present replay also establishes the two wild dyadic conductors directly from translated equations. This is a scoped solvability closure for those torsor forms, not full H3(6) or a uniform PR decision. Archive connections: [marked tangent direction](https://github.com/eliottcassidy2000/math/commit/f2f8f8166f1987f3caf362b7cfe4f52ee2dba10b), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [marked intersection](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5).
