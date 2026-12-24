# Nov10 Opus S90: exact Monsky cubic-nullity distribution of uniform tournaments

Archive pass 136/5413, index 5285. Inherit [THM-5125](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5125-residue-tournament-model-heegner-domination-and-cycle-gas-identities.md), which interprets the cubic nullity in cycle-packing parity and (for Legendre tournaments in the specified prime class) the known Monsky 2-Selmer dictionary. Here the actual finite random-tournament law is reduced to a symplectic affine matrix ensemble, counted exactly through all moments, and its limiting law is Hermitian. No actual prime-factor Selmer distribution assumption is imported.

Let T be a uniformly random labelled tournament on n vertices; all edge orientations independent fair. Work over F2. With adjacency A, define M=A+diag(row parities), K=dim_F2 ker(M²+M+I). Let d be n-1 for odd n and n-2 for even n, and put m=d/2. Then K is even, and K/2 has the following exact finite distribution.

## 1. The symplectic quotient and uniform measure

Put e=(1,...,1), V=e^perp under the standard dot product. We have

    M e=0,  M^T e=(n-1)e,  M+M^T=J+I  over F2.

The restriction of the dot product to V is alternating because x dot x=sum x_i=0 there. For odd n it is nondegenerate; V complements span(e). For even n its radical is span(e), and W=V/span(e) is nondegenerate. For odd n set W=V. Then dim W=d and M induces an operator L on W obeying

    L+L* = I,

where star is adjoint for the symplectic pairing B. The cubic kernel on the full space equals the cubic kernel on W in dimension: for odd n the excluded line has M=0, and for even n the quotient outside V has M=1, the removed line M=0. The cubic polynomial f(x)=x²+x+1 equals1 at both0 and1. Any vector in ker f(L) lifts uniquely to ker f(M) inside V in the even case by subtracting f(M) of its lift (a multiple of e). Thus there is no spurious boundary nullity.

The law of L is uniform on the affine set {L:L+L*=I}, of cardinality 2^(d(d+1)/2). Indeed changing tournament bits adds an arbitrary symmetric matrix C over F2 with C e=0: off-diagonal entries are the chosen flips, and its diagonal is their row sum. Such matrices correspond to symmetric bilinear forms annihilating e. For odd n their restrictions exhaust all symmetric bilinear forms on W by extending with e in the radical. For even n they exhaust these forms on W as well: extend a symmetric form from V/span(e) to all of F2^n/span(e), then lift. The restriction map is linear surjective, so all fibers have identical cardinality. On W, C is selfadjoint iff B(x,Cy) is symmetric, giving the stated affine size. Consequently the exact distribution is identical for n=2m+1 and 2m+2.

The restriction L to its cubic kernel defines an F4 vector structure, with omega acting by L, because x²+x+1 irreducible over F2. Let R=K/2 be that F4 dimension, 0<=R<=m.

## 2. Exact moment formula and finite distribution

For integers q>=r>=0 define F(q,r)=product_{i=0}^{r-1}(4^q-4^i), with F(q,0)=1, and F(q,r)=0 for r>q. It counts ordered independent F4 vectors. Write

    Sp(m)=2^(m²) product_{i=1}^m (2^(2i)-1),
    U(s)=2^(s(s-1)/2) product_{i=1}^s (2^i-(-1)^i).

These are the orders of symplectic and unitary groups, respectively (derivations below). Define

    Herm(r,s) = [r choose s]_4 * F(s,s)/U(s),
    Emb(m,r,s)= Sp(m)/Sp(m-s) *
             product_{i=0}^{2(r-s)-1} (2^(2(m-s)-i)-2^i)

with Emb=0 if 2(r-s)>m-s. The sum of moment F(R,r) over every affine operator L is exactly

    J_r = 2^((d-2r)(d-2r+1)/2)
             sum_{s=0}^r Herm(r,s) Emb(m,r,s).                 (1)

Thus all probabilities are recovered by the integer backward triangular recurrence

    C_m=J_m/F(m,m),
    C_r=(J_r-sum_{q>r} C_q F(q,r))/F(r,r), r=m-1,...,0,
    Pr(R=r)=C_r / 2^(d(d+1)/2).                               (2)

