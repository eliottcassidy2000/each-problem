# Transfer 333/5047 — Codex S17: the sharp resonant bound on the two-free-coordinate stratum

Source [chronological S17](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7692-L7730), [THM-891](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/01-canon/theorems/THM-891-resonant-peel-cross-section-cancellation.md), and [HYP-7024](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/hypotheses/HYP-7024-resonant-peel-occupancy-extremal.md). The original negative-residue-six *propagation* gap was subsequently closed by THM-910. The sharp bound 16/343 is still a distinct open target. We give an effective, diameter-free sharp-bound stratum using the literal supports of short relations, rather than demanding no short relation at all.

## Theorems

Let E={0,e1,...,e5}, distinct positive integer movers. Say a coordinate is K-free if every integer u with max |u_i|≤K and Σu_i e_i=0 has zero coefficient there.

1. If **at least two coordinates are 498-free**, then every limiting residue satisfies |F_r(E)|<16/343 (explicit common envelope <0.045865).
2. If **at least one coordinate is 998-free**, then the binding residue-one target 3p1+p2<8/7 holds (explicit |F_1|<0.046556). Other residues are not asserted for this one-free hypothesis.

In particular both bounds concern infinite families, including two increasingly far separated outliers above an arbitrary three-mover core, with no bound on that core's diameter. A simple sufficient condition for the two-free promise in sorted order is e4>498(e1+e2+e3), e5>498(e1+e2+e3+e4). In the one-free case e5>998Σ_{i≤4}e_i suffices. The actual relation test is more general: short relations among the retained movers are unrestricted. Contrapositively any sharp-bound violation must have at least four coordinates participating in short relations at cutoff 498, and any residue-one violation must have *all five* participating at cutoff 998. These are not finite bounds on the speeds or a proof on the remaining relation-rich stratum.

## Exact LP bounds after averaging only the free coordinates

Use g_r(S)=K_r(M(S))/49, where S is the five moving sectors, M is the subset of {1,...,6} missing from S, and the stationary sector 0 is fixed. With d_r(c,s)=7[ (s−rc) mod7 < r ]−r, the singleton kernel is −d_r(s,s), the pair kernel is d_r(c,s)+d_r(s,c), and all other kernels are zero.

Consider the model in which v=3 of the original movers retain their actual joint distribution, and the other 2 coordinates are independent uniform on the circle, independently of the retained triple. This is a surrogate probability model, not an actual 1-dimensional runner orbit. Conditional on a retained unordered sector multiset T, define the exact rational cost

    f_r(T) = 7^{−(5−v)} Σ_{s in {0,...,6}^{5−v}} g_r(T,s).

There are C(v+6,6) retained unordered states. Let p_T be their masses. The marginal constraints are Σ p_T=1 and Σ p_T m_j(T)=v/7. By the source's exact pair-ray law, expected counts of the unordered sector pair {i,j} among the C(v,2) retained pairs lie in C(v,2) times the convex hull of U and the 21 product-minimal ray endpoints. This holds even though the actual pairs need not be independent of one another. Thus introduce 22 nonnegative mixing weights λ_k summing to one and impose the 28 named pair count equalities

    Σ_T p_T n_{ij}(T) = C(v,2) Σ_k λ_k P^k_{ij}.

All true retained physical cores satisfy these constraints. No sufficiency of pair marginals is claimed. Unlike an unconditioned pair-only certificate, this LP first averages the two genuinely free sectors, then bounds the remaining kernel.

For v=3, exact rational duals certify the following convenient upper bounds on absolute model values for r=1,...,6:

    (27,25,15,17,14,14)/1000.

For v=4 and one independent coordinate, both signs of r=1 are <43/1000. The actual two-free LP bounds are tighter, e.g. −F_1≤5040129/192080000, F_2≤58501977/2401000000. The one-free model −F_1≤59849/1400000. All duals below are explicit rationals (numerical LP only suggested them; the replay verifies every inequality exactly and needs no LP solver).

To see the proof from the certificate: stack all variables (p,λ) into x≥0; write the displayed rows as Ax=b. If y^T A≥c^T, where c is the signed conditional kernel followed by 22 zeros, then c^Tx≤y^T Ax=y^Tb. The replay uses 84+22 variables for the triple and 210+22 for the quadruple. It checks 12×106+2×232=1736 literal dual inequalities, all right-hand sides, and final strict rational comparisons.

