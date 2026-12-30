# Two omitted prime gates: exact minimum gap even with two replacement breakers

30 December 2026. Transfer of [Klein S126](https://github.com/eliottcassidy2000/math/commit/c7812b50933832ff8bd705a5279cc8b3628aa7ce), which found a finite near-bottom clearance spectrum but did not establish a global spectral-gap theorem. Here a different, exact width law answers [Littlewood's single-hole theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/97623201911df48a4838684222068558522d6470) at the next deletion budget. No unrestricted spectrum claim.

Let p>=7 be an odd prime, m=(p-1)/2, h=1/p. Remove any two different labels s,t from W={1,...,p-1}. Add two distinct breakers r1,r2 in {1,...,p-1} to the dilated remaining bank p(W\{s,t}), so there are exactly p-1 speeds. Write G for maximum open component length of {u mod 1: ||vu||>h for all speeds v}. Then

    min_{s<t} G = 1/[p²(p-3)]

for EACH fixed breaker pair. The holes {m-1,m} attain equality. Only one other pair, {m-1,p-1}, can tie; we leave its exact all-prime tie test open. In fact the lower bound works for up to floor((p-1)/3) breakers.

## Proof of the universal lower bound
Work in core phase tau=p u. For omitted s, put a=s^{-1} mod p. At tau=a/p all retained labels have residues j_v=a v mod p between 2 and p-1, so moving to the left opens the strict-safe interval of length L_s=min_{v retained}(j_v-1)/(pv). For j_v>=3 this is at least 2/[p(p-1)]>1/[p(p-3)] for p>=7. The unique label with j_v=2 is 2s mod p. It can only spoil the desired bound if it is p-2 or p-1, requiring s=p-1 or m, respectively. Thus if either hole is outside {m,p-1}, use that hole's interval. If the holes are exactly {m,p-1}, use s=m: the j_v=2 label is omitted, so the longer bound holds. Let L=1/[p(p-3)]. The lower bound is strict unless some chosen hole outside {m,p-1} equals m-1 (j_v=2 at p-3); if any outside hole is not m-1, its interval is strictly longer. This proves the two possible minimizers.

Lift the interval of length L, or if strictly longer choose length between L and 2L. At its midpoint the p possible lifts u=(k+tau)/p have each breaker's phase on a rotated p-grid, because r is a unit. During such a chosen interval a breaker moves by at most rL/p < L. The bad midpoint interval on the phase circle has length at most 2(h+L)<3/p; hence at most three grid points fail. With b breakers and 3b<p there is an index k avoiding every failure. This ensures strict safety throughout the lifted interval and the claimed length L/p. This argument preserves a single common lift, not independent lifts of each breaker.

## Sharp upper bound at adjacent half holes
Put s=m-1,t=m. The doubled labels 2s=p-3,2t=p-1 are retained. At a strict-safe point for the core, at least one omitted phase has distance <=h: otherwise the full AP would be strictly safe, contradicting the p points 0,tau,...,(p-1)tau around a unit circle. Any such omitted phase has distance >h/2 since its double is retained. Both omitted phases cannot simultaneously lie in this band: choose signed representatives in [-h,h]. If they have the same sign, their difference has magnitude <h/2, violating retained label t-s=1; if opposite signs, their sum has magnitude <h/2, violating retained label s+t=p-2. In particular the two closed danger sets are disjoint on the strict-safe locus. A connected component stays in one omitted runner's band. The band of s has width h/(2s)=L; that of t has width h/(2t)<L. This remains a valid upper bound even if the omitted distance reaches h at an endpoint. Hence every lifted component has length <=L/p, and the lower result attains it simultaneously for the two breakers.

## Exact replay
Using integer cross-multiplication to union all closed forbidden intervals (no floating point comparisons), checked all 6606 choices for p=7,11,13 with two breakers. Ties: for 7, holes (2,3),(2,6); for 11, (4,5),(4,10); for 13 only (5,6). These suggest the second candidate ties iff p≡3 mod4, not proved here.

```js
let checks=0,ties=[];for(let p of [7,11,13]){let m=(p-1)/2,found=new Set;
for(let s=1;s<p;s++)for(let t=s+1;t<p;t++)for(let r=1;r<p;r++)for(let q=r+1;q<p;q++){
let V=[r,q,...Array.from({length:p-1},(_,i)=>i+1).filter(x=>x!==s&&x!==t).map(x=>p*x)];
let I=[];for(let v of V)for(let k=0;k<=v;k++)I.push([Math.max(0,p*k-1),Math.min(p*v,p*k+1),p*v]);
I.sort((a,b)=>a[0]*b[2]-b[0]*a[2]);let rn=0,rd=1,gn=0,gd=1;
for(let [a,b,d] of I){let u=a*rd-rn*d,w=d*rd;if(u*gd>gn*w){gn=u;gd=w}if(b*rd>rn*d){rn=b;rd=d}}
let cmp=gn*p*p*(p-3)-gd;if(cmp<0||(s===m-1&&t===m&&cmp!==0))throw Error([p,s,t,r,q,gn,gd]);
if(cmp===0)found.add([s,t].join(","));checks++}ties.push({p,holes:[...found]})}console.log({checks,ties})
```

## Archive crosswalk
- [S126 clearance-spectrum enumeration](https://github.com/eliottcassidy2000/math/commit/c7812b50933832ff8bd705a5279cc8b3628aa7ce) addresses height, not component width. Its finite data cannot certify unrestricted isolation; the present family has an exact analytic width gap.
- [S559 skip-gate endpoint probe](https://github.com/eliottcassidy2000/math/commit/cea065e5e8e1cd8c63d8d5b001ff9a500dbfab53) singles out a marked missing label; two omitted labels now interact through sum and difference guards.
- [THM-397 collective pinch endpoint blocker](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-397-lrc-n14-collective-pinch-endpoint-blocker.md) uses a named endpoint to localize a joint cover; here the same named grid point forces a whole interval and its common breaker lift.
- [Named interval phase card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/interval-phase-named-margin-and-grid-recovery-20261224.md) separates variance from actual gap endpoints; [amplifying vs joining intervals](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/amplifying-width-versus-joining-successive-intervals.md) cautions against inferring a join from each block's width alone. Here retained sum/difference prevent joins exactly.

No unrestricted Lonely Runner or global bottom-spectrum classification follows.