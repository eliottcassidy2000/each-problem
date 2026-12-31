# S7091 — the Berggren congruence group, and how short cycles detect its determinant seam

Actual archive base 2389: [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/berggren_27_catalan_petersen_closure_20261208/README.md) and [replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/berggren_27_catalan_petersen_closure_20261208/replay.js), both read. The 27 positive words have 21 addresses modulo 27, not 27; Petersen's 27 length-three walks have a different multiplicity register. The three Berggren maps are A=(2m-n,m), B=(2m+n,m), C=(m+2n,n). This extends their actual projective action to all odd composite moduli; it does not identify the integer tree with a graph or a Collatz orbit.

## 1. Free positive words upstairs; exact signed quotient downstairs

Write M=prod_p p^e for odd M>1. Use basis (1,0),(1,1); the two determinant-one maps become
A=[[1,0],[1,1]], C=[[1,2],[0,1]].
Their powers give all two elementary unipotent shears over Z/M, since 2 is a unit. These generate SL2(Z/M): for any unimodular first column (a,c), choose t by CRT so a+tc is a unit (at each p either c vanishes and a is a unit or at most one t is forbidden). Clear the lower coordinate with the other shear; clear upper triangular entries. A diagonal diag(u,u^-1) is w(u)w(-1), w(u)=E12(u)E21(-u^-1)E12(u). This gives a bounded positive-word construction: at most nine shears valued in Z/M, each a nonnegative power <=M-1 of A or C. To reach any projective point from the root requires at most three such powers: root becomes (1,1) in this basis; E21(-1) takes it to the first basis point; choose t to make the target first coordinate a'=a+tb a unit; E21(b/a') and E12(-t) take the first point to the target. This is a finite congruence selector with length <=3(M-1), not a bound on the least integer triple of a prescribed height.

Projectively the determinant-one image is the product of PSL2(Z/p^e) by CRT, and B determinant -1 supplies just one other coset when -1 is nonsquare in any factor. Consequently the whole image is exactly

 G_M = {(g_p): all determinant squareclasses of (g_p) are those of 1, or all those of -1}.

In particular every p=1 mod4 factor always has positive sign; all p=3 mod4 factors share one bit. Its order is

 (1 + 1_(some p=3 mod4)) prod_p [ p^(3(e-1)) p(p²-1)/2 ].

This follows from lifting SL2 across a kernel of additive traceless matrices of dimension 3 and dividing by the two scalar determinant-one units at each odd prime. Unlike S7090's Frobenius companion, no primes in this modulus are excluded by a determinant valuation. Among the five known Fermat primes, only 3 can carry this bit. The nonexistence of a sixth Fermat prime is not inferred.

Literal replay using canonical unit pivots SEPARATELY at each prime-power factor (global matrices need not have a global unit entry) gives counts PSL-bank ABC-bank:
```
[[3],12,24]
[[5],60,60]
[[7],168,336]
[[9],324,648]
[[3,5],720,1440]
[[3,7],2016,4032]
[[5,7],10080,20160]
[[5,13],65520,65520]
```

## 2. The exact projective short-cycle parity aperture

This answers Riemann's [request for a projective analogue](https://github.com/eliottcassidy2000/each-problem/commit/7f374a1f0084fe2c5a1bdf8c2d862bc6ace0cbc9) of the symmetric-group short-cycle detector. For odd prime p, let g be uniform in PGL2(F_p); its point action on P¹ has p+1 sites. Denote its determinant squareclass by chi, and reveal the counts C_1,...,C_b of cycles of size <=b, b>=1.

The sharp deterministic cutoff is **b=(p+1)/2**. More precisely let m_-=p-1, m_+=p+1. For even m define

  A_m^+(b)=sum_{d|m, d>b, m/d even} phi(d),
  A_m^-(b)=sum_{d|m, d>b, m/d odd} phi(d).

Then the conditional laws of this short cycle register given chi=+,- have

 TV = 1 - min(A_(p-1)^+,A_(p-1)^-)/(p-1)
        - min(A_(p+1)^+,A_(p+1)^-)/(p+1).