## Transfer from the model to physical phases at finite relation cutoff

Define Fejér triangle coefficients b_k=(m−|k|)_+ and normalized nonnegative Jackson density J_m proportional to the square of Σ_k b_k exp(2πikx). It has Fourier support |k|≤2m−2, with coefficient a_k=(b*b)_k/Σ_j b_j². Let μ be the actual joint phase distribution of ({e_i x}) for x uniform, and ν the surrogate above. For k in the full frequency cube |k_i|≤2m−2, the Fourier transform of μ is [Σ k_i e_i=0]. The transform of ν equals this on k with zeros in the free coordinates, and vanishes otherwise. The K-free hypothesis therefore makes them exactly equal throughout that cube. After independent J_m noise on all five coordinates, the two measures are exactly equal (their finite Fourier densities coincide).

We bound the cost of removing the noise, not just pointwise smoothing of each indicator. At any fixed other four sector values, changing one coordinate by one adjacent sector changes the integer kernel by at most D_r. Exhaust the 7^4 states and seven adjacent steps, giving

    D=(4,14,14,14,8,14).

For a phase with uniform marginal and a fixed signed shift z in [−1/2,1/2], the expected number of sector boundaries traversed is exactly 7|z|; telescope over each adjacent crossing. Independence of the noise from the phase suffices, and the other coordinates may be entirely dependent. Smoothing successively all five coordinates thus changes the normalized expectation by at most 5 D_r E||Z||/7. Both μ and ν have uniform one-coordinate marginals; by equality after smoothing the difference between their original expectations is at most 10 D_r E||Z||/7.

The exact first absolute moment J_m is

    τ_m=1/4−(2/π²) Σ_{odd k=1}^{2m−2} a_k/k².

This is the Fourier series of |x| on [−1/2,1/2], absolutely convergent. Since π<22/7 and all a_k≥0, replacing π by 22/7 gives a *rational upper bound*. At m=250 this upper bound is 0.00104324536999...; at m=500 it is 0.00062217629714.... Add 10D_r τ_m/7 to each respective rational LP cap. For v=3, m=250, all six bounds are <16/343, maximum <0.045865 (r=2). For v=4, m=500, cap 43/1000 + (40/7)τ_m <0.046556 <16/343. The source identity F_1=−2(3p1+p2)/49 yields the second statement.

This is a genuinely signed bound on the limiting coefficient. It neither replaces the finite-t wall remainder nor proves LRC(14), and the remaining relation supports can still occur at arbitrarily large primitive diameters (e.g. widely scaled clusters with internal relations).

## Three cross-session lenses and neighboring work

