# Transfer 1052 — the marked four-bar term is retained by injective theta counts

2027-01-01. Archive opus:2026-10-17:S39, [ef127369](https://github.com/eliottcassidy2000/math/commit/ef1273692569589709360016eaa399de71634447). Actual [THM-4663](https://github.com/eliottcassidy2000/math/blob/ef1273692569589709360016eaa399de71634447/01-canon/theorems/THM-4663-polygon-ladder-of-the-finite-unit-distance-graphs-closed-walks-are-kloosterman-moments-pentagons-level-15-hexagons-level-6.md) and [independent S39 audit](https://github.com/eliottcassidy2000/math/blob/ef1273692569589709360016eaa399de71634447/04-computation/experiments/s39_audit_20261017/REPORT.md) read. Use the proved elementary codegree and walk identities, not an assumed all-prime modular fit.

## Theorem (all odd prime powers)

Let G_q be the norm-one Cayley graph on F_(q^2) over F_q, q odd. Put d=q+1 and lambda=1-(q/3), where (q/3) is 0 in characteristic 3. Let W_k count closed k-walks from 0, and R_3(4) count three-step walks from 0 to 2 in the field (norm 4). Let E_q count injective homomorphisms from theta(2,2,3), the two terminals joined by paths of lengths 2,2,3, with the first terminal fixed to 0 and all path positions named. Then

    E_q = W_5 - d W_3 - d R_3(4) - Delta_q,

    Delta_q = 0                         if q=1 mod 3,
              (12q-18)(q+1)             if q=2 mod 3,
              4(q^2-1)                  if 3 divides q.

This is a count of injective, not necessarily induced, subgraphs. The total number of unlabelled copies is q^2 E_q/4, since the abstract theta has exactly four automorphisms (terminal exchange, exchange of the length-two arms).

In particular in the triangle-free residue class the elliptic four-bar correction is still present in the literal simple theta count: E_q=W_5-(q+1)R_3(4). The earlier homomorphism formula was 2W_5+(q^2-1)W_3-(q+1)R_3(4); replacing it with the injective count removes one copy of W_5 and changes the repeat tariff. We do not claim independence of the elliptic trace from every possible Kloosterman identity.

## Proof

From THM-4663 the codegree g(v)=R_2(v) of a nonzero endpoint v with c=N(v) is either 0,1,2, with the sole codegree-one norm 4; at v=0 it is d. With two DISTINCT length-two arms the ordered number of ways to name their intermediates is g(v)(g(v)-1). For v nonzero this equals g(v)-1_{c=4}. First permit the length-three arm to be an arbitrary walk, even if it hits the terminals or either of the named intermediates. The count is

    sum_{v!=0} (g(v)-1_{c=4}) R_3(v)
      = W_5 - d W_3 - d R_3(4).

The term W_5 uses reverse symmetry R_3(v)=R_3(-v) and convolution; each fixed nonzero norm has d elements.

Only endpoints with g(v)=2 contribute. Let their common neighbours be a,b. They are distinct, neither equal to a terminal, and a+b=v: the midpoint of the two circle intersections is v/2 in odd characteristic. Both have norm one, which gives N(a-b)=4-c. Thus a and b are adjacent precisely when c=3. Each oriented edge has constant codegree lambda by norm symmetry.

Write the length-three arm as 0,x,y,v. If x=v or y=0 the path is not injective. Such a repeat is possible only when the terminals are adjacent, and in that case there are 2d-1 such walks (2d read with the immediate backtrack both ways double-counted). Forbid also x or y in {a,b}. If x is one of a,b, there are lambda choices of y as a common neighbour of the corresponding a or b and v, so 2lambda forbidden walks. If y is one of a,b there are likewise 2lambda. Their overlap is exactly 2 walks when c=3, zero otherwise. For adjacent terminals, the repeat bank intersects this latter conflict bank in exactly four walks (x=a/b with y=0 and y=a/b with x=v). Therefore for the fixed endpoint the number of bad length-three walks to subtract is

    4lambda - 2 1_{c=3} + (2d-5) 1_{c=1}.

The last indicator is used only for endpoints of codegree two. There are no other coincidences: x=y would be a loop, and x=0,y=v would likewise be loops.

There are (q-1)/2 codegree-two norm classes, since sum_{c!=0} g(c)=((q+1)^2-(q+1))/(q+1)=q and norm 4 accounts for one. Norm c=1 lies among these iff lambda=2. Norm c=3 lies among them iff q=2 mod 3: in characteristic 3 it is zero and outside the sum; otherwise its codegree is 1-eta(-3)=lambda. Each norm class has d endpoints and each has two ordered choices of length-two arm names. Consequently the total subtraction is

    2d [2lambda(q-1) - 2 I_{lambda=2} +(2d-5) I_{lambda=2}],

giving the claimed three cases. This derives the endpoint correction without a spectral or modular conjecture.

## Independent finite replay

All ten odd primes 3 through 31. The calculation enumerates F_(p^2) with a nonsquare D, counts literal paths visiting six distinct vertices, and compares the formula to repeated convolution. In particular p=5 gives zero, p=7 gives 304 rooted named embeddings, p=11 gives 720, p=13 gives 2212 and p=31 gives 29952. The field argument handles arbitrary odd prime powers, while this test is only the displayed prime bank.

```js
for(let p of [3,5,7,11,13,17,19,23,29,31]){
 let sq=new Set(Array.from({length:p},(_,i)=>i*i%p)),D=1;
 while(sq.has(D))D++;
 const n=p*p,N=(x,y)=>((x*x-D*y*y)%p+p)%p;
 let S=[];
 for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(N(x,y)===1)S.push(x*p+y);
 const add=(u,v)=>((Math.floor(u/p)+Math.floor(v/p))%p)*p+((u%p+v%p)%p);
 let nb=Array.from({length:n},(_,u)=>S.map(v=>add(u,v))),B=nb.map(x=>new Set(x)),
     R=[Array(n).fill(0)];
 R[0][0]=1;
 for(let j=1;j<=5;j++){let a=Array(n).fill(0);
  for(let u=0;u<n;u++)if(R[j-1][u])for(let v of nb[u])a[v]+=R[j-1][u];
  R.push(a);
 }
 let E=0;
 for(let v=1;v<n;v++){let C=nb[0].filter(x=>B[v].has(x));
  if(C.length!==2)continue;
  for(let a of nb[0])for(let b of nb[a])
   if(B[v].has(b)&&new Set([0,v,C[0],C[1],a,b]).size===6)E+=2;
 }
 let d=p+1,lambda=R[3][0]/d;
 let delta=lambda===2?(12*p-18)*d:lambda===1?4*(p*p-1):0;
 let expr=R[5][0]-d*R[3][0]-d*R[3][2*p]-delta;
 if(E!==expr)throw Error(JSON.stringify({p,E,expr}));
}
```

## Cross-structure read

Three archive lenses: [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), and [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The peer's [six-rectangle endpoint tariff](https://github.com/eliottcassidy2000/proven-conjectures/commit/d7eb4dda2061655d9cecff4f2ea5bc10d73ee297) is a related marked-overlap calculation, not the same graph category. The exact subtraction at c=3 here is the double charge from two shared middle points; unmarked closed walks lose that geometry. Next: theta(2,3,3), where two length-three arms bring genuinely new collisions even when the graph is triangle-free.