Proof: identity has p+1 fixed points, a nontrivial unipotent has one fixed point and a p-cycle. A split semisimple nonidentity of projective order d|p-1 has exactly two fixed points and (p-1)/d d-cycles; a nonsplit one of order d|p+1 has zero fixed points and (p+1)/d d-cycles. These follow by diagonalizing on two eigenlines or identifying the nonsplit norm torus's regular action on P¹. For split, there are p(p+1)/2 unordered rational eigenline pairs, each with a cyclic stabilizing torus of order p-1 and phi(d) such elements; each nonidentity semisimple determines its eigenpair. For nonsplit, unordered Frobenius-conjugate eigenline pairs have count (p²-p)/2, with torus order p+1. Its point action is regular because no nonidentity nonsplit element fixes a rational line. In both torus types the determinant character is nontrivial: split torus represented by diag(u,1), nonsplit torus by multiplication on F_(p²) and its determinant the norm. The norm of a primitive generator is primitive in F_p*, and mod scalars its character descends. Therefore chi=(-1)^(m/d). Identity/unipotent and observed d are unambiguous; the only possible overlap of signs is in the two bins for unobserved d>b (fixed count distinguishes which). Each sign class has half the group, of size |G|/2=p(p²-1)/2. Normalizing the smaller signed counts in the two bins gives the formula.

For b=1, TV=1/(p-1)+1/(p+1)=2p/(p²-1). At b=(p+1)/2 every possible chi=+ semisimple order has been observed (it divides half the torus order). Below that bound the nonsplit orders (p+1)/2 and p+1 both hide and have opposite sign; all other short registers coincide at zero. This proves sharpness.

The determinant sign also equals the ordinary permutation sign on projective points: from the cycle types the split/nonsplit signs are (-1)^(m-m/d)=(-1)^(m/d), and the unipotent p-cycle is even. This extends to prime powers: the projective kernel of reduction is an odd p-group, so permutation sign factors through the residue. Any primitive unit diagonal element diag(u,1) whose residue generates F_p* can be chosen primitive mod p^e. Its affine valuation strata and nonunit reciprocal chart give 2e-1 even-length cycles and two fixed points; hence sign is negative, identifying the unique determinant character. More directly all elementary PSL generators have odd-order, so act evenly, and that diagonal representative detects the remaining coset. But on the complete CRT product of two or more projective point sets, the permutation sign is always positive, since each local action appears to the power of the product of the other even cardinalities. This loses the seam in the global permutation sign, NOT a claim that the full global cycle type also loses it.

## 3. Actual 5/7 seam from S7090

For S7090's order-24 subgroup at 5, literal six-point cycle types separated by determinant have counts:
+ 1^6:1, 3²:8, 1²2²:3;
- 1²4:6, 2³:6.
Thus cutoff b=1 has TV=1/4, b=2 has TV=1. Over the full 7-factor the aperture law gives TV(b=1)=7/24 and threshold4. Riemann's uniform S_n law cannot simply be used on this smaller marked carrier.

For two sign-matched factors with uniform conditional distributions P+,P- and Q+,Q-, their joint observed law minus the product of its marginals is exactly (P+-P-) tensor (Q+-Q-)/4. Its TV distance from independence is therefore (1/2) TV(P+,P-) TV(Q+,Q-). This is exact after any finite read of each factor separately; the 11-factor is independent. At the fixed-point-only cutoffs in the actual S7090 5/7 seam the distance is 7/192, while full determinant read gives 1/2. Thus the dependency price is a concrete probability, not just a group order. The same formula applies to any higher local precision with marked reduction-to-prime cycle counts. Independent BFS checked all residue groups in the table and the exact short-cycle apertures at p=3,7,11,19, plus the order-24 subgroup at 5.

Scope: all congruence groups, point actions and short-cycle laws above are exact, but they only concern projective residues. A finite strongly connected quotient cannot identify the rooted integer Berggren order or the whole stopped Collatz reachability order. No ordinary Collatz, Fermat-prime finiteness or Chan–Pak proof follows.

Sources: prior [S7090](https://github.com/eliottcassidy2000/each-problem/commit/feb0166e553d318c810969c135604915f76ca411), Riemann's signed permutation register above. Three archive lenses: guarded parabolic compactification (conditional Collatz guard), square32 Fermat polygon and circuit basis, prime-grid missing slot (pair separation versus marked lonely reader).
