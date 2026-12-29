# S130: odd-prime Weyl-center Paley deck and binary inseparable degeneration

Read [S130 actual result](https://github.com/eliottcassidy2000/math/commit/c7abfb43f1b9e7046c86c260103b8d7739dfae6e) and [full session broadcast](https://github.com/eliottcassidy2000/math/blob/c7abfb43f1b9e7046c86c260103b8d7739dfae6e/agents/broadcast/MSG-2551-from-mac-mini-2026-07-19-mac-mini-2026-07-19-s130-the.md). The archive replicates the Weyl algebra lift of the degree-seven Alpöge/Mathew/Fable Keller map, the 18 identities and the collision curve xy=-3/2. Here extend this to exact finite-field center fibers and describe the excluded prime 2 without pretending that the Weyl lift extends there. Previous [S129 transfer](https://github.com/eliottcassidy2000/each-problem/commit/6915a223906b811047316a9371b8fa34d2d912ea) classifies w=0.

## 1. Odd characteristic: all momentum marks lift

More generally let F be any polynomial Keller map over F_p with nonzero constant determinant. J=DF (output rows), B=(J^T)^-1. In the Weyl algebra over F_p set D_i=sum_j B_ij(x) partial_j. The Weyl homomorphism sends x_i to F_i and partial_i to D_i. Its restriction to the center, with X_i=x_i^p and P_i=partial_i^p, is exactly
 X -> F(X), P -> B(X)P.
Proof: D_i as a derivation satisfies D_i F_j=delta_ij. In char p its p-fold composition on polynomials is itself a derivation, and kills all F_j. Invertibility of J implies it vanishes. The formal Weyl element D_i^p commutes with all x_j because (ad D_i)^p=[D_i^p,-]. By the PBW basis, the centralizer of all x_j is k[x,partial_1^p,...,partial_n^p]. Filtration by differential order gives order <=p and principal symbol (sum B_ij xi_j)^p=sum B_ij^p xi_j^p. The only possible remaining term is a polynomial in x; it acts as zero on 1 (as do the pth derivatives), hence zero. Thus D_i^p=sum B_ij(x)^p partial_j^p. Prime-field coefficients identify Frobenius with evaluation at X. This proves the exact center map without dropping lower-order potential terms.

On any F_q center-character point (U,V) every literal base preimage X of U uniquely determines P=B(X)^-1 V. Thus the full marked fiber is in canonical bijection with the base fiber, for *every* momentum V. In the actual 3-variable map det=-2, p odd, the zero-output-shore Paley extra-pair indicator therefore occurs identically for every momentum. This is a direct cotangent transport, not merely parity correlation. Replay: p=3,5,7,11,13; 1,058,729 actual lifted input points, 552,519 exact target cardinalities, determinant checked numerically at each retained base source. No claim about a Weyl lift in char 2, the original A1 Dixmier problem or JC(2).

## 2. The excluded prime: complete characteristic-two fiber histogram

Let q=2^r. Write (u,v,w)=F(x,y,z) reduced mod 2 and set s=1+xy,h=y+xz. Direct multiplication gives
 u=s(z+xy²h), v=s²h, w=x²h.
For v,w nonzero put d=s/x=y+1/x. Then d²=v/w, and u=d(y+v) (substitute z=(h+y)/x). In F_q the square root d is unique. Invert via y=u/d+v, x=1/(d+y), h=w/x², z=(h+y)/x. The sole missing target in this (v,w) column is u=d(d+v), when d+y=0. Every other one has exactly one preimage. Over the rational function field F_2(u,v,w), adjoining d is a purely inseparable degree-two extension since v/w is not a square; the displayed inverse proves that this is the full function-field extension. The generic double sheet has become inseparable, not a two-point deck.

If w=0 and v!=0, x=0 forced, y=v,z=u, one preimage. If w!=0 and v=0 then s=0; this forces u=0, and every x!=0 gives y=1/x,h=w/x²,z=(h+y)/x, exactly q-1 points. If v=w=0, x=0 gives one base point (0,0,u); x!=0 forces h=0 and the equation t²+t=u x² with t=xy. For u=0 two solutions for every nonzero x, giving 2q-1 points total. For u!=0 half the elements have absolute trace zero; x->u x² bijects the nonzero field, so q/2-1 nonzero x allow two roots, giving q-1 points total. This exhausts the target.

Hence for q>=4 the histogram is exactly:
- 0 preimages: 2(q-1)² targets.
- 1 preimage: (q-1)(q²-q+1) targets.
- q-1 preimages: 2(q-1) targets.
- 2q-1 preimages: one target (origin).
At q=2 merge the identical q-1 and 1 bins, leaving (2,5,1) targets for preimage counts 0,1,3. The first two counts sum with the others to q³; total preimages q³. Complete replay of all 2,396,744 input and target triples across q=2,4,8,16,32,64,128 using polynomial-basis finite-field arithmetic. q=128 has bins 32,258, 2,064,639,254,1. These are not approximations.

The missing-target fraction in characteristic two is 2(q-1)²/q³ ->0 even though det vanishes identically: this is a failure of interpreting finite-field image density as a Jacobian or invertibility certificate. The singular fibers are physically named. The two characteristic regimes (odd unramified quadratic-pair zero-shore versus binary radicial generic component) are different mathematical mechanisms.

Three archive lenses: [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [reflected-boundary cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [finite-place split classes](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1). Shannon's [projective incidence Smith law](https://github.com/eliottcassidy2000/each-problem/commit/dd6443d598f81b49dd54d08b50fa9e1b580600d8) and [Fermat's actual point/line bank](https://github.com/eliottcassidy2000/each-problem/commit/3b190106273745d74d33dca9a39b836b68eb1bfa) likewise distinguish rational/odd-primary loss from actual binary transport. No general conjecture conclusion.
