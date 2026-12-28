# The full FCC Pollock chart has exactly one odd-prime obstruction

Corpus pass 49 (chunk 77). We refine the archive's [FCC prime shell](https://github.com/eliottcassidy2000/math/blob/main/research/hadamard-pollock-affine-cubes-and-fcc-prime-shell.md), [solid chirality register](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-solid-3-to-5-chirality-and-tournament-towers.md), and [primitive lattice section law](https://github.com/eliottcassidy2000/each-problem/commit/b84dd66cb9c4b14351ee1efcd56175cab69a3d4a). The peer's named prime-power affine orbit-lift law motivates counting singular descendants separately from smooth lifts.

Let F(x)=(x³−x)/6, m an integer, G_m(X,Y,Z)=m(X²+Y²+Z²)+XYZ on D3={X+Y+Z even}. The four centered tetrahedral indices m+(±X±Y±Z)/2 use the even number of minus signs. Their tetrahedral sum is 4F(m)+G_m/2.

**Theorem.** G_m/2 takes every residue modulo every prime power except at p=3 with 3∤m, where precisely the residues of 3-adic valuation exactly one are excluded (at modulus 3, all residues occur). Equivalently the p-adic image at 3 for unit m is Z_3^× ∪ 9 Z_3. On every finite composite modulus, combine these conditions by CRT. This is a local theorem, not a representation theorem with positive indices.

Proof:
* At 2 fix X=Y=1 and Z=2z, so G_m/2=m+z+2mz². The difference of values at z,z' is (z−z')(1+2m(z+z')), and its second factor is odd. Thus it is a permutation at every modulus 2^k. This uses precisely a nonzero FCC parity coset, excluded by the all-even cubic overlap with BCC.
* At odd p|m, choose X=Y=1 and Z congruent to the requested value of G_m modulo p. The derivative in Z is 1+2mZ, a unit, so arbitrary lifts exist.
* At odd p∤m scale X,Y,Z by m, and divide G_m by m³. The normalized cubic is H=x²+y²+z²+xyz. For p>3 pin x=1: y²+yz+z²=R−1. The form is nondegenerate, equivalent to a nonzero multiple of y'²+az² with a≠0. Every field element is represented: two sets of (p+1)/2 elements (the scaled squares and the translated negatives of the other scaled squares) intersect. If (y,z)≠(0,0), the y,z derivative pair cannot vanish because its determinant is 3. If (y,z)=(0,0), the x derivative is 2. Thus every residue has a smooth lift. Adjustment of parity is independent of odd-prime conditions.
* At p=3, H≡0 only at the origin: one unit gives 1; two units give 2; three units give their product ±1. The residues 1 and 2 have smooth representatives (1,0,0) and (1,1,0). If H≡0 then x,y,z divisible by 3, whence H is divisible by 9. Set x=3a,y=3b,z=3c; H/9=a²+b²+c²+3abc. This has smooth representative for *every* residue mod 3: use one, two, or three coordinates equal to 1 and the rest zero for residues 1,2,0 respectively. Lifting gives every multiple of 9, with no further obstruction. At each smooth step, a chosen unit derivative uniquely determines one increment while the other two are arbitrary.
* CRT on coordinate congruences gives simultaneous solutions, using modulus 2^(k+1) for the numerator at the prime 2. No bound on absolute coordinates results.

**Exact singular branch count.** For a≥1, let C_a(k,r) count ordered triples mod 3^k with x²+y²+z²+3^a xyz≡r. Take C_a(0,0)=1 and C_a(1,r)=(9,6,12) according to r mod3. For k≥2,
C_a(k,r)=(8,6,12)[r mod3]·3^(2k−2)+27·1[9|r] C_{a+1}(k−2,r/9).
All primitive solutions are smooth; the singular origin has exactly the stated 27-fold lift when dividing by 9. For the original normalized H and r≡0 mod3, the whole count at k≥2 is 27·1[9|r] C_1(k−2,r/9). Thus the hole is a genuine missing valuation rung, not an arbitrary missing residue at each further depth.

**Five-term implication and limitation.** For any fixed integer m≥2 and N, choose t in {2,5}. Since F(2)=1 and F(5)=20≡2 mod3, one choice gives N−4F(m)−F(t) a unit mod3. Then the full five-term chart has an integral solution to the congruence modulo every finite modulus. If 3|m either choice works. This beats the zero-coordinate two-squares chart, which has additional norm obstructions at every inert prime. However, we cannot bound the CRT lift to the tetrahedral coordinate simplex where all four indices are nonnegative. At fixed m only finitely many tuples are positive. A proof of Pollock needs an archimedean shell or a varying-center bound, not another fixed modular sieve. The 3→5 splitting of the solid marks is geometric motivation, not a proof of the conjecture or a Fermat-prime implication.

## Exact replay (JavaScript)
```js
let count=0;
function G(m,x,y,z){return m*(x*x+y*y+z*z)+x*y*z}
for(const q of [2,4,8,16,32,3,9,27,5,25,7,11,13,17,19])
 for(let m=0;m<Math.min(q,9);m++){
  const seen=new Set();
  for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let z=0;z<q;z++){
   if(q%2===0&&(x+y+z)%2)continue;
   seen.add(G(m,x,y,z)%q)
  }
  for(let r=0;r<q;r++){
   let want=q%2===0?r%2===0:q%3===0&&m%3!==0?
      (r%3!==0||r%9===0):true;
   if(want!==seen.has(r))throw Error('image');count++;
  }
 }
function C(a,k,r){
 if(k===0)return 1;
 r%=3**k;
 if(k===1)return [9,6,12][r%3];
 return [8,6,12][r%3]*3**(2*k-2)+(r%9===0?27*C(a+1,k-2,r/9):0);
}
let sc=0;
for(let a=1;a<=3;a++)for(let k=1;k<=4;k++){
 let q=3**k, cnt=Array(q).fill(0);
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let z=0;z<q;z++)
   cnt[(x*x+y*y+z*z+3**a*x*y*z)%q]++;
 for(let r=0;r<q;r++){if(cnt[r]!==C(a,k,r))throw Error('count');sc++}
}
console.log(count,sc); // 1688 360
```
