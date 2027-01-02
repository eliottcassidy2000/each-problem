# Mac-mini S12: sharp endpoint/half-turn atom law and stronger finite covector slack

Read the actual [S12 formalization transfer](https://github.com/eliottcassidy2000/math/commit/52c0e372e0445bec6aeb707f5e74e235ee811cb2) and full pinned [LRCFactorialAtom.lean](https://github.com/eliottcassidy2000/math/blob/52c0e372e0445bec6aeb707f5e74e235ee811cb2/04-computation/lean/TournamentH7/TournamentH7/LRCFactorialAtom.lean), blob b6a5f866da5a85052f9cc94c7ef71ee160ee96a9. The actual source proves the algebraic covector identities and domination for an arbitrary nonnegative integer atom vector by omega/simp, as its introduction explicitly says. It does not prove that the physical depth law obeys endpoint lower bounds or the global sector estimate. Source proof bodies were read, no independent Lean build or kernel replay claimed here.

This extends [the preceding two-endpoint slack proof](https://github.com/eliottcassidy2000/each-problem/commit/f7a16c029700ebcd343ce61a5b27d699468346b5) with a sharp third interval and an exact formula for consecutive clocks.

## Physical atom theorem

Let q>=4 be the sector modulus, E a finite anchored set of nonnegative integer speeds, gcd of its positive speeds 1, M=max E>=2. Number the empty nonzero sectors by N, and denote p_n=Pr(N=n). Then
```
p_(q-1) >= 1/(q M)
p_(q-2) >= 5/(2 q M)  for odd q
p_(q-2) >= 3/(q M)    for even q.
```
The gcd restriction loses no generality for integer E because dividing all speeds by their common gcd preserves the mass over a complete unit period, so apply with the primitive maximum.

Proof: on 0<t<1/(qM) every speed lies in sector 0, giving N=q-1. On 1/(qM)<t<2/(qM) the maximum reaches sector 1 while every other speed stays in 0 or 1, so exactly one nonzero sector is occupied. On 1-1/(qM)<t<1 every positive speed lies in sector q-1. These last two disjoint intervals each give N=q-2.

There is at least one odd speed by primitivity. Just to the right of 1/2, write t=1/2+delta. For every even speed e, its phase is {e delta}; for every odd speed e the phase is {1/2+e delta}. If q is odd, then on 0<delta<1/(2qM), the even phases are in sector 0 and every odd phase is in sector (q-1)/2. If q is even, the same holds with central label q/2 and delta<1/(qM). These intervals are disjoint from the previous two. This proves the stated lower bounds, using a common physical phase, not independence.

More precisely the half-turn interval has length min(1/(qM_even), 1/(2qM_odd)) for odd q, or 1/(qM) for even q, where a missing even group has infinite first bound.

## Exact consecutive law

For the consecutive anchored bank E={0,1,...,M}, M>=2, equality holds in the following sharper expressions:
```
p_(q-1) = 1/(qM)
p_(q-2) = 2/(qM) + 1/(2qO)    for odd q, O=largest odd <= M
p_(q-2) = 3/(qM)              for even q.
```

Proof of exhaustion, up to the finite phase endpoints: if all positive clocks have label zero, speed 1 forces 0<t<1/q. Consecutive steps of size t<1/q cannot cross into another label and return by wrapping without visiting a forbidden label, so M t<1/q. This gives the exact first atom.

Suppose the only occupied labels are zero and a single nonzero j. If speed 1 lies in sector zero, t<1/q; successive phase steps of size t cannot jump a sector. The only possible other label is 1, and the trajectory must stay below 2/q because label 2 is forbidden. This yields exactly 1/(qM)<t<2/(qM). If speed 1 lies in sector q-1, use the decreasing phases with step 1-t<1/q. The only allowed other label is q-1, so all positive clocks must remain there, giving the interval next to 1.

In the remaining case speed 1 has some interior nonzero label j (1<=j<=q-2). The circular distance of t and 2t is at least 1/q, so speed 2 cannot have the same label as speed 1. It must have label zero, forcing t=1/2+delta with 0<=delta<1/(2q), since the other possibility lies in sector zero. The even phases form a consecutive walk with increments 2delta<1/q starting at zero. The odd phases form the corresponding walk starting in the central sector j=floor(q/2). Because q>=4, zero and j are not neighboring labels in either direction. Neither walk can exit its initial sector without encountering a forbidden one. Therefore every even e satisfies e delta<1/q, and every odd e satisfies e delta<1/(2q) for odd q or e delta<1/q for even q. For consecutive M, the even maximum is at most twice the odd maximum, so for odd q the odd bound controls; for even q the total maximum controls. This leaves exactly the half-turn interval stated above and no other positive-measure components.

For odd q and odd M the universal p_(q-2) coefficient 5/(2qM) is attained by this primitive consecutive bank. For even q it is attained at every consecutive M>=2. Hence these separate universal lower coefficients cannot be uniformly increased. The q=7 values for M=7,...,12 are exactly 5/98,9/196,5/126,11/315,5/154,1/33 (one nonzero occupied sector), agreeing with the physical consecutive histogram in S11.

## Consequence for the actual Lean covectors

At q=7, let M be the primitive maximum. Then p6>=1/(7M), p5>=5/(14M). Substituting into the three valid S12 covector readouts yields the stronger physical slack:
```
L-P >= 1/(7M)    k=8,
       5/(84M)   k=9,10,
       11/(84M)  k=11,12,13.
```
No new unknown high moment is used. The first inequality uses p6, the second coefficient p5/6, the third p5/6+p6/2.

For an integer grid denominator D with atom counts q_t, let r_t=14M q_t. Then r6>=2D, r5>=5D. The scaled covector implications to add after a separate geometric proof of these lower bounds are
```
LyK8(r) - 10*r0 >= 20*D
LyK9(r) - 18*r0 >= 15*D
LyK11(r) - 6*r0 >= 11*D.
```
They follow immediately from the pinned source's exact readout identities and nonnegativity. This gives simple linear omega obligations in the already scaled atom vector once its physical constraints are supplied. It does not formalize the geometric constraints or change the audited Lean module.

## Independent exact replay

For each q=4,...,15 and M=2,...,30, form all rational breakpoints j/(q e), e=1,...,M. On every open cell the sector mask is exact at its rational midpoint. Sum the lengths by number of occupied sectors using arbitrary-precision integers. The formulas agree in all 348 parameter cases (both atoms).

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;let checks=0;
for(let q=4;q<=15;q++)for(let M=2;M<=30;M++){
 const f=[],S=new Set();
 for(let e=1;e<=M;e++)for(let j=0;j<=q*e;j++){
  let d=q*e,z=gcd(j,d),a=j/z,b=d/z,key=a+"/"+b;
  if(!S.has(key)){S.add(key);f.push([a,b])}
 }
 f.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 let V=[0n,1n],W=[0n,1n];
 function g(a,b){return b?g(b,a%b):a}
 function plus(A,n,d){let x=A[0]*d+n*A[1],y=A[1]*d,z=g(x,y);return[x/z,y/z]}
 for(let i=0;i+1<f.length;i++){
  let [a,b]=f[i],[c,d]=f[i+1],p=a*d+c*b,den=2*b*d,mask=1;
  for(let e=1;e<=M;e++)mask|=1<<Math.floor(q*(e*p%den)/den);
  let z=0;for(let x=mask;x;x>>=1)z+=x&1;
  if(z===1)V=plus(V,BigInt(c*b-a*d),BigInt(b*d));
  if(z===2)W=plus(W,BigInt(c*b-a*d),BigInt(b*d));
 }
 const O=M%2?M:M-1;
 let a=q%2?BigInt(4*O+M):3n,b=q%2?BigInt(2*q*M*O):BigInt(q*M);
 if(V[0]*BigInt(q*M)!==V[1]||W[0]*b!==a*W[1])throw Error("formula");
 checks++;
}
console.log(checks);
```

## Crosswalk

[Across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) keeps the midpoint exception rather than assuming the inserted strip is empty. [Archived aligned far-element monotonicity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11841-L11851) prices a real aligned local interval, but does not imply a global peel. [Archived near-AP spectrum gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28751-L28761) separates a discrete speed family from a full claim, as we separate consecutive exactness from all-board lower bounds. [Archived packing-level versus fine carrier distinction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54811-L54821) explains why knowing the linear covector does not give its realized physical atom input. No general LRC or Hamiltonian extremal claim.
