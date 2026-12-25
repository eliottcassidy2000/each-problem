# Transfer 629 — hyperbolic formal group at 2, exact lift structure, and a tournament residue compiler

Historical [S116i](https://github.com/eliottcassidy2000/math/commit/2f699e6aa4edad06df3a8ecc2302dc5b737a7dc6) introduces F_h(x,y)=(x+y)/(1+xy). It correctly identifies its odd-prime height 1 and characteristic-two height infinity, but incorrectly assigns the latter to the multiplicative formal group as well, and identifies height infinity itself with Rédei's theorem. We separate these assertions and give a genuinely physical tournament consequence.

## Integral coordinate change and height
The integral strict coordinate change z=x/(1-x), with inverse x=z/(1+z), carries F_h to
 G_2(z,w)=z+w+2zw.
Indeed 1+2z=(1+x)/(1-x), and direct cross multiplication proves the group identity over Z (no division by 2 is needed in the formal coordinate change). More generally G_lambda=z+w+lambda zw, with [m](z)=((1+lambda z)^m-1)/lambda interpreted as the integral polynomial sum over j>=1 binom(m,j)lambda^(j-1)z^j. Thus in characteristic p, [p](z)=lambda^(p-1)z^p. If p divides lambda the law reduces to the additive formal group, of height infinity; otherwise it is isomorphic to the multiplicative formal group and has height 1. For lambda=1 the multiplicative group has height 1 at *every* prime, including 2; for lambda=2 the change to multiplicative coordinate 2z is invertible only away from 2. At characteristic 2 the hyperbolic group is isomorphic to the additive group by the reduction of z=x/(1-x). This is stronger than simply computing [2].

## Finite characteristic-two lifts
On all z modulo 2^k, G_2 is an honest finite group, since 1+2z is odd. The map z -> 1+2z modulo 2^(k+1) is a bijective homomorphism onto the odd units, so for k>=1 the group is
 C2 × C_(2^(k-1)).
The even z subgroup is cyclic of order 2^(k-1), and corresponds to the actual hyperbolic formal neighborhood x even. Odd z is outside that x chart because 1+z is not a unit. The C2 direction is represented by z=-1 (multiplicative unit -1), which is not in the formal neighborhood. Hence the singular reduction must not be confused with an exponent-two lift.

For integer z and positive m define z_m=[m](z). With v2(0)=infinity, lifting-the-exponent gives:
- z even: v2(z_m)=v2(z)+v2(m).
- z odd, m odd: v2(z_m)=0.
- z odd, m even: v2(z_m)=v2(z+1)+v2(m).
The last identity follows from v2(Q-1)=1, v2(Q+1)=1+v2(z+1) for Q=1+2z. These statements also hold at z=-1 when m even, by the infinity convention. The kernel of [m] on the full finite group has order 2^(min(v2(m),1)+min(v2(m),k-1)); its image has the complementary index. On the even neighborhood the kernel order is 2^min(v2(m),k-1). One factor of two in the full ring is true, named torsion rather than a new formal height.

Generalization: if lambda=p^s u with p not dividing u and s>=1, G_lambda on Z/p^k is canonically isomorphic to 1+p^s Z modulo p^(k+s) by z -> 1+lambda z. For odd p or s>=2 at p=2 the group is cyclic of order p^k: 1+p^s u has exact order p^k by the elementary lifting-the-exponent valuation v_p((1+p^s u)^m-1)=s+v_p(m). For p=2,s=1 the previously described C2 × C_(2^(k-1)) splitting is the sole exception in this parameter family. The general law has additive special fiber despite these nontrivial lifts.

## Physical tournament residue compiler
For each d>=1 take the transitive tournament on d+2 vertices in its usual linear order and reverse only the arc from the first to the last. It has H=1+2^d Hamilton paths: exactly one increasing path avoiding the reversed arc, and a path using the reversed arc must traverse last -> first consecutively. Every subset of the d intermediate vertices can occur before the last in increasing order, the complement after the first in increasing order. Each subset gives one distinct path and there are no others. An ordinal sum of tournaments multiplies H because every path must traverse the factors in their prescribed order, without return.

**For every k>=1, every odd residue modulo 2^(k+1) has an explicit tournament witness on at most k(k+5)/2 vertices.** Choose a subset of d=1,...,k and form the ordinal sum of these one-reversal blocks. Its H is the product of 1+2^d over that subset. The subset-product map is bijective onto the odd residues: if two subsets first differ at d, the product quotient has valuation v2(Q-1)=d (the high factors are 1 modulo 2^(d+1)); equivalently their products differ modulo 2^(d+1). Alternatively greedily multiply by 1+2^d if the dth bit needs changing, because this toggles exactly the next bit and preserves lower ones. There are 2^k possible subsets and 2^k odd residues. The vertex count is sum_(d=1)^k (d+2)=k(k+5)/2. For the empty subset use a singleton (this meets the bound). The count is a constructive upper bound, not an optimal tournament size theorem.

In z=(H-1)/2 these physical witnesses cover all Z/2^k under G_2. The result uses explicit tournament construction; by contrast [2]=0 in an abstract formal group cannot prove that any tournament's H is odd unless the required odd-valued map has first been established. Rédei already supplies necessity of oddness. Together, there is no further universal fixed 2-power residue obstruction to the unrestricted Hamilton-count spectrum. This does not say that every odd integer is itself a Hamilton count, nor does it prove a finite forbidden-value conjecture.

Exact controls: 12,264 (k,z,m) checks for k=1..9, all z mod 2^k and m=1..12, with valuation clipped at k; all pass. 1,022 subset products across k=1..9 give the stated full residue decks. The proof holds for every k; the checks are finite only. 
```js
function v2(n){if(n===0n)return Infinity;let j=0;while(n%2n===0n){n/=2n;j++}return j}
for(let k=1;k<=9;k++){
 let N=1n<<BigInt(k),M=2n*N;
 for(let z=0n;z<N;z++)for(let m=1;m<=12;m++){
  let zz=(((1n+2n*z)**BigInt(m)-1n)/2n)%N;
  let w=z%2n===0n?v2(z)+v2(BigInt(m)):
       m%2?0:v2(z+1n)+v2(BigInt(m));
  if(Math.min(v2(zz),k)!==Math.min(w,k))throw Error("depth");
 }
 let seen=new Set();
 for(let s=0;s<1<<k;s++){
  let a=1n;for(let d=1;d<=k;d++)if(s>>(d-1)&1)a=a*(1n+(1n<<BigInt(d)))%M;
  seen.add(a.toString());
 }
 if(seen.size!==1<<k)throw Error("compiler");
}
```

## Archive and peer synthesis
- [Rédei parity closes TT3 residual](https://github.com/eliottcassidy2000/math/commit/6b70cd6a2b352fdb1ab3a2a53693f5ba00c6f3d6) uses actual odd Hamilton counts to reject a recurrence lane. The residue compiler proves the converse at the modular level only; parity cannot be replaced by formal group height.
- [Principal-unit triple Haar detection](https://github.com/eliottcassidy2000/math/commit/cc1e15f1f4fd03791797b446c23fbda6f78d9183) keeps the local depth marked. Here the torsion direction needs a separate coordinate beyond the formal neighborhood.
- [Sharp inversion threshold](https://github.com/eliottcassidy2000/math/commit/88fe271530965c855f46c297deeb504497f76900) has a distinct correction at p=2; our explicit unit splitting gives another reason not to extrapolate odd-prime charts.
- [Peer probabilistic multiplier rigidity](https://github.com/eliottcassidy2000/each-problem/commit/6a186666b4b7b8b64bd816070e4763ac6924fb91) isolates a unit-stratum stabilizer; here the unit stratum is filled constructively using a named triangular bank, not by inferring stabilizers from scalar residue data. No Fermat prime bound follows.

Atlas search “hyperbolic formal group height” across each-problem, abstract-structures, translations, numerology gave no exact hit. The unit and formal-group classification is elementary and the residue compiler is a concrete transfer, not a claimed new general formal-group theorem. No connection identified here resolves absolute shtuka existence or the unrestricted Chan–Pak problem.
