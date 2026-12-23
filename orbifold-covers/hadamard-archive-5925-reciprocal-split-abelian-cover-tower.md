# Reciprocal split towers: exact abelian cover degree and asymmetric regular-cover obstruction

Sources: [S5925 simplex/cone ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/simplex_spc_cover_ledgers_20261208/README.md), [S5920 Eisenstein flat quotient](https://github.com/eliottcassidy2000/each-problem/commit/8e53b031ee23980beebf3c7cb3ef76ed8ee2dd2d), [Petersen/Pollock port geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/petersen_pollock_chanpak_20261208/POLLOCK-PORTS.md). The chronological neighbors are the marked sevenfold SCC grade (S5924) and [Singer inverse-pencil orientation cube](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/singer_pencil_mirrors_chanpak_20261208/README.md). The latter distinguishes an independent sign choice from realizable Hamiltonian counts. Here a scalar reciprocal ledger similarly misses the full monodromy.

## Exact general abelian regular cover theorem

For sphere cone orders d_1,...,d_m>=2, put L=lcm(d_i). For each p|L let a_p=max v_p(d_i) and t_p be the number of cone orders attaining it. An abelian regular connected surface cover exists iff **every t_p>=2**. Its minimum degree is
```
L                         if 2∤L or t_2 is even,
2^a_2 L                   if t_2 is odd (necessarily >=3).
```
In the second case the missing 2-primary direction is exactly a second C_(2^a_2), not a single extra binary factor.

Proof: a regular connected cover is a generated finite group with elements of exact respective orders and product one (punctured sphere monodromy, then fill each cycle). Abelian groups split by primes. In the p-primary group all generators have order at most p^a; the group thus has exponent p^a. If the top valuation occurs once, multiplication by p^(a−1) contradicts sum zero. For an odd p and at least two top entries, in C_(p^a) assign each lower-order entry the canonical residue p^(a-b) when b>0, zero otherwise. Assign all but two top entries arbitrarily as units. The last two can sum to any desired residue: over F_p choose neither zero nor the target as the first residue, then lift. A top entry generates the cyclic group. For p=2 with even t_2, assign all but one top entry odd; the remaining entry is odd because the lower entries are even and the prescribed total is zero. Conversely if t_2 is odd, a group with just one cyclic factor of highest exponent has a projection to that factor in which all top entries are odd and all others even. Impossible. Hence it must have two maximal factors, costing at least 2^(2a). In C_(2^a)^2 use three top vectors (1,0),(0,1),(-1,-1), and remaining top vectors in cancelling pairs. The lower entries may use the first factor only, and adjust the third vector by their even sum, preserving its order and the generating first two vectors. Combine the primary constructions; generation of each primary component implies generation of the product by coprime primary projections. This gives exact minimal degree, not just a divisibility obstruction.

A real Euler-integrality example: (4,4,4) has a perfectly good regular abelian cover of degree 16, not degree 8 (nor any cyclic degree). In the orbifold formula χ=−1/4, degree 8 would already give even Euler characteristic, so parity alone is not sufficient for an abelian cover. The two-generator group C4² gives genus 3.

## Infinite split ladders: retain the parent or replace it

Let r=6^t for t>=1. The critical ledger C_t consists of (2,3), then the pairs (2·6^j,3·6^j) for 1<=j<t, then r. It has 2t+1 entries and reciprocal sum 1 by recursive 6-slot replacement. Its minimum cover degree is r, realized cyclically by residues r/d_i (their sum is r, the final residue is 1). Genus is 1+(t−1)r. Replacing r with (2r,3r,6r) continues C_(t+1), of degree L=6r and genus 1+6tr.

Now instead retain r and replace it by (r,3r,6r), omitting 2r. Reciprocal sum becomes 1+1/(2r). Orbifold Euler characteristic becomes −2t+1/(2r). The degree must be divisible by L=6r, but Lχ=−12tr+3 is odd. So every ordinary surface cover has degree at least 2L. The unique max 2-valuation prevents any abelian regular cover, by the theorem.

This degree 2L is attained for every t, by the nonabelian group
```
D_(2^(t+2)) × C_(3^(t+1)),
```
where the dihedral factor has order 2^(t+2). Its cyclic rotation subgroup times the odd cyclic group has order L. Choose exactly two reflections on the 2-primary shore: on initial cone 2 and, when t=1, cone r=6; for t>=2 use the earlier cone 18. These both have 2-primary order two. All other 2-primary elements can be chosen as rotations of their prescribed order, including a full-order rotation at 6r. Choose the second reflection's exponent to ensure product one in the dihedral factor; the reflection exponent does not affect its order. The 3-primary maximum occurs at precisely 3r and 6r, so the odd-primary cyclic construction gives the remaining orders and sum. The last generator has literal order L and spans the rotation subgroup times C_(3^(t+1)); a reflection then generates the whole group. Genus at the sharp degree 2L equals 12tr−2, extending the source's 72-sheet, genus-70 case.

## A genuinely different missing shore

The alternative retained-parent ledger (r,2r,6r), omitting 3r, gives reciprocal sum 1+2/(3r), Euler characteristic −2t+2/(3r) and Lχ=−12tr+4 even. Now the **3**-primary maximum is unique; no abelian cover. Despite passing Euler parity at L, it does not admit a regular cover of degree L or 2L.

Degree L would force a cyclic group because there is a cone of order L. At degree 2L the element of order L generates a normal cyclic index-two subgroup H. Its 3-primary subgroup S of order 3^(t+1) is characteristic in H, hence normal. Outside conjugation acts on S with order dividing 2: identity or inversion.
* If identity, S is central. Transfer to H followed by projection to S is a homomorphism G→S restricting to squaring on S, hence an isomorphism there. Only the cone 6r can have an image of full 3-power order. Product one is impossible.
* If inversion, the square of any outside element belongs to H and commutes with that element. Its S-coordinate must therefore be 1. Consequently every outside element has 2-power order. Only the initial cone 2 has odd-part one. The product-one condition in G/H requires an even number of outside generators. All must lie in H, contradicting generation.

Thus the alternative ledger has **minimum regular-cover degree at least 3L**, although the superficially stronger integrality obstruction vanished. This is not a lower bound for irregular covers, and attainment at 3L is not claimed. The 2- versus 3-shore asymmetry is due to the literal orders and quotient action, not the shared reciprocal budget.

This is the same marked-defect logic as S5924: a scalar sum can be repaired at a small price while a named obstruction persists in the actual carrier. It supplies a general exact abelian comparison reconstruction plus an infinite regular-cover ladder, not a smooth Poincaré or Pollock proof.

## Replay of the explicit ladder (integer group coordinates)

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function order(x,m){return m/gcd(x,m)}
function mod(x,m){return (x%m+m)%m}
for(let t=1;t<=5;t++){
 let r=6**t,ds=[2,3];for(let j=1;j<t;j++)ds.push(2*6**j,3*6**j);
 ds.push(r,3*r,6*r);
 let M=2**(t+1),P=3**(t+1),refl=[0,t===1?2:ds.indexOf(18)];
 const v=(n,p)=>{let e=0;while(n%p===0){n/=p;e++}return e};
 let R=ds.map((d,i)=>[refl.includes(i)?0:mod(M/2**v(d,2),M),+refl.includes(i)]);
 let mul=([a,b],[c,d])=>[mod(a+(b?-c:c),M),b^d];
 let j=refl[1],prod=R.reduce(mul,[0,0]);
 // Product exponent affine in the second reflection exponent, coefficient +/- 1.
 R[j][0]=1;let diff=mod(R.reduce(mul,[0,0])[0]-prod[0],M);
 R[j][0]=mod(-prod[0]*(diff===1?1:-1),M);
 if(R.reduce(mul,[0,0]).some(Boolean))throw Error('dihedral product');
 let C=ds.map(d=>mod(P/3**v(d,3),P));
 C[C.length-1]=mod(-C.slice(0,-1).reduce((a,b)=>a+b,0),P);
 for(let i=0;i<ds.length;i++)if((R[i][1]?2:order(R[i][0],M))*order(C[i],P)!==ds[i])throw Error('order');
 let L=6*r;if(ds.reduce((a,d)=>a+L/d,0)!==L+3)throw Error('reciprocal');
 let chi=(2-ds.length)*L+L+3;if(1-chi!==12*t*r-2)throw Error('genus');
}
console.log('five exact tower levels, orders, products, Euler/genus');
```
