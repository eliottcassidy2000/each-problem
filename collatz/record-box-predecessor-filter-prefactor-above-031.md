# Collatz record height: upper-box predecessor pin gives a prefactor above 0.310

Let x₀,x₁,… be a nonrepeating positive shortcut Collatz orbit and M=M(T)=max_{i<T}xᵢ. With α=1/log₂3, H=H₂(α) and β=1/H, the bound is
```
liminf M(T) / [T^β (log₂ T)^(β/2)] > 0.310 .
```
It strengthens the [phase-exact 0.24779 bound](https://github.com/eliottcassidy2000/each-problem/commit/b2889adeb6c7b4c8e2771410c746cd5e65f9ca76), with the same exponents. It is conditional only on the orbit being nonrepeating, and does not imply convergence or divergence.

## Absolute height pins the incoming edge

A sampled state x>M/2 cannot have even predecessor 2x: it is outside the record box. Therefore, except at the initial state, it was reached by an odd step and x≡2 mod3. After ignoring the seed's fixed initial segment before the first odd step and the immediately following state, its odd predecessor y=(2x−1)/3 is itself a 3-unit. Then x≡2 or 8 mod9. If x>(3M+2)/4, then y>M/2, so y also had an odd incoming step and y≡2 mod3. Now x≡8 mod9 after ignoring the first two states as needed. The prefactor calculation below only uses the mod3 pin; the named mod9 exclusions are additional.

## Shell charge

The cited 11-suffix certificate removes at least (η−o(1)) of full hinge charge on every full dyadic-length interval for the forbidden class 0 mod3, where η=0.2799. The proof takes a minimum over **all** affine starting phases, so the same η applies individually to each specified excluded residue class mod3, not just zero. The upper half of the physical record box excludes two disjoint classes, giving 2η instead of η. The counts of excluded classes may change over a single interval, so we apply the two-class estimate only on tiles certified to lie above M/2 or on an upper-pool cover of actual upper-half sites.

Write B=2^b, M=B(1+x), 0≤x<1, and use b-step words at each sampled state. Hinge charge at cutoff j₀=αb+O(1), rounded as in the [partial-box argument](https://github.com/eliottcassidy2000/each-problem/commit/88443ab8517309522935b45db5ef1994755b3a13), is compared to the full length-b binomial charge S_b. On a length 2^(b−k) tile, the shorter word's weight is at most the b-word's weight and at least b-word weight minus k. Thus two distinct comparisons apply:
- For an upper bound on the extra outside the base box [1,B], use the shorter hinge at cutoff j₀−k, giving capacity (1−2η+o(1))α^k S_b because every actual extra point is above M/2. A tile cover may extend above M; adding the same allowed residue class there is still an upper bound.
- To subtract the newly forbidden class 1 mod3 inside the base box, use the shorter hinge at cutoff j₀, giving a lower bound (η−o(1))(1−α)^k S_b from every disjoint tile contained in (M/2,B]. This class is disjoint from the baseline forbidden class 0 mod3 already subtracted on the entire base box.

Both ratios follow termwise from the binomial falling-factorial identities used in the partial-box argument, with geometric domination; the second uses (b−j)_k/(b)_k instead of (j)_k/(b)_k. Every tile has only a fixed length offset, and the bounds are uniform in its position. The finite exceptional early states contribute O_seed(b), negligible compared to S_b. The log-telescope and shifted-window bound are exactly as in the cited entropy estimate, so a charge factor U gives the lower height coefficient 2 C₀(1+x)/U^β where C₀=0.11224229… is the conservative full-box coefficient.

## Exact finite partition

Take n=256 and split x into ((i−1)/n,i/n]. For the extra pool use the cheapest binary tile cover, among grid endpoints at least i/n, with weight α^k for a depth-k tile. The base-box suffix certified above M/2 has length at least B·(n−i)/(2n); take its binary tiles, each with weight (1−α)^k. If F is the first total and P the second, then
```
U ≤ (1−η) + (1−2η)F − ηP .
```
Round α up to 631/1000 in F, and 1−α down to 369/1000 in P. For U≤1 conservatively use β≥1, otherwise β<53/50. Using C₀>0.11224, the exact power comparisons below give a strict common lower coefficient 0.310 across all bins. The small numerical inequality for C₀ follows from its displayed formula in the earlier note, e.g. by bounding log at positive arguments using the first 80 terms of 2 Σ z^(2j+1)/(2j+1), z=(x−1)/(x+1), and bounding the residual by 2|z|^161/[161(1−z²)], with 3.14159265358979<π<3.14159265358980. The finite record-box comparisons are integer-only. Endpoint changes of O(1) physical sites have no effect on the asymptotic charge. The partial-box method starts with a finite bin that includes x=0.

The next test is a depth-three literal predecessor filter in the same shell sum. One cannot rule out any fixed 3-unit residue class solely from the previous odd output without a height or gap restriction: unrestricted even coasts act transitively on the units modulo powers of 3.

## Structural references

- [Finite-collar last unsafe height](https://github.com/eliottcassidy2000/math/commit/8acbbcc74f0d521e5c052ea9d6fb307349c1f3b9): the actual predecessor boundary changes the available transition, not only its weight.
- [Dyadic terminal delay at cap three](https://github.com/eliottcassidy2000/math/commit/6fcc6cc79a08c4f9a253ea9ba74422ad85e5eaaa): separate first excluded access from eventual safety; the record window does not control any later orbit continuation.
- [Integer Perron threshold comparisons](https://github.com/eliottcassidy2000/math/commit/980e5924a9acff358a04d374eaf55717dd39397b): certify the whole phase bank using outward rational weights rather than a floating minimum.
- [Predecessor field-degree atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/7e05c6fb13ab36c9b07c053b31017c29281e7a3d): another setting where a literal height cut selects a named incoming register.

```js
const n=256,A=631n,J=369n,B=1000n,D=B**9n,F=[];
for(let i=0;i<=n;i++){
 let f=0n;
 for(let k=0;k<=8;k++)if(i>>(8-k)&1)f+=A**BigInt(k)*B**BigInt(9-k);
 F.push(f);
}
for(let i=n-1;i>=0;i--)if(F[i+1]<F[i])F[i]=F[i+1];
for(let i=1;i<=n;i++){
 let p=0n;
 for(let k=1;k<=9;k++)if((n-i)>>(9-k)&1)p+=J**BigInt(k)*B**BigInt(9-k);
 const k=7201n*D+4402n*F[i]-2799n*p,den=10000n*D;
 const num=22448n*BigInt(n+i-1),tar=31000n*BigInt(n);
 if(k<=den ? num*den<=tar*k : num**50n*den**53n<=tar**50n*k**53n)throw Error("case "+i);
}
let checked=0;
for(let M=1;M<=600;M++)for(let x=1;x<=M;x++){
 let y=x;
 for(let depth=0;depth<3;depth++){
  if(y*2>M){if(y%3!==2)break;
  y=(2*y-1)/3;if(y%3===0)break;
  if(depth===0&&x>M/2&&![2,8].includes(x%9))throw Error("middle band");
  if(depth===1&&x>(3*M+2)/4&&x%9!==8)throw Error("top band");
  }else break;
  checked++;
 }
}
console.log({boxBins:n, checked});
```