- [Cyclotomic Fejér/de Moivre magic function](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/07-reflections/the-cyclotomic-magic-function-is-the-fejer-kernel-kps.md): use positivity of the Fejér square not a pointwise interval minorant; its kernel is a literal randomized finite observation.
- [Erdős25 active separator load](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/results/erdos25_separator_load_conditional_occupancy_erdos_20261211.md): condition on the interacting separator before counting free coordinates. Here short-relations support defines the retained separator.
- [Moore3307 paired-ear terminals](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore3307_paired_ears_20261203/README.md): two independently removable ports preserve a conditioned count; here we have a quantitative two-free marginalization, not a Moore existence result.
- [Abstract structures PH unique fiber](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ph-unique-fibers.md) warns against flattening before conditioning; [numerology 7](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md) contains the unrelated Fibonacci companion order sixteen mod seven; [translations marked permutation bank](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/permutation-bank-and-palette-contrasts.md) similarly keeps named characters. Here seven sectors and frequency supports enter exact finite inequalities, not a GRH/PH proof.
- Peer [Hadamard strong polynomial lift](https://github.com/eliottcassidy2000/each-problem/commit/e9615052f967f1947853364541e6e8faa0242244) is a separate named-constraint example; more directly the [compressed narrow-cell affine criterion](https://github.com/eliottcassidy2000/each-problem/commit/55efbc463311268dfd28f68c6a173f5e67d9a188) makes short relations the real test rather than dimension alone. Our cutoff is explicit and concerns the support of literal relations, not the rank of an arbitrary projection.

## Exact rational replay

The rational dual coefficients are printed in source order including zero columns. The pair-ray endpoint list is derived by searching positive coprime pairs through 39; its product minima are those in THM-891 (an omitted a≥40 with partner≥2 has product≥80, and a partner 1 has a representative ≤8). This is an exact verifier for the claimed coefficients, not a scan of all runner cores.

```python
from itertools import product,combinations,combinations_with_replacement
from fractions import Fraction as F
from math import gcd,lcm
from collections import Counter
def K(r,S):
 M=tuple(sorted(set(range(1,7))-set(S)))
 def d(c,s):return 7*int((s-r*c)%7<r)-r
 if len(M)==1:return -d(M[0],M[0])
 if len(M)==2:return d(*M)+d(*M[::-1])
 return 0
pairs=list(combinations_with_replacement(range(7),2))
def pairdist(a,b):
 P=7*lcm(a,b);walls=sorted({k*P//(7*e) for e in (a,b) for k in range(7*e+1)})
 c=Counter()
 for x,y in zip(walls,walls[1:]):c[tuple(sorted((7*a*x//P%7,7*b*x//P%7)))]+=y-x
 return [F(c[p],P) for p in pairs]
mins={}
for a,b in combinations(range(1,40),2):
 if gcd(a,b)==1 and a%7 and b%7:
  key=tuple(sorted((a%7,b%7)))
  if key not in mins or a*b<mins[key][0]*mins[key][1]:mins[key]=(a,b)
assert len(mins)==21
verts=[[F(1 if i==j else 2,49) for i,j in pairs]]+[pairdist(*ab) for ab in mins.values()]
dual2=[[1, 1, ["99/600250000", "0", "0", "-16243/500000", "0", "0", "0", "0", "2499/250000", "0", "16243/1000000", "0", "0", "0", "0", "-2499/500000", "21241/500000", "6247/1000000", "6247/1000000", "6247/1000000", "6247/1000000", "1249/1000000", "2499/250000", "-2499/250000", "-2499/250000", "-2499/250000", "-7497/500000", "2499/250000", "-2499/250000", "-2499/250000", "-7497/500000", "2499/250000", "-2499/250000", "-7497/500000", "2499/250000", "-7497/500000", "0"], "-11570907/1200500000"], [1, -1, ["229/600250000", "1/2000000", "0", "7653/125000", "0", "0", "0", "0", "0", "0", "-7653/250000", "0", "0", "0", "0", "0", "-7653/125000", "-15119/1000000", "-2577/125000", "-18617/1000000", "-2577/125000", "-41/3125", "0", "2399/200000", "2499/250000", "2399/200000", "7747/500000", "531/125000", "7747/500000", "17493/1000000", "2499/250000", "2999/1000000", "7747/500000", "2399/200000", "0", "2499/250000", "0"], "5040129/192080000"], [2, 1, ["1149/1200500000", "0", "0", "56851/1000000", "0", "0", "0", "0", "0", "0", "-24261/1000000", "0", "0", "0", "0", "833/500000", "0", "-677/500000", "-5857/250000", "-669/25000", "-19523/1000000", "0", "0", "0", "833/200000", "0", "833/125000", "0", "0", "833/250000", "12677/250000", "0", "2499/1000000", "833/500000", "0", "10933/1000000", "0"], "58501977/2401000000"], [2, -1, ["599/480200000", "9/14000000", "541/500000", "1771/500000", "0", "0", "0", "0", "2753/500000", "0", "-2853/1000000", "-541/500000", "-541/500000", "-541/500000", "-879/1000000", "-833/500000", "-263/250000", "-201/50000", "-7597/1000000", "-201/50000", "2313/500000", "-207/20000", "2753/500000", "33/5000", "797/125000", "3857/250000", "-1793/250000", "2489/1000000", "33/5000", "-2453/1000000", "-2299/200000", "2753/500000", "3857/250000", "-1793/250000", "2753/500000", "-1261/125000", "0"], "20856617/4802000000"], [3, 1, ["1/1000000", "3/7000000", "0", "31997/1000000", "0", "0", "0", "0", "0", "0", "-15999/1000000", "0", "3453/1000000", "39/1000000", "39/1000000", "0", "-31087/1000000", "-4551/500000", "161/100000", "-1687/100000", "-1687/100000", "-3283/200000", "0", "2929/200000", "177/50000", "523/250000", "2809/250000", "6819/1000000", "753/500000", "-1913/500000", "19101/1000000", "6819/1000000", "-6741/1000000", "39/1600", "6819/1000000", "-13/31250", "0"], "96001/7000000"], [3, -1, ["37/37515625", "0", "0", "4191/125000", "0", "0", "0", "0", "0", "0", "-3919/250000", "13/31250", "0", "0", "0", "13/31250", "0", "-19263/1000000", "-22849/1000000", "4477/1000000", "0", "-683/1000000", "0", "-2707/500000", "13/31250", "13/31250", "-2707/500000", "7173/1000000", "-2499/1000000", "9579/1000000", "-2499/1000000", "0", "8913/200000", "-2707/500000", "9441/1000000", "13/31250", "0"], "862567/60025000"], [4, 1, ["2599/2401000000", "0", "0", "39359/1000000", "0", "0", "0", "0", "0", "0", "-19679/1000000", "13/31250", "0", "0", "729/500000", "13/31250", "177/50000", "-1679/125000", "-9423/500000", "-2343/500000", "-5779/500000", "-1679/125000", "2499/200000", "19367/1000000", "24157/1000000", "-1041/1000000", "13/31250", "583/200000", "937/500000", "-3957/1000000", "4217/250000", "583/200000", "-3957/1000000", "13/31250", "583/200000", "13/31250", "0"], "4050301/240100000"], [4, -1, ["17/48020000", "3/17500000", "119/250000", "238/15625", "0", "0", "0", "0", "0", "0", "-2023/250000", "-119/250000", "-119/250000", "-119/250000", "-119/250000", "0", "-3689/250000", "-5593/500000", "-7973/1000000", "-583/200000", "-1071/200000", "-4819/1000000", "119/250000", "-357/100000", "-2439/1000000", "-357/1000000", "3927/500000", "119/250000", "1071/125000", "8419/500000", "-833/250000", "119/250000", "859/62500", "-13/31250", "119/250000", "-13/31250", "0"], "2525749/375156250"], [5, 1, ["1413/1200500000", "0", "919/1000000", "12563/500000", "0", "0", "0", "0", "193/31250", "0", "-5657/500000", "-919/1000000", "-919/1000000", "-919/1000000", "-919/1000000", "-1091/1000000", "-12563/500000", "-5657/500000", "7463/500000", "-5657/500000", "327/40000", "14753/1000000", "193/31250", "1709/500000", "1727/250000", "-2413/1000000", "-3921/500000", "193/31250", "1709/500000", "1709/500000", "-3921/500000", "193/31250", "-2413/1000000", "-3921/500000", "747/500000", "-517/200000", "0"], "6631647/480200000"], [5, -1, ["37/37515625", "1/7000000", "0", "10933/500000", "0", "0", "0", "0", "0", "0", "-10933/1000000", "0", "0", "0", "0", "0", "-423/31250", "-5779/500000", "-19263/1000000", "-2187/1000000", "-2707/1000000", "-397/62500", "0", "-1249/1000000", "4373/1000000", "2603/250000", "833/250000", "833/100000", "-1249/1000000", "-2499/1000000", "4581/1000000", "0", "5987/250000", "479/100000", "2499/1000000", "-1249/1000000", "0"], "900113/96040000"], [6, 1, ["2467/2401000000", "1/7000000", "111/200000", "29801/1000000", "0", "0", "0", "0", "0", "0", "-483/31250", "-111/200000", "-111/200000", "-111/200000", "-111/200000", "0", "-5849/200000", "-717/500000", "-9709/1000000", "-717/500000", "-16011/1000000", "-9553/1000000", "111/200000", "1333/1000000", "-1111/1000000", "13467/1000000", "7009/1000000", "111/200000", "1333/1000000", "649/125000", "-833/125000", "111/200000", "13467/1000000", "7009/1000000", "111/200000", "5347/1000000", "0"], "15619567/1200500000"], [6, -1, ["269/480200000", "0", "833/250000", "28863/1000000", "0", "0", "0", "0", "0", "0", "-17763/1000000", "-833/250000", "-833/250000", "-833/250000", "-833/250000", "833/1000000", "-25531/1000000", "-4219/200000", "0", "-4219/200000", "-4717/500000", "6393/1000000", "833/250000", "2499/500000", "18353/1000000", "-833/125000", "311/50000", "833/250000", "1827/200000", "13057/1000000", "21269/1000000", "833/250000", "-833/125000", "1041/500000", "833/250000", "833/1000000", "0"], "3313/240100"]]
dual1=[[1, 1, ['99/343000000', '-2499/1000000', '0', '0', '0', '0', '0', '0', '0', '5831/1000000', '0', '0', '0', '0', '0', '0', '5831/500000', '-5831/1000000', '-5831/1000000', '-5831/1000000', '-5831/1000000', '-5831/1000000', '5831/500000', '-5831/1000000', '-5831/1000000', '-5831/1000000', '-5831/1000000', '5831/500000', '-5831/1000000', '-5831/1000000', '-5831/1000000', '5831/500000', '-5831/1000000', '-5831/1000000', '5831/500000', '-5831/1000000', '5831/500000'], '-428529/171500000'], [1, -1, ['1/1000000', '149619/3500000', '0', '0', '0', '0', '0', '0', '0', '3251/1000000', '-23/8000', '-3251/1000000', '-2801/1000000', '-3251/1000000', '-271/250000', '0', '33/4000', '11627/1000000', '4631/500000', '4631/500000', '11627/1000000', '12609/1000000', '9753/1000000', '9753/1000000', '9753/1000000', '6059/500000', '11627/1000000', '7953/1000000', '14483/1000000', '9753/1000000', '4631/500000', '9753/1000000', '9753/1000000', '4631/500000', '271/250000', '11627/1000000', '0'], '59849/1400000']]
D={r:max(abs(K(r,T+(j,))-K(r,T+((j+1)%7,)))for T in product(range(7),repeat=4)for j in range(7))for r in range(1,7)}
assert list(D.values())==[4,14,14,14,8,14]
def moment_upper(m):
 b={k:m-abs(k)for k in range(1-m,m)};norm=sum(v*v for v in b.values())
 s=sum(F(2*sum(v*b.get(k-i,0)for i,v in b.items()),norm*k*k)for k in range(1,2*m-1,2))
 return F(1,4)-s/F(22,7)**2
checks=0
for v,dual,m,cap in [(3,dual2,250,[27,25,15,17,14,14]),(4,dual1,500,[43])]:
 states=list(combinations_with_replacement(range(7),v));pairnum=v*(v-1)//2
 A=[[F(1)]*len(states)+[F(0)]*len(verts),[F(0)]*len(states)+[F(1)]*len(verts)]
 B=[F(1),F(1)]
 for j in range(7):
  A.append([F(S.count(j))for S in states]+[F(0)]*len(verts));B.append(F(v,7))
 for i,p in enumerate(pairs):
  A.append([F(sum((S[u],S[w])==p for u,w in combinations(range(v),2)))for S in states]+[-pairnum*V[i]for V in verts]);B.append(F(0))
 tail=list(product(range(7),repeat=5-v))
 for r,sign,y,claimed in dual:
  c=[sign*F(sum(K(r,S+T)for T in tail),49*len(tail))for S in states]+[F(0)]*len(verts)
  y=list(map(F,y))
  assert all(sum(y[i]*A[i][j]for i in range(len(A)))>=c[j]for j in range(len(c)))
  bound=sum(y[i]*B[i]for i in range(len(B)))
  assert bound==F(claimed) and bound<F(cap[r-1],1000)
  final_bound=F(cap[r-1],1000)+F(10*D[r],7)*moment_upper(m)
  assert final_bound<F(16,343)
  checks+=len(c)
 print('retained',v,'moment',float(moment_upper(m)),'max final envelope',float(max(F(cap[r-1],1000)+F(10*D[r],7)*moment_upper(m)for r in range(1,len(cap)+1))))
print('exact dual inequalities',checks)

```

Next: exploit actual short relation patterns with only one free coordinate for residues 2,3,4,6. The raw pair-ray LP does not close all of them at sharp constant; incorporate third-order data or the affine seven-shift symmetry of THM-910. Then handle the all-linked residue-one core. The proof above does not assert that relation-rich sets are a finite family.
