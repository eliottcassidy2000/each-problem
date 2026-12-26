# Oriented missed-modulus layer: exact pinch count and a strict competitor certificate

Transfer 499, final index 4210 Death-star S58f [complete reflection and proof](https://github.com/eliottcassidy2000/math/commit/5911bde94d2f65977e1eda09561771507c52c045). The elementary lower bound M>=1/k for a missed modulus k is correct, as is its covering contrapositive. However the source additionally asserts that t=1/k always has a tied opposite-sign pair and k divides their speed sum. That part is false. Its 400-family replay checked only M>=1/k, not the tie. Retain the correct covering reduction and repair the foreign-denominator claim by tracking the oriented residues.

## Explicit correction

V={1,4} misses modulus3 first (2 divides4). Both residues mod3 are +1, not opposite. No pair sum, including the same speed twice, is divisible by3. Thus t=1/3 is a valid lower-bound witness but not a pinch. The maximum exceeds it.

The same failure at the actual 13-speed scale: let V={1+13j:0<=j<=12}. The moduli 2..12 are all covered (witnesses respectively 14,27,40,40,66,14,40,27,40,66,144). First missed modulus is13. Every residue is +1, every pair sum is 2 mod13, so none is divisible by13. In fact t=6/13 has height6/13, already far better than the first-missed witness. This example is not in the strict-interior small-height family. It disproves the source's unconditional implication, not the valid covering consequence or the inverse conjecture.

## Exact local floor-pinch count

Fix any missed modulus k>=3, i.e. k divides no speed. Let R be the set of distinct speed residues modulo k, U the unit group, and P=R intersect (-R) intersect U. At every unit time t=a/k the height is >=1/k. Its height is exactly1/k precisely when a^{-1} or -a^{-1} belongs to R. It is a *strict local maximum of that floor height* precisely when BOTH belong to R.

Reason: for 1/k<1/2, active distance functions at +1 mod k have positive slope v and those at -1 have negative slope -v; all inactive functions have a strict margin. With both signs, moving in either direction decreases at least one active runner. With only one sign, moving a little in the corresponding favorable direction increases every active value and leaves inactive values above the floor. With neither sign, the value is already larger. Multiplication by a is invertible and inversion permutes U, hence the exact number of unit rational times that are floor-height pinches equals |P|. The other phi(k)-|P| unit times either already exceed the floor or admit a strictly improving neighbor. This proves a corrected form of the source's tie: at a floor pinch, the two named active speeds sum to zero modulo k; at a nonpinch, a foreign pair-sum witness at the true maximum still exists, but its denominator need not be k or divide k.

Consequently if any unit residue is absent from R then M>1/k. The strict rational margin is at least 1/(2k Vmax): at a true maximum M=b/q with q dividing an active speed sum, q<=2Vmax; subtracting 1/k yields that margin since the integer numerator difference is positive. This is a lower bound on the global improvement, not on every individual local excursion.

## Unit and divisor-layer tax at equality

If M=1/k and k is missed, every unit phase must be a floor-height pinch. All phi(k) unit residues therefore occur in the speed set. For composite k, every maximal proper divisor k/p (p a prime factor) must also divide some speed; otherwise M>=p/k>1/k by its missed-modulus lower bound. Distinct such requests cannot share a speed because their lcm is k, which is missed, and these speeds are nonunits modulo composite k. Hence

    |V| >= phi(k) + omega(k)    if k is composite and missed at equality,
    |V| >= k-1                  if k is prime and missed at equality.

Equivalently if n is below that necessary budget, a missed k forces M>1/k. This is a necessary filter, not sufficient for equality or a proof of the Lonely Runner conjecture. In the composite case the actual gcd between k and the runner covering k/p is exactly k/p, not merely a low-divisibility mark.

Examples of this literal unit-plus-proper-divisor budget:
  k=21:12+2=14; k=42:12+3=15; k=24:8+2=10;
  k=60:16+3=19; k=120:32+3=35.
These produce numerical echoes of the earlier 21/42, 14/15, 60/19 and 120/35 programs through actual totient and prime-count data, not a coupling to graph isomorphism counts.

## Prime higher-band version

Let p be odd prime, with no speed divisible by p. Let R be the distinct nonzero residue set, s=|R| and c=|R intersect (-R)|. For integer 1<=j< p/2, the number of unit times a/p with min residue distance at least j is at least

    p-1-2s(j-1),

by union-bounding for each distinct residue r the 2(j−1) multipliers that place ar in a forbidden low residue. Among these safe phases, a floor-height local maximum at j/p needs both +j and -j, and at most c multipliers can have that property (a->j*a^{-1} is a bijection of nonzero residues). Therefore

    p-1-2s(j-1)>c  =>  M>j/p,
    M-j/p >= 1/(2p Vmax).

This retains the paired residue register rather than assuming each dangerous class supplies both signs. For j=1 it specializes to the exact missed-prime floor condition. The finite quantities s,c are not enough to certify global maximality when this sufficient test fails; pressure from an unobserved denominator remains.

The exact finite replay below exhausts 29,907 nonempty residue-bank/threshold instances for primes3,5,7,11,13, with 6,631 instances satisfying the strict certificate. All required safe counts and pinch upper bounds pass. This complements the [peer's square-bin Fourier test](https://app.slack.com/archives/C0CR5PHT4LR/p1798280538384839): preserving physical paired bins matters even when the scalar unit histogram looks sufficient.

```js
let total=0,strict=0;for(let p of [3,5,7,11,13])for(let mask=1;mask<1<<(p-1);mask++){
 let R=[];for(let i=1;i<p;i++)if(mask>>(i-1)&1)R.push(i);
 let s=R.length,c=R.filter(r=>R.includes(p-r)).length;
 for(let j=1;j<=(p-1)/2;j++){let safe=0,pin=0,strictWitness=false;
 for(let a=1;a<p;a++){let rr=R.map(r=>a*r%p),m=Math.min(...rr.map(r=>Math.min(r,p-r)));
 if(m>=j){safe++;if(m===j&&rr.includes(j)&&rr.includes(p-j))pin++;else strictWitness=true;}}
 if(safe<p-1-2*s*(j-1)||pin>c||(p-1-2*s*(j-1)>c&&!strictWitness))throw Error("failure");
 if(j===1&&pin!==c)throw Error("pinch count");total++;if(p-1-2*s*(j-1)>c)strict++;
 }}
if(total!==29907||strict!==6631)throw Error("census");console.log({total,strict});
```

Archive context: [S58e global/local correction](https://github.com/eliottcassidy2000/math/commit/1c9ddc42239a7b4632218573a7d06e892b9db482), [centered-residue reset](https://github.com/eliottcassidy2000/abstract-structures/commit/4584c847eb609e4374fcd7d3d34b39c3f5acfbfc) and [exact competing-clock cutoff](https://github.com/eliottcassidy2000/each-problem/commit/d5e6e161acd97e1107a5542d01e1a5c724ba0c13). The missed-divisor lower bound requires no additional hypothesis. The straddle count adds strictness and necessary equality coverage, but the case where all small moduli 2..13 are covered remains the actual AP-extraction frontier. No unrestricted LRC proof.
