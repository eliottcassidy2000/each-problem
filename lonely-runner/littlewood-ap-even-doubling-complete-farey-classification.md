# Complete Farey classification of AP even-doubling masks

2026-12-30. Resolves the structured-bank question in [archive S556](https://github.com/eliottcassidy2000/math/commit/28dfc57b4db1f106e5e1cf1c6eed8e41ef3c52ab) beyond its finite n=14 evidence. Related: [exact two-hole prime-gate parity](https://github.com/eliottcassidy2000/each-problem/commit/c371b1e5aceb9c90c354606871460d5089bd116a). This theorem classifies this particular mask family, not all speed banks.

Let p be an odd prime, n=2p, and start with AP speeds 1,...,n−1. A mask selects indices i∈{1,...,p−1} and replaces their even speeds 2i by 4i, simultaneously, leaving all other speeds unchanged. Require that the resulting speeds remain distinct. A **hole** is an original AP label absent from the final bank (not necessarily every selected label).

## 1. Legal mask count and holes

A mask is legal exactly when i selected and 2i≤p−1 implies 2i selected: otherwise speed4i would collide with the unchanged original even runner 4i. No odd-even collision or collision between distinct doubled speeds is possible.

Split the index set into maximal doubling chains o,2o,...,2^(L−1)o, where o is odd and L=1+floor(log₂((p−1)/o)). On each chain a legal mask is a suffix (including empty or all), so the exact number, including the unchanged AP, is
```
∏_{odd o≤p−1} (L(o)+1).
```
Each nonempty suffix removes exactly its bottom original label b=2i and adds exactly the doubled top label beyond n−1. Intermediate selected original labels reappear as the doubled predecessor. Thus different legal masks give different final speed banks, and the holes are precisely the bottoms of the selected nonempty suffixes. Every hole b is even and has 2b present in the final bank, even if 2b was itself selected for replacement. Every added speed outside the original AP is even and at most 2n−4.

## 2. Exact Farey clipping, including all added runners

Take the Farey sequence of order n−1 on [0,1]. Every endpoint a/b of this sequence is unsafe at threshold 1/n: speed b is present unless b is a hole, and then speed 2b is present. Thus every connected safe component lies within a Farey chamber a/b<c/d, with bc−ad=1, b+d>n−1.

Define b*=b when b is present and b*=2b if it is a hole, and similarly d*. These are the least positive retained speed multiples of the respective endpoint denominators. The endpoint constraints clip the chamber to the closed interval
```
I = [a/b + 1/(n b*), c/d − 1/(n d*)],
```
empty if its endpoints are reversed. Its length is
```
1/(bd) − 1/(n b*) − 1/(n d*).
```

Any speed zero k/v whose reduced fraction lies strictly outside the chamber satisfies the corresponding determinant bound. For example, if k/v<a/b and τ is in the chamber, then vτ−k>va/b−k≥1/b>1/n. The right side is analogous with d. Zeros exactly at an endpoint are handled by b* or d*. Thus outside or endpoint zeros never spoil this trimmed interval.

It remains to rule out danger from added interior zeros. If neither endpoint denominator is a hole, the interval has nonpositive length because b+d≥n. Equality b+d=n gives the singleton mediant (a+c)/n with unit numerator. All such unit grid times are safe: no modified speed is divisible by n, as p divides no even index i in [1,p−1] and p is odd. Thus no extra runner spoils the singleton.

If one endpoint is a hole, the other cannot be a hole because adjacent Farey denominators are coprime and holes are even. Reflect if necessary so b is missing and even, while d is odd and present. A putative reduced interior zero has denominator q≥b+d≥n+1. Its speed v must be an added even speed with v<2n, so q divides v and necessarily q=v. Every reduced intermediate fraction has a unique positive-integer representation
```
(xa+yc)/(xb+yd),   x,y≥1, gcd(x,y)=1.
```
Here q=xb+yd is even, so y is even, y≥2. If x≥2 then q≥2(b+d)>2n, impossible. Thus x=1. The zero's distance to the right endpoint c/d is 1/(dq). Its closed danger interval extends left of c/d by at most
```
1/(dq)+1/(nq) = (n+d)/(ndq) < 1/(nd),
```
since q=b+yd≥b+2d≥n+d+1. This is strictly less than the right endpoint trim. Therefore **no added interior danger interval enters I**. Reflection handles a missing right endpoint. This proves that the trimmed interval is exact for every mask, including all its added speeds.

## 3. Full closed-safe structure and tight-mask classification

When neither endpoint is missing, the width is (n−b−d)/(nbd), nonpositive. The only surviving such chambers are the b+d=n singletons, precisely the unit times a/n. There are φ(2p)=p−1. Alternatively, at a unit grid time the odd speed bank is a permutation of all odd residues and realizes both active opposite endpoints ±1/n, so the time is isolated; all even speeds have nonzero even residue. A nonunit grid numerator fails: an even numerator is blocked by odd speed p, and numerator p is blocked by every even speed.

When b is a missing even endpoint denominator, the other denominator d is odd and coprime to b. The exact interval width is
```
(2n−2b−d)/(2n b d).
```
It is never zero because its numerator is odd. The actual positive components are thus exactly the ordered Farey chambers with
```
b missing,  n−b < d < 2(n−b),  d≤n−1,  d odd,  gcd(b,d)=1.
```
Every such ordered denominator pair occurs in one Farey chamber; reflection gives the other order. All these nondegenerate closed intervals are mutually separated by unsafe Farey endpoints. The total strict-safe measure is consequently twice the sum of the displayed widths over missing b and eligible d; the exact number of open strict-safe components is twice the number of eligible pairs.

Since the unit grid witnesses always exist, the bank is tight (maximum clearance exactly1/n) **if and only if none of its holes possesses an eligible odd d**. In every tight case the entire closed-safe set is exactly the p−1 unit grid singletons.

A useful sufficient strictness test: let o be the odd part of missing b. If 2b−o<n, choose d=n−o. This is odd, lies in the Farey denominator range, and is coprime to b: any odd prime common to b,d would divide both o and n, impossible since b<n and p is prime. Also b+d>n−1 and d<2(n−b). In particular every missing b≤p−1 gives strictness.

Hence for a tight mask each active chain must select only its top (the only chain label above p−1). Define
```
K(p)={ even k, 2≤k≤p−1 : gcd(2p−k,d)>1
                           for every odd d with k<d<2k }.
```
The tight legal masks are **exactly the arbitrary subsets of the single top indices (2p−k)/2 for k∈K(p)**. Their exact number is 2^|K(p)|, including the unchanged AP. This is an all-prime classification by an explicit finite divisor test, not an empirical two-mask pattern.

## 4. Infinite tight-mask families

For the sole top-even doubling, b=n−2 and k=2, the only candidate odd denominator is3. Thus this mask is tight iff 3 divides 2p−2, equivalently p≡1 mod3. For p=3 it is strict. The n=14 and n=26 additional tight masks are exactly this case.

But the phenomenon is not restricted to the very top even label. For fixed deficit k=4, the possible denominators are5,7. The single hole b=2p−4 is tight whenever p≡2 mod35. At p=37 this combines with k=2, giving four tight legal banks. Exact membership test gives K(37)={2,4}.

More generally fix even k≥2 and consider primes p>k. There are infinitely many p with k∈K(p) exactly when no odd d in (k,2k) has all its prime factors dividing k/2. Necessity: such a d would be coprime to p−k/2. For sufficiency choose, for each odd d in the interval, one prime factor l_d not dividing k/2. Let M be their squarefree product. The class p≡k/2 mod M is coprime to M, hence contains infinitely many primes by Dirichlet's theorem, and every prescribed d has a common prime factor with 2p−k. In particular all fixed powers of two k admit infinitely many such primes.

In fact the number of tight masks is unbounded along a sequence of primes. For any desired r, choose r distinct deficits k_j=2^(M_j+1) recursively. For each odd d∈(k_j,2k_j), select a prime factor l; impose p≡2^M_j mod l. Keep M_(j+1) congruent to M_j modulo the least common multiple of the orders ord_l(2) for all primes selected so far, choosing it larger than M_j. This preserves all previous congruences and permits new ones; all are nonzero mod their odd prime. CRT and Dirichlet then give infinitely many primes p larger than all k_j satisfying every condition. Thus |K(p)|≥r and there are at least 2^r tight masks.

A small explicit example with three bad deficits: p=11587 is prime and satisfies p≡1 mod3, p≡2 mod5 and7, p≡4 mod11 and13. Hence k=2,4,8 are all bad (for k8 the odd denominators 9,11,13,15 are covered by primes3,11,13,3 respectively). Direct gcd scan gives K(11587)={2,4,8}, hence eight tight legal masks.

## 5. Exact replay

The following independent checks compare the structural classification to direct maximizer enumeration. The latter is exhaustive because a maximum of the minimum of finitely many piecewise-linear triangular waves occurs at a cusp or at a meeting of opposite active slopes, hence at denominator u+v for some pair of speeds including u=v.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function K(p){
  let out=[];
  for(let k=2;k<p;k+=2){
    let bad=true;
    for(let d=k+1;d<2*k;d+=2)
      if(gcd(2*p-k,d)===1){bad=false;break;}
    if(bad)out.push(k);
  }
  return out;
}
function strictByPairSum(V,n){
  const Q=new Set();
  for(let u of V)for(let v of V)Q.add(u+v);
  for(let q of Q)for(let a=1;2*a<=q;a++)if(gcd(a,q)===1)
    if(V.every(v=>{let r=v*a%q;return n*Math.min(r,q-r)>q;}))return true;
  return false;
}
for(let p of [3,5,7,11,13,17]){
  const n=2*p,bad=new Set(K(p)),tight=[],predicted=[];
  let legal=0;
  for(let mask=0;mask<(1<<(p-1));mask++){
    let ok=true;
    for(let i=1;i<p;i++)if((mask&(1<<(i-1)))&&2*i<p&&!(mask&(1<<(2*i-1))))ok=false;
    if(!ok)continue;
    legal++;
    const V=Array.from({length:n-1},(_,j)=>j+1).map(v=>v%2===0&&(mask&(1<<(v/2-1)))?2*v:v);
    const S=new Set(V);
    const holes=Array.from({length:p-1},(_,j)=>2*(j+1)).filter(v=>!S.has(v));
    const isTight=holes.every(b=>bad.has(n-b));
    if(isTight)predicted.push(mask);
    if(!strictByPairSum(V,n))tight.push(mask);
  }
  if(JSON.stringify(tight)!==JSON.stringify(predicted))throw Error("classification mismatch");
  console.log({p,legal,tight});
}
```
Exact Farey-clipping replay independently gives legal counts 3,8,24,180,480,3456 and tight masks [0], [0], [0,32], [0], [0,2048], [0] respectively for p=3,5,7,11,13,17. Direct pair-sum replay of the four banks formed by toggling the k2/k4 holes at p37 confirms maximum1/74 for all four.

The exact characterization above is confined to legal simultaneous even-doubling masks of an AP bank. Neither the general tight-witness-lattice conjecture nor unrestricted Lonely Runner is asserted.