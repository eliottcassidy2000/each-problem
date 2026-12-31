# Transfer 2228: exact fixed-inradius divisor compiler, primitive right-triangle counts and average

Actual [kind-pasteur June16 S2 reflection](https://github.com/eliottcassidy2000/math/blob/4dc8d17fbb4fcbeed739df50da81895b7c1b3a92/07-reflections/the-boat-is-a-doubling-threshold-phi3-gates-the-gas-and-21-is-where-everything-meets-kps.md) read. Its five area=perimeter triangles and five Platonic solids are correctly described as a count coincidence, not a mathematical identification. The following exact integer triangle compiler proves the count without a bounded side scan, generalizes to every rational inradius, and isolates a primitive subfamily whose count is arbitrarily large even for the integer area/perimeter slope family. These are arithmetic results, not a new tournament or Hamilton count law.

## 1. Finite exact divisor chart

For integer-sided nondegenerate triangles, let x≤y≤z denote the three semiperimeter slacks. Then sides are x+y,x+z,y+z, semiperimeter s=x+y+z, Heron area²=sxyz, and inradius squared xyz/s. Fix integer inradius k≥1. An odd perimeter would make the doubled slacks X,Y,Z all positive odd and XYZ=4k²(X+Y+Z), impossible by parity. Hence x,y,z are positive integers.

The condition is exactly xyz=k²(x+y+z); it gives x²≤3k² because x+y+z≤3z and y≥x. Also (xy−k²)z=k²(x+y)>0. Set K_x=k²(x²+k²). The exact identity
(xy−k²)(xz−k²)=K_x
converts the problem to divisors. For each 1≤x≤floor(√3 k), enumerate d|K_x, d≤√K_x; let e=K_x/d. Keep precisely
d≡e≡−k² mod x, y=(d+k²)/x≥x, z=(e+k²)/x.
These conditions are reversible and produce every unordered triangle once. No side-height trial bound is guessed. In particular the procedure is finite with explicit input-derived size; it need not be efficient in log k.

For a general rational inradius r>0, write 2r=a/b in lowest positive integer terms. Use doubled slacks X≤Y≤Z of the same parity. Then integer sides are (X+Y)/2,(X+Z)/2,(Y+Z)/2 and
b²XYZ=a²(X+Y+Z), b²X²≤3a²,
(b²XY−a²)(b²XZ−a²)=a²(b²X²+a²).
Enumerate 1≤X≤floor(√3 a/b), positive divisor d≤√(a²(b²X²+a²)) and reciprocal e; require d,e≡−a² mod b²X and Y=(d+a²)/(b²X)≥X, Z=(e+a²)/(b²X), all same parity. This is again necessary and sufficient, retaining both semiperimeter parities. In particular the finite bound applies to every positive rational area/perimeter ratio r/2.

At k=2, x=1 accepts d=1,2,4, giving slack triples (1,5,24),(1,6,14),(1,8,9); x=2 accepts d=2,4 giving (2,3,10),(2,4,6); x=3 contributes none. Thus the complete list for Area=Perimeter is sides (6,25,29),(7,15,20),(9,10,17),(5,12,13),(6,8,10). Four primitive; last is scale2. No larger unsearched triangle exists.

## 2. Exact right-triangle subfamily and its primitive count

Right triangles in this chart are exactly x=k. Indeed the largest side is y+z and the Pythagorean equality is yz=x(x+y+z). Comparing with xyz=k²(x+y+z) gives x²=k². Substitution y=k+u,z=k+v yields uv=2k². Thus number of integer right triangles of integer inradius k, up to ordering, is exactly τ(2k²)/2 (2k² is not a square).

Sides are (2k+u,2k+v,2k+u+v) and their gcd is gcd(2k,u,v). This is 1 iff gcd(k,u,v)=1: if k is odd, uv has 2-adic exponent1, so u,v cannot both be even; if k even, common factor2 is already tested. Therefore for each prime dividing 2k² its entire power must belong to precisely one of u,v. Counting assignments and dividing by swap gives

**#{primitive right triangles of inradius k}=2^{ω_odd(k)}.**

Here ω_odd excludes the prime2; since 2 is always present in 2k² the swap exactly removes its binary choice. For k=2 this yields one primitive right triangle and two right triangles total, matching the full chart. For all even k=2m, this is already an unbounded primitive count as m acquires distinct odd primes, so the five-triangle coincidence at slope1 cannot be a universal mechanism. The two formulae include all right triangles, not just right triangles obtained by scaling a small fixed list.

Summatory result: for real X≥2,
Σ_{k≤X} 2^{ω_odd(k)} = (4/π²) X log X + O(X).
Indeed 2^{ω_odd(k)}=Σ_{d|k,d odd} μ²(d); swap divisor sums, yielding XΣ_{d≤X,d odd} μ²(d)/d + O(X). The count of odd squarefree d≤t is (4/π²)t+O(√t): expand μ²(d)=Σ_{a²|d}μ(a), only odd a contribute, count odd multiples and sum the absolutely convergent Euler product (1/2)∏_{p odd}(1−p^{-2})=4/π². Partial summation gives (4/π²)log X+O(1). This is an average over inradii, not an asymptotic count for all Heronian triangles.

Exact finite replay:

```js
function rows(k){let K=BigInt(k),R=K*K,out=[];for(let x=1n;x*x<=3n*R;x++){let N=R*(x*x+R);for(let d=1n;d*d<=N;d++)if(N%d===0n){let e=N/d;if((d+R)%x||(e+R)%x)continue;let y=(d+R)/x,z=(e+R)/x;if(y<x)continue;out.push([x,y,z,x+y,x+z,y+z].map(String))}}return out}
console.log(rows(2))
```

Three archive lenses: [octal/Heronian sibling synthesis](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/07-reflections/the-octal-H-spectrum-and-the-triangular-tilecount-mac-mini-S1.md) re-raises the same fixed count; [integral tetrahedral Pell gap](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/integer-tetrahedral-frieze-sharp-pell-gap.md) tracks the actual integer obstruction rather than a real coincidence; [hexagon rational size cutoff](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/integer-frieze-exact-optimal-hexagon-and-rational-size-cutoff.md) likewise converts a geometric constraint to an explicit finite cutoff. The fixed-inradius compiler, right-triangle equivalence and primitive count were independently audited. The rational form follows the same factor identity, and the elementary divisor-sum analysis gives the stated average. None of these arithmetic identities proves the two Hamilton exclusions or the unrestricted Chan-Pak conjecture.
