# The level-11 Fibonacci normalization and a signed five-cycle on the norm-33 phase register
This connects the archived [level-11 Frobenius and 55 tower](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/micro_macro_descent_atlas_20261205/LEVEL-11-FROBENIUS-AND-THE-FIFTY-FIVE-TOWER.md), the [signed square hinge](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/marked_24_fork_aliquot_and_signed_hinge_20261207/README.md), and the actual [norm-33 modular phase observer](https://github.com/eliottcassidy2000/each-problem/commit/bcd7085157267f5787cb017dac85f2324cbd77ab). All equalities are literal finite arithmetic. No numerical equivalence of the underlying elliptic, Collatz or tournament systems is asserted.

## 1. Normalize the level-11 Frobenius into Fibonacci
For the archived elliptic curve E:y²+y=x³−x² (11.a3), the good reduction at 7 has 10 points, so a_7=−2. One can check by counting the affine solutions plus the point at infinity. Arithmetic Frobenius π on E[11] satisfies
π²+2π+7I=0 mod 11.
Its distinct eigenvalues are 3 and 6. Define U=5π on this marked F_11² space. Then
Tr(U)=−10=1 mod11, det(U)=25·7=−1 mod11,
so U²−U−I=0 exactly. Its roots are 4 and 8. In particular U is conjugate over F_11 to the Fibonacci companion matrix [[1,1],[1,0]], the two roots being the finite-field golden-ratio pair. Multiplying by 5 is an explicit normalization, not a Frobenius power or a statement about the real eigenvalues.

By induction U^n=F_n U+F_(n−1)I. At n=8, F_8=21 and F_7=13:
U^8=21U+13I=2I−U mod11.
Thus 21, the arc count of K7 and Fibonacci index-eight value, gives an actual **minus coefficient** on the level-11 marked Frobenius state. The roots 4 and 8 have orders 5 and 10; their ratio is 2, and the original eigenvalues 3 and 6 differ by this same factor. This is a literal {2,3,11} field-coordinate echo, separate from the archived odd-square bracket theorem for those primes.

## 2. Signed square hinge is exactly the order-five centered phase
The archived primitive signed sequence −1,5,−7 obeys the affine rule f(j)=−2j+3, whose fixed point is 1. Indeed f(−1)=5,f(5)=−7; in centered coordinates j−1, it multiplies by −2. Its squares are 1,25,49, with difference 24. Neither this signed orbit nor the square projection is an ordinary Collatz trajectory.

Modulo 11,
−2=9=3²=4³=8².
Thus the hinge multiplier is simultaneously the square of one raw Frobenius eigenvalue and a power on BOTH normalized golden eigenlines. It has exact order 5. The two different normalized root orders (5 and 10) are essential; the powered marker identifies the common order-five register, losing the sign on the order-ten line.

Modulo 33, f preserves j mod3, and (−2)^5=−32=1 mod33. The signed hinge extends to the five-cycle
−1 → 5 → −7 → 17 → −31 → −1 (mod33).
In residues 0..32 its first five labels are 32,5,26,17,2, all in the class 2 mod3. On the 33-point norm fiber phase register j, this is a legitimate affine permutation. The actual reflection about center 1 is R:j↦2−j; in centered coordinates it multiplies by −1. Thus R commutes with f, and together they generate C_5×C_2≅C_10 (not a dihedral extension of the five-cycle). The centered residue is the mark making the distinction exact.

Their orbits on the 33 phase labels have sizes exactly 1,2,10,10,10. Proof: the three fixed points of f are j≡1 mod11, namely 1,12,23; R fixes 1 and swaps the other two. On each of the three nonzero-mod11 lanes f has cycles of length5. Reflection multiplies j−1 by −1, which is outside the square subgroup of F_11^*, so every such five-cycle pairs with a different one, giving three ten-orbits. No Hamilton-count symmetry is inferred: the verified global norm-partition H-preserver is C5 of actual vertex rotations for order five, which is a different action on field masks. This calculation only organizes the phase register's potential observer marks. Any H transport requires reading the actual color assignment on it.

## 3. Exact replay
The affine orbit calculation and raw good-reduction counts can be replayed with the integer loops:
```js
let count=1;
for(let x=0;x<7;x++)for(let y=0;y<7;y++)
 if(((y*y+y-x*x*x+x*x)%7+7)%7===0)count++;
console.log(count); // 10
const mod=(x,q)=>(x%q+q)%q;
console.log([3,6].map(x=>mod(x*x+2*x+7,11))); // [0,0]
let seen=new Set(),lengths=[];
for(let j=0;j<33;j++)if(!seen.has(j)){
 let a=[j];seen.add(j);
 for(let k=0;k<a.length;k++)for(let z of [mod(-2*a[k]+3,33),mod(2-a[k],33)])
   if(!seen.has(z)){seen.add(z);a.push(z);}
 lengths.push(a.length);
}
console.log(lengths.sort((a,b)=>a-b)); // [1,2,10,10,10]
```
This finite mechanism elucidates why the reflection observer and the normalized golden clock may be simultaneously marked, but does not supply a universal Hamilton count selector or a Collatz descent theorem.
