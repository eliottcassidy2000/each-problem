# Which mark separates the actual 7/4 heptagon returns? The sharp 47-or-128 test

Let T be the shortcut on positive integers (halve if even, send odd x to (3x+1)/2). A **strict excursion of order r** is a 7r-step word with 4r odd steps and debt D_t=7O_t−4t strictly positive at every interior date, where O_t counts odd steps among the first t. Endpoints in this note are odd positive integers coprime to three. Thus the block is also a literal accelerated first return to zero credit. We hold the actual terminal y fixed, not just its residue.

There are two different answers to the mod-11 question:

* With r known, one source residue modulo 11 determines the full predecessor through r=7, i.e. **49 steps**. At 56 steps this fails even with the exact terminal. With the joint residue modulo 11·19 the sharp horizons are r=13 and r=14.
* With r unknown even between 1 and 2, **all powers of 11 and 19 together can fail** (meaning every prescribed finite precision, with witnesses depending on the precision). A residue modulo M distinguishes the two orders for every target if and only if **47 divides M or 128 divides M**. For all other M there are two distinct actual sources in the same marked row, with total linear gain 16929/16384 > 1. They can be supplied in any weak component, including a hypothetical escaping one.

The [reflection arithmetic](https://github.com/eliottcassidy2000/each-problem/commit/0bdf252739f9d703a027771a4ba4b89dc9982cf0) uses 128+81=11·19. It is the *other sign*, 128−81=47, that distinguishes these physical returns.

## 1. Two orders, one target

Write q=81/128. An order-one word with source x and order-two word with source z landing at y satisfy

    128 y = 81 x + a,      128² y = 81² z + b.

In general the numerator offset of a word with m odds at zero-based positions i_0,...,i_(m−1) is sum 3^(m−1−j) 2^i_j. Strictness is exactly i_0=0 and 4i_j<7j for 1≤j<m when the word ends at 7m/4: check the minimum immediately before each odd step, then use the final run of even steps. The numerator formula with an integral end value also certifies parity legality. Indeed on undoing successive formal steps, all intervening values belong to Z[1/3]; forward prefixes put them in Z[1/2], hence they are integers and each branch has its prescribed parity.

Eliminating y forces

    t=(b−128a)/81 ∈ Z,    81z=128x−t,    81(z−x)=47x−t.

Of 5·202 pairs of words, 33 pass integrality of t, and their distinct t values are

    −15, 1, 9, 21, 25, 33, 37, 41, 53.

The small exact enumeration below uses only the position inequalities. None vanishes modulo 47, so 47|M excludes a common source residue. Also 128|M excludes it: identical first seven shortcut bits would force a forbidden intermediate zero at step 7 on the longer word.

Conversely use the actual words

    1101010            a=101
    11010111100010     b=15925, t=37.

Suppose 47 does not divide M and 128 does not divide M. Let M_o be its odd part. Choose

    x ≡ 171 (mod 256),       47 x ≡ 37 (mod 243 M_o).

This is consistent by CRT. Put z=(128x−37)/81 and y=(81x+101)/128. For these positive representatives y is odd, 3 does not divide y, and z−x is a multiple of 3M_o. Both sources are 3-units. Also v₂(47·171−37)=v₂(8000)=6, so z≡x mod M. All lifts are genuine by the integral endpoint check above. As a small concrete certificate,

    8,506,283  --7-->   5,382,883
   13,442,027  --14-->  5,382,883.

The sources agree even modulo 64·11·19. Both begin at 5 mod 11 and the common target is 0 mod 11. The starts can be taken large enough that both blocks fit within their respective input bit lengths.

## 2. Why these collisions are present in every component

The following elementary reachability device prevents confusing an arithmetic countermodel with an actually available Collatz landing. Given any positive odd unit v and any M' coprime to six, its odd unit ancestors can attain any prescribed pair of residues modulo M' and 3^h (h≥1, ternary residue a unit), at arbitrarily large heights.

First build one legal inverse chain of length l>v₃(ord_M'(2)) from v with all labels units; for M'=1 take l=1. Such a next step exists by the six powers of 2 modulo 9. On the first inverse step increase its exponent by j·L, j≥0, where

    L = lcm(2·3^(l−1),ord_M'(2)).

The order condition is omitted for M'=1. All subsequent inverse exponents stay fixed. Now v₃(2^L−1)=l by lifting the exponent. The change in the first numerator has valuation l+v₃(j−j'), so the intermediate labels up to depth l−1 keep integrality and unit status, and after all l divisions by 3 the terminal difference has valuation exactly v₃(j−j'). The final label still stays fixed modulo M' because the exponential change is a multiple of M' and 3 is invertible there. Thus at this one residue modulo M' every ternary unit class is attainable at all precisions and arbitrarily large heights. The last label can be restricted to units by selecting the requested class.

Call a residue with that property flexible. From a flexible residue u, either map

    P_k(u)=(2^k u−1)/3 mod M',    k=1,2

leads to another flexible residue: for a desired child trit string choose the parent modulo 3^(h+1) to be (3·child+1)2^(−k), a unit. These two maps are permutations modulo M', so their positive semigroup includes their inverses. Their two composites have the same slope and offsets −5/9,−4/9. Composing one with the inverse of the other produces a translation by ±1/9, a generator of the additive group. Thus all residues are flexible.

Apply this to y, not x. The required odd modulus for x is 243 M_o. The corresponding target progression is exactly

    y ≡ (81x₀+101)/128 mod (81·243 M_o),

where x₀ is the chosen CRT representative and division on the right is by the actual integer formula. Conversely every odd y in this progression gives x=(128y−101)/81 in the required two classes. Factor the target modulus into a power of three and a factor coprime to six. Flexibility supplies such y in the component of any v. Every positive component contains an odd unit, by stripping even factors and taking an odd return.

**Price consequence.** For the actual reciprocal height, y/x+y/z > q+q²=16929/16384. On an escaping component equipped with a positive debt satisfying 3d(x)=2^k d(Sx)+1 at an accelerated step S, set p=1/d. Then p(x)/p(y)=q/(1+(a/128)/d(y)), and similarly for z using q² and b/128². Both offsets are below one. We may take d(y) arbitrarily large: the first inverse exponent in the flexible family tends to infinity and each later fixed step acts on debt by a positive affine map. At d(y)≥31 these two price ratios already sum to more than one. Thus no uniform strict first-power contraction of *every common source-residue row* on these two rungs is possible for any M not divisible by 47 or 128. This does not exclude more selective or nonlocal weights. Conversely either separating divisor leaves at most one source in each such row, since §3 below also gives uniqueness at each individual order 1 and 2. Its formal gain is ≤q.

## 3. At fixed order the mark has a sharp, much longer horizon

Normalize by the source slope: y=q^r(x+B), with B=sum 2^i_j /3^(j+1). Bounds on each position j give

    B_min = 1−(2/3)^(4r),
    B_max = 1/6 + (175/94)((128/81)^r−1).

The minimum uses all odd steps first. For the maximum take i_j=floor((7j−1)/4) for j≥1, and i_0=0. Replacing the initial position temporarily by −1 gives a four-term block with contributions 1/6,2/9,8/27,32/81, summing to 175/162; each following block is multiplied by 128/81. Restore the initial position by adding 1/6. These extremes are both legal words.

All strict excursions start with two odd steps, so x≡3 mod 4. With fixed y,r and source residue modulo an odd M, different candidates are spaced by at least 4M but their range is at most B_max−B_min. The number is at most 1+floor((B_max−B_min)/(4M)). In particular, the width is below 44 through r=7, and below 836 through r=13. These respective guarantees cannot be extended by one rung:

|M|last guaranteed r|first collision r|one source (the other adds 4M)|
|---:|---:|---:|---:|
|1|2|3|8065771|
|7|6|7|3360231668531167|
|11|7|8|32452914894842747|
|19|8|9|4406799481591436011|
|47|10|11|442183119690074183231867|
|209|13|14|340439872316578655673372584315|

For M=11 the two 56-bit words first meet at step 53 and both end at 834553349860411. The collision is for endpoint and source residue, NOT equality of the whole intermediate trace. Adding the same 6·2^(7r) multiple to both starts preserves the words, the common terminal condition, unit status and their difference. One gets arbitrarily large witnesses. This can place them inside any fixed required bit horizon for the displayed words.

## 4. Exact replay

The following checks the 5×202 bank, the two-order physical example, and sixteen fixed-order first-collision thresholds by pure integers. The width comparison is multiplied by 282·81^j. Witness searches need not be trusted.

```js
function replay(){
 const assert=t=>{if(!t)throw Error("check");};
 function primitive(r){let out=[];
 function next(j,i,C){if(j===4*r){out.push(C);return;}
 for(let v=i+1;4*v<7*j;v++)next(j+1,v,3*C+2**v)}
 next(1,0,1);return out;}
 const a=primitive(1),b=primitive(2),combo=[];
 for(const c of a)for(const e of b)if((e-128*c)%81===0)combo.push((e-128*c)/81);
 const t=[...new Set(combo)].sort((x,y)=>x-y);
 assert(a.length===5&&b.length===202&&combo.length===33&&t.join()==="-15,1,9,21,25,33,37,41,53");
 function run(x,r){
  let D=0;assert(x%2n===1n&&x%3n!==0n);
  for(let j=1;j<=7*r;j++){
   const odd=x%2n!==0n;D+=odd?3:-4;x=odd?(3n*x+1n)/2n:x/2n;
   assert(j===7*r?D===0:D>0);
  }
  assert(x%2n===1n&&x%3n!==0n);return x
 }
 assert(run(8506283n,1)===5382883n&&run(13442027n,2)===5382883n);
 assert((13442027-8506283)%(64*209)===0);
 const samples=[[1,3,"8065771"],[3,5,"45254142107"],[5,6,"17616277888619"],[7,7,"3360231668531167"],[9,7,"1915660267659643"],[11,8,"32452914894842747"],[13,8,"232981585618296427"],[17,8,"427862011822532987"],[19,9,"4406799481591436011"],[23,9,"2086296255363486443"],[29,10,"5824868509242168013991"],[31,10,"716439634573584719467"],[37,10,"4285554964688105660011"],[47,11,"442183119690074183231867"],[121,13,"4636134404347615552573898587"],[209,14,"340439872316578655673372584315"]];
 for (const [M,r,start] of samples){
  for(let j=1;j<r;j++){
    const u=128n**BigInt(j),v=81n**BigInt(j),p=16n**BigInt(j);
    assert(525n*(u-v)+47n*v-282n*(v-p)<282n*4n*BigInt(M)*v);
  }
  let x=BigInt(start);assert(run(x,r)===run(x+4n*BigInt(M),r));
 }
 return {types:[a.length,b.length],pairs:combo.length,t,cutoffs:samples.length}
}
console.log(replay())
```

## Scope and sources

The common terminal is crucial. A finite seven-phase quotient alone does not force such a terminal or a forward return for every positive integer. The result separates a horizontal (fixed-length) observation from a vertical (different-length) obstruction, not a Collatz proof. Three antecedents are the [ternary splice test](https://github.com/eliottcassidy2000/math/commit/f229014a81f1daffc87d3f59fe2593ba9f936305), [address erasure on the Moore tower](https://github.com/eliottcassidy2000/math/commit/54a3ea2d7e0d727aff803b1ad8fd983e695dacf4), and the [affine Smith fixed-point factor](https://github.com/eliottcassidy2000/math/commit/48413df9c9d466459ebcb275010632c450659521). In this application the factor is 47 and the extra exponent trits restore actual landing freedom.