Here C_r counts actual affine matrices, not just possible kernels.

**Proof.** An independent F4 r-frame of ker f(L) is an injective F2 map phi:F4^r -> W intertwining multiplication by omega with L. Its pulled-back alternating form b must satisfy b(omega x,y)+b(x,omega y)=b(x,y). Such forms correspond bijectively to Hermitian forms over F4 (possibly degenerate):

    h(x,y)=b(x,omega y)+omega b(x,y), b=Tr_{F4/F2} h.

Direct substitution using omega²=omega+1 gives h(omega x,y)=omega h(x,y), h(x,omega y)=omega² h(x,y), h(y,x)=conj h(x,y); conversely tracing a Hermitian form gives an alternating form satisfying the identity. The alternating rank is twice the Hermitian rank, as their radicals coincide: trace zero against both y and omega y forces h(x,y)=0. If Hermitian rank is s, first choose its radical of F4 dimension r-s (Gaussian count), then a nonsingular Hermitian form on that quotient. Every nonsingular Hermitian form is congruent to the identity: some vector has norm1 (if all self-values vanish, a nonzero mixed value and a scalar multiple give a vector with trace1), then split its orthogonal complement and induct. Thus the second count is GL_s(F4)/U(s)=F(s,s)/U(s), proving Herm.

To count isometric embeddings of its trace alternating form, split the domain into a 2s-dimensional symplectic subspace and a radical of dimension 2(r-s). Symplectic frames in W give Sp(m)/Sp(m-s) choices for embedding the nondegenerate part. Select an ordered isotropic frame for the radical in its orthogonal complement: the span of i vectors has orthogonal complement size 2^(2(m-s)-i), from which its own 2^i points must be excluded. This gives Emb. If too many isotropic vectors are requested the count is zero.

For each embedding, prescribe L on its image U of F2 dimension2r by the known multiplication-by-omega action. This prescription is compatible with the affine relation precisely by the pulled-back form condition. It extends: the bilinear form B(x,Ly) has prescribed columns for y in U; its prescribed transpose entries follow from B(x,Ly)+B(y,Lx)=B(x,y); consistency on U is exactly the compatibility condition. The remaining complement-complement bilinear entries have one free symmetric choice per pair including diagonals, hence 2^((d-2r)(d-2r+1)/2) extensions. Count all embeddings and extensions to obtain (1). Each operator with kernel F4 dimension q contributes F(q,r); solving gives (2).

Group orders used above are elementary: choose the first nonzero vector of a symplectic basis (2^(2m)-1 choices), its partner pairing to1 (2^(2m-1) choices), then a symplectic basis of their orthogonal complement; iterate to obtain Sp. For the unitary group, a unit vector in F4^s has an odd number of nonzero coordinates, so there are (4^s-(-2)^s)/2=2^(s-1)(2^s-(-1)^s) choices, then choose an orthonormal basis of its orthogonal complement; iterate to obtain U.

## 3. Two simpler exact corollaries

Every nonzero x of W belongs to the cubic kernel iff y=Lx is independent of x over F2 and Ly=x+y. All 2^d-2 independent y give compatible prescribed action on span(x,y); each has probability 2^(-2d+1) by the same extension count. Thus

    E |ker f(M)| = 1+(2^d-1)(2^d-2)2^(-2d+1) -> 3.

This includes d=0 by the zero term.

At maximal cubic nullity K=d, L itself is an F4 structure on W. All its associated Hermitian forms are nonsingular and isometric, so the symplectic group acts transitively with unitary stabilizer U(m). Therefore

    Pr(K=d) = Sp(m)/[U(m) 2^(m(2m+1))]
            = 2^(-m²) product_{i=1}^m (1+(-1)^i 2^-i).

This prices the extremal symmetry sector precisely, not just the cubic determinant test.

## 4. Limiting law equals random Hermitian nullity

Fix r. For each compatible alternating form on the 2r-dimensional frame domain, choose independent image vectors successively with given pairings. At stage i there are exactly 2^(d-i) vectors satisfying the i required independent linear equations under B; at most 2^i are in the previous span. Thus its embedding count is asymptotic to 2^(2rd-r(2r-1)) as d->infinity, and never exceeds that quantity. The extension probability is precisely its reciprocal. There are exactly 2^(r²) Hermitian forms (r binary diagonal entries and r(r-1)/2 F4 upper entries). Therefore

    E F(R,r) <= 2^(r²) for all m, and -> 2^(r²).

