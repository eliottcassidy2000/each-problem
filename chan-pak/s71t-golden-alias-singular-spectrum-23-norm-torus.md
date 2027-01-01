# S71t: golden packing alias, singular values, and the 23-adic norm torus

Source: [complete historical S71t commit](https://github.com/eliottcassidy2000/math/commit/9e28ca545304f34b4e703047d3c140bf559a3dce), read all 15 script/output parts, index, log, broadcast and duplicate inbox. It evaluates only triangles and disjoint triangle pairs, despite terminology suggesting all odd cycles. The real Walsh/complement issue and affine H=3 cases were separated in previous transfers. Here use the full odd-cycle packing polynomial P_T(z)=sum over vertex-disjoint collections of directed simple odd cycles, z^(number of cycles). The odd-cycle formula gives H=P_T(2).

## Exact first alias in the opposite direction

For phi=(1+sqrt5)/2, P_T(phi) determines P_T for n<=8, since deg<=2, constant coefficient 1, and 1,phi independent over Q. In fact P(phi)=1+c2+(c1+c2)phi. At n=9 the evaluation loses even H: take A as an ordered sum of two four-vertex tournaments with two triangles each, and one singleton; B as an ordered sum of three directed triangles. (A four-vertex example is the directed cycle 0->1->2->3->0 with diagonals 0->2,1->3; exactly two cyclic triples.) Cycles cannot span ordered components, so P_A=(1+2z)^2, P_B=(1+z)^3. Their difference P_B-P_A=z(z²-z-1), zero at phi, and H_A=25,H_B=27. Both golden values equal phi^6, both norms 1. This is the minimal order for unequal full polynomials with equal golden value. Padding by ordered singleton preserves it forever. This is not the reverse separation (equal H, distinct golden values) already found in S71s.

## Corrected pentagon spectrum

For the actual cyclic tournament C5, A=R+R², R the cyclic permutation. A A^T=2I+R+R^-1. The golden numbers phi-1 and -phi are eigenvalues of the undirected pentagon adjacency R+R^-1, NOT of A. Actual A has 2 and two complex conjugate pairs (all real part -1/2). Their squared singular values are phi² and phi^-2, each twice, in addition to 4: 2+(phi-1)=phi² and 2-phi=phi^-2. For each complex pair the product is that squared singular value, so the characteristic polynomial of A is (x-2)[(x²+x)²+3(x²+x)+1]. The archived Paley P5 is also not a tournament, because -1 is a square mod5. Thus golden geometry survives as an exact singular-spectrum statement, not as asserted directed eigenvalues.

## 23-adic torus

In R_a=(Z/23^a)[phi]/(phi²-phi-1), the discriminant 5 is nonsquare mod23 (squares of 1..11: 1,4,9,16,2,13,3,18,12,8,6); hence reduction is F_(23²). Norm N(a+b phi)=a²+ab-b². The norm modulo23 is zero iff both coefficients vanish. Over integers, the 23-valuation of a nonzero norm is therefore exactly twice min(v23(a),v23(b)); this applies to full packing golden invariants.

The norm on units R_a^× -> (Z/23^a)^× is surjective: finite-field norm onto F23^×, and every correction 1+23^j c in the target is obtained by multiplying the source by scalar 1+23^j c/2 modulo the next level. Kernel size = (23+1)23^(a-1). The subgroup N=±1 has twice that size. Since phi has norm -1, phi^24=-1 mod23 follows from the field conjugation, and direct two-coordinate multiplication gives order48 mod23 (check phi^16 and phi^24 are not 1, sufficient for divisors of48). Also phi^48=346+368 phi=1+23(15+16 phi) mod529. Binomial lifting forces exact order48*23^(a-1). Consequently phi generates the ENTIRE norm±1 subgroup at every 23-power; phi² generates the norm-one subgroup. This differs from the rational 3/2 clock, whose lift loses a factor23, and provides a genuine quadratic arithmetic analogue, not a theorem about actual Collatz trajectories or Chan–Pak extremality.

Replay:
```js
let a=1,b=0;
for(let j=1;j<=48;j++){[a,b]=[b,(a+b)%529]; if([16,24,48].includes(j)) console.log(j,a,b,a%23,b%23);}
```
Archive auxiliary connections: [two-sheeted cover](https://github.com/eliottcassidy2000/math/commit/4771aa3b3e226bd1428ed129e8570d6c44db4bc2) (field conjugation, not a universal square root probability); [exact bounded resonance bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54098-L54123) (prime power lifting vs finite tests); [Hunter circle-line distinction](https://github.com/eliottcassidy2000/math/commit/049d0e54ae155a30a671382705ea2ff6350a0553) (physical lift distinct from quotient).
