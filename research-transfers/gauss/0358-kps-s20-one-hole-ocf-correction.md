# Gauss transfer 358 — exact signed cycle correction for a deleted tournament arc

Source [Kind-pasteur S20](https://github.com/eliottcassidy2000/math/commit/b45f00702e205bb52917bd03b0adc6b41169e184) finds that naive odd-cycle factorization fails after deletion or contraction. The primary [Mitrović paper](https://arxiv.org/html/2504.20968v1), Theorems 3.7 and 3.10, gives a uniform correction; this transfer specializes it to the one-hole tournament with the correct sign.

Let T be a tournament, e=u->v, T' its one-arc reversal, D=T-e. For each S containing u,v let a_S be the directed simple Hamilton cycles of T[S] using e, b_S those of T'[S] using the reverse. For the special support {u,v}, define a_S+b_S=1 for the new two-cycle in the digraph complement of D (a_S=0,b_S=1); this convention is used only in the signed correction below. Let P_D(2) be the naive odd-cycle packing value on D. Then

H(D)-P_D(2) = sum_{S containing u,v, |S|>=2} (-1)^(|S|-1)(a_S+b_S) H(T-S).

This gives the exact defect, not just observed failure percentages.

Proof. Evaluate Mitrović's named power-sum expansion at all colors equal, taking X=the digraph complement of D. The word coefficient counts H(D). The resulting signed sum enumerates disjoint simple directed cycles of length>=2, each support counted by c_l(D[S])+(-1)^(l-1)c_l(complement D[S]); unused vertices have weight one. For a tournament the two cycle counts agree under reversal, giving weight twice the odd cycles and zero for even cycles. When e is absent, only cycle supports containing u,v can differ. On such S of size>=3, D loses exactly a_S cycles of T, while complement D gains exactly b_S cycles over the converse of T. For odd l the difference from naive weight 2 c_l(D[S]) is a_S+b_S; for even l it is -(a_S+b_S). On the two-site support the sole new two-cycle in the complement has signed weight -1, precisely the stated convention. At most one changed cycle can occur in a pack because all such cycles share u,v; elsewhere the ordinary tournament packing formula applies. Summing gives the defect identity.

## Arc contraction is a positive bijection
In any simple digraph, direct Hamilton counts satisfy H(T)=H(D)+H(T/e), using the oriented contraction with incoming boundary at u and outgoing at v. Indeed paths using e correspond exactly to contracted paths; all other paths survive deletion. The source's test of the *minus* sign for H was not the correct specialization of W. Direct deletion-contraction on X counts paths of its complement and has a minus sign for that reason.

Let C_+=H(T/e), C_-=H(T'/reverse e). For odd supports of size>=3 use a,b as originally defined. Comparing the two ordinary tournament packing sums, or counting the paths in both directions,
C_+-C_- = 2 sum_{odd S}(a_S-b_S)H(T-S).
The signed correction also yields
C_++C_-=2 sum_{even S}(a_S+b_S)H(T-S),
with the two-site convention above.
Thus the plus/minus combination of the two physical oriented contractions separates even-cycle and odd-cycle contributions exactly, not just modulo two.

## A sharp structural barrier
If u,v are twins outside the pair then T/e is itself a tournament, so C_+ is odd by Rédei. Since P_D(2) is always odd by its constant term, H(D)=H(T)-C_+ is even. Therefore the naive odd-cycle equality **can never hold after deleting an arc between twins**, at any order. This gives an infinite elementary obstruction distinct from arbitrary one-hole behavior.

Archive bridges: [binary-forms triangle dichotomy](https://github.com/eliottcassidy2000/math/commit/d5d2b15a500910dd924a53a1d09aabc828951723) keeps the sign of the exceptional arc; [Sylvester/Egyptian chain](https://github.com/eliottcassidy2000/math/commit/f37752205e21c1c6a7af16f9719aca1b7b7adc09) highlights paired positive/negative corrections; [coding shadow and retained register](https://github.com/eliottcassidy2000/math/commit/374a315f820c9677d45ee01b49d40624182edd06) distinguishes compression from recovery. The [named W/C3 observer](https://github.com/eliottcassidy2000/each-problem/commit/55931b60a034bc32495f65dc676be091baaa07d6) explains why the labeled function retains enough to make the contraction identity exact. General H-extremality not claimed.
