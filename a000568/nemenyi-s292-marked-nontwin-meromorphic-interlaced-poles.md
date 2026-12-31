# S292: marked non-twin generating function and interlaced poles

[Actual S292](https://github.com/eliottcassidy2000/math/commit/8f1dd304f7c8920f0d10551d9f9af4d0db988c3f) gives the Mersenne factor in the marked-edge non-twin count. The full analytic continuation separates the twin subtraction from the Burnside correction.

Let n=m+2, and let T_n count ordinary tournament isomorphism classes with one distinguished unordered vertex pair; orient the pair by its tournament arc. Let U_n count these marked objects where the two endpoints are twins, meaning identical directions to every other vertex. Normalize both by A_n=binom(n,2)2^binom(n,2)/n!. Write F(x)=Σ_(m≥0)(T_(m+2)−U_(m+2))/A_(m+2) x^m. Then F is meromorphic on the finite plane, with simple poles at 1,2 and poles at 4^r,2·4^r of exact order 3r+1 for r≥1.

## Literal marked Burnside
An automorphism cannot swap the pair endpoints because it preserves their arc. Thus its restriction to the remaining m vertices has only odd cycles. Take a nontrivial odd cycle partition λ with support s, cycle count c, defect d=s−c, internal pair loss B and centralizer z, as defined in [S291](https://github.com/eliottcassidy2000/each-problem/commit/1025593f694766ecca5b72096941d314f9ce9735). Include the empty bank s=d=B=0,z=1. The marked Burnside contribution to T_n/A_n is
  (m)_s 2^(-B-d(m+2-s))/z.
There are m-d orbits of exterior vertices; making endpoints twins identifies their two arc choices on each orbit, imposing precisely m-d independent binary equations. The contribution to U_n/A_n is the same multiplied by 2^(-m+d). This is the literal Mersenne factor, with no assumption that marked edges are distinct quotient neighbors.

Set
  G_d(x)=Σ_(λ: defect d) [s! 2^(-B-2d) x^s/(z(1-x/2^d)^(s+1))].
Summing falling factorials gives the exact identity
  F(x)=Σ_(d even ≥0) [G_d(x)−2^d G_d(x/2)].
The factors 2^d do not harm local normal convergence: d≤s, B≥s(s−1)/3, and all large-support denominators on a fixed compact set are bounded below by 1/2. Summing the resulting bound over at most 2^s partitions of s is finite. This justifies the Taylor identity for |x|<1, followed by meromorphic continuation away from the isolated pole sets.

## Sharp interlacing
G_0(x)=1/(1-x), so the poles at 1 and 2 have normalized coefficients +1 and −1. For d=2r>0, the unique maximal support is r triples, s=3r, z=3^r r!, B=3r²−r. All other terms have strictly smaller order. Therefore at x=4^r,
  lim (1-x/4^r)^(3r+1) F(x) = (3r)! 2^(3r²−3r)/(3^r r!).
At x=2·4^r the corresponding coefficient is −2^(2r) times that value. The two pole sets never intersect. First pairs: at 4,8, order4 with coefficients +2,−8; at 16,32, order7 with +2560,−40960. In particular the twin subtraction is not an analytic correction with the same pole locations: it inserts an interlaced ladder.

The only d=2 sector is λ=(3), whose coefficient is (m)_3/3 × 2^(-2-2(m−1)) = (m)_3 4^(-m)/3. With C_m=(m)_3 4^(-m)/3,
  F_m=1−2^(-m)+C_m(1−4·2^(-m))+O(m^6 16^(-m)).
The error follows from retaining the entire d=4 sector and bounding the remaining analytic series on any circle of radius strictly between 16 and 64. The d=4 shifted twin sector has radius 32 and is also within the stated error. No claim about multi-edge surplus or the simple quotient is needed.

Source lenses: [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033).
