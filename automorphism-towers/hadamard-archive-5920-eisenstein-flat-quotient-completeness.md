# The flat (2,3,6) sphere seam: complete automorphism groups at 3 and 7

Source: [S5920 three curvatures on one Riemann sphere](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/riemann_sphere_triangle_signature_20261208/README.md). The source contrasts flat affine holonomy with its trace-indistinguishable diagonal reduction. Here its integral translation lattice produces a complete classification of the ordinary automorphism group of every finite normalized ideal quotient. This is actual finite affine group recursion, not a halting encoding or an absolute shtuka.

Let E=Z[ω], ω²+ω+1=0, u=−ω. In the source flat chart A(z)=−z, B(z)=ωz+1. AB fixes ω. Set w=z−ω, then A(w)=−w−2ω, B(w)=ωw−2ω, AB(w)=u w. Removing the rotation from A produces translation −2ω; rotating that translation generates the full ideal 2E. Every word stays in 2E⋊⟨u⟩. Thus the actual flat affine group is this semidirect product, and the normalized translation lattice obtained by dividing w by −2ω is E⋊C6.

For a nonzero proper ideal I, R=E/I and d=ord_R(u), define G_I=(R,+)⋊⟨u⟩. Then d=2 for I=(1−ω), d=3 for I=(2), and d=6 everywhere else. Indeed u−1=ω² is a unit, u²−1=ω²−1 is associated to 1−ω, and u³−1=−2. The Eisenstein prime above3 is ramified and 2 is inert.

## 1. Ordinary Aut, all ideal quotients

For every I:
```
[G_I,G_I] = (R,+),   Z(G_I)=1.
Aut(G_I) ≅ (R,+) ⋊ N_I,
N_I = R^× ⋊ C2 if d∈{3,6} and I=bar I,
      R^× otherwise.
```
In the C2 case its action on units is complex conjugation. Thus |Aut G_I|=|R| |R^×| times two exactly in the displayed case.

Proof: the commutator with u is multiplication by u−1, a unit, so the translation subgroup is intrinsic. A central element must act trivially on translations (so has trivial rotation, by the definition of d) and its translation part must be fixed by u, hence is zero. Any automorphism induces an additive isomorphism T on R and sends the cyclic generator to (b,u^e) for e a unit modulo d. The only e are ±1 (one value when d=2). The relation requires T(ux)=u^e T(x). For e=1, because R is cyclic as E-module, T is exactly multiplication by a unit t∈R. For e=−1 distinct, T is multiplication by t followed by complex conjugation: T(f(u))=f(u^-1)t, so it descends bijectively iff bar I=I. To see necessity rigorously, t=T(1) must generate R as E-module, since f(u^-1) ranges over all R; hence t is a unit. The kernel condition is exactly bar I=I. Conversely all such maps satisfy the relation. Every b is permitted because Σ_{j=0}^{d−1}u^(ej)=0, from u^e−1 a unit. Inner translations account for every b since multiplication by 1−u^e is invertible; these inner maps form the normal additive factor. This proves the ordinary automorphism formula, not merely the normalizer of a marked subgroup.

**The normalized quotient is already complete iff I=(1−ω), or I is either prime ideal above 7.**
For I=(1−ω), R=F3,d=2,|R^×|=2: G=S3. For I=(2), R=F4,d=3 and N=F4^×⋊C2 order6: G=A4 and Aut G=S4. In the remaining cases d=6. If I=bar I, completeness would require |R^×|=3, which occurs only for I=(2) (prime norms ≥3, multiplicative cardinality of units). If I≠bar I, some split prime ideal over p≡1 mod3 occurs, with p≥7; |R^×|≥p−1, and equality to6 requires that prime over7 alone to occur. It has R=F7, G=AGL1(F7) of order 42 and is complete. Any additional prime-power factor increases the unit count. Both roots ω=2,4 mod7 give generators u=5,3 of F7^×. The finite affine groups are abstractly isomorphic, but **inversion of the named rotation is not an automorphism within either single split chart**; it exchanges the conjugate ideals. The complete 42 group is therefore a literal arithmetic/geometric occurrence, distinct from σ(20)=42 or the Hoffman–Singleton shell, not evidence for a finite Fermat-prime cutoff.

## 2. Bad-prime lattice comparison and Frobenius

The original w chart reduces to 2R⋊⟨u⟩, not necessarily G_I. At odd ideals (2 invertible) the two agree by normalization. At I=(2^a), normalized translation R has 4^a elements but physical unrescaled translation 2R has 4^(a−1). Hence a two-bit discrepancy at every positive 2-adic level:
* a=1: original C3, normalized A4.
* a=2: original A4×C2 since the order-six rotation acts on 2R through order three, normalized centerless order96 affine group.
* a≥3: original faithfully acts on translations; its action is that on E/(2^(a−1)), so it is isomorphic to G_(2^(a−1)).
This quantifies the datum lost by splitting diagonal and affine charts at the bad prime: dividing by2 before reducing does not commute with reduction.

At inert p≡2 mod3 the residue field F_(p²) has Frobenius equal to conjugation, so the two rotation sheets are exchanged internally. At split p≡1 mod3 each F_p residue has trivial field Frobenius; inversion is between prime ideals rather than within the single chart. At p=3, the rational ideal (3) is square of the ramified prime ideal, and E/(3) has a nilpotent ε=ω−1 with ε²=0. Conjugation sends ε→−ε, whereas Frobenius x↦x³ kills ε. So the ramified integral lift retains exactly a conjugation direction absent in the residue Frobenius. This is a concrete local comparison in the spirit of the earlier golden-eigenvalue problem at5, not a construction of cross-prime absolute geometry.

## 3. Exact finite normalizer checks

The following direct GL2(F_p) enumeration checks commutation and inversion of multiplication by u on E/(p), with matrix [[0,1],[-1,1]]. Here rational-prime ideals are conjugation-stable, even when the ring splits or is ramified.
```js
function mod(x,p){return (x%p+p)%p}
for(let p of [2,3,5,7,11,13]){let inv=0,comm=0,gl=0;for(let a=0;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++){if(mod(a*d-b*c,p)===0)continue;gl++;let au=[-b,a+b,-d,c+d],ua=[c,d,-a+c,-b+d],uia=[a-c,b-d,a,b];if(au.every((v,i)=>mod(v-ua[i],p)===0))comm++;if(au.every((v,i)=>mod(v-uia[i],p)===0))inv++;}let exp=p===3?6:p%3===1?(p-1)**2:p*p-1;if(comm!==exp||inv!==exp)throw Error('normalizer');console.log(p,gl,comm,inv)}
```
Counts for p=2,3,5,7,11,13: normalizer halves 3,6,24,36,120,144 each. At the split prime ideals above7, each additive carrier dimension is one, every linear automorphism is scalar, and no distinct inversion occurs. All-order assertions follow from the module proof, not finite search.

Three archive roots: S5920's actual −2 commutator despite trace2, the old golden matrix vs scalar-line comparison at5, and the S5903 higher integral overlap (the actual finite intersection instead of scalar index). Kaczynski S170's orientation character supplies the parallel of retaining a conjugation sheet, while the 42-point second shell in the Moore50 chart is a separate structural occurrence. No classification of later automorphism rungs or encoding of halting is being claimed.
