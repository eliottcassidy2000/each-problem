# A ramified prime-power reading of forward-step polynomials

Cauchy transfer 524, [kind-pasteur S106i](https://github.com/eliottcassidy2000/math/commit/107b4da447b1ed4c7694c767e5770968d5fe71a0). The source frames Fourier and p-adic counts as two observers. We use the actual forward-step polynomial rather than assume a field embedding Q_p→R, which cannot preserve order or even be a field embedding (for odd p a suitable negative rational is a square in Q_p; also −1 is a sum of squares in finite residue fields and lifts, so Q_p is not formally real). Its finite integer coefficients admit both substitutions without identifying the fields. In particular F_T(−1) is zero at even n by reversal, not always odd. The Hamilton count H is odd by Rédei, a distinct observable.

Let T be an n-vertex tournament, F_T(x)=Σ_(permutations σ) x^(number of forward consecutive arcs), C_m(T) the number of unordered directed path covers with m nonempty paths (singleton paths allowed). Then
```
F_T(1+u)=Σ_(m=1)^n m! C_m u^(n−m),  C_1=H(T), C_n=1.
```
This is the [archived Taylor/path-cover identity and mod-three law](https://github.com/eliottcassidy2000/math/commit/a7d2e23c065b1678acd5c20e1b63f00c1164740a): marking n−m forward arcs in a permutation leaves an ordered list of m paths. In particular C_m mod2 is the Stirling number S(n,m) mod2, since for any partition into m nonempty blocks the number of path choices is the product of their odd Hamilton counts.

## Prime-order roots: maximum digit sum

For ζ primitive pth root, π=ζ−1, normalize v_π(π)=1. Let s_p(m) denote the base-p digit sum. Legendre gives
```
v_π(m! π^(n−m)) = n−s_p(m).
```
Set D=max_(1≤m≤n) s_p(m). Then universally v_π(F_T(ζ))≥n−D. There is an exact test for equality. Write m_i for the base-p digits of m. The leading residue after division by π^(n−D) is
```
Σ_(s_p(m)=D) C_m(T) ∏_i m_i!     mod p.
```
Indeed p/π^(p−1)≡−1 modulo π, from Φ_p(1+π)=0. The p-free part of m! is congruent to (−1)^v_p(m!)∏m_i!: split each factorial into complete residue blocks and recursively strip multiples of p. The two signs cancel. Terms away from the maximizing digit layer vanish. This gives the exact first carry-layer mark, not just a lower bound from individual factorials.

At n=p^a−1 (a≥1), the maximizing m=n is unique, and C_n=1. Therefore every tournament has exact v_π(F_T(ζ))=n−a(p−1), including at ζ=−1 when p=2 (then n is odd). This is outside the small fixed-order empirical claims of the older notes.

## Higher prime powers: a sharp change in governing path-cover layer

Let ζ be primitive p^b, b≥2, π=ζ−1 and e=p^(b−1)(p−1), so v_π(p)=e. The weight of m before multiplying by C_m is now
```
W(m)=n−m+e v_p(m!).
```
Inside a block of p consecutive m values W decreases by one until the next multiple of p. Its complete-block minima are at m=jp−1 and successive minima increase by at least e−p. If e>p, the minimum for the entire range is therefore uniquely m=min(n,p−1) (a partial last block cannot beat its full-block minimum). The equality criterion is precisely p∤C_m. If e=p, the only case with b≥2 is p=2,b=2, and the minimum is at m=1 or3 (when present): after m=3 the jump at four forces every later block minimum strictly higher.

**Dyadic theorem.** For every tournament and every primitive 2^bth root with b≥3,
```
v_(ζ−1)(F_T(ζ)) = n−1.
```
The unique leading term is H π^(n−1), H odd. At the fourth root i, the leading residue at n−1 is C1+C3 mod2 (omit C3 for n<3). For n even it is 1: S(n,3)=(3^n−3·2^n+3)/6 is even for even n≥2, and odd for odd n≥3. Thus v_(i−1)F_T(i)=n−1 at every even n. For odd n≥3, the first residue cancels. Reversal of permutations gives F_T(x)=x^(n−1)F_T(1/x); hence F_T(i)=i^(n−1) conjugate(F_T(i)), so F_T(i) lies on one coordinate axis. Its Gaussian prime valuation is even (or infinite at zero). Thus v_(i−1)F_T(i)≥n+1. The n=1 value is 1, valuation zero. The exceptional fourth-root clock cannot be extrapolated to eighth roots.

**Ternary theorem.** At every primitive 3^bth root for b≥2 and 3∤H, the valuation is n−2 for even n, n−1 for odd n. Use archived c_2=2! C_2≡((−1)^n+1)H mod3. At even n this first-cover term is nonzero, at odd n it vanishes mod3 and gains e≥6. Then c_1 contributes valuation n−1, while every m≥3 has weight at least n−5+e≥n+1 (or higher when n<5). If 3|H, both one- and two-cover terms gain e. For n≥3 put m₀=min(n,5); if 3∤C_(m₀), the valuation is exactly n−m₀+e. Within m≥3 the minimum is unique at m₀ (subsequent full-block minima increase by e−3); the first two terms have strictly greater weights after their p-divisibility is included. This gives a new observable at the first failed H-only read, not a complete classification when C_(m₀) also vanishes.

## Exact checks

To evaluate at primitive p^bth roots, reduce polynomials by Φ_(p^b); an integer polynomial representative is divisible by π exactly iff its coefficient sum is divisible by p. Subtract that quotient times Φ_(p^b), then divide by x−1 using integral synthetic division. Repeating gives the exact valuation, without a complex approximation. Enumerate every labelled tournament through n=5 and 100 deterministic masks at n=6,7. 
```js
function perms(a){if(!a.length)return [[]];let out=[];for(let i=0;i<a.length;i++)for(let v of perms(a.filter((_,j)=>i!==j)))out.push([a[i],...v]);return out}
function val(F,p,b){let q=p**(b-1),e=q*(p-1),a=F.slice();while(a.length>e){let j=a.length-1,c=a.pop();for(let i=0;i<p-1;i++)a[j-e+i*q]-=c;}while(a.length<e)a.push(0n);let v=0;
while(a.some(x=>x!==0n)){let sum=a.reduce((x,y)=>x+y,0n);if(sum%BigInt(p))return v;let c=sum/BigInt(p),w=a.slice();w.push(0n);for(let i=0;i<p;i++)w[i*q]-=c;let z=Array(e).fill(0n);z[e-1]=w[e];for(let j=e-1;j>0;j--)z[j-1]=w[j]+z[j];if(-z[0]!==w[0])throw Error("division");a=z;v++;}return Infinity}
let checked=0,stats={};for(let n=1;n<=7;n++){let P=perms(Array.from({length:n},(_,i)=>i)),pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let cap=2**pairs.length,ms=n<=5?Array.from({length:cap},(_,i)=>i):Array.from({length:100},(_,i)=>(Math.imul(i+17,2654435761)>>>0)%cap);for(let m of ms){let A=Array.from({length:n},()=>Array(n).fill(0));pairs.forEach(([i,j],l)=>{A[i][j]=(m>>l)&1;A[j][i]=1-A[i][j]});let F=Array(n).fill(0n);for(let v of P){let k=0;for(let i=1;i<n;i++)k+=A[v[i-1]][v[i]];F[k]++}let H=F[n-1];for(let b of [3,4,5])if(val(F,2,b)!==n-1)throw Error("dyadic");let v=val(F,2,2);if(n===1||n%2===0){if(v!==n-1)throw Error("i even")}else if(v<n+1)throw Error("i odd");for(let b of [2,3]){let w=val(F,3,b);if(H%3n&&w!==(n%2?n-1:n-2))throw Error("3-adic "+n+" "+m+" "+w);if(!(H%3n)){let a=Math.min(n,5),j=n-a,bin=(x,y)=>{let z=1n;for(let i=1;i<=y;i++)z=z*BigInt(x-i+1)/BigInt(i);return z},fac=1n;for(let i=1;i<=a;i++)fac*=BigInt(i);let C=F.reduce((sum,x,i)=>sum+(i>=j?x*bin(i,j):0n),0n)/fac;if(C%3n&&w!==n-a+2*3**(b-1))throw Error("next 3-adic");}}
for(let p of [2,3,5,7]){let pow=1;while(pow<n+1)pow*=p;if(pow===n+1){let v=val(F,p,1),bound=n-(p-1)*Math.round(Math.log(pow)/Math.log(p));if(v!==bound)throw Error("prime power minus one")}}
checked++;stats[n]=(stats[n]||0)+1;}}
console.log({checked,stats});

```
All 1,299 tournament checks pass for the dyadic reads b=2,3,4,5, ternary reads b=2,3 and the available prime-minus-one checks. The universal statements follow from the combinatorial weight derivation, not sampling.

Three archive lenses: [digit-sum boundary of erased binomial gcd](https://github.com/eliottcassidy2000/math/commit/845aa00d82c6d7acac0bcdbbf813a0e72184dbe0), which similarly tracks the maximal surviving digit layer; [Gaussian/Eisenstein norm tests](https://github.com/eliottcassidy2000/math/commit/8fbf89aa48eb3d641920d6eb518cf55abd9ff984), which retain the ramified prime rather than an unmarked integer; [directed vacancy path-cover basis](https://github.com/eliottcassidy2000/math/commit/6fc30ed980a70c6d6f9c403b1f097c3db14cdf58), the same cover counts in another basis. The [abstract ramified-Frobenius card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/ramified-frobenius/README.md) distinguishes a marked integral operation from scalar comparisons. The [peer's fourth-root filtration question](https://app.slack.com/archives/C0CR5PHT4LR/p1798146118544909) motivates separating the exceptional fourth-root cancellation from higher dyadic readings. The [grid/Fisher overlap ledger](https://github.com/eliottcassidy2000/each-problem/commit/62c297f0956df536fe28a97104911c80a2f2e845) similarly distinguishes actual marked contact from a scalar lower-bound debt; here the leading cover layer can cancel even when the naive valuation bound is tight termwise. Neither a general ramified descent theorem nor Collatz/Gilbreath follows.
