# S20aw: fluctuations of score-multiset-preserving flips and the hidden gate-port statistic

Pinned historical [S20aw](https://github.com/eliottcassidy2000/math/commit/707d59b3b9686fb2f153614c6edc44fbdbdad590), actual `04-computation/fiber_fractions_s20aw.py` and output. It groups tournaments by SORTED scores, not labeled score vectors, and obtains the exact mean flip fraction. Its preliminary |s_i−s_j|≤1 language is not sufficient: the winner must have exactly one more win than the loser. The original central binomial formula and later S209 are already known. We derive the full second moment and connect it to Hadamard's gate and Lagrange's latest two-port ratio.

## 1. Exact two-edge laws

For a uniform labeled tournament on n sites, let I_e indicate an unordered arc whose reversal preserves the sorted score vector, and Z=Σ_e I_e. For u→v, preservation holds iff s_u=s_v+1, by comparing the two modified scores (or their sum of squares); equivalently u,v have equal outdegree counts on their n−2 other sites. Thus prior S20aw gives a=C(2n−4,n−2)/4^(n−2), E Z=C(n,2)a.

For disjoint edges (12),(34), let m=n−4 and r_j=C(2m,m+j)/4^m (zero outside range). Condition on the four cross arcs, written as wins (1→3,1→4,2→3,2→4)=(A,B,C,D)∈{0,1}⁴. The internal external-score differences are x=A+B−C−D and y=B+D−A−C. Their absolute pair (|x|,|y|) has frequencies (0,0):4, (1,1):8, (2,0):2, (0,2):2. The remaining differences are independent differences of two Bin(m,1/2) variables, even sharing outside vertices because the underlying arcs are all distinct. Hence
    d=E I_12 I_34=(r_0²+2r_1²+r_0 r_2)/4.
Set t=m+1. Since r_1/r_0=(t−1)/t and r_2/r_0=(t−1)(t−2)/(t(t+1)), exact subtraction gives
    d−a² = r_0² (−8t²+8t+7)/(16t²(t+1)²).
It is positive only for n=4, negative for n≥5, and O(n^−3).

For overlapping edges (12),(13), let m=n−3 and b_j=C(m,j)/2^m. The three outside win counts are independent Bin(m,1/2), and on the three internal arcs 1→2,1→3,2→3 with bits A,B,C, the two required differences are B−C and A+C−1. Of eight internal patterns, two require (0,0), four require one zero and the other ±1, and two require (±1,∓1). Define
    U=Σ b_j³, V=Σ b_j² b_(j+1), W=Σ b_(j−1)b_j b_(j+1).
By the reflection symmetry b_j=b_(m−j), the exact joint probability is h=(U+2V+W)/4.

There are n C(n−1,2) unordered adjacent edge pairs and 3 C(n,4) disjoint ones. Consequently the exact variance at all n≥3 is
    Var Z = C(n,2)a(1−a) + 2n C(n−1,2)(h−a²) + 6 C(n,4)(d−a²),
omitting the final term at n=3.

Stirling with Gaussian tails gives, for any fixed shifts of the three binomial counts, Σ b_j b_(j+i)b_(j+k) ~ 2/(π√3 m). Indeed for j=m/2+y√m, b_j~√(2/(πm)) exp(−2y²), so the triple sum is m^(−1)(2/π)^(3/2) ∫exp(−6y²)dy; outside a growing central band the elementary binomial exponential tail controls the remainder. Also a~1/√(π n), and the explicit disjoint covariance is O(n^−3). Therefore
    Var Z ~ (2/√3−1)n²/π.
Thus the random within-fiber fraction Z/C(n,2) has relative standard deviation ~2√(2/√3−1)/√n, and concentrates about its n^−1/2 mean. It is not the assumption that an independently oriented arc condition is independent of every other one: the shared-vertex term supplies the entire leading variance.

## 2. Gate-port shift statistic (connecting S211)

[Hadamard S211](https://github.com/eliottcassidy2000/each-problem/commit/bf205fd51743c6893402346c2863e7da5d239a1c) gives the gate-score fiber and labeled port lane R with score s+e_u−e_v. [Lagrange](https://github.com/eliottcassidy2000/math/blob/40b4847dc9904c102d57828ea976ff12732c9f5f/research/lagrange-regular-tournament-gate-two-port-binomial-law.md) derives the conditional ratio (t+1)/(t+3) and Jensen/chord bound when s is regular; we do not duplicate it.

For odd n≥5 and regular s_i=d0=(n−1)/2, the shifted R has one high u of score d0+1, one low v of score d0−1, and all others d0. Hence the sorted-score-preserving core single flips are precisely u→w and w→v with w different from u,v. Their count is
    Z_R = n+1−2 1[u→v].
Reversing only u→v returns to a regular score. Thus the number of shifted cores where u→v is exactly F(s)/2 by the regular-label exchange symmetry and the single-arc bijection. Write ρ=F(s+e_u−e_v)/F(s). Under uniform shifted realization, Z_R=n−1 with probability 1/(2ρ) and n+1 otherwise. In contrast, the full gated/ungated score fiber on n+2 vertices has scores (s+1,1,n); no oriented arc has a score winner exactly one above its loser. Thus every realization has Z=0 for the full sorted-score projection, even while the hidden shifted core carries this two-point law. This is a concrete loss of an observable under the gate extension, not a Hamilton-path formula.

## 3. Replay

Enumerated all 33,864 tournaments at n=3..6, compared first and second moments with rational sums, exact (raw sums Z, Z²): n3 (12,24), n4 (144,432), n5 (3200,11840), n6 (134400,639360). Code:
```js
const C=(n,k)=>{if(k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};for(let n=3;n<=6;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let N=1<<E.length,t=0n,t2=0n;for(let b=0;b<N;b++){let s=Array(n).fill(0);E.forEach(([u,v],k)=>s[b>>k&1?u:v]++);let h=0;E.forEach(([u,v],k)=>{if(s[u]-s[v]===(b>>k&1?1:-1))h++});t+=BigInt(h);t2+=BigInt(h*h)}let M=BigInt(E.length),pnum=C(2*n-4,n-2),pden=4n**BigInt(n-2);if(t*pden!==BigInt(N)*M*pnum)throw Error("mean");let m=n-3,A=0n,B=0n,F=0n;for(let k=0;k<=m;k++){let c=C(m,k);A+=c**3n;B+=c*c*C(m,k+1);F+=c*C(m,k-1)*C(m,k+1)}let sn=A+2n*B+F,sd=4n*8n**BigInt(m);let dn=0n,dd=1n;if(n>=4){let m=n-4,r0=C(2*m,m),r1=C(2*m,m+1),r2=C(2*m,m+2);dn=r0*r0+2n*r1*r1+r0*r2;dd=4n*16n**BigInt(m)}let sh=BigInt(n)*C(n-1,2),di=3n*C(n,4),den=pden*sd*dd,num=M*pnum*sd*dd+2n*sh*sn*pden*dd+2n*di*dn*pden*sd;if(t2*den!==BigInt(N)*num)throw Error("second");}
```

## Archive roots

[S209 Jensen tournament observer](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/05-knowledge/results/jensen_tournaments_s209.out) starts from the previously known first moment, but the new overlap covariance provides the precise fluctuation. [S196 Pochhammer merge](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/05-knowledge/results/pochhammer_merge_s196.out) gives a compact read of the scalar binomial factor, whereas shared endpoint geometry needs a triple-binomial sum. [Lagrange golden score-collision chains](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/05-knowledge/results/lagrange_chanpak_score_collision_chains_and_dyadic_dial_reflection_20261211.md) classify a physical path family; the random variance averages the entire board, not path components. The next question is a limit distribution of Z or the analogous directed-cycle switch statistic inside a fixed score fiber, not an assumption of independent flips.
