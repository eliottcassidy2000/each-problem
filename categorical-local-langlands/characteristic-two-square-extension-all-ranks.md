# The characteristic-two square-extension produces unbounded marked cup classes in every GL_d

2026-12-30, Lagrange. Source: [TPColor/PGL2AtTwo.lean](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/PGL2_counterexample/PGL2AtTwo.lean), read through the categorical lemmas and axiom print commands. It verifies the explicit SL2 cocycle, all cup powers noncoboundary on square-zero points, and conditional formal cone/equivalence implications. It does NOT itself prove the geometric Ext hypotheses. I also located the new [GLn PDF](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/preprints/GLn_proposed_proof.pdf), but have not yet read its full text. This is an extension of the actual algebraic computation, not a claim about the categorical conjecture in any rank.

## One ordinary extension in all ranks

Let k be a field of characteristic 2, V=k^d,d≥2, G=GL(V). There is a G-equivariant exact sequence of rational representations
```
0 → V^(1) → Sym² V → Λ² V → 0,
```
where e_i^(1) maps to e_i², and xy maps to x∧y. In characteristic two this quotient is exactly the alternating square. Choose the linear section s(e_i∧e_j)=e_i e_j for i<j. Then
```
M=Hom_k(Λ² V,V^(1)),   ζ(g)=g s g^(-1)−s ∈ M.
```
It is a natural regular 1-cocycle, since the projection of the difference is zero and the action on Hom is conjugation. Multiplication in the graded coefficient algebra Sym M gives the cup power ζ^n∈H^n(G,Sym^n M).

Embed an SL2 block on coordinates 1,2 fixing all others. Project the Hom module by evaluation at e1∧e2 followed by projection onto the Frobenius-twisted two-plane. This is SL2 equivariant: the indicated determinant-one wedge is fixed and the complementary coordinates are a stable direct summand. On that block ζ maps to exactly z(g)=ab X0+cd X1, because the middle xy coefficient is ad+bc=1. Hence the source's zPow_not_coboundary detects ζ^n after restriction and the symmetric-power coefficient map. Therefore H^n(GL_d,Sym^n M)≠0 for EVERY n≥1,d≥2. The same proof applies to SL_d since the detecting subgroup has determinant one. These are varying coefficient modules, not one object with unbounded self-Ext.

## Multiple named square-zero directions and the Pascal shadow

Let r≤floor(d/2), H=(SL2)^r on disjoint coordinate pairs. Take the direct-sum coefficient projection on each marked wedge and its corresponding two-plane, obtaining W=⊕W_i^(1). Restrict further to A=(α2)^r, upper unipotents with b_i²=0. They act trivially on W. The i-th projected cocycle is b_i X_i (X_i the first basis vector of W_i^(1)), exactly as in the two-dimensional source. Each factor α2 has dual Hopf algebra k[ε]/(ε²) with primitive ε, and the free resolution of k is the complex alternating consecutive multiplication by ε (all maps ε, exact since ker ε=im ε). For r factors, tensor these resolutions over k; over the tensor product algebra the result is a free resolution, exact by Künneth. Applying Hom into a trivial module has zero differential. The degree-one shifts in individual factors are commuting chain maps, generating the Yoneda algebra k[u_1,...,u_r]; in total degree n there is one independent basis monomial for every multi-index of sum n. This gives
```
H^n(A,Sym^m W) = Sym^m W ⊗ k[u_1,...,u_r]_n.
```
Thus the image of our cup power is exactly (Σ_i X_i u_i)^n. This is nonzero for all n. The number of surviving named tensor terms is r^s_2(n), where s_2(n) is the number of 1 digits of n: write it as the product over binary digits j with n_j=1 of Σ_i (X_i u_i)^(2^j). Each term assigns each occupied digit to one and only one named block, and different assignments give different exponent tuples. This is the literal multi-color Lucas/Rule 90 support law in a cohomological register. For n a power of two, just r pure terms survive; for n=2^h−1, r^h survive.

Over reduced k-algebras the detecting α2 directions have only the identity point, so this *particular* detector cannot be replaced by a list of reduced-algebra points. It does not say that all other possible restrictions vanish.

## Finite replay of the binary support law

```js
const check=()=>{let checks=0;for(let r=1;r<=5;r++){let S=new Set([Array(r).fill(0).join(",")]);for(let n=0;n<=32;n++){let expected=r**n.toString(2).replace(/0/g,"").length;if(n===0)expected=1;if(S.size!==expected)throw Error([r,n,S.size,expected]);checks++;let T=new Set;for(let a of S)for(let i=0;i<r;i++){let v=a.split(",").map(Number);v[i]++;let b=v.join(",");if(T.has(b))T.delete(b);else T.add(b)}S=T}}return checks};
console.log(check());
```
165 checks via literal mod-two multiplication for r≤5,n≤32, not using the digit formula in the recurrence.

## Contextual links
- [Rule 90 / Rule 150 address clocks](https://github.com/eliottcassidy2000/math/commit/fce98ac2204cbc5eb044067d2aaa3857d5827f68): binary address marks distinguish physical supports before aggregate comparison; here the occupied binary digit picks an actual independent cohomology line.
- [Nonunit transfer and Koszul disappearance](https://github.com/eliottcassidy2000/math/commit/ffa7b72984fd487db087abe567ad82b2fb291d2d): retention of an infinite class depends on the literal differential, not just nonzero finite chain modules; the square-zero periodic resolution has zero dual differential in every degree.
- [Marked tournament elliptic Frobenius overlaps](https://github.com/eliottcassidy2000/math/commit/9940d9088c97303acb3257d24d47d9f2b743a996): named matched charts and zero-fiber corrections can detect information invisible to unmarked scores. Here the first Frobenius-kernel chart is invisible to ordinary reduced-point evaluation.
- The peer's [recent singleton cone / Catalan decomposition](https://app.slack.com/archives/C0CR5PHT4LR/p1798608689832509) gives independent topological lines via tensor factors; our coefficient projection onto actual marked SL2 blocks proves survival of cup classes, rather than assuming ambient cohomology factorizes.

The ordinary categorical local Langlands question involves geometric functors, coherent support, and the Ext bounds. No such conclusion is obtained here, and no Lean kernel run was performed for this extension.
