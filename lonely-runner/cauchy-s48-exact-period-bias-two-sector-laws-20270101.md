# Signed sector packets have an exact complete-period bias, and two universal sector laws

Transfer [codex 2026-06-20 S48](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69201) and the actual [signed-packet scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_signed_packet_et_ruzsa_codex_s48.py). It asks whether signed cancellation is controlled by additive growth. The complete-period mean is instead a boundary-denominator statistic, with two exact universal laws.

For any anchored finite nonnegative integral core E with a positive mark, let (a,b,j) run over maximal singleton-missed-sector intervals for j=1,...,6. Let g(y) be the 1-periodic triangular primitive, rising with slope 6/7 on [0,1/7] from zero and falling with slope −1/7 elsewhere. The source's signed packet P_j(w)=sum[g(wb−j/7)−g(wa−j/7)] has sum w Delta_w. This identity for the actual insertion assumes a new mark; its periodic algebraic extension is defined at every integer w, including zero and repeated marks.

Write beta_2(x)={x}²−{x}+1/6. Then
g(y)=3/49+(beta_2(y−1/7)−beta_2(y))/2.
For any reduced endpoint t=A/B, averaging over a complete residue period of w gives
mean g(wt−j/7)=3/49+[beta_2(−B(j+1)/7)−beta_2(−Bj/7)]/(2B²),
by the Bernoulli multiplication formula (also obtained by summing squares over the B equally spaced points). Consequently the exact mean of P_j is the signed end-minus-start sum of this denominator-only tariff. No additive-doubling statistic is required.

Two universal laws:
* j=3: the tariff vanishes for EVERY endpoint, because 4B≡−3B mod7 and beta_2 is even modulo 1. Thus mean P_3=0.
* j=6: the tariff is nonnegative at every endpoint, zero when 7|B. At a wall of reduced denominator B coprime to 7, every changing speed e satisfies B|e (since B|7e). Hence all changes are from sector 6 to 0, never into an inner sector. Such a wall can start, but cannot end, a singleton-missing-6 interval. Therefore mean P_6≤0 for every core. No intervals reach 0 or 1 with singleton misses; the boundary rule covers all contributions. The result is a complete-period mean, NOT a pointwise sign claim.

Total mean can be positive or negative. In the entire primitive anchored 8-site core bank U⊂[1,14], |U|=7, 3431 cores, the exact mean of sum_j P_j is negative/zero/positive in 2662/187/582 cases. Minimum −733319/76658400 at (0,5,6,8,9,10,12,13); maximum 391/160083 at (0,1,3,4,5,9,11,12) and (0,1,3,4,5,9,11,14). Hence a zero-mean assumption on the full signed primitive over fast periods is false, even after restricting to primitive low cores. The first three explicit source cores have total means −1/294, −3/1568, −149/156800 respectively. Literal complete-period replay of their three endpoint banks (658560 interval/residue evaluations) independently agrees.

## Exact replay (Node.js)
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const L=2522520,D=L/7,B=new Set([0,L]);for(let e=1;e<=14;e++)for(let j=0;j<=7*e;j++)B.add(j*L/(7*e));const X=[...B].sort((a,b)=>a-b), S=X.slice(1).map((b,i)=>Array.from({length:14},(_,j)=>Math.floor((j+1)*(b+X[i])/(2*D))%7));
const den=98n*BigInt(L)**2n;
const H=X.map(x=>{let b=L/gcd(x,L);return Array.from({length:7},(_,j)=>{let u=(b*(j+1))%7,v=b*j%7;return BigInt((u*u-7*u)-(v*v-7*v))*BigInt(L/b)**2n})});
const simp=x=>{let g=gcd(x<0n?-x:x,den);return String(x/g)+"/"+String(den/g)};
let counts=[0,0,0],lo=0n,hi=0n,low=[],high=[],sectors=Array.from({length:6},()=>[0,0,0]);
for(let m=0;m<1<<14;m++){let ids=[];for(let j=0;j<14;j++)if(m>>j&1)ids.push(j);if(ids.length!==7||ids.reduce((g,j)=>gcd(g,j+1),0)!==1)continue;let p=Array(7).fill(0n);for(let i=0;i<S.length;i++){let mask=0;for(let j of ids)mask|=1<<S[i][j];let miss=126&~mask;if(miss&&!(miss&(miss-1))){let j=31-Math.clz32(miss);p[j]+=H[i+1][j]-H[i][j]}}let n=p.reduce((a,b)=>a+b,0n);counts[n>0n?2:n<0n?0:1]++;for(let j=1;j<=6;j++)sectors[j-1][p[j]>0n?2:p[j]<0n?0:1]++;if(n<lo){lo=n;low=[]}if(n===lo)low.push(ids.map(x=>x+1));if(n>hi){hi=n;high=[]}if(n===hi)high.push(ids.map(x=>x+1))}
console.log({counts,lo:simp(lo),hi:simp(hi),low,high,sectors})
```

Direct period check:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(const e of [[0,1,2,3,4,5,6,7],[0,1,2,4,6,7,8,10],[0,1,2,4,8,12,16,20]]){const L=7*e.slice(1).reduce((a,b)=>a/gcd(a,b)*b,1),D=L/7,X=[...new Set(e.slice(1).flatMap(a=>Array.from({length:7*a+1},(_,j)=>j*L/(7*a))))].sort((a,b)=>a-b);let runs=[];for(let i=0;i<X.length-1;i++){let m=0;for(let a of e)m|=1<<(Math.floor(a*(X[i]+X[i+1])/(2*D))%7);let z=126&~m;if(z&&!(z&(z-1)))runs.push([X[i],X[i+1],31-Math.clz32(z)])}let a=Array(7).fill(0n),c=Array(7).fill(0n);function G(x,j){let y=((x-j*D)%L+L)%L;return BigInt(y<D?6*y:L-y)}function H(x,j){let b=L/gcd(x,L),u=b*(j+1)%7,v=b*j%7;return BigInt((u*u-7*u)-(v*v-7*v))*BigInt(L/b)**2n}for(let [l,r,j] of runs){c[j]+=H(r,j)-H(l,j);for(let w=0;w<L;w++)a[j]+=G(r*w,j)-G(l*w,j)}for(let j=1;j<=6;j++)if(14n*a[j]!==c[j])throw Error("formula");console.log({e,L,checks:L*runs.length,pass:true})}
```

Related sources: [S47 exact boundary sector compiler](https://github.com/eliottcassidy2000/each-problem/commit/b598fe9afb7a2c1608bc3ae905c174dcdf1bd3a5); [S45 rational residue rays](https://github.com/eliottcassidy2000/each-problem/commit/68fdabc4e1e40ab582d4bed3aed2aa50a252bee0); [S46 absolute/relative packet currencies](https://github.com/eliottcassidy2000/each-problem/commit/30bc7714b1ae8fd0880083b4b2e709bebb5270d8). The collaborators' marked norm-depth tariffs likewise demonstrate that a literal denominator or residue layer survives averaging. No unrestricted LRC conclusion or claim of pointwise Ruzsa cancellation.
