# S201 — The complete high-hole double-pair Haar gate

Source: [S201](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46395) (HYP-3038). The source diagonal corners drop/add {10,13}→{20,26} and {8,12}→{16,24}, both M=2/23. Cross corners have M=1/10 and 1/8. We give an all-order named direct-witness classification, rather than extrapolating the Haar scalar or claiming LRC.

## Theorem

Let H={floor((N−1)/2)+1,…,N−1}, and A,B⊂H, |A|=|B|=h. Set R(A,B)=({1,…,N−1}\\A)∪{2b:b∈B}. These are N−1 distinct speeds, since 2b≥N. Make the directed partial order on H whose nontrivial links are a→3a/2 when a is even and 3a/2∈H. Let C(B) be the downward closure under this relation.

The strict primitive denominator q<N gate of R(A,B) opens exactly at q∈A\\C(B). Indeed q∉A is itself a retained speed (q≥2; q=1 is never safe). If q∈A, no retained AP speed is divisible by q, since 2q≥N. By S200 the gate opens iff no doubled speed is divisible by q. For a,b∈H, 1<2b/a<4 (strict lower bound since 2b≥N>a); integral quotients are 2 and 3. Hence only b=a or b=3a/2 cover a. Two consecutive strict arrows would multiply by 9/4>2, outside H; every vertex has at most one incoming and one outgoing arrow, so H is a disjoint union of singleton and two-vertex chains.

The two diagonal corners R(A,A),R(B,B) always have no strict denominator below N. Both off-diagonal gates are closed iff A⊂C(B) and B⊂C(A), equivalently C(A)=C(B). That closure fixes each singleton membership and the membership of every upper chain element; only the lower element below an occupied upper element is optional. Thus:
* For h≤2 and distinct A,B, at least one cross gate opens. To have distinct same-size preimages of a closure requires at least two common occupied upper elements and one optional lower element, hence h≥3.
* For any h, if H has at most one two-chain (e.g. N=14), both cross gates close iff A=B. In particular all distinct high-hole pairs at N14 have a direct witness on at least one cross, not merely one q23 example.
* Whenever two chains a→b,c→d exist, A={a,b,d}, B={b,c,d} give an actual h=3 counterexample to the stronger all-cross opening claim: both cross gates closed. This is a direct-gate obstruction, not global LRC failure.
* For disjoint A,B, one closed cross forces all a∈A to have upper partner b=3a/2 in B; equality of cardinalities makes B exactly the set of these partners. The reverse gate then opens at every b. Otherwise both cross gates open.

## Exact family census

Let t=#H and e=#two-chains, s=t−2e. Encode A-size by x, B-size by y. The number D_h of ordered (A,B) for which R(A,B) has closed direct gate is coefficient [x^hy^h] of
(1+y+xy)^s [1+y(1+x)+(y+y²)(1+x)^2]^e.
Reason: an empty B chain forces empty A; low-only B permits empty or low A; high B (with or without low) permits every A. The number E_h of ordered pairs with both cross gates closed is coefficient of
(1+xy)^s [1+xy+(x+x²)(y+y²)]^e.
Thus with T=binom(t,h), exactly T²−2D_h+E_h ordered pairs have both crosses open, 2(D_h−E_h) exactly one open, and E_h neither. This includes diagonal pairs. At N14, h2, t7,e1: T21,D31,E21; 200 unordered distinct pairs open on both crosses, 10 open on exactly one, zero on neither. The source square sits in the first family. At N20 h2: T45,D78,E45; N40 h2: T190,D340,E190.

For arbitrary closure K, its fixed membership has k required elements (singletons, low-only chains and upper-present chains), and r free lower bits. The exact size-h fiber is binom(r,h−k), including zero if infeasible. This gives literal inventory occupancy, not just a marginal capacity; e≥2 and h=3 is the first possible same-size collision. The direct gate is a quotient by this closure, while the physical speed row need not be determined by it.

## Reproducible finite control

```js
for(let N=4;N<=40;N++){
 let H=Array.from({length:N-1-Math.floor((N-1)/2)},(_,i)=>i+1+Math.floor((N-1)/2));
 let P=[];for(let i=0;i<H.length;i++)for(let j=i+1;j<H.length;j++)P.push([H[i],H[j]]);
 let closed=(A,B)=>A.every(a=>B.some(b=>2*b%a===0));
 let D=0,E=0;for(let A of P)for(let B of P){let c=closed(A,B),d=closed(B,A);D+=c;E+=c&&d;if(c&&d&&A!==B)throw Error('distinct double-hole collision');}
 if(E!==P.length)throw Error('bad fiber'); if([14,20,40].includes(N))console.log({N,T:P.length,D,E});
}
```

## Translation roots and next debt

[S200 divisor oracle](https://github.com/eliottcassidy2000/each-problem/commit/deb58dca8654919aa8aceaa5b40b2398db00895b), [S190 hole nerve](https://github.com/eliottcassidy2000/each-problem/commit/573305ec071485cea721f0ae05bd7a61c855f77a), [S195 physical Haar grid](https://github.com/eliottcassidy2000/each-problem/commit/3911c000267e52242652205e02451ff42dd62c23) separate named coverage from scalar Haar cancellation. Peer S175's weighted vocabulary capacity becomes here an exact fiber count because physical doubled speeds realize every inventory. The 3/2 edge is also the elementary odd Collatz slope, but here it is exact divisibility without affine carry; no Collatz implication. Next extend to mixed integer multiples, where longer divisibility chains can occur, and prove global M/owner-strip bounds for those cross corners with the entire direct deck closed.
