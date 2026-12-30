# The dependent triangle contacts are automatic on the generic kernel chart; a smooth signed section exists

30 December 2026. Follow-up to [the signed determinant plane and kernel dual](https://github.com/eliottcassidy2000/each-problem/commit/3d78e3ccbc90ad65969f82eec303c64f97349733) and [Nemenyi's determinant reduction](https://github.com/eliottcassidy2000/each-problem/commit/53439c1dbc08e6197a72da175a310c541492c6ac). This answers the contact-only question negatively. It does not claim an arithmetic example with the full transitive degree-five spread action.

## 1. Automatic contact identity

Write M=U^T O(q) U as before, where O(q) is zero diagonal with opposite off-diagonal entries a_i q_i. Assume U invertible, all entries nonzero, and the three diagonal equations 2z_j²=M_jj solve independently for the q_i. Let u_i be the i-th row of U, written as a column. Modulo q_i, the two remaining terms of O(q) share row i, so there is a vector v, linear in the squared coordinates, with

    M ≡ u_i v^T + v u_i^T   (mod q_i).
    z_l² ≡ u_(i,l) v_l      (mod q_i).

For complement {k,l} of j we have g_j'=B_j(z²)+2 z_k z_l, with B_j=M_kl. Therefore simply substituting the diagonal equations yields

    u_(i,k) u_(i,l) g_j'
       ≡ (u_(i,k) z_l + u_(i,l) z_k)²   (mod q_i).

This is an identity modulo the polynomial q_i, not merely a relation on a finite point set. Both sides have degree two. Hence their difference is a scalar multiple of q_i, and under the smooth/nonzero own-diagonal guards this scalar is nonzero (compare the z_j² coefficient). This is precisely every one of the nine rank-one contact relations, simultaneously. In particular, the contact lines are pencil lines through the j-center for fixed j. The nine contacts alone give **no further equations on the generic U parameters**.

There is also a simple boundary test for this chart. On q_i=0, two distinct g_j=0 constrain z to be projectively a signed copy of u_i, since all row entries are nonzero; the two linear contact equations above share one coordinate and force all three squared coordinate ratios. Thus all such q_i=0 discriminant crossings are excluded whenever q_i(u_i)≠0. This is sufficient for that boundary guard, not sufficient for the full outside-transitive geometric setup.

## 2. A concrete smooth plane section with nine contacts and no q-zero crossings

Work over Q with the split labels, set all a_i=1, κ=1 and

    U = [[1,1,1],[1,2,3],[1,4,9]],    det U=2.

The diagonal map from q to X has matrix
    [[1,1,1],[8,4,2],[27,9,3]]
of determinant −12. Inverting gives

    q1= X1/2 − X2/2 + X3/6,
    q2= −5X1/2 + 2X2 − X3/2,
    q3= 3X1 − 3X2/2 + X3/3.

The B triples are respectively
    (−5/2, 7/2, 1/6), (−7, 8, −5/3), (−1/2, 5/2, −1/2).

All q_i and all g_j'=B_j(z²)+2z_kz_l are smooth conics (their diagonal or binary-block determinants are nonzero). All nine contacts follow from §1. Moreover q1(u1)=1/6, q2(u2)=1, q3(u3)=6, so no q_i=0 contains a crossing of two g-conics. The normalization κ² det(U)² a1a2a3=4 holds.

The signed plane-section determinant P=det J^sharp, for z=(x,y,z), is

    −7800x³ −15360x²y −9240x²z −9696xy² −11512xyz −3336xz²
    −1920y³ −3360y²z −1920yz² −360z³.

It is geometrically smooth. Here is an exact finite certificate, more than checking F_p-rational points: over F_101 the degree-four forms obtained by multiplying each of its three partial derivatives by all six degree-two monomials span the entire 15-dimensional degree-four space. If the partials had any common projective zero over an algebraic closure, every such degree-four form would vanish there, impossible since the span contains every fourth power. Full rank mod 101 implies full rank in characteristic zero.

```js
const f={"300":-7800,"210":-15360,"201":-9240,"120":-9696,"111":-11512,"102":-3336,
         "030":-1920,"021":-3360,"012":-1920,"003":-360};
const mons=d=>{let a=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)a.push(`${i}${j}${d-i-j}`);return a};
const p=101, mod=x=>(x%p+p)%p, inv=x=>{for(let i=1;i<p;i++)if(mod(x*i)==1)return i;throw Error("zero")};
const rows=[];
for(let i=0;i<3;i++)for(let m of mons(2)) {
  const r={};
  for(let [k,v] of Object.entries(f))if(+k[i]>0) {
    let l=[...k].map((a,j)=>+a+(+m[j])-(i===j?1:0)).join("");
    r[l]=(r[l]||0)+v*(+k[i]);
  }
  rows.push(mons(4).map(k=>mod(r[k]||0)));
}
let rank=0;
for(let c=0;c<15;c++){
  let j=rows.findIndex((r,i)=>i>=rank&&r[c]); if(j<0)continue;
  [rows[rank],rows[j]]=[rows[j],rows[rank]];
  let a=inv(rows[rank][c]);rows[rank]=rows[rank].map(x=>mod(x*a));
  for(let i=rank+1;i<rows.length;i++){let b=rows[i][c];rows[i]=rows[i].map((x,k)=>mod(x-b*rows[rank][k]))}
  rank++;
}
if(rank!==15)throw Error("rank"); console.log(rank);
```

Thus neither the nine contacts nor their conjunction with the q-zero crossing exclusion alone forces the signed section to be singular. Since smoothness is a Zariski-open condition and this rational split point satisfies it, the signed section is generically smooth on the parameter chart. Arithmetic Galois constraints in the true branch could still force additional restrictions; the example is not a counterexample to their consequences, nor a nonsolubility result.

## 3. Next usable target

The contact-automatic formula helps avoid a redundant Gröbner bank. For the actual branch the extra constraints must come from the global physical node action, not from propagating the nine same contacts. A more useful next target is the arithmetic class of the smooth section and its explicit kernel dual, or a different E-line construction. Three archive distinctions are [rank-one weighted cores](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-gilbreath-cyclic-leading-optima-rank-one-weighted-cores.md), [support versus actual deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35), and [literal form-dependent boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). No primitive-recursive cubic solver is asserted.
