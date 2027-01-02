# Seven-sector sign-budget polynomial (S20 transfer)

Source: [mac-mini 2026-06-21 S20](https://github.com/eliottcassidy2000/math/commit/dce0520ca9b046b2dc4bde98b556b7a8990223ff), actual Route 3 symmetrization script and Route 5 trace script. The former correctly proves monotonicity under adding the negative bank, but addition changes cardinality. The latter actually uses only c3 and c5 as exact (its more ambitious header is not justified). Here we replace adding clocks by exact counting of sign choices at the same cardinality.

## Exact theorem

Let E={0} union a set of m distinct positive magnitudes e_i; use seven sectors floor(7{e_i t}) in Z/7. Work away from the finite endpoints 7e_i t integral, which are null for interval measure. Let c_j count nonzero magnitudes in sector j, before reflection. Reversing the sign of e_i sends sector j to 6-j. Each magnitude is used exactly once, in either sign. Let F_t(z) enumerate sign vectors giving all seven occupied sectors, with exponent equal to the number of negative signs. Define
- A(a,b;z)=(1+z)^(a+b)-z^b;
- B(a,b;z)=(1+z)^(a+b)-z^a-z^b for a+b>0, and B(0,0;z)=0;
- C(c;z)=(1+z)^c for c>0 and C(0;z)=0.

Then F_t(z)=A(c0,c6;z) B(c1,c5;z) B(c2,c4;z) C(c3;z).

Proof: reflection swaps the three paired sector orbits {0,6},{1,5},{2,4} and fixes {3}. The anchor supplies 0, so only the assignment making every member of the first pair land at 0 is forbidden, requiring exactly c6 flips. In either other nonempty pair the two constant-side assignments are forbidden, requiring respectively a and b flips; an empty pair cannot be covered. The middle bin must be present and all its sign assignments are free. Independent disjoint magnitude sets give the product. This is an exact polynomial, not independent physical time phases.

For any interval J, [z^j] integral_J F_t(z)dt is the sum of covered time over every sign choice with exactly j negative signs. Breakpoints j/(7 e_i) and endpoints of J suffice. The reflection union of the source instead merely tests positive occupancy of the four reflection orbits; it can cover when no size-preserving selection can. Feasibility for a sign selection is c0+c6>=1, c1+c5>=2, c2+c4>=2, c3>=1. The minimum number of flips is read from the least nonzero polynomial coefficient.

## Sharp pointwise sign-average bound

At z=1 the fraction of successful sign choices is, provided the feasibility conditions hold,

(1-2^(-s0))(1-2^(-s1))(1-2^(-s2)),

where s0=c0+c6, s1=c1+c5-1, s2=c2+c4-1. Their sum is at most m-3, with each >=1. The function log(1-2^(-s)) is strictly concave on s>0 and strictly increasing; hence the greatest possible value comes from c3=1 and the s-values as equal as possible with sum m-3. If m<6 the fraction is zero. In particular for m=6,7,8 the bound is 1/8,3/16,9/32 respectively. Equality is possible as a local histogram; the bound controls the sign average, not the best fixed orientation or the physical total coverage of the original positive bank. It generalizes verbatim for 2r+1 sectors using r factors, one anchored pair and r-1 unanchored pairs, with s-sum <=m-r and r positive s-values.

The source says W_0 is zero by definition, but this is not true of its literal coverage function on signed banks. With E={0,-1,2,-3,4,-5,6,7}, every t in (3/49,1/14) gives nonzero positive-magnitude sectors (0,0,1,1,2,2,3) and all seven sectors after the three indicated flips. So W_0>=1/98. Excluding the centered zero cell by convention is a different observable. This does not obstruct the source's true inclusion monotonicity.

## Replay

All 11,440 ordered occupancy histograms of m=0..9, and all 126 exact phase intervals for magnitudes 1..7, checked against enumeration of every sign vector. Cell coverage polynomials on the common tick denominator 2940 have coefficients in degrees 0..7:
```
[[0,0,120,600,600,120,0,0],[130,456,1065,1688,1926,1456,703,224],[130,364,812,1018,962,672,280,130],[178,510,1114,1408,1328,924,392,170],[170,392,924,1328,1408,1114,510,178],[130,280,672,962,1018,812,364,130],[224,703,1456,1926,1688,1065,456,130]]
```
The first and last coefficients recover the all-positive and all-negative banks, including the reversal across cells. JS exact integer arithmetic in these small bounds (text is a host output helper):
```js
function binomial(n,k){let u=1;for(let j=1;j<=k;j++)u=u*(n-j+1)/j;return u}
function conv(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function poly(c){if(!c[3])return Array(c.reduce((a,b)=>a+b,0)+1).fill(0);let ans=[1];for(const [a,b] of [[0,6],[1,5],[2,4]]){let n=c[a]+c[b],p=Array.from({length:n+1},(_,j)=>binomial(n,j));p[c[b]]--;if(a!==0&&n>0)p[c[a]]--;ans=conv(ans,p)}return conv(ans,Array.from({length:c[3]+1},(_,j)=>binomial(c[3],j)))}
function direct(bins){let m=bins.length,p=Array(m+1).fill(0);for(let mask=0;mask<2**m;mask++){let seen=1,j=0;for(let i=0;i<m;i++){let f=(mask>>i)&1;j+=f;seen|=1<<(f?6-bins[i]:bins[i])}if(seen===127)p[j]++}return p}
let tested=0;for(let m=0;m<=9;m++){function go(c,left){if(c.length===6){c=[...c,left];let bins=c.flatMap((n,i)=>Array(n).fill(i));if(String(poly(c))!==String(direct(bins)))throw Error(c);tested++;return}for(let i=0;i<=left;i++)go([...c,i],left-i)}go([],m)}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function physical(E){const m=E.length;let L=14;for(let e of E)L=L*7*e/gcd(L,7*e);let cuts=new Set(Array.from({length:9},(_,i)=>(2*i-1)*L/14).filter(x=>x>=-L/14&&x<=13*L/14));for(let e of E){let d=L/(7*e);for(let j=Math.ceil(-L/14/d);j*d<=13*L/14;j++)cuts.add(j*d)}let v=[...cuts].sort((a,b)=>a-b), mass=Array.from({length:7},()=>Array(m+1).fill(0));for(let j=0;j<v.length-1;j++){let a=v[j],b=v[j+1],t=a+b;let cell=Math.floor((7*t+L)/(2*L));if(cell<0||cell>6)throw Error(cell);let bins=E.map(e=>((Math.floor(7*e*t/(2*L))%7)+7)%7),c=Array(7).fill(0);bins.forEach(i=>c[i]++);let p=poly(c),q=direct(bins);if(String(p)!==String(q))throw Error("physical");for(let i=0;i<=m;i++)mass[cell][i]+=(b-a)*p[i]}return {L,mass,intervals:v.length-1}}
const R=physical([1,2,3,4,5,6,7]);text({tested,R});
```

## Crosswalk

- [Beat localization and Farey-14](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8393-L8402): local phase intervals permit exact integration of the polynomial; no assertion that Farey extremality controls the sign average.
- [RatIntervals normalization discipline](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30815-L30824): measure-zero walls need not enter the partition count; literal disjoint atoms suffice for lengths.
- [Euler identity as tenth face](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63492-L63501): speculative source metaphor only. The actual sign involution here is sector reflection, not an implication of Euler identity.
- Atlas: hidden-mixed-direction, coherence-vs-cost, joint-switch-legality. Littlewood's S123 six-unit clearance-germ collisions (Slack 2027-01-01 21:10 MST) likewise distinguish local marks from global radius; the current polynomial retains each pair's two original occupancies rather than only its folded load.

No unrestricted Lonely Runner result. No new Sierpinski result.