For a uniform random M0×M0 Hermitian matrix over F4, a fixed r-dimensional F4 subspace is in the kernel with probability 2^((M0-r)²-M0²); the independent frame count is F(M0,r), so these moments have the same bound and limit.

The moments determine the limiting probabilities: set B_r=E [R choose r]_4=E F(R,r)/F(r,r). Gaussian inversion gives

    Pr(R=k)=sum_{r>=k} (-1)^(r-k) 4^((r-k)(r-k-1)/2)
                               [r choose k]_4 B_r.

For each finite dimension this follows by substitution, using the Gaussian multiplication identity and sum_{i=0}^l (-1)^i 4^(i(i-1)/2)[l choose i]_4=product_{i=0}^{l-1}(1-4^i), zero for l>=1 and 1 for l=0. The moment bound gives B_r<=C 2^(-r²), from F(r,r)=4^(r²) product_{i=1}^r(1-4^-i). Thus each summand for fixed k is bounded by a constant depending on k times 2^-r (calculate exponents), and termwise convergence is legitimate. Consequently the two ensembles have identical limits for every k.

The finite Hermitian rank count from Herm(M0,M0-k) gives the explicit limiting law

    Pr(R=k) -> [product_{i>=1}(1+(-1)^i 2^-i)]
                      * 2^(-k²) / product_{i=1}^k(1-4^-i).

In particular limiting zero-nullity probability is about .5687, one-dimensional F4 kernel about .3791. No relation of prime ordering to independent tournament signs was assumed, so these are not by themselves arithmetic Selmer frequency estimates. This law gives a precise fair-bit reference ensemble.

## 5. Exact checks and reproduction

Complete labelled tournament enumeration through 7, build M, eliminate f(M) over F2 and count nullities; 2,131,019 boards. Direct comparison of first moment and extremal probabilities agrees, and the entire distribution from (1) and (2) agrees after uniform-fiber scaling for even n. Exact literal counts:

{
  "out": [
    {
      "n": 1,
      "d": 0,
      "cnt": [
        1,
        0
      ],
      "mean": 1,
      "maxProbability": 1
    },
    {
      "n": 2,
      "d": 0,
      "cnt": [
        2,
        0,
        0
      ],
      "mean": 1,
      "maxProbability": 1
    },
    {
      "n": 3,
      "d": 2,
      "cnt": [
        6,
        0,
        2,
        0
      ],
      "mean": 1.75,
      "maxProbability": 0.25
    },
    {
      "n": 4,
      "d": 2,
      "cnt": [
        48,
        0,
        16,
        0,
        0
      ],
      "mean": 1.75,
      "maxProbability": 0.25
    },
    {
      "n": 5,
      "d": 4,
      "cnt": [
        624,
        0,
        360,
        0,
        40,
        0
      ],
      "mean": 2.640625,
      "maxProbability": 0.0390625
    },
    {
      "n": 6,
      "d": 4,
      "cnt": [
        19968,
        0,
        11520,
        0,
        1280,
        0,
        0
      ],
      "mean": 2.640625,
      "maxProbability": 0.0390625
    },
    {
      "n": 7,
      "d": 6,
      "cnt": [
        1211904,
        0,
        782208,
        0,
        100800,
        0,
        2240,
        0
      ],
      "mean": 2.9072265625,
      "maxProbability": 0.001068115234375
    }
  ],
  "total": 2131019
}

Independent formula distribution through m=8 computed by integer products with exact divisions (descending triangular recurrence); all counts nonnegative and sum to affine ensemble size:

