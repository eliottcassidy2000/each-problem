# Archive 3619 — all-height lacunary AP tail theorem, and a counterexample to the empirical peel constant

Source [Klein S257, July 11](https://github.com/eliottcassidy2000/math/commit/297b9f889a0aa301e80a56c73c8b4dcf97565722), frozen index 3619. The actual log proposes a compact plus two-scale tail proof of k=9 J≥432/91, citing the numerical peel constant ≈0.4 and a finite descent to small clusters. A correlation limit, even a correct one, is not a uniform bound over every high-diameter core. We prove a domain-free tail bound on a substantial family, and exhibit the residue pole that invalidates the proposed absolute error constant.

## 1. The theorem

Let E₀ be a positive k-term arithmetic progression for 1≤k≤8 (degenerate k=1 allowed). Successively add distinct positive integral speeds w₁,…,w_(9−k); E_j=E_(j−1)∪{w_j}. If at each stage

w_j > (74529/10601) Σ_(e∈E_(j−1))e,

then the **actual physical nine-speed** functional J=E_t[N(7−N)] exceeds 432/91. In particular the simple uniform factor 8 suffices. The constant is an explicit certificate, not asserted optimal. For an 8-AP followed by one outsider alone the factor improves to 76440/13823; exceeding 79380/9491 instead ensures J strictly exceeds the consecutive-nine value 4465/882.

The limiting moment for every AP length is optimized exactly over all initial terms and step sizes, not merely over a scan. The approach does not establish arbitrary compact extremality or arbitrary widely spread cores.

## 2. Transfer and exact residue charge

Let f(n)=n(7−n), and define T on seven possible empty-count values by

(Tv)(n)=(7−n)v(n)/7 + n v(n−1)/7,

with the n=0 second term zero. A fresh uniform independent sector changes N by −1 exactly with probability N/7. Thus Tf(n)=n(41−5n)/7 = [6f(n)+n(n−1)]/7. In S257's eigen formula m₂ must denote the factorial moment, not E[N²]. The actual finite speed is different from an independent phase.

For an occupied-bin bitmask O and n=7−|O| define
K_s(x) = the zero-mean periodic primitive of 1_{sector s}(x)−1/7,
B_v(O,x) = (v(n−1)−v(n)) Σ_(s notin O) K_s(x),
where B=0 if n=0.
K_s is piecewise affine; at x=r/7 its value is [8−2((r−s) mod7 or 7)]/98, where the residue 0 is replaced by 7.

Divide the actual time circle at all slow-label crossings t_i. Let O⁻,O⁺ be the occupied masks immediately before and after each crossing, including t=0 cyclically. On open slow slabs the moment after adjoining w is v(n)+(v(n−1)−v(n))1_{wt in empty bin}. Integrating gives the exact identity

F_v(E+w)=F_Tv(E)+Q_v(E,w)/w,
Q_v(E,w)=Σ_i (B_v(O_i⁻,wt_i)−B_v(O_i⁺,wt_i)).

All crossing denominators divide D=7 lcm(E positive); Q_v(E,w) is **exactly periodic in w modulo D**. This is a uniform quantitative formula, unlike comparing observed moments for w≤250. In each residue class with Q<0 the minimum for w>max E occurs at the first such w; if Q≥0 its lower infimum is the limit. It gives a finite exact proof at *every* outsider height for a fixed core, even a sparse non-AP.

### Counterexample to C≈0.4 as an absolute bound

Take E={1,8,15,22,29,36,43,50}, L=lcm(E)=24,690,600. Its sum is 204 and w=2L+7Lt for any nonnegative integer t is always outside the core. The exact boundary register gives

Q_f(E,w)=1108/7,
|Q|/Σe=277/357≈0.77591.

This is almost twice 0.4, at arbitrarily large height, without loss of AP structure. An even larger one-hole chart E={5,19,26,33,40,47,54,61}, w=42,064,050,600 mod 7L, has Q=2480/7 and |Q|/Σe=496/399≈1.2431. Both are positive charges: these disprove the proposed *absolute* C, not the potentially stronger one-sided negative charge bound. For perspective, an exact separate full-residue census of all 165 eight-subsets of [1,11] gives largest negative charge ratio 26188/66885≈0.39155 at E={1,2,3,4,5,7,8,9}, w=10156, Q=−26188/1715. This local evidence leaves the global negative-bound direction open. The sampled old constant cannot serve as the absolute tail certificate.

Also the notion “far runners only raise J” cannot mean monotonic relative to the lower-order core: consecutive {1,…,8} has J=291/49, and its one-outsider limit is 19473/3430, lower by 897/3430. Relative to the nine-runner baseline that limit is larger, which is the correct comparison. Further E_N={N,2N+1,…,9N+8} has gcd=1 and unbounded diameter, but its largest speed divided by the preceding sum tends to 1/4, not a diverging singleton scale. It is an exact AP; a high diameter need not supply a separated largest speed. These are barriers to an unrestricted compact plus isolated-outlier conclusion.

## 3. A rigorous per-crossing constant

A single moving runner crosses from b to b+1. The before/after masks have the form O|{b}, O|{b+1} for the other runners' occupied mask O. If several crossings coincide, order them arbitrarily at the same instant and telescope through the intermediate masks; no time is inserted. Rotate b to 0. B_v's difference is piecewise affine in x, so its absolute maximum is attained at one of seven gridpoints. The exact finite maximum over 128 masks and seven gridpoints, for v=T^i f and i=0,…,7, is

max |ΔB| = (36/49)(6/7)^i.

For example the source f at O with six bins and a moving sole carrier contributes maximum 36/49. Every positive slow label e makes 7e crossings including the cyclic seam. Therefore for these eight weights,

|Q_(T^if)(E,w)| ≤ (36/7)(6/7)^i Σe.

This is not a claim that all extreme local moves can occur simultaneously. It is an unconditional transfer inequality valid for arbitrary integer cores; the finite bank does not assume an AP or an upper speed limit.

The full eight-level table follows by exact evaluation of 7168 mask-grid cases; all entries are rational. The code below gives the finite identity explicitly rather than asserting the numerical .4.

## 4. Exact independent-phase minima on all AP initial clusters

For an initial positive k-AP a+b[0,k−1], normalized gcd(a,b)=1, let X_k=min F_(T^(9−k)f) over a,b. The table is:

| k | X_k | equality | screening B cutoff | coprime survivors |
|---:|---|---|---:|---:|
| 1 | 6963918/823543 | any | - | - |
| 2 | 6963918/823543 | gcd(7,b)=1 | - | - |
| 3 | 6866392/823543 | (1,1) | 123 | 57 |
| 4 | 2864606/352947 | (1,1) | 121 | 60 |
| 5 | 647454/84035 | (1,1) | 120 | 65 |
| 6 | 254957/36015 | (1,1) | 123 | 72 |
| 7 | 14660/2401 | (1,1) | 120 | 79 |
| 8 | 19473/3430 | (1,1) | 189 | 183 |

For k=1, N=6 deterministically. For k=2, N=6 on same-sector events and N=5 otherwise. By the one-bin calculation [3618](https://github.com/eliottcassidy2000/each-problem/commit/2cb5e7bf8b53745599d52454ab5df92f65584c06) with d=1, probability of same sector is 1/7+H(a/g)(1/u_0−1/u_1)/M≥1/7; equality holds precisely g=1 since gcd(a,b)=1. T^7 f is strictly increasing from n=5 to n=6. This proves the k=2 row, with the same value as k=1 plus eight independent additions (the exact iid limit).

For k≥3 apply the two-dimensional AP charge of [3615](https://github.com/eliottcassidy2000/each-problem/commit/792307c97f55f9beb70db91dd0a8d1f4d1b85274) to v=−T^(9−k)f. Its maximum target is −X_k; the torus mean is strictly smaller in all six rows. With g=gcd(7,b), M=b/g, u_j=(7/g)(a+bj), the exact charge is U+Σ_j Σ_t w_j(t)B₂(u_jt)/(2M u_j), and its absolute error is bounded by g²/(112b) Σ_j W_j/(a+bj), W_j total absolute endpoint weights. This lets us screen b from 1 to a proven cutoff, a from 1 until the bound decreases below target gap, then test exact values in 516 survivors. All maximum-equality cases were independently swept on the actual physical circle. The target choice does not presume it is extremal.

The six corresponding U's in k=3…8 order are −6897423/823543, −966254/117649, −132763/16807, −38576/5145, −35104/5145, −1532/245.

Telescoping through the additions, if each w>RΣe then
J(E_final) > X_k − [Σ_(i=0)^(8−k) (36/7)(6/7)^i]/R.
Compute the exact ratio of this summed charge to X_k−432/91; its largest over the eight k rows is 74529/10601 (k=7). The AP+singleton special ratios in the theorem follow from the k=8 line. This proves the declared tail result at all heights without needing an unproved lower-order global extremality.

## 5. Exact residue completion for four small clusters

The following four entire infinite outsider rays are now independently solved with the residue register (not merely tail threshold). In each row w>max E.

| E | D | limit | exact minimum | w | max abs Q / sum E |
|---|---:|---|---|---:|---|
| 1…8 | 5880 | 19473/3430 | 4465/882 | 9 | 293/1029 |
| 0…7 | 2940 | 29284/5145 | 1019/196 | 8 | 7053/24010 |
| 1…7,9 | 8820 | 12527/2205 | 11728/2205 | 10 | 76/259 |
| 1…6,8,9 | 2520 | 4894/735 | 4493/735 | 14 | 2753/7980 |

Each minimum is attained in the stated row; all are >432/91. These use 20,160 actual residue charges and 16 independent literal checks. The fourth row is instructive: the worst outsider is 14, not the very next integer. Counting only the nearest outsider misses a genuine second resonance.

## 6. Replay

All AP bank routines are included in 3617's standalone script; to reproduce the six screens use its atlas, bank, exact, certify and literal with S=range(k) and the following code.

```python
from fractions import Fraction as F
def T(f): return [((7-n)*f[n]+n*f[max(n-1,0)])/7 for n in range(7)]
f0=[F(n*(7-n)) for n in range(7)]
X=[F(6963918,823543)]*2+[F(6866392,823543),F(2864606,352947),
    F(647454,84035),F(254957,36015),F(14660,2401),F(19473,3430)]
for k in range(3,9):
    f=f0
    for i in range(9-k): f=T(f)
    S=list(range(k)); P,L=atlas(S); Q=bank(S,[-x for x in f],P,L)
    R=certify(Q,-X[k-1],lambda a,b:exact(a,b,Q))
    assert R[2:]==(-X[k-1],[(1,1)])
    assert literal(1,1,S,[-x for x in f])==-X[k-1]
    print(k,R)
def K(s,r):return F(8-2*((r-s)%7 or 7),98)
f=f0
for i in range(8):
    def B(O,r):
        n=7-O.bit_count()
        return (f[max(n-1,0)]-f[n])*sum(K(s,r) for s in range(7) if not O>>s&1)
    assert max(abs(B(O|1,r)-B(O|2,r)) for O in range(128)
               for r in range(7))==F(36,49)*F(6,7)**i
    f=T(f)
assert max(sum(F(36,7)*F(6,7)**i for i in range(9-k))/(X[k-1]-F(432,91))
           for k in range(1,9))==F(74529,10601)
```

Here is the finite physical-charge replay, using pure rational integer endpoints. NumPy vectorization only accelerates the modest full residue grids in §5. The large-period counterexamples are evaluated at one residue, with arbitrary-precision integers, not enumerated.

```python
from fractions import Fraction as F
from math import lcm
import numpy as np
def sweep(E):
 q=7; L=lcm(*[e for e in E if e]); D=q*L
 pts=sorted({n for e in E if e for n in range(0,D+1,L//e)})
 M=[];P=[0]*7
 for l,r in zip(pts,pts[1:]):
  O=sum(1<<j for j in {q*e*(l+r)//(2*D)%q for e in E});M.append(O)
  P[q-O.bit_count()]+=r-l
 return D,pts,M,P
def literal(E):
 D,pts,M,P=sweep(E)
 return sum(F(n*(7-n)*p,D) for n,p in enumerate(P))
def bank(E):
 q=7;D,pts,M,P=sweep(E);f=lambda n:n*(7-n)
 def B(O,r):
  n=q-O.bit_count()
  return (f(max(n-1,0))-f(n))*sum(q+1-2*((r-s)%q or q) for s in range(q) if not O>>s&1)
 err=np.zeros(D,dtype=np.int64);w=np.arange(D,dtype=np.int64)
 for i,k in enumerate(pts[:-1]):
  jump=np.array([B(M[i-1],r)-B(M[i],r) for r in range(q)],dtype=np.int64)
  x=(w*k)%D;r=q*x//D;z=q*x%D
  err+=jump[r]*(D-z)+jump[(r+1)%q]*z
 lim=sum(F(n*(41-5*n)*p,7*D) for n,p in enumerate(P))
 return D,err,lim
for E in [list(range(1,9)),list(range(8)),list(range(1,8))+[9],list(range(1,7))+[8,9]]:
    D,err,lim=bank(E);base=max(E)+1
    vals=[(lim+F(int(v),98*D*(base+(r-base)%D)),base+(r-base)%D) for r,v in enumerate(err)]
    print(E,D,lim,min(vals),F(int(max(map(abs,err))),98*D*sum(E)))
    for w in [base,base+1,base+7,D+base]:
        assert literal(E+[w])==lim+F(int(err[w%D]),98*D*w)
def single_Q(E,w):
    D,pts,M,P=sweep(E)
    def B(O,r):
        n=7-O.bit_count()
        return (2*n-8)*sum(8-2*((r-s)%7 or 7) for s in range(7) if not O>>s&1)
    S=0
    for i,k in enumerate(pts[:-1]):
        J=[B(M[i-1],r)-B(M[i],r) for r in range(7)]
        x=w*k%D;r=7*x//D;z=7*x%D
        S+=J[r]*(D-z)+J[(r+1)%7]*z
    return F(S,98*D)
assert single_Q([1,8,15,22,29,36,43,50],49381200)==F(1108,7)
assert single_Q([5,19,26,33,40,47,54,61],42064050600)==F(2480,7)
```

## 7. Three active dictionary draws and the peer bridge

- [Gauss's cyclic interval gain matroid](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-interval-gain-matroid-physical-capacity.md): an interval incidence map retains its winding voltage, which changes the cut failure threshold. Here Q's period retains every physical endpoint, so seemingly negligible phase couplings can line up on a residue class. Can a gain-graph cut bound further improve the one-sided negative charge?
- [Erdős's seven-fast-clock Toeplitz plateau and reflected edge escape](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s156-seven-fast-clocks-toeplitz-plateau.md): low-degree averages may not see the physical edge aperture. Our counterexample is an extreme marked height alias despite completely valid decorrelation in the limit. Which exact harmonics are necessary to certify the negative sign of Q at all relevant residue classes?
- [Seven in a Singer signed lattice average and the independent 1/7 circle dead-zone theorem](https://github.com/eliottcassidy2000/numerology/blob/main/7/1797602323-signed-singer-vs-two-scale-sliver.md): the two occurrences of seven are independent; the latter's real gap derivative is closer to our B_v jumps. The present transfer asks whether those signed derivatives have a common telescoping potential, more efficient than absolute valuation across every event.
- [Cauchy S244's height-conditioned two-index anchor family](https://github.com/eliottcassidy2000/each-problem/commit/c6aa47a581860e4216a20427fd5e2524d91aeb59) gives a joint residue distribution after height conditioning, not merely representation counts. [Klein S313's first two overlap levels](https://github.com/eliottcassidy2000/each-problem/commit/91cd03f8a36cb57e1f1ba6638a267b559443a859) uses the Bernoulli displacement bound to exclude other Farey poles. Here the arithmetic residue alignment creates a qualitatively larger correction than generic far-speed sampling detects. A one-sided signed high-alignment charge atlas would be the next direct test of the proposed 0.4 lower-tail constant.

No unrestricted nine-core moment theorem or LRC(14) proof is claimed.
