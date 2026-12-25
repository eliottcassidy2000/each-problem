# Transfer 288 — the score-axis cubic hierarchy closes after one extra field; exact temporal cumulants

Source [opus 2026-07-15 S312](https://github.com/eliottcassidy2000/math/commit/5fe1e489eab92595b1fe6f06fba6d23554b1937f), especially [THM-855 F5/F6](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/01-canon/theorems/THM-855-wiggly-dictionary-formulas.md). S312 proves exact first and second score-energy drift, observes third-moment splitting, and also develops a separate seven-comb Hunter route. The later [THM-856](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/01-canon/theorems/THM-856-hunter-tree-seven-comb-crossing.md) corrects the original global pair-overlap guess and limits the cluster conclusions; we do not repeat that guess. Here close the cubic *moment* hierarchy by a single degree-four spectator, and derive multi-time cumulants of the actual uniform labeled arc-flip walk. This is not an assumption that the scalar score process is Markov, not the fixed-Hamilton-path tiling walk, and not a solution of the level-mean hitting-probability conjecture.

## 1. Exact conditional third moment

Let N=binom(n,2), S the skew ±1 adjacency, d=S1, x=Σd_i², Y=x−2N, and P the transition operator choosing one unordered arc uniformly to reverse. With winner w and loser l, z=d_w−d_l, Δ=8−4z. Write
    y_3=Σ_(w→l) (d_w−d_l)^3.
Using the sign orientation and expanding the cube gives the exact matrix formula
    y_3=Σ_i d_i^4−3⟨d²,Sd⟩,
where d² is entrywise. In fact the pure cubes sum to Σ_i d_i^3 d_i, and the two cross terms combine to the skew-matrix contraction. Thus
    E[Δ³|T] = [512N+384(n−2)x−64 y_3]/N.             (1)
The coefficient uses Σ z=x and Σ z²=n x from F5/F6. The last field retains the signed pair ledger that the score-square scalar loses.

The random orientation signs e_ij for i<j are uniform independent Rademachers at stationarity. Let B be the oriented incidence of K_n, C=B^tB−2I. Then Y=e^t C e is a pure Walsh degree-two polynomial, with coefficients 2 C_ij on incident edge pairs. The identity C²=(n−4)C+2(n−2)I follows from BB^t=nI−J. Squaring Y, its degree-two projection has coefficient 8(C²)_ij for i<j (two factors sharing a single edge variable); hence

    U = Y²−V−aY,    V=2n(n−1)(n−2), a=4(n−4),

is pure degree four (the degree-zero term is V=E Y²). Under the discrete flip operator any pure degree k has eigenvalue ρ_k=1−2k/N, so P Y=ρ_2Y, P U=ρ_4 U. This is the invariant polynomial mechanism of the exact second-moment closure.

## 2. The third-moment extra field is itself a pure eigenfunction

The function y_3 is invariant under vertex relabeling and converse; it is a polynomial of even Walsh degrees at most four. In degree two the invariant subspace is one-dimensional: disjoint edge pairs have coefficient zero because swapping the endpoints of one reverses the monomial sign while preserving the support, and incident pairs are one permutation orbit with the signs dictated by the common vertex. The one surviving direction is Y. Therefore y_3 is mean + cY + one pure degree-four function.

For a uniform tournament, given the chosen arc's orientation, the signed margin has law z=2+R, R a sum of M=2(n−2) independent fair signs. Consequently
    E y_3=N(12n−16).
Reversibility also gives E[Y Δ³]=−E Δ⁴/2, by swapping the two successive states and using the oddness of Δ³. Since Δ=−4R marginally, E Δ⁴=256(3M²−2M). Multiplying (1) by Y, using V, yields c=12n−26. Thus define the retained field
    Z = y_3−N(12n−16)−(12n−26)Y.
Then PZ=ρ_4Z exactly and E Z=E[ZY]=0. The corrected conditional cubic drift is
    E[Δ³|T] = [(128−384(n−2))Y−64Z]/N.

This closes the cubic hierarchy **after adding Z**, rather than falsely claiming that EΔ³ is a function of x. In particular
    P Y³ = ρ_6Y³ + 48(n−4)Y²/N
            + [96(n−2)+(128−384(n−2))/N]Y −64Z/N.
Putting V,a,U as above and
    b=24(n−4)²+12N(n−2)+16−48(n−2),
the orthogonal Walsh-degree-six component is explicitly

    G = Y³−aV−bY−12(n−4)U+16Z.

Indeed substitute the preceding formula, use P U=P Z=ρ_4 times their values and P Y=ρ_2Y; the gaps ρ_4−ρ_6=4/N and ρ_2−ρ_6=8/N give exactly these coefficients. Thus P G=ρ_6G (if degree six is impossible because the cube is smaller, G=0). All expectations of 1,Y,U,Z,G relax diagonally from any initial tournament. Equivalently cubic moments evolve autonomously in the five-field space 1,Y,Y²,Z,Y³. Note that Z and U are separate fourth-degree directions, so this is richer than an ordinary univariate polynomial model.

## 3. Exact stationary three- and four-time cumulants

For reference the known equal-time third and fourth cumulants are
    κ_3(Y)=aV=8n(n−1)(n−2)(n−4),
    K=κ_4(Y)=16 n(n−1)(n−2)[3(n−1)²−24(n−1)+35].
These agree with the December [finite covariance fourth-cumulant analysis](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/research/random_tournament_finite_covariance_fourth_cumulant.md). An independent signed-wedge count: in the line graph of K_n each interaction has weight 2 times its incidence sign. The signed triangle total is n binom(n−1,3)−binom(n,3) (common-star vs geometric triangle). The signed four-cycle total is 3n binom(n−1,4)−3(n−3)binom(n,3)+3binom(n,4), from a four-star, a triangle plus pendant, or a geometric quadrangle. Exhaustiveness follows by following common-vertex contacts around the line-graph cycle: the number of times the shared vertex changes is 0,3,4 (one change cannot return; two changes would require a repeated physical edge). Their signs are +,−,+. In κ4 only these distinct cycles and a repeated single interaction contribute, so
    K=384[15binom(n,5)−9binom(n,4)]−32n binom(n−1,2),
the same formula.

For increasing discrete times t1≤t2≤t3, stationarity and reversibility give
    E[Y(t1)Y(t2)Y(t3)] = aV ρ_2^(t3−t1).
The middle time cancels. For four ordered times let u=t2−t1,v=t3−t2,w=t4−t3. Conditional expectation of the two end factors gives exactly
    E[Y1Y2Y3Y4] = ρ_2^(u+w) ⟨Y²,P^v Y²⟩.
Since Y²=V+aY+U with orthogonal terms, and ||U||²=K+2V²−a²V=:B_4, the raw four-time moment is
    ρ_2^(u+w)[V²+a²V ρ_2^v+B_4 ρ_4^v].
Subtracting the three covariance products yields the connected four-time cumulant

    κ(Y1,Y2,Y3,Y4)
       =ρ_2^(u+w)[a²V ρ_2^v + B_4 ρ_4^v−2V² ρ_2^(2v)].

For continuous time with independent rate-1 flip clocks on every arc, replace ρ_k^t by exp(−2kt). Hence
    κ(Y1,Y2,Y3,Y4)
       =exp(−4(u+w))[a²V exp(−4v)+(K−a²V)exp(−8v)].
Normalized by V² its asymptotic leading term is
    (1/n) exp(−4(u+w))[8exp(−4v)+4exp(−8v)].
The third standardized cumulant is 2sqrt(2)/sqrt(n) times exp(−4 span)+O(n^−3/2). These are actual dynamic non-Gaussian corrections despite linear drift and autonomous second moments. On discrete times of order N the normalized leading fourth correction is the same, because the difference of ρ_4^v and ρ_2^(2v) is O(1/N) on bounded rescaled times. No stationary non-Gaussian process has been replaced by a Gaussian OU path at finite n.

## 4. All fixed continuous-time connected cumulants (leading terms)

This extends the equal-time connected cumulant argument of [random Hamilton full skewness](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/05-knowledge/results/random_hamilton_full_skewness_sign_reversal_20261225.md) from one time to arbitrary fixed time labels, for the score-square observable only.

Take k≥3, independent stationary rate-1 edge clocks, and times t_1,...,t_k. Let C_k be the set of undirected Hamilton cycles on the k distinct time *labels* (even when actual time values coincide). Then uniformly over these times,

    κ(Y(t_1),...,Y(t_k))
      = 2^k n (n−1)_k Σ_(C∈C_k) exp(−2 Σ_((i,j)∈C)|t_i−t_j|)
            + O_k(n^k).

Proof: in the multilinear wedge expansion a joint cumulant can be nonzero only if its dependency graph on base edge variables is connected (independent-clock factorization), and every edge variable has even total number of appearances (sign symmetry of its entire stationary trajectory). At most k distinct physical edge variables appear, hence at most k+1 original tournament vertices, and all configurations with at most k original vertices contribute O_k(n^k), since cumulants of bounded signs are uniformly bounded. In the k+1-vertex case the k distinct physical edges form a tree; every variable occurs twice, and the dependency multigraph is a simple cycle. A simple cycle in the line graph of a tree is confined to one star (each cut vertex separates the edge blocks of that tree). Thus all k edge variables meet one original vertex, with positive signed product. On an undirected cycle of the k factor labels, choose that common vertex (n choices), assign the k distinct original incident edges to its k contacts ((n−1)_k choices), and take coefficient 2^k. Every proper subproduct along the factor cycle has a singly occurring edge variable, so the connected cumulant equals its joint moment, a product of the independent two-time edge correlations exp(−2|t_i−t_j|). This proves the formula with the claimed uniform remainder.

For all equal times the cycle count is (k−1)!/2, recovering the known leading static cumulant. Dividing by V^(k/2) yields leading order n^(1−k/2) with explicit time shape. Joint fixed-time Gaussian moments follow by the moment-cumulant formula and the exact covariance exp(−4|s−t|), but this does not assert a tightness or process-level limit. For the discrete random single-edge chain, the exact formulas through four times above are valid; the all-order independent-clock argument must not be applied verbatim because distinct edge clocks are no longer independent.

## 5. Archive lenses and use boundary

- [Forest record hazard semigroup full spectrum](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/05-knowledge/results/kaczynski_forest_hazard_full_holder_spectrum_regularities_20261212.md): the true polynomial eigenmodes can sit apart from a coarse continuous observer. Here the cubic axis needs one extra fourth-degree coordinate, not a different fitted OU rate. Can an analogous finite eigenfunction distinguish a conditional hazard class?
- [Pascal boundary Hermite hierarchy](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/05-knowledge/results/kaczynski_pascal_boundary_noise_hermite_moment_hierarchy_20261212.md): centered polynomial statistics reveal the first hidden moment. Here the exact cubic orthogonalization requires Z, so a univariate Hermite statistic misses a physical direction; could a two-component experiment recover it efficiently?
- [Finite Siegel transform metagraph](https://github.com/eliottcassidy2000/math/blob/c0170b6412a48eaceeaeb315ee5fec1c5e0338c2/07-reflections/the-metagraph-is-a-finite-siegel-transform.md): the higher moments need actual relation patterns rather than only a group-average scalar. Our dynamic connected time cycles explicitly show those relations. Can a similar marked time-cumulant chart survive a Burnside quotient?
- Peer [all-order Rényi noise threshold](https://github.com/eliottcassidy2000/each-problem/commit/fa282bd045e2e33a5e5bf62829de506ecd9fe260) isolates a distinct chord-noise spectral ensemble. Here the signed fourth-time term is a precise counterpart in the independent *all-arc* clock. Neither can substitute for the finite H error estimate of the other.

Via [abstract structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology) and [translations](https://github.com/eliottcassidy2000/translations), the exact map is score-energy → homogeneous Walsh eigenfields, the 4/6 mode split carries concrete time factors, and the third-moment obstruction is no longer unexplained. The geometric seven-comb barrier and the hitting-probability level mean remain separate.

## 6. Exact replay

All labeled orientations through n=6 (33,864 total for n=3..6, namely 8+64+1024+32768) checked: pointwise y3 contraction and cubic flip identity, stationary third/fourth moments, P U, P Z, P G eigenfunction identities and raw four-time inner products at middle gap v=0,1,2,3. Split third moment levels first at n=5 (8,16,32), matching S312.

```python
from fractions import Fraction as F
from itertools import combinations
from math import comb
from collections import defaultdict
for n in range(3,7):
    E=list(combinations(range(n),2));N=len(E);L=1<<N;Y=[];Z3=[];spl=defaultdict(set)
    for t in range(L):
        d=[0]*n
        for z,(a,b) in enumerate(E):
            if t>>z&1:d[a]+=1;d[b]-=1
            else:d[a]-=1;d[b]+=1
        x=sum(v*v for v in d);Y.append(x-2*N)
        S=[(d[a]-d[b]) if t>>j&1 else (d[b]-d[a]) for j,(a,b) in enumerate(E)]
        z3=sum(s**3 for s in S);Z3.append(z3)
        sd=[0]*n
        for j,(a,b) in enumerate(E):
            e=1 if t>>j&1 else -1
            sd[a]+=e*d[b];sd[b]-=e*d[a]
        assert z3==sum(v**4 for v in d)-3*sum(v*v*w for v,w in zip(d,sd))
        delta3=sum((8-4*s)**3 for s in S)
        assert delta3==512*N+384*(n-2)*x-64*z3
        spl[x].add(delta3)
    V=F(sum(y*y for y in Y),L);m3=F(sum(y**3 for y in Y),L)
    k4=F(sum(y**4 for y in Y),L)-3*V*V
    assert V==2*n*(n-1)*(n-2)
    assert m3==8*n*(n-1)*(n-2)*(n-4)
    assert k4==384*(15*comb(n,5)-9*comb(n,4))-32*n*comb(n-1,2)
    a=4*(n-4)
    W=[y*y-V-a*y for y in Y]
    assert all(sum(W[t^(1<<j)] for j in range(N))==W[t]*(N-8) for t in range(L))
    Z=[z-N*(12*n-16)-(12*n-26)*y for z,y in zip(Z3,Y)]
    assert sum(Z)==0 and sum(y*z for y,z in zip(Y,Z))==0
    assert all(sum(Z[t^(1<<j)] for j in range(N))==Z[t]*(N-8) for t in range(L))
    b=24*(n-4)**2+12*N*(n-2)+16-48*(n-2)
    G=[y**3-a*V-b*y-12*(n-4)*w+16*z for y,w,z in zip(Y,W,Z)]
    assert all(sum(G[t^(1<<j)] for j in range(N))==G[t]*(N-12) for t in range(L))
    P2=F(N-4,N);P4=F(N-8,N);B=k4+2*V*V-a*a*V
    Z=[y*y for y in Y];div=1
    for v in range(4):
        got=F(sum(y*y*z for y,z in zip(Y,Z)),L*div)
        assert got==V*V+a*a*V*P2**v+B*P4**v
        Z=[sum(Z[t^(1<<j)] for j in range(N)) for t in range(L)];div*=N
    print(n,'V',V,'E3',m3,'K4',k4,'splits',[k for k,s in spl.items() if len(s)>1])

```
