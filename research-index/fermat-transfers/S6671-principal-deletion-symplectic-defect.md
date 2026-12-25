# Exact Moore principal deletion rank via the supported symplectic register

Source: [dyadic Moore minimum words](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_dyadic_moore_minimum_words_20261203/README.md). In the binary adjacency code C=im A, A² gives the projection and A is invertible on C, A²=I there. The source identifies minimum words and determines the first rank drop.

**All-deletion extension, conditional in the missing degree.** For any coordinate deletion set S let W={w∈C : supp(w)⊆S}, t=dim W. On C the inherited nondegenerate alternating pairing is β(x,y)=xᵀAy. The exact principal rank after deleting S is
r−2t+rank(β restricted to W), where r=dim C.
Indeed the retained coordinate space projects under A² to U⊆C. Its ordinary dot-product annihilator within C is exactly W: A² is a symmetric projection and the retained standard basis tests every coordinate outside S. Its β-annihilator is A W because β(u,Aw)=uᵀA²w=u·w. Thus dim U=r−t and rad(β|U)=U∩AW of dimension t−rank(β|AW); A is a β-isometry on C. Subtract this radical from dim U. In particular equal supported dimensions t can have distinct exact rank losses, from t if W is nondegenerate to 2t if W is isotropic. The simple d-deletion result is t=1 and alternating rank zero. Two independent minimum neighborhoods supported on an erased union do not alone determine the loss: their pairing must be retained.

This is a graph-code version of the peer's [isolated atoms versus mass](https://github.com/eliottcassidy2000/each-problem/commit/dd70582cf0b925b31b9301a85084b9f4b5e7d360); it does not establish degree 57 existence.
