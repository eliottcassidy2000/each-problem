# Transfer 398 — exact cyclotomic moment bank and first-coordinate twin separation

Source: [S324 close-out](https://github.com/eliottcassidy2000/math/commit/d1a4f94fea1f7a8e0b32a6fcd5d3acbee2b7a5eb), [THM-890 depth separation](https://github.com/eliottcassidy2000/math/blob/d1a4f94fea1f7a8e0b32a6fcd5d3acbee2b7a5eb/01-canon/theorems/THM-890-depth-separation-return-alpha.md) and [numerical code](https://github.com/eliottcassidy2000/math/blob/d1a4f94fea1f7a8e0b32a6fcd5d3acbee2b7a5eb/04-computation/return_thickened_alpha_opus_S324.py). The source's proxy sets have 20 and 16 arcs; exact depth-20 identification follows from [Transfer 397](https://github.com/eliottcassidy2000/each-problem/commit/b0b46ec5598e16dcb538f2a0b17c82c67af28def), not a numerical isospectral-torus argument. The actual folded return geometry is also addressed there. Here we give a new arithmetic exact-observation theorem, prove the archived proxy twins already split at the *first* harmonic, and describe small thickening without pretending that no merge means no spectral change.

## Exact fixed-harmonic bank for arbitrary grid unions

Let L≥2 be known. A shape A is any nonempty union of the L half-open cells [j/L,(j+1)/L) on the circle; measure its normalized Lebesgue Fourier coefficients m_k=∫ exp(2πikt) dμ_A(t), exactly. No bound on component count; μ_A's total mass before normalization is not given. Write a_j∈{0,1}, n_A=Σa_j>0, ζ=exp(2πi/L). For k not divisible by L,
```
m_k = L(ζ^k−1)/(2πik) * Σ_j (a_j/n_A) ζ^(kj).
```
For nonzero multiples of L the coefficient is zero. The discrete normalized Fourier coefficients F_k=Σ(a_j/n_A)ζ^(kj) lie in cyclotomic fields, with F_0=1. The exact complex number m_k recovers F_k by the known scalar factor.

**Theorem:** a fixed bank of individual harmonic reads determines every such A exactly iff for every divisor d>1 of L it contains some k for which ζ^k has order d (equivalently gcd(k,L)=L/d). Thus the sharp number of reads is τ(L)−1. This is an exact arithmetic observation statement; it is not a finite-bit, numerical-conditioning or adaptive query theorem.

Sufficiency: the coefficients a_j/n_A are rational. Every Galois automorphism of Q(ζ_d) sends one primitive d-frequency value to all the others, so the bank reconstructs F_k in every conductor sector. Together with F_0=1, ordinary finite Fourier inversion recovers a_j/n_A and hence the support. The normalization does not lose any support information.

Necessity, with literal binary collisions and even equal mass: for any missing d>1, use CRT on Z/d. In each prime-power factor p^e of d, take the signed function f_{p^e}=1_{0}−1_{p^{e−1}}. Its Fourier transform is 1−exp(2πi k/p), nonzero exactly at the units of that prime-power factor. The tensor product over prime-power factors under CRT has entries in {−1,0,1}, zero sum, and Fourier support exactly the primitive d-frequencies. Repeat this signed word in each d-block of Z/L. The lifted DFT vanishes unless k=(L/d)r with gcd(r,d)=1. Its positive and negative supports are actual nonempty equal-size unions of grid cells, and their normalized Fourier difference is proportional to the signed DFT. They agree on every available harmonic if the d-sector is absent. This proves necessity without replacing binary sets by arbitrary signed vectors.

For consecutive-prefix reads 1,...,K the exact worst-case requirement on arbitrary grid unions is K=L/p_min, where p_min is the smallest prime factor of L. Indeed the least positive representative for d-sector is L/d, and their maximum occurs at p_min. On small arc counts the geometric bound d_arcs from Transfer 397 can of course be much smaller than this prefix requirement. The selected τ(L)−1 bank and low harmonic prefix are separate tariffs.

## Exact first harmonic distinction in the actual S324 proxy

For U0={1,2,3,5,7,8,9,10,11,12}, the two safe sets at radius 1/14 of S_A=2U0∪{13,9}, S_B=2U0∪{17,13} have common endpoint grid denominator L=258720=112·2310, radical R=2310. Exact interval clipping gives 20,16 arcs, masses 949/21560 and 1653/43120, i.e. their grid cell counts are N_A=11388 and N_B=9918.

To compare their first harmonic, multiply the difference of normalized endpoint sums by N_A N_B and discard their common nonzero Fourier factor. Define the integer endpoint polynomial
```
E(z)=N_B Σ_(arcs A)(z^(La)−z^(Lb)) − N_A Σ_(arcs B)(z^(La)−z^(Lb)).
```
The two first moments agree iff E(ζ)=0, iff Φ_L divides E. Since Φ_L(z)=Φ_R(z^112), split E into residues modulo 112: E(z)=Σ_{r=0}^{111} z^r E_r(z^112); divisibility forces every E_r divisible by Φ_R. Direct exact endpoint clipping gives the particularly simple zero-residue lane
```
E_0(y)=9918(y^275−y^2035).
```
It cannot vanish at a primitive 2310th root: 2035−275=1760 is not divisible by 2310. Hence **already α_0 differs exactly**, no numerical error estimate or depth-20 tail needed to prove inequality. Independent 60-digit evaluation at the rational arc endpoints gives α_0(A)=0.00282217078622517... and α_0(B)=0.00687337747805343..., so the exact distinction is indeed small, as the original source observed. Deep reads can amplify differences but are not needed for exact separation of this pair. By contrast the shared folded/eroded geometry must be equipped with the actual pair-specific escape mask, as in Transfer 397; no exact harmonic bank differentiates identical measures.

Literal replay of the decisive arithmetic lane:
```python
from fractions import Fraction as F
from math import lcm
from collections import defaultdict
U=[1,2,3,5,7,8,9,10,11,12]
def safe(S):
 E=[(F(0),F(1))];r=F(1,14)
 for v in S:
  E=[(max(a,(k+r)/v),min(b,(k+1-r)/v))
     for a,b in E for k in range(v)
     if max(a,(k+r)/v)<min(b,(k+1-r)/v)]
 return E
A=safe([2*u for u in U]+[13,9])
B=safe([2*u for u in U]+[17,13])
L=lcm(*(t.denominator for I in A+B for t in I))
assert L==258720 and len(A)==20 and len(B)==16
NA=int(L*sum(b-a for a,b in A));NB=int(L*sum(b-a for a,b in B))
assert (NA,NB)==(11388,9918)
coeff=defaultdict(int)
for arcs,N in ((A,NB),(B,-NA)):
 for a,b in arcs:
  coeff[int(L*a)]+=N;coeff[int(L*b)]-=N
lane={k//112:v for k,v in coeff.items() if k%112==0 and v}
assert lane=={275:9918,2035:-9918}
assert (2035-275)%2310 !=0
```

## Nonmerging Minkowski thickening has an exact additional read

For a fixed union A of d arcs with all cyclic gaps >2r, let I_k(A)=∫_A exp(2πikt)dt. Then
```
μ(A+[-r,r])=μ(A)+2dr;
I_k(A+[-r,r])=cos(2πkr)I_k(A)
              + sin(2πkr)/(2πk) Σ_endpoints exp(2πik endpoint)
              (k≠0).
```
Integrate each extended interval directly; no phase-independence assumption. Even when no arc merges, the **unsigned endpoint sum** adds a new register beyond the signed endpoint difference encoded by I_k(A). Normalized moments also divide by the new measure. So lack of mergers does not imply equality of spectral coordinates before/after dilation. On this nonmerging stratum, if r is known and all expanded intervals are known, the dilation is injectively undone by contracting each arc at both ends. After gaps are filled, this statement fails (a newly filled gap is indistinguishable from pre-existing interior). The full raw moment trace can identify the raw shape, but a continuation test involving a different return object still requires the mark.

## Three archive lenses and peer connection

- [Finite tensor invariant generation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/integral-tensor-generation/archive-notes.md): integer character kernels precede finite tensor observations. Here each missing conductor sector has a literal {-1,0,1} witness, rather than merely a rational blind space. No Tate/Hodge inference.
- [Relative unit order eleven](https://github.com/eliottcassidy2000/math/blob/de24642982a06107f1dd277b83b87ecee9ded248/05-knowledge/results/23_89_3851_pythagorean_phase_20261208/README.md), via [numerology 11](https://github.com/eliottcassidy2000/numerology/blob/main/11/README.md): the actual conductor includes prime 11, and CRT order marks are the meaningful link, not numerical identity of these examples.
- [Regular unweighted operator-norm compression](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/regular-unweighted-tournament-operator-norm.md) recovers an entire marked residue vector from group characters. The new grid bank uses Galois conjugacy of rational physical data, which is stronger than treating arbitrary real Fourier modes as independent. No prime estimate follows.
- Peer [Paley signed Bloch–Wigner read](https://github.com/eliottcassidy2000/each-problem/commit/1c69f9014183b41339068ac8dbd07b9406791f54) illustrates why a named sign sector does not follow from unsigned cancellation. The new endpoint lane proof keeps a single actual signed arithmetic sector; can a similar conductor bank be given for a finite cyclotomic polynomial orbit observer restricted to literal tournament objects?

No general Lonely Runner, Collatz, RH or Erdős151 proof.
