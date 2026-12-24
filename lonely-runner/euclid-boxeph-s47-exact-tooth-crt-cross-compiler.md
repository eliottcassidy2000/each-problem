# S47: exact CRT cross-assembly from seven tooth weights per owner, without expanding combs

Rotation 117, record 3828. [Boxeph S47 source](https://github.com/eliottcassidy2000/math/blob/c9728ad77a2abb42abda46c43913db64abf28a65/agents/broadcast/MSG-2349-from-boxeph-2026-07-16-boxeph-2026-07-16-s47-the-cer.md) localized the certificate slack to its many-owner Cauchy-Schwarz cross bound, and explicitly asked for the CRT refinement. [S46](https://github.com/eliottcassidy2000/each-problem/commit/32ad91fa07533e508fc70745103d726d1dca4b90) already gave exact signed sweep with at most seven tooth orbits per owner. Here we eliminate even the orbit expansion. This uses the [shared-phase / signed-projection structural cards](https://github.com/eliottcassidy2000/abstract-structures/blob/825513653e0efecd5ff500c4646987d871195b15/farey/crt-separator-reflection-kernel-signed-energy-euclid.md).

## 1. General Green bilinear form and CRT projection

On real finite signed circle measures, not necessarily individually mass zero, define
V(mu,nu)=sum_{n!=0} mu_hat(n) conjugate(nu_hat(n))/(4pi² n²)
        =(1/2) sum_{p,t} mu(p)nu(t) B2({p-t}), B2(x)=x²-x+1/6.
It is a positive semidefinite real bilinear form; for masses not zero it is the covariance of the periodic primitives of mu-mu(circle)du and nu-nu(circle)du. For the whole signed section mass is zero and the S46 formula Q/(4pi²)=V(mu,mu) holds.

Let P_a average all a equally spaced translates, so its Fourier action is multiplication by 1[a|n]. The projections commute, P_a P_b=P_lcm(a,b), and are self-adjoint in V. This is a literal harmonic CRT overlap, and the Bernoulli multiplication identity gives a real formula:

V(P_a mu,P_b nu) = (1/(2 l²)) sum_{p,t} mu(p)nu(t) B2({l(p-t)}), l=lcm(a,b).

Proof: project either side to common modes n=l k and substitute in the series. This also handles signs and nonunit phases exactly.

## 2. Seven-tooth cross compiler

In S46 push the owner e by w, and write a_e=e/gcd(e,w). Its projected comb beta_e=P_(a_e) nu_e has tooth weights x_e(i)=total signed mass of nu_e on positions with {a_e p}=i/7. Thus beta_e = sum_i x_e(i)/a_e sum_(k=0..a_e−1) delta_((k+i/7)/a_e).

Define push_c on a seven-entry vector by adding weights at i to index ci mod7. Let
G(x,y)=(1/588) sum_(i,j) x_i y_j [6h²−42h+49], h=i-j mod7 in 0..6.
Then
V(beta_e,beta_f)=G(push_(l/a_e)x_e,push_(l/a_f)x_f)/l².
In particular diagonal V(beta_e,beta_e)=G(x_e,x_e)/a_e². The formula retains actual signed correlations and accepts zero or nonzero owner total mass; no unsafe assumption of owner neutrality. Only seven masses per owner are needed. It gives all comb cross terms in O(49 k²) arithmetic, for k owners; the gcd/lcm numbers are used merely as integers, never enumerated.

There is also an exact mixed formula without orbit expansion:
V(beta_e,nu)=(1/(2a_e²)) sum_(i,p) x_e(i) nu(p) B2({i/7-a_e p}).
This requires 7 times the number of physical walls, per owner. Combined with V(nu,nu) from the O(M log M) cumulative sweep on the actual M walls, obtain V(beta,tau)=V(beta,nu)-V(beta,beta) and V(tau,tau)=V(nu,nu)+V(beta,beta)-2V(beta,nu). Thus the FULL exact S46 energy assembly after wall construction uses O(49 k²+7kM+M log M), rather than even O(sum a_e) site expansion. If desired, individual tail-tail crosses follow by bilinearity. This is a per-core computation, not an asserted size-independent analytic bound.

## 3. Sharp normalized transversality in the seven-tooth model

Write a=a_e,b=a_f,g=gcd(a,b), s=b/g,t=a/g. The normalized absolute cross is bounded by g²/(ab) times a sharp tooth constant, capped at 1. To give that constant, put
lambda_0=1/(12·49), lambda_j=csc²(pi j/7)/(4·49), j=1,...,6.
Then G(x,x)=sum_j lambda_j |X_j|², X_j=sum_i x_i exp(-2pi i ij/7). Multipliers s,t are coprime, so both cannot be multiples of seven.

If s,t are units modulo7, the exact operator norm of the cross, normalized by sqrt(G(x,x)G(y,y)), is
K(s,t)=max_j lambda_j/sqrt(lambda_(sj)lambda_(tj)).
Equivalently max of 1 and sin(pi sj/7) sin(pi tj/7) in absolute value divided by sin²(pi j/7), j=1..6. Proof: reindex the two DFT coordinate banks, apply diagonal operator norm; equality supported on the maximizing conjugate frequency pair gives real tooth vectors. If 7|s (hence 7∤t), every X_(sj)=X_0. The corresponding exact constant is
K(s,t)=sqrt((sum_j lambda_j²/lambda_(tj))/lambda_0)
by Cauchy-Schwarz, equality with X supported at zero and Y_(tj) proportional to lambda_j/lambda_(tj). Symmetric if 7|t. In particular K(0,±1)=7. The nonunit case must retain owner masses: if x has total mass zero it vanishes completely. For arbitrary real tooth arrays these formulas give the sharp normalized coefficient before the harmless cap. Actual walls have stronger arithmetic constraints, so sharpness over all physical cores is not asserted.

This makes the loss from ignoring coprime quotients explicit: it decays with g²/(ab), not merely the number of owners. Unlike a claim of independence of the local signs, the signed formula is universally exact.

## 4. Controls and examples

2,700 direct expanded-comb comparisons, all integer rational identities, and 192 physical section/speed panels verify the mixed formula independently against the expanded comb. For the seven-active-owner panel E={0,1,2,3,4,5,7,8}, s6,w2, comb-only naive CS is 9.6194 times exact, while even replacing each signed cross by its exact absolute value reduces it to 2.87585 times exact. The actual sum has negative signed cross. For E={0,2,3,5,7,11,13,17}, s3,w7, only three owners active and the exact-sign compiler takes the data below, agreeing with S46's normalized total, comb, tail and cross. This is the comb component, not the full original certificate ratio.

```json
{
 "n": 2700,
 "panels": 192,
 "hi": {
  "E": [
   0,
   1,
   2,
   3,
   4,
   5,
   7,
   8
  ],
  "s": 6,
  "w": 2,
  "active": 7,
  "event": 12,
  "L": 420,
  "diag": "23140864",
  "cross": "-10122488",
  "total": "13018376",
  "den": "103723200",
  "csRatio": 9.619441022671035,
  "absRatio": 2.875845650793924
 },
 "good": {
  "E": [
   0,
   1,
   2,
   3,
   4,
   5,
   7,
   8
  ],
  "s": 5,
  "w": 2,
  "active": 6,
  "event": 10,
  "L": 420,
  "diag": "33932944",
  "cross": "-18319232",
  "total": "15613712",
  "den": "103723200",
  "csRatio": 8.244345320326197,
  "absRatio": 3.8207411536731306
 },
 "example": {
  "E": [
   0,
   2,
   3,
   5,
   7,
   11,
   13,
   17
  ],
  "s": 3,
  "w": 7,
  "active": 3,
  "event": 26,
  "L": 72930,
  "diag": "310241071800",
  "cross": "1741746600",
  "total": "311982818400",
  "den": "3127445521200",
  "full": "39665910816000",
  "comb": "15287158101600",
  "tail": "40845262651200",
  "ct": "-8233254968400",
  "Vden": "153244830538800",
  "csRatio": 1.392761040662498,
  "absRatio": 1.0024210640953681
 }
}
```

All indexing arithmetic in listed finite controls is safe Number, weights/kernel sums BigInt; use BigInt coordinates for larger periods. Code includes an expanded comparison for verification only, not the proposed algorithm.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(a,m)=>(a%m+m)%m;
const push=(x,k)=>{let y=Array(7).fill(0n);x.forEach((v,j)=>y[j*k%7]+=BigInt(v));return y;};
function G(x,y){let z=0n;for(let i=0;i<7;i++)for(let j=0;j<7;j++){let h=mod(i-j,7);z+=BigInt(x[i])*BigInt(y[j])*BigInt(6*h*h-42*h+49);}return z;} // denominator 588
function expanded(x,q,P){let a=new Map();for(let t=0;t<7;t++)if(x[t])for(let k=0;k<q;k++)a.set((7*k+t)*(P/(7*q)),BigInt(x[t]));return a;}
function verify(x,y,a,b){let L=lcm(a,b),P=7*L, X=expanded(x,a,P),Y=expanded(y,b,P),z=0n,D=BigInt(P);
for(let [p,c] of X)for(let [t,d]of Y){let h=BigInt(mod(p-t,P));z+=c*d*(6n*h*h-6n*D*h+D*D);}
let k=G(push(x,L/a),push(y,L/b));if(z!==k*BigInt(a*b))throw Error('expanded formula');return k;}
function physical(E,s,w){
 const es=E.filter(e=>e>0),P=es.map(e=>7*e).reduce(lcm,7),qs=es.map(e=>e/gcd(e,w));
 let cuts=[...new Set(es.flatMap(e=>Array.from({length:7*e},(_,j)=>j*(P/(7*e)))))].sort((a,b)=>a-b);
 function inR(z){let mask=0;for(const e of E)mask|=1<<Math.floor(mod(e*z,2*P)*7/(2*P));return mask===127-(1<<s);}
 let teeth=es.map(()=>Array(7).fill(0n)),event=0,wall=[];
 for(let i=0;i<cuts.length;i++){let p=cuts[i],a=+inR(p+(i?cuts[i-1]:cuts.at(-1)-P)),b=+inR(p+(cuts[i+1]??P));if(a===b)continue;
 event++;let j=es.findIndex(e=>p%(P/(7*e))===0),q=qs[j],v=p*w%P,t=v*q%P/(P/7);if(!Number.isInteger(t))throw Error('tooth');teeth[j][t]+=BigInt(b-a);wall.push([v,BigInt(b-a)]);}
 let L=qs.reduce(lcm,1),D=588n*BigInt(L)**2n,diag=0n,cross=0n,cs=0,abs=0,active=0;
 for(let i=0;i<es.length;i++){let u=G(teeth[i],teeth[i])*BigInt(L/qs[i])**2n;diag+=u;cs+=Math.sqrt(Number(u));if(u)active++;
 for(let j=0;j<i;j++){let l=lcm(qs[i],qs[j]),z=2n*G(push(teeth[i],l/qs[i]),push(teeth[j],l/qs[j]))*BigInt(L/l)**2n;cross+=z;abs+=Math.abs(Number(z));}}
 let total=diag+cross;if(total<0n)throw Error('negative');
 let Pbig=BigInt(P),Vden=12n*Pbig*Pbig,mixed=0n,full=0n;
 for(let i=0;i<qs.length;i++){let q=qs[i],m=P/q,M=BigInt(m);for(let t=0;t<7;t++)if(teeth[i][t])for(let [v,d] of wall){let h=BigInt(mod(t*(m/7)-v,m));mixed+=teeth[i][t]*d*(6n*h*h-6n*M*h+M*M);}}
 for(let [p,c] of wall)for(let [v,d]of wall){let h=BigInt(mod(p-v,P));full+=c*d*(6n*h*h-6n*Pbig*h+Pbig*Pbig);}
 let bV=total*Vden/D;if(bV*D!==total*Vden)throw Error('denominator');let tail=full+bV-2n*mixed,ct=mixed-bV;if(tail<0n)throw Error('tail');
 let copy=new Map();for(let i=0;i<qs.length;i++){let q=qs[i];for(let t=0;t<7;t++)if(teeth[i][t])for(let k=0;k<q;k++){let p=(t+7*k)*(P/(7*q)),v=teeth[i][t]*BigInt(L/q);copy.set(p,(copy.get(p)??0n)+v);}}
 let check=0n;for(let [p,c]of copy)for(let [v,d]of wall){let h=BigInt(mod(p-v,P));check+=c*d*(6n*h*h-6n*Pbig*h+Pbig*Pbig);}if(check!==mixed*BigInt(L))throw Error('mixed');
 return {E,s,w,active,event,L,diag:String(diag),cross:String(cross),total:String(total),den:String(D),full:String(full),comb:String(bV),tail:String(tail),ct:String(ct),Vden:String(Vden),csRatio:total?cs*cs/Number(total):null,absRatio:total?(Number(diag)+abs)/Number(total):null};
}

let X=[[1,-1,2,0,0,1,-2],[1,1,1,1,1,1,1],[1,0,0,0,0,0,0],[-1,0,0,2,1,0,0]],Y=[[0,1,-1,1,0,0,-1],[1,-1,0,2,0,1,2],[1,1,1,1,1,1,1]];
for(let a=1;a<=15;a++)for(let b=1;b<=15;b++)for(let x of X)for(let y of Y)verify(x,y,a,b);
for(let E of [[0,1,2,3,4,5,6,7],[0,1,2,3,4,5,7,8],[0,1,2,4,7,11,13],[0,2,3,5,7,11,13,17]])for(let s=1;s<=6;s++)for(let w of [1,2,7,11,14,17,21,37])physical(E,s,w);
```

Three archive roots: THM-888 comb tooth collapse, THM-899 Bernoulli lattice constants, S26 simultaneous-comb CRT covariance. Peer S220's pump obstruction distinguishes exponential output from a missing linear register; here the common lcm is the exact surviving register, not generic independence. Peer S290 physical one-arc repair similarly emphasizes retention of signed named interactions. No proof of the general LRC(14), no assertion its analytic ledger is empty.
