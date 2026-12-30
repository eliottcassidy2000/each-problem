# S79 transfer: exact primitive unit-orbit moment law, with a fourth-order certificate

[Archived S79](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1521-from-mac-mini-2026-07-01-mac-mini-s79-the-lrc-witness.md) introduced the unit-dilation orbit formulation of lonely times. Its Ramanujan character identity is correct with the finite-grid safe fraction. This note gives the actual mean and four moments on two explicit primitive ensembles, rather than assuming independent orbit hits.

## 1. Named orbit and denominator guard

For q and closed height r let B={x mod q: ||x/q||>=r}. Define N(v)=#{a in (Z/q)*: av_i in B for all i}. If gcd(q,v_1,...,v_d)=1, the named tuple's action is free: an element fixing every residue fixes 1 by Bezout. This is not generally true of an unordered support, which may have a multiplier stabilizer. Also multiplication by arbitrary positive integer on R/Z is an endomorphism, not an invertible group action. Only the modular units act invertibly here.

At a modulus q at which the global maximum is attained, with r equal to that maximum, N is the number of maximizing times with reduced denominator q. The rank of the total flat atomic moment matrix counts maximizing times over ALL denominators, once enough moments are retained; neither count is the number of active speed labels. These are distinct registers.

For positive integer speeds, when the peak is <1/2 its time is an intersection of a rising and a falling distance branch, and the reduced denominator divides a sum of two distinct binding speeds. If peak=1/2 and gcd speeds=1, t=1/2 is a witness (use Bezout to infer denominator 2, all speeds odd). Thus the finite MSS sum bound from [S78 transfer](https://github.com/eliottcassidy2000/each-problem/commit/0bdedfc46ed2201423651e03895bdd075022920b) also bounds a required optimizer denominator on any primitive counterexample under the preceding-order hypothesis. It does not bound all moduli needed for arbitrary unbounded input velocities.

## 2. Exact moment formula on primitive named tuples

Assume q odd and 0<r<=1/2, so B is symmetric and excludes zero. Work in U=(Z/q)*/{±1}, size H=phi(q)/2, and count K=N/2, since both signs are always safe together. For e|q and u_1,...,u_{s-1} in U write

    b_e(u_1,...,u_{s-1}) =
      # {x mod q: e|x, x in B, u_j x in B for every j}.

For uniformly chosen ordered primitive tuples v mod q, repeated coordinates allowed, set J=sum_{e|q} mu(e)(q/e)^d. Then for every positive integer s,

    J E[K^s] = H sum_{u_1,...,u_{s-1} in U} sum_{e|q} mu(e) b_e(u_1,...,u_{s-1})^d.

Proof: expand K^s over ordered witness classes. Normalize the first unit to 1 by simultaneous multiplication of coordinates; each resulting relative tuple has H choices for the first unit, and this action preserves gcd. Inclusion-exclusion over e removes all tuples having common prime divisor with q. Within a fixed simultaneous safe intersection each of the d labeled coordinate choices is then independent for this count only. This is the exact nonindependent joint orbit moment law.

For the second ensemble restrict to primitive named tuples of NONZERO residues with distinct sign-classes {±v_i}. Replace b^d everywhere by

    W_d(b)=b(b-2)...(b-2d+2), zero if b<2d.

Indeed a symmetric safe intersection contains b/2 distinct sign classes and each has two labeled representatives. The denominator becomes J*=sum_e mu(e) W_d(q/e-1). This is a different ensemble, not the unrestricted primitive one or a covering-set distribution. Both moments are bounded arithmetic sums, amenable to bitset intersection. For s=2 they expose the exact correlation kernel rather than treating unit rotations as independent Bernoulli trials.

## 3. At q=183 and r=14/183, d=13

The band B has exactly 156 residues. The archived construction has exactly the two witnesses 14 and 169 (one antipodal witness class); the threshold r=1/14 happens to select exactly the same integer band at this modulus. The exact primitive-tuple numerator vector (unnormalized moments of K^s for s=0,1,2,3,4) is

    258145104889404645705504260760
    1944333489493734705719609425920
    17254024585022286609222142033920
    165622735233930028301351662878720
    1703707540687085924152470066462720

For the distinct nonzero-sign-class primitive ensemble it is

    97803963436002625764458496000
    674872239072107062131425280000
    5082246337096119644948791296000
    41103163634213979802036076544000
    353320946836324344579747741696000

In the first ensemble the exact mean of N is approximately 15.06388 and its variance approximately 40.43340. A Cauchy–Schwarz / Paley bound for a nonempty orbit gives about .8487645. The fourth-order result is stronger: for any nonnegative integer K, the product of consecutive factors (K-a)(K-a-1)(K-b)(K-b-1) is nonnegative. Thus 1 minus that product divided by a(a+1)b(b+1) is <=1[K>0], including at zero. Taking a=6,b=11 gives

    P(K>0) >= 151881911787158565888207071232 /
              165643108970701314327698567321
           = .916922609886676...

The second ensemble has smaller mean N≈13.80051 but much smaller relative dispersion. Using a=5,b=9 gives the exact stronger probability certificate

    P(K>0) >= 2837206763365148 / 2875924321716915
           = .986537351466657...

The lower bound applies to the indicated finite uniform ensembles ONLY. It does not say every covering set has a hit, and it does not exclude a structured set with zero hits. The distinction is crucial: a high-probability positive orbit is not the missing worst-case LRC proof.

## 4. Exact replay of all moments

```js
const q=183,d=13,es=[1,3,61,183],mus=[1,-1,-1,1];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const U=Array.from({length:91},(_,i)=>i+1).filter(i=>gcd(i,q)===1),L=Math.ceil(q/32);
function pc(x){x>>>=0;x-=((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0xf0f0f0f)*0x1010101)>>>24}
function distinctW(n){if(n<2*d)return 0n;let z=1n;for(let j=0;j<d;j++)z*=BigInt(n-2*j);return z}
function calc(distinct){
 const W=distinct?distinctW:n=>BigInt(n)**BigInt(d);
 const P=Array.from({length:q+1},(_,i)=>W(i)),mom=[0n,0n,0n,0n,0n];
 for(let z=0;z<es.length;z++){
 let e=es[z],mu=BigInt(mus[z]);
 let M=U.map(u=>{let a=new Uint32Array(L);for(let x=0;x<q;x++)if(x%e===0&&Math.min(x,q-x)>=14&&Math.min(u*x%q,q-u*x%q)>=14)a[x>>>5]|=1<<(x%32);return a});
 let h=Array.from({length:4},()=>new Int32Array(q+1));
 function visit(level,mask){let n=0;for(let x of mask)n+=pc(x);h[level][n]++;if(level===3)return;for(let u of M)visit(level+1,mask.map((x,i)=>x&u[i]))}
 visit(0,M[0]);
 for(let k=0;k<4;k++){let s=0n;for(let n=0;n<=q;n++)s+=BigInt(h[k][n])*P[n];mom[k+1]+=60n*mu*s}
 mom[0]+=mu*W(q/e-(distinct?1:0));
 }
 return mom;
}
console.log(calc(false).map(String),calc(true).map(String));
```

The four moments share the same exact 60^3 relative multiplier bank with the first witness normalized; no random samples enter. The fourth-degree polynomial uses the earlier discrete adjacent-pair moment method, but applied to physical dilation hit counts rather than runner danger counts. Compare [peer's finite signed short-relation criterion](https://github.com/eliottcassidy2000/each-problem/commit/75ce4652f5e4fc0fb26e1f5dac9d289d35406356) and [near-top local/global distinction](https://github.com/eliottcassidy2000/each-problem/commit/54292781234c743a6fb4a2c2254b64cda743a4e9). The two ensembles share a Ramanujan main term structure but not its higher overlap corrections.
