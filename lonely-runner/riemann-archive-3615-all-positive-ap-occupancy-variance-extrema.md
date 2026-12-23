# Archive 3615 — all positive arithmetic-progression free cores: exact moment and variance extrema

Source [Klein S253](https://github.com/eliottcassidy2000/math/commit/473467eecb07c402f1b7cd5643bc2eb582357e77), July 11, frozen index 3615. Read the pinned free-core exact-sweep code, variance results and literature reflection. Its finite boxes do not exhaust arbitrary positive AP initial term/step. The following does. This is a finite rank-two **exact physical** transfer, not a marginal independence approximation.

Literature: [Tao, Some remarks on the lonely runner conjecture](https://arxiv.org/pdf/1701.02048), introduction and rank-three Bohr-set discussion, relates the near-sharp union estimate to large higher intersections and short-progression structure, and proves a finite reduction via sufficiently proper GAPs. The published asymptotic improvement has (log log n)^2 in the denominator (the archive reflection omits one factor). [Giri–Kravitz](https://doi.org/10.1017/S0305004125101497) study spectral limits on subtori. Here we compute the actual occupancy statistic on one concrete rank-two family and its finite-dimensional approach; neither literature result by itself implies the desired finite-n moment inequalities. 

## 1. Exact AP charge formula

E={a+jb: j=0,...,k−1}, positive integers a,b, normalized gcd(a,b)=1 by Haar dilation. Let N count empty among all seven bins at actual t. N is ALWAYS ≤6 for nonempty E, whether zero is an offset or not, so a majorant on n=0..6 suffices (the source LP unnecessarily imposes an extra constraint at n=7).

Put β=bt mod1 and y=7at mod1, with N_k(y,β)=7−#distinct floor((y+7jβ) mod7). Multiplying alpha by 7 and reducing modulo1 changes all bins only by a common circular rotation. For each fixed β, y read has precisely M=b/g points in a uniform translate of the M-grid, g=gcd(7,b), shift 7aβ/b. No independent fast phase is introduced.

At β outside the finite breakpoints β=n/(7d), 1≤d≤k−1, the boundaries in y are y_j=(−7jβ) mod1. Each is affine on a slab. Their cyclic order stays fixed, and N is constant in every region between them. For any f on {0,...,6}, let J_j(β) be jump in f(N_k) when y crosses y_j forward, so it is piecewise constant in β. Let signed endpoint weights w_j(t) be +J_j on a left slab endpoint and −J_j on a right endpoint, accumulated modulo 1; denote W_j=Σ_t |w_j(t)|. Define U_f=∫∫ f(N_k(y,β)) dy dβ, computed exactly by midpoint lengths on β slabs.

For B2(x)={x}²−{x}+1/6, u_j=(7/g)(a+jb), we have the exact physical identity

F_f(E)=U_f + Σ_j [Σ_t w_j(t) B2(u_j t)]/(2M u_j).

Proof: for a periodic step function of y, translated M-grid quadrature minus Haar average equals Σ_j J_j B1(M(y_j−shift))/M, where B1(x)={x}−1/2 off integers. This follows directly by counting the grid samples in each interval via floor differences; exceptional equality times are null. In our chart the argument equals −u_jβ modulo 1. Integrate on each β slab using derivative B2=2B1 and its evenness. This gives the displayed formula, retaining every jump owner. The weights at each j sum to zero. Centering B2 at 1/24 gives radius 1/8, hence

|F_f−U_f| ≤ g²/(112 b) Σ_j W_j/(a+jb).

The entire numerator bank is periodic in (a,b) for fixed g, with finite rational breakpoints. This is strictly stronger than an O(1/b) sampling assertion: cancellation integrates the sawtooth to a second Bernoulli layer. It is an exact two-coordinate AP instance of the general subtorus perspective.

## 2. The two complete free-core cubic AP rows

Use f3=[1,1/3,2/45,0,1/15,1/9,0] from THM-713, valid on the full attainable free-core support. Then Φ=p0+p1/3≤F_f3.

k=8: torus empty-count masses (n=0,..,6):
397/1470,61/245,47/245,97/735,41/490,13/245,1/49.
U_f3=457/1225. **Exact maximum of F_f3 over ALL positive APs is 6379/14700**, at a=b=1, below cap9=1979/4004. W_j=(1372,1220,644,128,128,644,1220,1372)/45. The source's larger free LP bound at {1..8} used inadmissible n=7.

k=9: masses 747/1960,641/2940,67/420,61/588,31/420,9/196,1/56.
U_f3=124603/264600. **Exact maximum of F_f3 over ALL positive APs is 41077/79380**, at a=b=1, below cap10=55/91. W=(1372,1288,1088,516,0,516,1088,1288,1372)/45. At a=b=1 the archived degree-two Φ majorant instead equals 3377/5292>cap10, so substituting it uncritically for the free-core cubic would fail.

These are all-height positive-AP inequalities, not general free-core extremality for arbitrary sets. The anchored a=0 progression is a consecutive dilation, covered by the earlier anchored result.

## 3. Variance-max crossover rigorously localized on the ENTIRE AP family

Apply the same formula to f(n)=n and h(n)=n²; V=F_h−F_f². Torus limits:
k8 mean 429/245, variance 152344/60025;
k9 mean 1088/735, variance 5554289/2160900.

With respective total variation weights W_f,W_h, variance differs upward from its limit by at most the error bound with W_h+2 U_f W_f (drop the nonpositive squared error). This yields a finite domain-free screening and exact optimization:

**k8 maximum variance = 2860779/960400 at (a,b)=(1,1)** only among coprime positive pairs.
**k9 maximum variance = 1119734305474/371707936875 at (a,b)=(1,7)** only, approximately 3.01240354, strictly above the consec 28495/9604. The next archived session already recognized this counterexample; we now prove it is the unique maximizer within the ENTIRE positive AP class, not just a near-box or mod-7 family search. The torus limit is lower, so a persistent mod-7 label alone does not yield this spike asymptotically. This sharp variance statement does not optimize the joint mean-deviation functional on every core.

## 4. Exact finite certification (standalone reproduction)

For any target X>U, take A,B minimal positive integers making (7/16)ΣW/A < X−U and (7/(16B))Σ W/(1+jB)<X−U respectively. The upper bound is decreasing in a,b, so all candidate pairs outside a<A,b<B are rigorously excluded, using g²≤49. Inside, use actual g and exclude whenever its bound is <X−U. At the remaining pairs compute the exact Bernoulli formula. For variance use the combined weights above. All numbers below are exact.

- k8 cubic extremal screen rectangle (1075,221), 218 residue-surviving coprime pairs.
- k9 cubic (1781,289), 373 pairs.
- k8 variance (2117,399), 493 pairs, sole equality (1,1).
- k9 variance (2221,373), 494 pairs, sole equality (1,7).

Independent literal all-integer physical interval sweep confirmed 160 and 187 cubic checks (including small normalized parameter grid, with overlap); source k9 mod7 variance reproduced exactly. No enumeration was used outside the analytically bounded domain.

```python
from fractions import Fraction as F
from math import gcd
from collections import defaultdict
def B2(x):
    x%=1
    return x*x-x+F(1,6)
def atlas(k):
    b=sorted({F(i,7*d) for d in range(1,k) for i in range(7*d+1)})
    P=[F(0)]*7; slabs=[]
    for l,r in zip(b,b[1:]):
        t=(l+r)/2; z=sorted(((-7*j*t)%1,j) for j in range(k)); C=[]
        for (x,j),(y,_) in zip(z,z[1:]+[(F(1),0)]):
            N=7-len({int(((x+y)/2+7*h*t)%7) for h in range(k)})
            C.append((j,N)); P[N]+=(r-l)*(y-x)
        slabs.append((l,r,C))
    return P,slabs
def bank(k,f,P,slabs):
    D=[defaultdict(F) for _ in range(k)]
    for l,r,C in slabs:
        for i,(j,n) in enumerate(C):
            J=f[n]-f[C[i-1][1]]
            D[j][l%1]+=J; D[j][r%1]-=J
    D=[{t:w for t,w in row.items() if w} for row in D]
    W=[sum(map(abs,row.values())) for row in D]
    U=sum(p*x for p,x in zip(P,f))
    return U,W,D
def exact(a,b,Q):
    U,W,D=Q;g=gcd(7,b);M=b//g
    for j,row in enumerate(D):
        u=7//g*(a+j*b)
        U+=sum((w*B2(u*t) for t,w in row.items()),F(0))/(2*M*u)
    return U
def certify(U,W,target,read):
    margin=target-U; A=B=1
    while F(7,16)*sum(W)/A>=margin: A+=1
    while F(7,16*B)*sum(w/F(1+j*B) for j,w in enumerate(W))>=margin:B+=1
    n=0;hits=[]
    for b in range(1,B):
        g=gcd(7,b)
        for a in range(1,A):
            if F(g*g,112*b)*sum(w/F(a+j*b) for j,w in enumerate(W))<margin:break
            if gcd(a,b)>1:continue
            v=read(a,b);assert v<=target
            if v==target:hits.append((a,b))
            n+=1
    return A,B,n,hits
f3=[F(1),F(1,3),F(2,45),0,F(1,15),F(1,9),0]
for k,X,Y in [(8,F(6379,14700),F(2860779,960400)),
              (9,F(41077,79380),F(1119734305474,371707936875))]:
    P,L=atlas(k); Q=bank(k,f3,P,L)
    print(certify(Q[0],Q[1],X,lambda a,b:exact(a,b,Q)))
    F1=bank(k,list(range(7)),P,L);F2=bank(k,[i*i for i in range(7)],P,L)
    U=F2[0]-F1[0]**2; W=[v+2*F1[0]*w for v,w in zip(F2[1],F1[1])]
    print(certify(U,W,Y,lambda a,b:exact(a,b,F2)-exact(a,b,F1)**2))
```

## Cross-branch roots and peer bridge

- [Odd-table Ferrers carry and finite cooling transducer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/collatz-odd-table-dual-carry-join-transducer.md): both the integral carry and finite residue register must be named; the cyclic AP charges retain the β slab and j owner rather than treating a residue match as an orbit match.
- [Apex shell, local unit height and Möbius](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s49-apex-clock-unit-height-mobius.md): the marked common-divisor reduction distinguishes primitive rows from duplicates. Here gcd(a,b) dilation is exact, while gcd(7,b) changes the physical number of phase samples and cannot be discarded.
- [20: icosahedron face orientation and Gilbreath wheel](https://github.com/eliottcassidy2000/numerology/blob/main/20/icosahedral-faces-and-gilbreath-wheel-gap.md): 14 cyclic marked faces out of 20 and an unrelated gap-20 wheel share a numeral, not a theorem. The structural question is whether keeping the face/phase owner exposes the cancellation that a coarse count loses.
- Erdős [S154 two-slope bounded-core conductor](https://github.com/eliottcassidy2000/each-problem/commit/d15dd9c18162d5efe4401c421fcbd33656a57a95) answered the S250b question with a common-phase determinant aperture rather than independent fast variables. Our AP atlas is the complementary moment-level answer, with an arbitrary progression of slopes. Parmenides [S97–99 second-pole correction](https://github.com/eliottcassidy2000/each-problem/commit/02f30e6e4601bcb9f3a6414614a1c74d6f5255eb) similarly removes analytic leakage with a named denominator instead of relying on scalar totals.

Next: arbitrary affine offset charts {a_i+b_i V} require a higher-dimensional atlas but the physical boundary charge still involves named slopes. The AP extinction proof gives no general all-core LRC argument; the prior unrestricted strict certificate remains false.
