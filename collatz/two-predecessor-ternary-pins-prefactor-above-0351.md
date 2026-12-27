# Two Collatz predecessor pins: record-height coefficient above 0.351

For a nonrepeating positive shortcut Collatz orbit, write M(T)=max_{i<T}xᵢ and β=1/H₂(1/log₂3). Then
```
liminf M(T) / [T^β (log₂ T)^(β/2)] > 0.351 .
```
This is a necessary record-growth estimate, not a convergence or divergence theorem. It uses the previously [identified incoming mod-9 pins](https://github.com/eliottcassidy2000/each-problem/commit/31ce5c2e5524e25251b60e64553c1996a51a14de), the phase-exact hinge method, and the independent 14-suffix mod-3 calculation.

## Uniform loss per forbidden class

The [affine-suffix argument](https://github.com/eliottcassidy2000/each-problem/commit/b2889adeb6c7b4c8e2771410c746cd5e65f9ca76) generalizes word-for-word to q=9. In a dyadic block of length 2^w, group by the actual parity prefix of length w−s. Its k odd steps give the affine suffix chart c+3^k y modulo 2^s. A specified forbidden residue modulo q contains at least floor(2^s/q) consecutive marks along the q-stride y-rail, giving a cyclic progression with step q·3^k in the suffix chart. Take the least hinge sum over all starts, retaining k mod ord_(2^s)3 before summing across prefix weights. In particular no independence of residue filters is assumed.

The original exact calculation with s=14,q=3 gives η=0.29186 per class (minimum outward integer numerator 1139235963678618031, denominator 3903272233397608413). For s=12,q=9 the corresponding pair is 42804967003112705 / 531675341770512027, giving ζ=0.08050 per class. Every fixed parity-window weight cutoff offset j₀−αw=O(1) is covered. Distinct forbidden classes may be charged separately by adding their lower bounds.

## Disjoint physical bands

For all but the fixed initial transient, the record box says:
- all heights exclude class 0 mod3;
- above M/2, also exclude 1 mod3 and 5 mod9;
- above (3M+2)/4, also exclude 2 mod9.

Indeed above M/2 there cannot be even incoming edge. The previous state is a 3-unit, so among residues 2 mod3 only 2,8 mod9 can occur. Above the second threshold that previous state is also above M/2, hence itself 2 mod3, leaving only 8 mod9. The counted classes are disjoint at each height.

Use the notation B=2^b, M=B(1+x), n=256, x in ((i−1)/n,i/n]. Denote by P(z) a binary decomposition of the terminal fraction z of the base box, summing weight (1−α)^k on depth k; round down using (369/1000)^k. Its tiles subtract charge with the shorter word at the same cutoff. Let F(z) be the least dyadic overcover charge among grid endpoints ≥z (denominator 1024), using upper weight (631/1000)^k; these tiles give upper bounds with the shorter word at cutoff reduced by k. Then the base contribution to full b-word charge is at most
```
1−η − (η+ζ)P((1−i/n)/2) − ζ P(max(0,(1−3i/n)/4)).
```
The two terminal intervals can overlap because they subtract different forbidden classes. For the extra pole above B, one upper bound is (1−2η−ζ)F(i/n). Another splits the extra sites by whether the second pin applies. The lengths of its lower and upper parts, divided by B, are bounded respectively by max(0,(3i/n−1)/4) and min(i/n,(1+i/n)/4), up to O(1/B). Apply factors 1−2η−ζ and 1−2η−2ζ separately, and take the better of the two upper estimates. All temporary overhangs need only preserve the residue filter for the actual sites they cover, not the artificial points used in their upper bound. An O(1)-site endpoint costs O(b), negligible.

If U is the resulting upper charge factor, the [partial-box conversion](https://github.com/eliottcassidy2000/each-problem/commit/88443ab8517309522935b45db5ef1994755b3a13) gives coefficient at least 2C₀(1+(i−1)/n)/U^β. Use C₀>0.11224; for U≤1 use β≥1, otherwise β<53/50. The 256 exact comparisons below give the strict common bound 0.351.

## Archive lenses

- [Two-orbit moment pinning](https://github.com/eliottcassidy2000/math/commit/18fc3e98a3b512572c1f116177e885cf2d787054): named pins can impose additional constraints; our two pins remove different mod-9 classes even where height bands overlap.
- [Common wheel over a full dyadic block](https://github.com/eliottcassidy2000/math/commit/0efe1370c095259a69cad966dd1493d540bbc1f0): a common spatial lattice does not license forgetting the start phase.
- [Endpoint-dependent guard optima](https://github.com/eliottcassidy2000/math/commit/d85c00066bf5dafcf539364047a2d5685448f926): a marked height can change the allowed menu, motivating separate covers on the two sides of the second threshold.
- [Named checkpoint atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/9b5a397384003d2ef233ddda12ef6d288b04bdd5): record which ternary address each physical checkpoint can actually read.

## Replay

```js
undefined
if(!((1n<<1584962n)<3n**1000000n && 3n**1000000n<(1n<<1584963n)))throw Error("rho bounds");
for (const [s,q,b] of [[14,3,29186],[12,9,8050]]) {
 const r=run(s,q);
 if(BigInt(r.best)*100000n<=BigInt(b)*BigInt(r.full))throw Error("charge");
 console.log(r);
}
const n=256,B=1000n,D=B**10n,eta=29186n,h=8050n,G=100000n;
function binary(i,a){let z=0n;for(let k=0;k<=10;k++)if(i>>(10-k)&1)z+=a**BigInt(k)*B**BigInt(10-k);return z;}
const f=Array.from({length:4*n+1},(_,i)=>binary(i,631n));
for(let i=4*n-1;i>=0;i--)if(f[i]>f[i+1])f[i]=f[i+1];
for(let i=1;i<=n;i++){
 const A=(G-eta)*D-(eta+h)*binary(2*(n-i),369n)-h*binary(Math.max(0,n-3*i),369n);
 const X=(G-2n*eta-h)*f[4*i];
 const Y=(G-2n*eta-h)*f[Math.max(0,3*i-n)]+(G-2n*eta-2n*h)*f[Math.min(4*i,n+i)];
 const U=A+(X<Y?X:Y),V=G*D,num=22448n*BigInt(n+i-1),tar=35100n*BigInt(n);
 if(U<=V?num*V<=tar*U:num**50n*V**53n<=tar**50n*U**53n)throw Error("bin "+i);
}
console.log(n);
```
