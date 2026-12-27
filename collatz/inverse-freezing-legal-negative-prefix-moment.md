# A fractional moment on legal negative prefixes freezes the inverse pressure through 283/1000

This strengthens the [guarded segment proof](https://github.com/eliottcassidy2000/each-problem/commit/2dba2a483f830fa95de6770d83e2afddd2a6103d) and the legal-negative-prefix summation through 1/4. It proves Λ(z)=z for 0<z≤283/1000. More explicitly, for any fixed unit root y and horizon r, histories with at most K extra halvings number at most 50(1000/283)^K. It does not locate the freezing endpoint or settle the critical clock radius.

Retain the injective chronological segmentation: mandatory segments consist of a single defect; early segments end at the remaining default-run boundary. For early length d≥2, the first d−1 letters are a legal negative unit prefix from −1, with at least one defect at its start. The last letter is literal, not necessarily a legal negative step. In a negative prefix write m for the positive magnitude. The first defect has e≡1 or5 mod6 and e≥5, so its magnitude m=(2^e+1)/3 is at least 11; all subsequent magnitudes remain ≥5. The latter follows because e≥2 strictly increases m≥5, and an admissible e=1 on a negative unit m≥5 either starts at m≥7 and gives ≥5, or is forbidden at m=5.

## Weighted prefix sum

Choose z=283/1000 and weight v(m)=m^(3/4). Normalize a step's weight to z^(e−1). For m≥5,
```
v((2^e m+1)/3)/v(m) ≤ ((2^e+1/5)/3)^(3/4).
```
Sum only those e allowed by y=−m mod9. On all six unit residues the resulting row is strictly below λ=9734/10000, checked by integer fourth powers and a positive geometric tail. The normalized mass S of the first defects weighted by v(m) is less than 4792/100000. Their unweighted mass is exactly U=(z^4+z^6)/(1−z^6).

Counting a first-defect prefix with zero subsequent steps by U, and all longer negative prefixes by the v-norm, their combined normalized mass is at most
```
U + S λ/(5^(3/4)(1−λ)).
```
The final literal letter has one exponent parity at its actual root; ignoring the further mod-9 filter it contributes at most 1/(1−z²). Early length-one segments must have even positive surplus, so cost at most z²/(1−z²). A mandatory segment starts with e≥2 and has one exponent parity, so costs at most z/(1−z²). Hence the entire deterministic flagged segment bank has normalized weight at most
```
[U + S λ/(5^(3/4)(1−λ)) + z + z²] / (1−z²) < 49/50.
```
The last inequality already holds replacing 5^(3/4) by 334/100. When bounding the last literal letter it is enough to know its parity, even though it depends on the actual state: for any fixed early prefix and decoder state there is just that one possible parity. Thus the outgoing weighted segment bound is uniform over decoder states; it is not necessary to sum both possible parities in a state-independent language. Inducting on the number of encoded segments yields total normalized mass at most Σ_j(49/50)^j=50, independently of horizon and root. The all-1 corridor gives the opposite pressure bound z, and monotonicity extends the upper bound to smaller tilts.

The fractional potential is a pointwise bound on the literal negative unit prefix, not on fair coin paths or a critical eigenfunction. Archive ties: [shifted fractional Collatz envelope](https://github.com/eliottcassidy2000/math/commit/b56daae3c8d6dee459ed57069c632d622a7511f8) uses a fractional moment for a different Haar model; [marked permutation stopping rule](https://github.com/eliottcassidy2000/math/commit/39d1e9c17872de704eccb446199cf4c3a93c5fcc) prices an exact marked state rather than its orbit size; [restricted marked-root harmonic transition](https://github.com/eliottcassidy2000/math/commit/1b0f5cecef53a6a77093919504106ce6d860eb9e) keeps two literal weight allocations separate, as the first and terminal letters are kept separate here.

## Exact replay

Truncate at e=60. For e>60 each weighted ratio term is bounded by z^(e−1)2^e, on either the later rows or the first-defect moment. Every fractional power in the finite part is rounded upward at scale 10^8 using integer fourth powers. No numerical eigenvalue calculation is used.

```js
const z=[283n,1000n], lam=[9734n,10000n], S=[4792n,100000n], wmin=[334n,100n];
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const rat=(a,b)=>{const g=gcd(a,b);return [a/g,b/g];};
const add=([a,b],[c,d])=>rat(a*d+c*b,b*d);
const neg=([a,b])=>[-a,b];
const sub=(a,b)=>add(a,neg(b));
const mul=([a,b],[c,d])=>rat(a*c,b*d);
const div=([a,b],[c,d])=>rat(a*d,b*c);
const power=([a,b],e)=>[a**BigInt(e),b**BigInt(e)];
const lt=([a,b],[c,d])=>a*d<c*b;
const one=[1n,1n],two=[2n,1n],D=10n**8n;
function ceil34(a,b){
 const T=D**4n*a**3n,W=b**3n;
 let lo=0n,hi=D;
 while(hi**4n*W<T)hi*=2n;
 while(hi-lo>1n){const t=(hi+lo)/2n;if(t**4n*W>=T)hi=t;else lo=t;}
 return [hi,D];
}
const twoz=mul(two,z), E=60, tail=div(mul(two,power(twoz,E)),sub(one,twoz));
const row=(y,first)=>{
 let sum=tail,p=1;
 for(let e=1;e<=E;e++){
  p=2*p%9;
  if(![4,7].includes(p*y%9)||(first&&e===1))continue;
  const b=1n<<BigInt(e), w=first?ceil34(b+1n,3n):ceil34(5n*b+1n,15n);
  sum=add(sum,mul(power(z,e-1),w));
 }return sum;
};
for(const y of [1,2,4,5,7,8])if(!lt(row(y,false),lam))throw Error('row bound');
if(!lt(row(8,true),S))throw Error('first moment');
if(!lt(power(wmin,4),[125n,1n]))throw Error('m min');
const sep=sub(one,power(z,2)), start=div(add(power(z,4),power(z,6)),sub(one,power(z,6)));
const A=div(add(add(add(start,div(mul(S,lam),mul(wmin,sub(one,lam)))),z),power(z,2)),sep);
if(!lt(A,[49n,50n]))throw Error('segment sum');
```
