# Pass 504 — exact all-N, all-D canonical single-replacement gate

**Historical source**: [S59b/THM-1256](https://github.com/eliottcassidy2000/math/commit/5b4ab97be70bba7a9b2f1231fb053a1770972221), read including its evidence-only species census. It posits the graded binding rung and asks for the full D=4 gate. [S59c](https://github.com/eliottcassidy2000/math/commit/5f29de7c0f9c7ad1f0f107ad5d56122f53becb8a) later independently found N=61 and D=6 at N=211. The following exact formula resolves the canonical family for every N and D, including non-slack-one rungs. This is not a classification of arbitrary replacements, let alone all speed sets.

## Theorem

Put q=N−1≥3, D≥2, p the smallest prime **not dividing q**. For
```
V(q,D) = {1,...,q−1} ∪ {q+1,Dq},
```
let M(V)=max_t min_v ||vt||. Then

```
M(V(q,D)) = max(1/(q+2), D/(Dq+p)).
```

In particular its first-gap membership, 1/(N+1)<M<2/(2N+1), is equivalent to

```
                    3D/2 < p < 2D.
```

When p<2D, the two driving times are the reflected pair
```
t = r/q − 1/[q(Dq+p)],   pr ≡ 1 mod q,  1≤r<q,
and 1−t.
```
They are the only maximizers in this strict regime. The reduced numerator is (r(Dq+p)−1)/q, with denominator potentially reduced. The formula does not need p prime in the geometric argument until identifying the least integer ≥2 coprime to q with that smallest missing prime.

## 1. Farey chart for {1,...,q−1}

For adjacent reduced fractions a/b<c/d of Farey order q−1, determinant b c−a d=1, put E=b t−a≥0 and F=c−dt≥0. For any v≤q−1 and integer k expand (v,k)=u(b,a)+w(d,c) in the integral unimodular basis. Since b+d≥q, u,w cannot both be positive. Both nonpositive cannot give v>0. Hence the errors uE−wF have magnitude at least min(E,F); conversely the endpoints themselves are candidate denominators. This proves pointwise that the ordinary AP's minimum equals min(E,F) throughout this cell (if one error vanishes the statement is immediate). Its peak is 1/(b+d) at mediant r/(b+d).

Any time with clearance h>1/(q+2) must therefore lie in a cell with b+d=q or q+1. In a cell of sum q+1, let delta be the distance to its mediant, and let b be the denominator of the endpoint toward which the time moves (reflect if necessary). The base height is 1/(q+1)−b delta. Speed q+1 is at most (q+1)delta. Thus h≤(q+1)delta≤(1−(q+1)h)/b, forcing h≤1/(q+1+b)≤1/(q+2), impossible.

## 2. The q-cell upper bound

Reflect to move toward the left endpoint of denominator b, so t=r/q−delta. Write s=q delta. The AP height is (1−b s)/q; the Dq speed has height at most D s. Consequently
```
h ≤ min((1−b s)/q, D s) ≤ D/(Dq+b).
```
If b≥2, gcd(b,q)=1 implies b≥p, hence h≤D/(Dq+p).

The exceptional b=1 is the left boundary cell toward 0, with r=1. Here h>1/(q+2) forces t≥h, so (q+1)t>1−h; because (q+1)t≤1+1/q<2, speed q+1 can have height ≥h only when (q+1)t≥1+h. Its height is therefore at most 1/q−(q+1)delta. Replace b by q+1 in the upper bound, which is strictly weaker in height than the p-cell since p≤q−1 (q−1 is itself coprime to q). Reflection handles the other boundary.

## 3. Exact attainment

If p≥2D, at t=1/(q+2) all the low speeds are nonzero modulo q+2, and Dq≡−2D mod q+2 with 0<2D≤p≤q−1. The height is at least 1/(q+2); the upper bound proves equality.

Otherwise choose the q-cell with left denominator p and right denominator q−p, determined by pr≡1 mod q. Its left numerator a=(pr−1)/q lies in {1,...,p−1}; right numerator is r−a. These are Farey neighbors of order q−1. Choose s=1/(Dq+p). The left residual and Dq term both equal h=D/(Dq+p) (in particular Ds<1/2), and the other AP residual is larger. Speed q+1 has residue r/q−(q+1)/(q(Dq+p)). Its distance from zero is at least (q+1)D/[p(Dq+p)]≥h using a≥1. Its distance from one is at least (q−1)/(p q)≥1/q>h using a≤p−1. Thus that speed is safe too. This realizes the upper bound. Equality above floor requires b=p and both linear bounds tight, giving the claimed unique reflected pair.

## 4. Gate and primorial cascade

Comparing the formula with the two first-gap ends gives p<2D and p>3D/2. Thus the entire integer D range is floor(p/2)+1 through floor((2p−1)/3), empty for p=2,3. For p=6k±1 this has exactly k members: **paired primes p=6k−1,6k+1 give the same number of gates, if prime**, not a twin-prime existence result.

For p=5, q is divisible by 2,3 but not 5; only D=3 opens. For p=7, q is divisible by 2,3,5 but not 7; D=4 opens. Hence the full D=4 gate is N≡1 mod 30 and N≢1 mod7, with N≥4, as later S59c observed. For p=11,13 two D values open, not necessarily the same two: p=11 gives 6,7; p=13 gives 7,8. At q=210 (N=211) the two exact first-gap values are 6/1271 and **7/1481**. The second is a slack-three, not slack-one, rung, so the canonical gate family cannot be reduced to the old slack-one binder. At p=17,19 there are three D values; the primorial carrier makes every prime p accessible by taking q the product of all smaller primes. Their count grows without bound over that family.

Examples: q=31,35,105 all have p=2 and no first-gap gate; q=24,42,48 have p=5 and D=3; q=60 has p=7 and D=4, giving N=61 and 4/247; q=64 has p=3 and no gate; q=210 has p=11 and D=6,7. These are exact arithmetic connections to the Mersenne and dyadic registers but do not assert any shared dynamical operation.

## Replay

Independent pair-sum scan over q=3,...,70, D=2,...,18, 1,156 sets and 12,871,975 exact comparisons, zero exceptions. The candidate maximum lies at a pair-sum time because increasing/decreasing active tents meet there or a single peak is a self-pair. Include all a/d on the half-circle. (All integer products here are tiny relative to the JS exact integer range.)

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0,cs=0;
for(let q=3;q<=70;q++){
 let p=2;while(gcd(q,p)!==1)p++;
 for(let D=2;D<=18;D++){
  let V=[...Array.from({length:q-1},(_,i)=>i+1),q+1,D*q],
      n=p<2*D?D:1,z=p<2*D?D*q+p:q+2;
  let ds=new Set;for(let a=0;a<V.length;a++)for(let b=a;b<V.length;b++)ds.add(V[a]+V[b]);
  let got=false;
  for(let d of ds)for(let a=1;a*2<=d;a++){
   let h=d;
   for(let v of V){let r=v*a%d;h=Math.min(h,r,d-r);if(h*z<n*d)break;}
   checks++;
   if(h*z>n*d)throw Error("larger");
   if(h*z===n*d)got=true;
  }
  if(!got)throw Error("no witness");
  cs++;
 }
}
console.log(cs,checks);
```

## Transfer

The [prior shifted interval winner](https://github.com/eliottcassidy2000/each-problem/commit/f74c3f84da2820d8aa1287c28b0b070d484b456a) uses stabilized Farey endpoint tents. The [two sum-multiple extension](https://github.com/eliottcassidy2000/each-problem/commit/5959dd5705cb8539e06e3e6391c46675d546ffa7) tells us why literal competing cells matter. The [marked quotient atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-signed-table-overlap-and-return-quotient-spectrum.md) supplies the vocabulary: the coprime denominator of the active endpoint is the mark, not all phase bins. Here retaining that mark yields the missing-prime gate exactly. Remaining: prove or refute that all single-replacement first-gap members have this canonical defect and a multiple Dq, and analyze whether non-single-replacement species share these arithmetic gates. No general spectrum classification.
