# The cubic directional bank is an integral tournament cube
2026-12-25. Follow-up to [dyadic Prouhet and quantizer obstruction](https://github.com/eliottcassidy2000/each-problem/commit/467eb79f280493dc62a5591dee6cd6886287275a) and the [24-cell / 64-edge converse carrier](https://github.com/eliottcassidy2000/each-problem/commit/a8c030759bfece0078f448742dc231c4ce24c57f). The statements are for linear directional moment records and exact Taylor coefficients, not a lower bound for arbitrary discontinuous encodings or neural-network performance.

## 1. Rotations force the joint register before moments are taken
For position j write U_j=R(j) k_j^{(0)}. An exact uncompressed score is q_t^T U_j/sqrt(d). If one retains all raw-key moments and all position moments separately, that still does not determine the score moments. At positions j=0,1 choose two raw key assignments A=(e1,0) and B=(0,e1), with the same old values (zero). Take one rotary plane with 0<theta<pi/2, hence the displayed projection gate for B=2 can pass. Select q=sqrt(d)*lambda e1. The two exact masses are 1+exp(lambda) and 1+exp(lambda cos theta), different when lambda!=0, even though every separate key and position moment agrees. An identical exact sentinel of key zero and value e1 separates the normalized output. This obstruction persists even if every marginal moment is recorded. It vanishes for this test only when the actual rotation phases or keys are indistinguishable.

Joint rotated moments give a useful bounded-score theorem. For X=q·U/sqrt(d) under the uniform distribution over the old block, |X|<=L, put f(s)=log E exp(sX). Then f'(0)=EX, f''(0)=Var X, and f'''(s) is the third central moment under tilt at s. Since Var_s X<=L² and |X-E_s X|<=2L, |f'''(s)|<=2L³. Hence
     |log E exp(X) - EX - Var(X)/2| <= L³/3.
This is a rigorous error bound for the *full joint rotated* variance rather than a diagonal raw-key approximation. The score variance is q^T Cov(U) q/d, so diagonal alone loses cross-covariance. For values V, the unnormalized numerator's Taylor reads at degree k are E[V U^{⊗k}] contracted against q, not just the block value mean (already at k=1 one needs the joint key/value moment). Position is not a separate additive correction to these joint moments.

## 2. Exact cubic bank and minimal number of directions
Let P(x) be a homogeneous cubic polynomial in d variables, using ordinary integer monomial coefficients. Its real dimension is
     D = d + 2*C(d,2) + C(d,3) = C(d+2,3).
Read P at the following D directions:
- e_i (pure cubes);
- e_i+e_j and e_i-e_j for every i<j;
- e_i+e_j+e_k for every i<j<k.
The first reads recover coefficients on x_i^3. After subtracting those known contributions, each pair supplies a+b and -a+b for a=coeff(x_i²x_j), b=coeff(x_ix_j²). Divide their sum/difference by two to recover both. After subtracting pure and pair contributions, each triple read gives the coefficient on x_ix_jx_k. Thus D directions suffice. No fewer fixed linear directional reads can determine an arbitrary cubic polynomial over R by dimension.

This minimality is realized on actual unweighted key blocks with lower moments equal, not merely formal tensor symbols. Any symmetric cubic tensor T is a real linear combination of pure powers u⊗3 (polarization, or the fact that no nonzero cubic form vanishes on all u). For each term c u⊗3, use the scalar Prouhet pair A={0,3,5,6}, B={1,2,4,7} multiplied by the vector (c/(-48))^(1/3)u. These four-versus-four packets have equal zeroth, first and second moments and tensor difference c u⊗3. Concatenating packets realizes T; each side has equal integer block size, all positions can be named identically, rotary angles can be zero, and a common scaling makes all keys bounded without annihilating T. Thus for fewer than D directional cubic reads, take a nonzero T in their kernel and construct a collision of actual block records with all lower moments equal. At some query the cubic Taylor coefficient differs. This does not say the same pair fools arbitrarily many exact nonlinear exponential evaluations or arbitrary adaptive queries.

The number of scalar joint raw moments through degree two is C(d+2,2), through degree three C(d+3,3). For d=5 these are 21 and 56, with precisely 35 new cubic entries, a direct Pascal boundary C(7,2)+C(7,3)=C(8,3).

## 3. Exact integral defect: one binary bit per named pair
The directional evaluation matrix E in the ordinary monomial coefficient basis is integral. Remove pure terms using the e_i rows by integer row operations. For a pair i<j the remaining rows have the 2x2 block
     [[1,1],[-1,1]].
For each triple row, subtract the appropriate pure rows and the three adjusted plus-pair rows; this isolates its triple coefficient with pivot 1. The pair block has Smith invariants 1,2 (unimodular operations: add first row to second and subtract first column from second). Thus the complete Smith form has D-C(d,2) unit factors and C(d,2) factors 2. The determinant has magnitude 2^C(d,2), and the cokernel is naturally (Z/2)^C(d,2): the two corrected pair reads must have equal parity independently at every named pair. Over characteristic 2 the rank drops by exactly C(d,2). These statements concern ordinary polynomial coefficients; using raw symmetric tensor coordinates with multinomial factors 3,6 is a different integral lattice and changes Smith factors.

This is literally the Boolean cube of labeled tournaments on d vertices. Fix a reference orientation of each unordered pair, then an independent parity defect selects whether that arc is reversed. The map is affine via the reference orientation, and global complement is tournament converse. For d=4 there are six defects, determinant 64 and 64 possible cosets, indexed by the same pair bits as the earlier 24-cell cross-edge bijection. In fact the two maps compose: a cubic integer readout defect determines a named four-site tournament and therefore one antipodal 24-cell cross edge. This is an exact marked set dictionary, not equivalence of metric, rotation, differential or metagraph adjacency. The obstruction is equal parity of pair reads, not a claim that raw network activations lie in an integer lattice.

Table (d, cubic dimension, unit factors, binary factors, determinant):
  2: 4,3,1,2
  3: 10,7,3,8
  4: 20,14,6,64
  5: 35,25,10,1024
  6: 56,41,15,32768
  7: 84,63,21,2097152
These produce exact echoes 3/5, 10, 15, 20, 21, 35, 56, 63, 64 and 84. In d=7, the 21 hidden pair bits leave rank 63 modulo two; 21 and 63 are the earlier threefold Collatz/pair scales, with no dynamical implication. For d=15 the pair count is 105; for d=21 it is 210. The 105 pairing clock of eight names is a different realization of the same number; no automatic isomorphism with these higher-dimensional direction banks.

Finite replay: explicit evaluation matrices in d=1..12 had full rank modulo 1009 (dimensions 1,4,10,20,35,56,84,120,165,220,286,364). The proof above is stronger and establishes the exact integral Smith form for all d.
```python
from itertools import combinations, combinations_with_replacement
for d in range(1,13):
    D=list(combinations_with_replacement(range(d),3))
    dirs=[]
    for i in range(d):dirs.append({i:1})
    for i,j in combinations(range(d),2):dirs.extend([{i:1,j:1},{i:1,j:-1}])
    for i,j,k in combinations(range(d),3):dirs.append({i:1,j:1,k:1})
    assert len(dirs)==len(D)
    p=1009; E=[[v.get(i,0)*v.get(j,0)*v.get(k,0)%p for i,j,k in D] for v in dirs]
    for c in range(len(D)):
        j=next(i for i in range(c,len(D)) if E[i][c])
        E[c],E[j]=E[j],E[c]; u=pow(E[c][c],-1,p)
        E[c]=[a*u%p for a in E[c]]
        for i in range(c+1,len(D)):
            z=E[i][c]; E[i]=[(a-z*b)%p for a,b in zip(E[i],E[c])]
```

Archive lens: [Paley-square rank-two mixed moment lift](https://github.com/eliottcassidy2000/math/commit/52343a4aa53f0e3acc3789718566da8300529c88) reads coordinate mixed moments as coefficients of a finite-field polynomial instead of collapsing them to one scalar. Here integral monomial coefficients and the pair-parity Smith block read a different arithmetic boundary; the construction is explicitly real in its moment lower bound. The [peer's signed two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8) likewise distinguishes literal boundary lines from a determinant, whereas our Smith factors are one 2 per named K_d edge.

Next: use the ordinary monomial lattice at degree four and higher, ask whether a minimal signed directional panel admits simple Smith factors and a hypergraph defect dictionary. This would extend the pair-bit tournament cube to named triples and quadruples without assuming that lower-order marginals suffice.
