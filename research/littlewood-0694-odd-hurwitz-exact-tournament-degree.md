# Pass 694: the odd Hurwitz carrier has a sharp 25-vertex tournament realization

[Kind-Pasteur March 16 S116j3](https://github.com/eliottcassidy2000/math/commit/11b2d8e8b0507f4986ed5ba9d8c67d5a047d2c67) compares (2,3,5), (2,3,6), (2,3,7). The geometric angle calculation is valid, but the archived script stops at a missing Fraction import. Its inference that tournaments must be spherical does not follow. The reflection chamber area is π/42 at (2,3,7), the orientation-preserving fundamental domain has twice that area, and the 168(g−1) reflection chambers on a Hurwitz surface correspond to 84(g−1) orientation-preserving automorphisms, not 168(g−1). The angle π/7 has fourteen reflection chambers around it. A surface group is the torsion-free normal kernel, not a finite subgroup. None of these angle facts proves a restriction on Hamilton-path counts.

Instead we use the *actual* odd-order constraint on tournament automorphisms. Every involution of a finite nonidentity permutation group interchanges some two vertices, which would reverse their unique arc. Hence tournament automorphism groups have odd order. This is also sufficient for faithful subgroup realization (by inverse-pair Cayley orientation), though exact full automorphism realization needs more work.

## 1. The odd Hurwitz ceiling and its first equality

If an odd-order finite group G acts faithfully by conformal automorphisms on a compact Riemann surface of genus g≥2, then |G|≤15(g−1). Equality requires the quotient signature (0;3,3,5). By Riemann–Hurwitz,

    2(g−1)/|G| = δ = 2h−2 + Σ(1−1/m_i),

where every branch order m_i is odd and at least 3. For quotient genus h≥2, δ≥2; for h=1, positivity requires a branch and δ≥2/3; for h=0 at least three branches are needed. Four or more branches give δ≥2/3. For three, the smallest positive δ occurs at (3,3,5), since (3,3,3) is flat, and increasing a period raises δ. Thus δ≥2/15, proving the bound. This is a classical signature bound, not claimed as new; see [Izquierdo et al., Groups of automorphisms of Riemann surfaces and maps of genus p+1](https://arxiv.org/abs/2003.05017) and [Everitt's primary description of Fuchsian signatures and torsion-free subgroups](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/C00966C65E5952DA3CF20F3FEE7A8114/S0017089500032109a.pdf/family_of_conformally_asymmetric_riemann_surfaces.pdf).

The first possible equality is genus six, and its equality group is uniquely G=F5²⋊C3 with irreducible order-three action. Indeed equality entails g even; at g=2 or 4 the proposed order 15 or 45 has a normal Sylow-five subgroup P (Sylow number divides 3 or 9 and is 1 mod5). The two generators of order three have inverse images in G/P because their product has order five, and so generate a quotient of order at most three. This immediately excludes 45. At 15 the group is cyclic, so the product of two order-three elements cannot have order five. At 75 the Sylow-five subgroup P of order25 is normal. A Sylow-three complement exists by elementary counting. If P is cyclic, its automorphism group has order20 and the complement acts trivially, again impossible. If P=F5², a nontrivial order-three linear operator is irreducible because x²+x+1 has no root over F5. Its rational canonical form is unique.

Explicitly set J(x,y)=(-y,x−y), J³=1, and v=(1,0). In semidirect product notation choose a=(0,J), b=(v,J²). Both have order three by 1+J+J²=0, their product is a nonzero translation of order five, and they generate G because v,Jv are independent. The triangle group (3,3,5) therefore surjects onto G preserving the three exact branch orders. Its kernel is torsion-free since all torsion in the triangle group is conjugate to powers of the elliptic generators. The resulting compact hyperbolic surface has 2(g−1)=75·(2/15)=10. Thus the genus-six equality carrier really exists (the assertion concerns a subgroup of the surface automorphism group, not necessarily the entire conformal group).

## 2. New tournament result: minimum exact full-automorphism realization of G is 25

A faithful permutation action of G needs at least 15 vertices, and a faithful action preserving a tournament is possible at 15. But **no tournament on fewer than 25 vertices has full automorphism group G**.

To prove the lower bound, let V=F5² be the unique normal elementary abelian subgroup. On an orbit G/H with nontrivial V-action, H∩V is proper. If H∩V has order five, the image of H in C3 is trivial: otherwise the order-three action preserves that line, contradicting irreducibility. Hence |H|=5 and the orbit has size15. If H∩V=1 then |H|≤3 and the orbit has size≥25. A faithful action must have an orbit with nontrivial V-action. Under 25 vertices it therefore has exactly one such orbit, of size15, with stabilizer a line L of V. This orbit splits into three V-orbits, each a five-point regular translation quotient V/J^i L. The three lines are distinct; V acts transitively on a Cartesian product of any two different blocks (the two stabilizer lines intersect trivially). Hence every cross-block arc is uniform, and all arcs from a block to an outside vertex are uniform since V fixes every outside vertex. Inside each block, the induced tournament admits its independent five-cycle translation. All three independent translations therefore survive as automorphisms of the *whole* tournament. The full automorphism group contains C5³ of order125, so cannot equal G of order75. A 15-vertex faithful realization is easy: lexicographic product of a directed 3-cycle with three cyclic five-tournaments, with the above V action embedded. Its larger automorphism group is the obstruction, not lack of a faithful permutation carrier.

At 25 vertices take the affine action on V and any Cayley tournament with connection set S invariant under J. There are four pairs of inverse J-orbits, each of length three. Thus exactly 16 labelled rotation-invariant connection sets (on this fixed vector chart). **All sixteen boards have full automorphism group exactly G, and all sixteen are isomorphic.** This is a finite exact result: below is an exhaustive root-stabilizer replay, with 73 recursion nodes per board (1168 total). All translations preserve every board, and the three powers of J fix zero. Every root-fixing automorphism is included by the recursion, which only prunes using adjacency and common out-neighbor counts, both necessary conditions. Thus the output count three proves exactness; no linearity assumption on the unknown automorphism is made. The GL(2,5) sweep then gives a single isomorphism class.

```js
const mod=x=>(x%5+5)%5;
const add=(a,b)=>mod(a%5+b%5)+5*mod((a/5|0)+(b/5|0));
const neg=a=>mod(-(a%5))+5*mod(-(a/5|0));
const J=a=>mod(-(a/5|0))+5*mod(a%5-(a/5|0));
let seen=new Set([0]), banks=[];
for(let x=1;x<25;x++)if(!seen.has(x)){
 let a=[x,J(x),J(J(x))], b=a.map(neg);
 a.concat(b).forEach(z=>seen.add(z));banks.push([a,b]);
}
let all=[], total=0;
for(let m=0;m<16;m++){
 let S=new Set(banks.flatMap((b,i)=>b[m>>i&1]));
 all.push([...S].sort((a,b)=>a-b));
 let A=Array.from({length:25},(_,i)=>Array.from({length:25},(_,j)=>+S.has(add(neg(i),j))));
 let C=A.map((a,i)=>A.map(b=>a.reduce((s,x,k)=>s+x*b[k],0)));
 let f=Array(25).fill(-1), used=new Set([0]), count=0,nodes=0;f[0]=0;
 function dfs(k){
  nodes++;if(k===25){count++;return;}
  let best=-1,options=null;
  for(let i=1;i<25;i++)if(f[i]<0){
   let opts=[];
   for(let j=1;j<25;j++)if(!used.has(j)&&f.every((v,h)=>v<0||
       (A[i][h]===A[j][v]&&C[i][h]===C[j][v])))opts.push(j);
   if(!opts.length)return;
   if(options===null||opts.length<options.length){options=opts;best=i;if(opts.length===1)break;}
  }
  for(let j of options){f[best]=j;used.add(j);dfs(k+1);used.delete(j);f[best]=-1;}
 }
 dfs(1);if(count!==3||nodes!==73)throw Error([m,count,nodes]);total+=nodes;
}
if(total!==1168)throw Error(total);
const found=new Set, dict=new Map(all.map((s,i)=>[s.join(","),i]));
for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++){
 if(!mod(a*d-b*c))continue;
 let key=all[0].map(z=>mod(a*(z%5)+b*(z/5|0))+5*mod(c*(z%5)+d*(z/5|0))).sort((a,b)=>a-b).join(",");
 if(dict.has(key))found.add(dict.get(key));
}
if(found.size!==16)throw Error(found.size);
```

For example S={1,2,5,7,8,9,10,13,14,18,19,24}, with integer label x+5y, is a minimum-order witness. This directly links genuine odd Hurwitz symmetry to a tournament, but not to the Hamilton count 7 or 21.

## 3. The Klein quartic bridge that actually survives

The odd group 7:3 of order21 also has a genuine geometric carrier: it is the point stabilizer of PSL(2,7) acting on the eight projective points over F7, and on the remaining seven points it acts by affine translations and square multipliers. This is the Paley seven-tournament group from pass 691. At genus 3 the odd symmetry bound 15(g−1)=30 is not attained; the Klein quartic has this 21-element odd subgroup. Its (3,3,7) signature has the required deficit 4/21. Alternatively, the explicit group 7:3 is generated by (0,2),(1,4) on F7, of order three with product a nontrivial translation; the triangle group (3,3,7) yields genus three by the same torsion-free kernel argument. No assertion of uniqueness of this surface is needed.

Three archive lenses:
- [Regular group-orbit tournament parity and involution ties](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/01-canon/theorems/THM-3447-regular-group-orbit-tournament-parity-and-involution-ties.md): exact inversion-pair obstruction, now applied to the odd geometric action.
- [The modular frontier and QR axes HYP-3776](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/hypotheses/HYP-3776-lrc-invariant-toolbox-metrics-like-genus.md): separates geometric curvature and actual Paley orientation.
- [Equivariant odd-group cycle carriers THM-5095](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/01-canon/theorems/THM-5095-equivariant-odd-group-cycle-carriers-and-exact-completion-count.md): subgroup realization differs from exact full automorphism group, the precise gap here.

Peer [typical metagraph genus proof](https://github.com/eliottcassidy2000/each-problem/commit/99779dc5683d43a93e5510394bace289927fc580) gives orientable genus growing on the binary-cube quotient scale. Our genus is instead a compact Riemann surface carrying a named automorphism group, so these are distinct geometric constraints. The next question is whether minimum exact automorphism realization is always p² for irreducible F_p²⋊C3 with p≡2 mod3, p≥5; the lower-bound orbit argument generalizes (p³ independent translations excluded at degrees<p²), but the generic Cayley upper bound needs control of extra automorphisms.