[
  {
    "m": 0,
    "counts": [
      "1"
    ],
    "probabilities": [
      1
    ],
    "total": "1"
  },
  {
    "m": 1,
    "counts": [
      "6",
      "2"
    ],
    "probabilities": [
      0.75,
      0.25
    ],
    "total": "8"
  },
  {
    "m": 2,
    "counts": [
      "624",
      "360",
      "40"
    ],
    "probabilities": [
      0.609375,
      0.3515625,
      0.0390625
    ],
    "total": "1024"
  },
  {
    "m": 3,
    "counts": [
      "1211904",
      "782208",
      "100800",
      "2240"
    ],
    "probabilities": [
      0.577880859375,
      0.37298583984375,
      0.048065185546875,
      0.001068115234375
    ],
    "total": "2097152"
  },
  {
    "m": 4,
    "counts": [
      "39234502656",
      "25951150080",
      "3432683520",
      "100531200",
      "609280"
    ],
    "probabilities": [
      0.5709371566772461,
      0.37763893604278564,
      0.04995211958885193,
      0.0014629215002059937,
      0.000008866190910339355
    ],
    "total": "68719476736"
  },
  {
    "m": 5,
    "counts": [
      "20509584959471616",
      "13646325079867392",
      "1815942286540800",
      "56525235486720",
      "418853191680",
      "604405760"
    ],
    "probabilities": [
      0.5692553361877799,
      0.37876160762971267,
      0.05040252344770124,
      0.0015688904477428878,
      0.000011625511433521751,
      1.677562977420166e-8
    ],
    "total": "36028797018963968"
  },
  {
    "m": 6,
    "counts": [
      "171920691665530817347584",
      "114557816976808429486080",
      "15266910107982542929920",
      "482298449937983078400",
      "3730889568744898560",
      "6811314447974400",
      "2514327961600"
    ],
    "probabilities": [
      0.5688378521697359,
      0.3790400208784561,
      0.05051396821965204,
      0.0015957917090123064,
      0.000012344478075368426,
      2.2536749029467007e-8,
      8.319213373741974e-12
    ],
    "total": "302231454903657293676544"
  },
  {
    "m": 7,
    "counts": [
      "23070578129524457210295965712384",
      "15378507816558510437747757416448",
      "2050217346501885268021424947200",
      "65006823668185519513896222720",
      "508113699962768672434421760",
      "976902127253983246417920",
      "448171516744433664000",
      "40872915343769600"
    ],
    "probabilities": [
      0.5687336608508982,
      0.37910948740996103,
      0.05054175974566556,
      0.00160254193013836,
      0.000012525969790869603,
      2.4082496763059665e-8,
      1.1048280887290243e-11,
      1.007595156159621e-15
    ],
    "total": "40564819207303340847894502572032"
  },
  {
    "m": 8,
    "counts": [
      "49541421168258935795232482032430723629056",
      "33026606173996409111439442317491841269760",
      "4403413096058390691720523264899982295040",
      "139748232445885073304078503677997875200",
      "1095127846677596210307963625647636480",
      "2132128269161085766865814709862400",
      "1025561956263734914984810905600",
      "117258678452793309659136000",
      "2689110846297289523200"
    ],
    "probabilities": [
      0.5687076241698835,
      0.379126845550442,
      0.05054870330813981,
      0.0016042310329837676,
      0.000012571451144508697,
      2.4475632183860918e-8,
      1.1772873886780022e-11,
      1.3460636143178284e-15,
      3.0869478599193403e-20
    ],
    "total": "87112285931760246646623899502532662132736"
  }
]

For d=6: counts 1,211,904; 782,208; 100,800; 2,240 at F4 nullity 0,1,2,3, matching the entire order-seven tournament census. All computations are integer until displaying probabilities. The symplectic extension and moment-inversion proof establishes the general distribution independently of enumeration.

## Dictionary

S90 cubic residue-cycle balance, S232 fixed-packing character, S224 SCC retention, S21 fair-bit extension moments: the polynomial kernel is a genuine local F4 structure, and complete affine uniformity is inherited from the symmetric Laplacian differences of tournament flips. The form-compatible frame count gives an exact bridge to unitary group orders, not just a numerical echo. Compare Weil's ramified Heegner torsion ladder and Cauchy's group-quotient phase banks; here the F4 action is on cubic kernel, not claimed as an automorphism of an elliptic curve. Real prime signs may be coupled, ordinary integer torsion and rational rank remain different objects, and no BSD/absolute shtuka/Chan–Pak proof is asserted.
