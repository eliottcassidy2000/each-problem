# A deterministic integer bank freezes the literal Collatz inverse pressure through 13/25

This independently verifies the 0.52 two-state renewal certificate supplied after the [negative-prefix segment proof](https://github.com/eliottcassidy2000/each-problem/commit/fb662d107ebb3055d73b4ea3238668ea2ba33f8f). Starting from the zero vector, a short exact integer constructor gives a valid inhomogeneous potential. It uses no hand-supplied potential and no empirical exclusion of negative descendants.

**Result.** Λ(z)=z for 0<z≤13/25, for the uniform inverse pressure on 3-adic units. The count of r-step legal literal histories with at most K excess halvings is at most 5(25/13)^K, uniformly in the root and horizon. This is not a fixed-positive-root lower bound, the exact freezing endpoint, or the critical radius 3/4.

## 1. Retain the endpoint of the actual code

Give a literal endpoint weight t(y)=c=111/200 on class 1 mod3 and t(y)=1 on class 2. Let R_y be the one-letter sum Σ z^(e−1)t(x) over eligible unit predecessors x, for y modulo 9. Compute it by the exact period-six cycle; the guards x≡1,2 mod3 correspond to 2^e y≡4,7 mod9. Let K1,K2 be the maxima of R in the two classes.

Use the existing injective segment decoder that finds the maximal run M of e=1 within the remaining horizon r. If M=0<r, only a mandatory one-letter segment is possible; the worst ratio for class 1 is K1/c<.994622, and the only unavailable class-2 residue y=5 mod9 satisfies R₅<1. When 0<M<r, the mandatory site is either class 1 or residue 5 mod9. Its preceding default site is respectively 2 or 8 mod9, by y_prev=(3y+1)/2. Combine the mandatory segment and the early d=1 option at that preceding site, subtracting the already used default term there. Their joint weight is at most max(K1+R₂−c,R₅+R₈−1)<.839063. The initial site has t=1 in this case. In particular it is not valid to maximize the two short branches over unrelated states.

For early segments d≥2, the first d−1 letters are a literal legal negative prefix from −1, with a defect at its start. The final literal letter is not claimed to be negative-legal: its mod-3 class is nonetheless the one at the end of the shadow prefix, so its possible weighted cost is bounded by K1 or K2. The negative prefix has magnitude m≥11 after the first defect. The only smaller odd units are magnitudes 1,5,7; 5 and 7 form their own negative accelerated cycle and cannot belong to this inverse basin.

## 2. Inhomogeneous negative-prefix bound

Use h(−m)=V[−m mod 2187] (m−1)^(1/5)/10^6, with 6561 as the lift modulus. For each unit lift y take the least odd magnitude m≥11 with −m≡y. Write u=m−1. An admissible negative inverse step satisfies u'=(2^e m−2)/3, so its fractional ratio is bounded by (m/[3(m−1)])^(1/5)(2^(1/5))^e for e≥2, and equals (2/3)^(1/5) for e=1. The bound for e≥2 decreases as m increases in the lift. Terminal cost divided by u^(1/5) is also decreasing. We check the additive inequality h ≥ K_j + (P_z/z)h on the negative region, where K_j is selected by the terminal residue class. Iteration of this inequality sums every possible prefix length including zero.

The period-4374 cycle x_i=2^i mod 6561 computes the full geometric upper sum by two backward ceiling sweeps. At scale S=10^8, let A=ceil(S·2^(1/5)). Then H ← ceil((25 A G_next + 13 A H)/(25 S)), with G_next=V[(x_next−1)/3] on the two guard classes and zero otherwise. Initialize H to the global constant-row upper bound. For the row read subtract exactly the e=1 term of this geometric majorant (A G_next/S), then add the true e=1 fractional bound and the terminal cost. Compute the first-defect row from −1 by the same geometric read with the e=1 term removed and outward (1/3)^(1/5). Every comparison is integer.

The replay starts V=0, takes 160 max-over-lifts sweeps and inflates by 1001/1000. It certifies min V=261051, max V=4087568, slack ≥83, max checked row ratio <.999962. The initial defect mass weighted by h is ≤.158879. This bounds all long early segments including their last literal letter. Hence for nonterminal M≥1 the combined normalized weight is <.997942 times the initial endpoint weight.

For the terminal case M=r>0, all early segments reach the horizon and the default-only word contributes at most 1. The weighted terminal sum is at most 1+K2+.158879<2.221, with initial t=1. The case r=0 is exactly t(y). Inducting on the remaining horizon, summing weighted endpoints gives at most 2.221t(y); dividing by min t=c yields a uniform bound below 5. This proves the count and pressure upper bounds. The all-1 corridor gives the matching uniform pressure lower bound; it can be lifted to a positive root for each finite length. Monotonicity gives all smaller tilts.

Three archive parallels: [one-halving named-image ledger](https://github.com/eliottcassidy2000/math/commit/f238e6cd01f75d271468e6902d543a4346bccc8e) does not count the same boundary images twice; [two Walsh tail budgets](https://github.com/eliottcassidy2000/math/commit/3fa30b9d73ab9dfcce3e0f74ec04dcd6d561cb3f) distinguish two terminal regimes; [one-short progression packings](https://github.com/eliottcassidy2000/math/commit/bd32fb3bffaed3c719a2414c1e76ba34f3deed2f) warn that omitting one step can alter the entire completion. Here the previous default site and its actual terminal owner must be charged together.

## Standalone exact replay

```js
const S=100000000n, T=1000000n, one=[1n,1n];
const m=2187,N=3*m,L=2*m, pn=13n,pd=25n,z=[pn,pd],c=[111n,200n];
const max=(a,b)=>a>b?a:b,ceil=(a,b)=>(a+b-1n)/b;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
const rat=(a,b)=>{const g=gcd(a,b);return [a/g,b/g];};
const add=([a,b],[d,e])=>rat(a*e+d*b,b*e);
const sub=(a,[d,e])=>add(a,[-d,e]);
const mul=([a,b],[d,e])=>rat(a*d,b*e);
const div=([a,b],[d,e])=>rat(a*e,b*d);
const lt=([a,b],[d,e])=>a*e<d*b;
const power=([a,b],k)=>[a**BigInt(k),b**BigInt(k)];
const rmax=(a,b)=>lt(a,b)?b:a;
const must=(x,s)=>{if(!x)throw Error(s);};
function rt(a,b,up){
 const t=S**5n*a;
 let lo=0n,hi=S;while(hi**5n*b<=t)hi*=2n;
 while(hi-lo>1n){const q=(lo+hi)/2n;if(q**5n*b<=t)lo=q;else hi=q;}
 return up&&lo**5n*b!==t?hi:lo;
}
const A=rt(2n,1n,true),C1=rt(2n,3n,true),C0=rt(1n,3n,true);
const R=Array.from({length:9},(_,y)=>{
 let val=[0n,1n],x=y;for(let e=1;e<=6;e++){
 x=2*x%9;if(x===4||x===7)val=add(val,mul(power(z,e-1),x===4?c:one));
 }
 return div(val,sub(one,power(z,6)));
});
const K1=rmax(R[1],rmax(R[4],R[7])),K2=rmax(R[2],rmax(R[5],R[8]));
const short=rmax(sub(add(K1,R[2]),c),sub(add(R[5],R[8]),one));
must(lt(div(K1,c),one)&&lt(R[5],one),'mandatory row');
const xs=Array(L),g=Array(L),term=Array(L),Cy=Array(L),base=Array(L);let x=1;
for(let i=0;i<L;i++){xs[i]=x;x=2*x%N;}
let neg=xs.indexOf(N-1);must(neg>=0&&new Set(xs).size===L,'full cycle');
for(let i=0;i<L;i++){
 const y=xs[i],u=xs[(i+1)%L],v=y%m;g[i]=u%9===4||u%9===7?(u-1)/3:0;base[i]=v;
 let d=11;while((d+y)%N)d+=2;d=BigInt(d);
 Cy[i]=rt(d,3n*(d-1n),true);
 const [ka,kb]=y%3===1?K1:K2;term[i]=ceil(T*ka*S,kb*rt(d-1n,1n,false));
}
function update(V){
 const W=Array(m).fill(0n), M=V.reduce(max,0n);
 let H=ceil(pd*A*M,pd*S-pn*A),B=0n;
 for(let sweep=0;sweep<2;sweep++)for(let i=L-1;i>=0;i--){
  const G=V[g[i]];
  H=ceil(pd*A*G+pn*A*H,pd*S);
  if(sweep){
    const tail=S*H-A*G;
    const row=ceil(Cy[i]*tail,S*S)+ceil(C1*G,S)+term[i];
    W[base[i]]=max(W[base[i]],row);
    if(i===neg)B=ceil(C0*tail,S*S);
  }
 }
 return [W,B];
}
let V=Array(m).fill(0n);
for(let i=0;i<160;i++)[V]=update(V);
V=V.map(a=>ceil(1001n*a,1000n));
const [W,B]=update(V);let slack=10n**30n,low=slack,top=0n,r=[0n,1n];
for(let j=1;j<m;j++)if(j%3){
 must(W[j]<=V[j],'invalid row '+j);
 const a=V[j]-W[j];if(a<slack)slack=a;if(V[j]<low)low=V[j];top=max(top,V[j]);r=rmax(r,[W[j],V[j]]);
}
const total=add(short,[B,T]);must(lt(total,one),'nonterminal row');
const approx=([a,b])=>Number(a*1000000000000n/b)/1e12;
console.log(JSON.stringify({low:String(low),top:String(top),slack:String(slack),row:approx(r),B:approx([B,T]),short:approx(short),total:approx(total),mandatory:approx(div(K1,c)),K1:approx(K1),K2:approx(K2)}));
```
