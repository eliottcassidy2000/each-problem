# Odd excess completes the sharp tournament support ceiling

Source: [S80 bounded symmetry theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session80_tournament_symmetry_20261027/BOUNDED_SYMMETRY.md). In its notation h>=1 is canonical prime-node height, r=n-2h-1>=0 the excess, s(T) the number of vertices moved by the full automorphism group. The source proves s<=floor(3r/2)+3, sharp at even excess, and explicitly leaves odd excess unresolved.

**Theorem.** For all r,
```
s(T) <= 3 floor(r/2)+3.
```
This improves S80 by one vertex at every odd r and is attainable at every r=2k or 2k+1 and h>=k+1. It is not a claim of attainability at smaller h where n itself might bind.

## Induction
Use the canonical strong-module decomposition; at a prime root quotient stabilizer H preserves actual child types. At a linear root it is trivial. Every automorphism group has odd order, so every nonsingleton vertex orbit has odd size >=3. In a prime quotient, a nonidentity automorphism fixing a vertex cannot move <=5 slots (S80's lemma: it would be a single 3- or 5-cycle, a proper module).

The bound is known for even r by S80. We prove odd r by induction on n, using the strengthened bound for every smaller tournament. Equivalently at odd r the ceiling is 3(n-2h)/2. Choose a deepest child A_j of order n_j and height h_j, q=n-n_j.

At a linear root h_j=h. For even q the child excess is odd, and adding <=q moved outside vertices costs no more than 3q/2. For odd q the child excess is even, and the available extra support is 3(q-1)/2. If q=1 the outside singleton is fixed, and for q>=3 this allowance is >=q. This proves the linear case.

At a prime root h=h_j+1 and q>=2. If h_j=0 then h=1 and odd excess means n even: n>=6 implies n<=3(n-2)/2, while at n=4 odd group order allows only at most three moved vertices, exactly the required ceiling.

Suppose h_j>=1 and H moves j. The j-orbit has odd cardinality >=3 and equal child sizes. We claim n>=6h_j+6. If its size is >=5, n>=5(2h_j+1)>=6h_j+6. If n_j>=2h_j+2, three copies already suffice. The only remaining obstruction would be exactly three copies of a minimal child n_j=2h_j+1 and total n<6h_j+6. Since n is even (odd excess), necessarily n=6h_j+4; the three copies exhaust all but one singleton. There are precisely four quotient slots, the three orbit slots and a fixed singleton. But their triple is a proper module by arc preservation (or S80's prime lemma), impossible. Thus n>=6h_j+6=6h and s<=n<=3(n-2h)/2.

Now H fixes j. The child excess r_j=r-(q-2). If q is even, r_j is odd; the extra allowance is 3(q-2)/2, just as in S80. For q=2,4 the original small-outside cases bound support by 0,3; q>=6 is automatic.

If q is odd, r_j is even. Available extra support is now 3(q-3)/2. At q=3,5, the same S80 lemma makes H trivial and outside support is respectively 0,3 at most. For q>=9, q itself is within the allowance. The sole new case is q=7, where allowance is six. If all seven outside vertices moved, odd group order forces them to form one orbit of size seven: there is no other partition of seven into odd parts >=3. The canonical partition is invariant, so the >=2 outside children must have equal lengths dividing seven; hence all are singletons and H acts transitively on the seven outside slots. Since H fixes j, the seven slots form a proper nontrivial module of the prime quotient. Contradiction. Thus at most six outside vertices move. Every induction case is closed.

## Attainment and recursive symmetry
For r=2k, take S80's k decorated lifts U <- C3[U,C3,1] starting from U=C3, then ordinary lifts C3[U,1,1] until h>=k+1. Its group is C3^(k+1), support 3(k+1). For r=2k+1 take the same tournament and add a single ordered singleton as a separate strong component. The prime height is unchanged, the new vertex globally fixed, group unchanged. This attains the improved bound at exactly the intended odd excess, with arbitrary larger depth.

In the common stable regime, the true support staircase is thus 3,3,6,6,9,9,... rather than 3,4,6,7,9,10,... . The number of moved vertices grows in triple packets for both parities. The phenomenon is a consequence of odd vertex orbits and the canonical module obstruction, not an identification of arbitrary tournaments with cyclic triples. It supplies a tighter finite symmetry-action bank for A000568 near maximal prime depth. The unrestricted class atlas remains open.

Historical cross-index: S79 pointed root-switch ranks retain actual orbit sizes, S77 ternary representations require marked child ownership, S80's size-81 equal-cycle-index regular groups demonstrate the failure of numerical orbit histograms to remember subgroup marks. Here the seven-vertex obstruction comes from a proper module rather than a count coincidence.
