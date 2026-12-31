# Six-rail repair at all 2-, 3-, and 7-adic heights

**PROVED.** The known Collatz basin B is dense in Z_2 × Z_3 × Z_7 (diagonal embedding). More constructively every class modulo 2^k·3^d·7^b contains infinitely many positive integers that enter a doubling rail with seed from {1,5,11,13,23,31} in at most k+2 shortcut steps. This extends the fixed-mod-7 seven-rail certificate in [the companion note](cauchy-seven-rail-density-banach-heptagon-tree-20261231.md), not a proof of global convergence.

## Coupled power clocks

For a≥1, b≥1 the order of 2 modulo 3^a is 2·3^(a−1), and modulo 7^b is 3·7^(b−1). The latter follows by induction from 2^3−1=7 and the binomial expansion of a seventh power. For a≥2 their gcd is 3, and consequently the diagonal powers of 2 in U(3^a) × U(7^b) have index 6 and order 2·3^(a−1)·7^(b−1). Reduction modulo 9 and 7 maps this group onto the six-element diagonal group; its kernel has size 3^(a−2)·7^(b−1), equal to the kernel of reduction of the entire product. Thus every coset is still read at 9×7. The six representatives 1,5,11,13,23,31 have respective mod-7 residues 1,3,2,5,4,6 after multiplying to first coordinate 1 mod 9. They cover all unit cosets at every height. If a=1, reduce from a=2; if b=0 reduce from b=1.

## Two-step mark repair

Fix k≥0, a binary itinerary w of length k, with a odd letters, and x≡r mod Q=3^d·7^b, taking b≥1 without loss of generality. As before, K=2^k, A=3^a and KT^k(x)=Ax+c. (For a>0, c is a unit mod3.) Append m=1 or 2 odd steps to w. The new affine numerator is

    A_m x+C_m = 3^m(Ax+c)+K(3^m−2^m).

The m=1 and m=2 expressions, evaluated at r, always have unit residue modulo 3 because K is a power of 2. They cannot both vanish mod 7: the second expression is three times the first plus 2K. Choose m=1 unless the first expression vanishes mod7; otherwise choose m=2. Then the right-hand side A_m r+C_m is a unit modulo M=A_m Q. The coupled clock lemma supplies s in the six-seed bank and J_0 with

    s·2^J_0 ≡ A_m r+C_m (mod M).

Increase J in its allowed arithmetic progression until J≥2(k+m)+1. Set

    x=(s·2^J−C_m)/A_m.

It is an integer, equals r mod Q, and is positive because C_m≤3^(k+m)−2^(k+m) <2^(2(k+m)). Furthermore 2^(k+m) divides s·2^J, so x lies in exactly the parity cylinder for w followed by m ones. This follows from the disjoint inverse maps over Z_2 or direct induction in k. The forward orbit after k+m steps equals s·2^(J−k−m); all six seeds are already certified to reach 1. Increasing J repeatedly gives infinitely many such starts. The Chinese remainder theorem now proves the claimed density. No assumption about any other starting integer is made.

For m=1 a fixed y≡2 mod7 obstructs repair, and for m=2 the sole bad y is 1 mod7. These distinct residues are the two-port closure: one extra odd branch suffices except at one heptagonal label, and then the second succeeds. The old seven-rail result is sharper at *exact* depth k; the six-rail result is stronger when a two-step repair is allowed.

## Consequence for Banach and the finite charts

All finite simultaneous 2-, 3-, and 7-adic observations are already saturated by the known rooted tree, even when the physical residue labels and Paley parity are retained. A completion-based contraction, or any test of whether an address is present in every finite quotient of this product, cannot separate the whole positive integer domain from B. Global convergence instead needs an arithmetic closure/local-to-global result preserving exact height, not only congruence closure. The 7/4 cost criterion could provide an independent sufficient estimate, but its actual integer return hypothesis must still be proved.

See [the fixed-point correction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4471-kawasaki-fixed-point-collatz-proof-refuted.md), [the mod-3 Kempe quotient](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/procgen_kuratowski_20260925_tait_kempe_triples.md), and [rooted marked contraction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-forest-pentagon.md).

## Exact replay

The following literal check covers every itinerary at k=0..4 and all residues mod 9·49, not merely unit residues. It finds 13,671 witnesses, 1,953 requiring the second odd step, and maximum chosen exponent 30,478. (The code allows J≥2(k+m); the strict inequality in the proof is only a convenient sufficient choice, and all computed witnesses are directly tested for positivity.)

```js
let count=0,extra2=0,maxj=0;
const seeds=[1n,5n,11n,13n,23n,31n],d=2,Q=9n*49n;
const banks=new Map();
function bank(a){
 if(banks.has(a))return banks.get(a);
 let A=3n**BigInt(a),M=A*49n,L=2*3**(a-1)*7,map=new Map();
 for(let s of seeds){
  let z=s%M;
  for(let j=0;j<L;j++,z=z*2n%M)if(!map.has(String(z)))map.set(String(z),[s,j,L]);
 }
 banks.set(a,map);return map;
}
for(let k=0;k<=4;k++)for(let w=0;w<2**k;w++){
 let K=1n<<BigInt(k),A=1n,c=0n,a=0;
 for(let i=0;i<k;i++)if(w>>i&1){A*=3n;a++;c=3n*c+(1n<<BigInt(i))}
 for(let r=0n;r<Q;r++){
  let m=1,AA=3n*A,CC=3n*c+K;
  if((AA*r+CC)%7n===0n){m=2;AA*=3n;CC=3n*CC+2n*K;extra2++}
  const M=AA*Q,t=(AA*r+CC)%M;
  let sol=bank(a+m+d).get(String(t));if(!sol)throw Error("no target");
  let [s,j,L]=sol;while(j<2*(k+m))j+=L;
  maxj=Math.max(maxj,j);
  let x=(s*(1n<<BigInt(j))-CC)/AA;
  if(x<=0n||x%Q!==r)throw Error("bad r");
  let z=x;
  for(let i=0;i<k+m;i++){
   let e=i<k?w>>i&1:1;if(Number(z%2n)!==e)throw Error("itinerary");
   z=z%2n?(3n*z+1n)/2n:z/2n;
  }
  while(z%2n===0n)z/=2n;
  if(z!==s)throw Error("rail");count++;
 }
}
console.log({count,extra2,maxj});
```
