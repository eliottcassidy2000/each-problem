# Independent audit: all-phase dyadic forced-exit majority

30 December 2026. Reviewed [all-phase theorem](https://github.com/eliottcassidy2000/each-problem/commit/944c3cc14a5a6b1ee8601b3c53b34b1e96c8aa13), its base-phase companion and the [credited high-exit switch](https://github.com/eliottcassidy2000/each-problem/commit/d7718d29). **Pass.** Prior theorem priority remains with original authors. This is a sufficient forced-exit mask after the finite positive 17-cycle lift, not a Collatz proof.

## 1. Phase-adjusted cost and literal positive source

Let a_ref be one of the exact expected forward valuations at the ten negative periodic phases. An alternative formal overshoot creates −c/2^e, c the next negative magnitude, e=first tail valuation−a_ref≥1. Subsequent tails use H→3H+2^e, e→e+b; H stays odd, so final numerator and denominator exponent are reduced and literal. An alternative tail ending at H/2^E has exponent sum E+a_ref; the actual tail from17 has E+1.

Given t actual tail steps, t' alternate tail steps and d=t−t', the periodic prefix ending at that alternate phase has exact length J'=7L+d. Its backward cyclic exponent sum C(prefix) must use the preceding exponent at the named ending phase, not its outgoing reference exponent. The total valuation saving is therefore exactly
```
Δ=11L−C(prefix)+1−a_ref.
```
The 1-cycle gives Δ=4L−d. For the 5–7 cycle, an odd-length prefix ending at5 starts at7 (first exponent2), whereas an odd-length prefix ending at7 starts at5 (first exponent1). Thus C=3floor(J'/2)+(2 or 1) when odd, and the separate −a_ref offset is needed. For the seven-cycle, writing ending phase index i with exponents A=(1,1,1,2,1,1,4) gives C=11floor(J'/7)+Σ_{k=1}^{J' mod7} A_(i−k mod7). This matches the source.

If Δ≥1 and J'≥0, the alternate root x'=2^(−Δ)(x+17)−p' has the same terminal by literal affine receipt equality of the two negative reference terminals and the same forward length. Since a_ref≥1 and C≥0, Δ≤11L. Thus x' is integer odd. Every formal intermediate is a dyadic rational and its remaining affine composition is an integer terminal with odd power-of-three slope numerator; hence the intermediate itself is integer. Each predecessor must be odd since its next exponent is positive, and backward from the positive odd terminal all legal inverse values are positive. The root is smaller because x−x'≥(x+17)/2−17+p'>0. This is a true physical trajectory, not just a congruence or formal negative reference contact. See the [base audit](https://github.com/eliottcassidy2000/each-problem/commit/36cfcd4b95000f491a879484c3e598e1ba2206ee) for the same argument.

For a fixed phase and literal H,E contact choose maximum t' whenever J'≥0 remains guaranteed. This minimizes d, and C(prefix) strictly increases with its length, so it maximizes saving. At L≥3,E≤18, every t'≤E gives J'≥7L+1−E>0. In the stable E≤20 bank at L≥24 this guard is also automatic. As L increases by one, C for the 1-cycle increases by7 (Δ increases4); on 5–7 it increases by10 or11 (Δ increases1 or0); on the seven-cycle it increases11 (Δ unchanged). Thus physical hit coverage is monotone in L for fixed tails, and the L=3 finite-bank lower bound holds for all L≥3. Stable max-length contact tests at small L are only sufficient when that guard is potentially binding; the certified thresholds here are in the nonbinding range, so no finite-L totals are affected.

## 2. Independent check of credited high branch (only the required switch)

The credited source's high branch assumes actual first exit e≥5. Put J=7L, D=q3^J, y=2D−17 and w=(3D−25)/2^(e−1), positive odd. The high-exit condition is 3D≡25 mod16, equivalently D≡3 mod16 since 3 is a unit. The reverse exponents e−4,1,4 give, exactly,
```
v=(D−11)/8,
(q3^(J−1)−5)/4,
4q3^(J−2)−7.
```
All integral and odd: D≡3 mod16 makes the first odd; D/3≡1 mod16 makes the second odd; the third obvious. Their positivity follows D≥3^7. The next J−2 reverse steps follow 1,2 alternating at negative reference −7; all divisions by3 are supplied by the remaining 3-power in the positive shift, and parity is exact. Final smaller root is
```
z=4q·2^floor(3(J−2)/2)−h, h=7 for J even,5 for J odd,
z+h=(x+17)2^(−ceil(L/2)−2).
```
This is positive and <x, at the same depth J+1. Since 3^(J+1) is invertible modulo16, q3^(J+1)≡25 mod16 is one residue class among eight odd classes, so the high-branch measure is precisely1/8. This independently verifies the part needed for the majority theorem; the credited source's additional first-arrival depth profile is not required or audited here.

In the truncated cylinder count the first-exit weight at initial E=a−1 is 2^(−E); marking high E=4,...,18 gives exactly 32767/262144, the full 1/8 minus a numerator of one. These high cylinders are disjoint from all actual low-prefix tails (first E≤3), so combining the two is exact. No high prefix continuation is counted again. The finite-L majority already holds with conservative truncation.

## 3. Independent all-phase literal-subset replay

The finite word enumeration uses each subset of intermediate denominator levels 1,...,E−1 with mandatory final E; no H-multiplicity assumptions. Precompute H0 and k for each subset as in the base audit, so H=H0−c·3^k and t=k+1. For every alternate phase, compute c and a_ref directly from its negative odd cycle, and sort packed keys 32H+t. A binary search finds maximal t at the target H. A separate brute cyclic prefix counter computes required L for each phase and d. Boolean arrays track surviving literal subsets, then add current E as an intermediate bit only if not hit. High initial empty subsets at E≥4 are credited once and not extended. This is independent of the source's H/t multiplicity carriers.

```js
console.log((()=>{const R=20,N=1<<(R-1),H0=new Float64Array(N),len=new Uint8Array(N),P3=Array.from({length:R+1},(_,i)=>3**i);
for(let m=1;m<N;m++){let bit=31-Math.clz32(m),p=m-(1<<bit);H0[m]=3*H0[p]+2**(bit+1);len[m]=len[p]+1}
const cyc=[[1],[5,7],[17,25,37,55,41,61,91]],ph=[];
for(let ring of cyc){for(let i=0;i<ring.length;i++){let x=3*ring[i]-1,a=0;while(x%2===0){x/=2;a++}if(x!==ring[(i+1)%ring.length])throw Error("cycle");ph.push({ring,i,c:x,a})}}
function cost(j,J){if(J<0)return Infinity;let {ring,i}=ph[j],S=0;for(let k=1;k<=J;k++){let x=3*ring[(i-k%ring.length+ring.length)%ring.length]-1,a=0;while(x%2===0){x/=2;a++}S+=a}return S}
const Ls=[3,6,9,12,15,18,24],delta=(j,d,L)=>11*L-cost(j,7*L+d)+1-ph[j].a;
const minL=ph.map((_,j)=>Array.from({length:2*R+1},(_,k)=>{let d=k-R;for(let L=1;L<=3*R+4;L++)if(delta(j,d,L)>=1)return L;return Infinity}));
let active=new Uint8Array(N),finite=Ls.map(()=>new Uint8Array(1<<17));active[0]=1;finite.forEach(a=>a[0]=1);let totals=Ls.map(()=>0),T=0,maxReq=0,counts=[],out=[];
function lookup(A,h){let k=h*32+31,l=0,r=A.length;while(l<r){let m=(l+r)>>>1;if(A[m]<=k)l=m+1;else r=m}if(l&&A[l-1]>=h*32)return A[l-1]-h*32;return 0}
for(let E=1;E<=R;E++){let n=1<<(E-1),banks=ph.map(({c})=>{let bank=new Float64Array(n);for(let m=0;m<n;m++){let k=len[m];bank[m]=(H0[m]-c*P3[k])*32+k+1}bank.sort();return bank});let hit=0,fHit=Ls.map(()=>0);
 for(let m=0;m<n;m++){let fs=E<=18&&finite.some(a=>a[m]);if(!active[m]&&!fs)continue;
 if(m===0&&E>=4){hit++;if(E<=18)fHit=fHit.map(x=>x+1);continue}
 let k=len[m],H=H0[m]-25*P3[k],t=k+1,req=Infinity;for(let j=0;j<banks.length;j++){let t2=lookup(banks[j],H);if(t2)req=Math.min(req,minL[j][t-t2+R])}
 if(active[m]){if(req<Infinity){hit++;maxReq=Math.max(maxReq,req)}else if(E<R)active[m+n]=1}
 if(fs)for(let j=0;j<Ls.length;j++)if(finite[j][m]){if(req<=Ls[j])fHit[j]++;else if(E<18)finite[j][m+n]=1}
 }
 T=2*T+hit;counts.push(hit);if(E<=18)totals=totals.map((v,i)=>2*v+fHit[i]);out.push([E,hit,T,maxReq]);
}
return {out,Ls,totals,counts,maxReq};})());
```

Every source count matches. Finite denominator E18 yields

| L | numerator over 262144 |
|---:|---:|
|3|135460|
|6|137813|
|9|139312|
|12|139710|
|15|139874|
|18|139895|
|24|139895|

Thus the certified lower bound at L3 is strictly greater than 1/2 (difference 4388 numerators), and monotonicity extends it to all L≥3. The stable first-hit counts E1,...,20 are
```
0,0,0,1,1,2,3,7,17,38,81,159,321,623,1173,
2255,4198,7799,14553,26723.
```
At E17 numerator66048/131072=129/256, and E20 numerator615409/1048576. The maximum required L is24 first at E20. Since L23 already lies deep in the guard-free range, maximal alternate length is optimal there; the observed maximum is not an artifact of a too-long alternative violating J'≥0.

Here all packed numerators and lengths fit exact Number arithmetic: E≤20, max c=91, |H|≤93·3^(E−1) by the same geometric-series bound as base case, and key multiplier32. Prior audit establishes the exact literal tail cylinder weights 2^(−E), not independence of masks.

## 4. Physical check of a shifted-reference exponent

An explicit independently reconstructed case at L=3,q=123 has actual first tail (2,5), terminal reference numerator H=−73 at E6. Alternate ending phase7 has a_ref=2 and tail exponents (3,1,3,1), total8=E+2. Its periodic prefix length J'=19 begins phase5 and has exponent sum28. Thus Δ=33−28+1−2=4, confirming the phase offset is genuinely needed.

Actual original root x=2113123909615 and smaller root x'=132070244347 both reach the exact positive odd terminal 180931421807 at accelerated depth23. The original prefix is three copies of (1,1,1,2,1,1,4) and tail (2,5); the alternative prefix is 19 alternating 1,2 steps starting with1 and tail (3,1,3,1). Direct positive accelerated iteration verifies every exact exponent and terminal on both routes. The identity x'+5=(x+17)/16 holds.

**Scope:** finite physical same-length exponent-saving exits for a certified dyadic majority after the particular long 17 rail, via all ten ending reference phases and a separately credited high-branch theorem. The remaining q addresses, other rails, longer/mixed-length contacts and behavior after these exits remain open. Neither global convergence nor a universal minimum-owner contradiction follows.
