# Transfer 348 — rank-two and collision-quotient phase variance

[Death-star S20](https://github.com/eliottcassidy2000/math/commit/f2f287073bf7833f1c3f3302146f96c8696e9608) / [THM-890](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/01-canon/theorems/THM-890-relation-lattice-rate-theorem.md) gives a weighted finite relation-lattice expansion for each owner. [Transfer 347](https://github.com/eliottcassidy2000/each-problem/commit/bb3678be9bba2b05e78fc848cd18105539992756) used the full physical carrier and positive Jackson smoothing to control a short rank-one modular fiber. Here we prove the general **quotient-fiber** extension including true character collisions, and calculate its first rank-two example both before and after a collision. This answers the marked rank-two phase question; it is not a general LRC proof.

## 1. The two-lattice condition and positive projection

Notation as in Transfer 347: G_s on T^6 is the missing-s seven-section indicator, v the six positive integer speeds, w>0 the scanning frequency. Let F_v=G_s(vx), let g_v be its pushforward density under t=w x, and define positive-mode energy Q_v(w)=sum_{ell>=1}|S_v(ell w)|²/ell²=2pi²w² Var(g_v). Let H=2m-2 and P=G_s*J_m^{tensor6}, the positive degree-H Jackson approximant from 347, with delta=63/(2m) (or min(1,delta)).

Choose subgroups K⊂L⊂Z^6, K⊂ker(v·), L⊂{k:w divides k·v}. Impose two finite conditions:
1. every k in the H-cube with w dividing k·v belongs to L;
2. for k,k' in L∩H-cube, if k·v=k'·v then k-k' belongs to K.

Thus the surviving Fourier labels are exactly the short L labels, but they may coalesce in named K-cosets. The lattice K need not be the full homogeneous kernel outside the difference cube. Let T_K={y:k·y=0 mod1 for k in K}, with Haar measure, and let Pi_{L/K} be averaging over the annihilator of the subgroup L/K of the character group Z^6/K. This is a *positive conditional expectation*, also when T_K is disconnected. Define U_s=Pi_{L/K}(G_s restricted to T_K).

**Theorem.** Under the two finite conditions,

    |Q_v(w)/(2pi²w²) - Var_{T_K}(U_s)| <= 4 delta.

Proof. Each coordinate on T_K is Haar uniform on T, because T_K contains the actual circle y=v x with v_i>0 and coordinate projection is onto. The Jackson L1 error therefore remains <=delta when restricted to T_K, by the same union of seven wall-crossings argument, as well as along the physical circle. Both positive conditional expectations contract L1. For the smoothed polynomial the projected coefficient of a class k+K in L/K is the sum of all short original Fourier terms in that same coset. In the physical pushforward to t=w x, its corresponding frequency is ell=k·v/w. Condition 1 says there are no additional short contributing labels, and condition 2 says two projected classes have different frequencies. The map also keeps the zero frequency (apply condition 2 to k'=0). Parseval gives equality of the projected smooth variances, even if there are many contributing original k for one class. Returning to G_s changes each variance by at most 2delta, since 0<=G_s,P<=1 and the difference of variances is the integral of (g-h)(g+h-Eg-Eh). This proves the inequality.

This is an all-mode energy estimate. When K=0, it directly extends the previous rank-one theorem to any rank L whose short labels remain distinct. When K≠0 the reference measure is on T_K, rather than independent Haar on the whole six-torus; this change is essential. Merely knowing rank(L) is insufficient. We have not proved how all fibers of an unrestricted instance can be handled by a finite list of K,L pairs.

## 2. Exact rank-two example from two disjoint pairs

Use r1=e1+e2, r2=e3+e4 and L=Z r1 + Z r2. For K=0 the conditional mean is h_s(t,u)=E[G_s | y1+y2=t,y3+y4=u], with independent uniform t,u. If K=Z(r1-r2), the reference has the *same t* in both pair sums; its projected mean is h_s(t,t), measured with one uniform t.

For four observed section labels p,q,r,t, completion by two remaining labels has count A_s(p,q,r,t)=0 if s is observed or the number d of distinct anchor-plus-observed labels is <=3, equals 2 when d=4, equals 11 when d=5 (6²-5²). On pair-sum knots i/7,j/7, h_s has value

    B_ij = 7^-4 sum_{p+q=i-1 (7), r+t=j-1 (7)} A_s(p,q,r,t).

For a difference pair use p-q=i instead. Between knots the two pair-fiber interval lengths interpolate independently, hence h_s is bilinear. Integrate exactly: on a cell of side 1/7 the four corners are bilinear Bernstein coefficients; the square is read by the tensor Gram of [[1/3,1/6],[1/6,1/3]] divided by 49. On the diagonal the polynomial is quadratic with coefficients A, B+C-2A, A+D-B-C from the four corners. Its mean and second moment use ordinary monomial integration. This evaluates both measures without a physical period scan.

For two positive sums the exact table is

s | independent pair-sum Var h_s | collided Var h_s(t,t) | collided mean
--|--|--|--
1,6 | 148744/2542277241 | 727408/4237128735 | 380/16807
2,5 | 87520/2542277241 | 1488832/12711386205 | 1168/50421
3,4 | 112360/2542277241 | 1603408/12711386205 | 1196/50421

Independent mean is 360/7^5 for all s, as before. The diagonal collision **changes the mean as well as variance**, so subtracting a correction from the independently centered energy is not generally valid. The independent interaction is also genuine: for s=1, subtract twice the one-pair variance 39744/7^11 (the conditional means on the two independent t,u are orthogonal after centering) to isolate the remaining crossed term. Its exact variance is 325816/17795940687. In the other two reflected s pairs the interaction numerators over the same denominator are 235936 and 243928. Neither independent double-pair variance nor the actual collided variance is a sum of the scalar pair energies.

The collided s=1 energy is 272778/92965 times the collision-free rank-two variance (about 2.93). The same rank-two L therefore has two markedly different energies depending on K. The other signs also produce different splines; the replay tabulates ++, +-, -- for every s.

## 3. Two explicit clean arithmetic families with the same L

Let R run through positive multiples of 14, H the largest even integer <=(R-1)/24 (eventually >=2).

### A. No short collision: K=0
Take w=R^4+1, W=R² and speeds

    v=(Ww+1, Ww-1, Ww+R, (W+R+1)w-R, Ww+R², Ww+R³).

The congruence k·v=0 mod w in the H-cube is precisely
(k1-k2)+R(k3-k4)+R² k5+R³ k6=0: the absolute value of the low polynomial is < w, and balanced base-R reduction forces each coefficient zero. Thus short L is exactly the two marked pair sums. For a r1+b r2 in the difference of two H-cube labels, the frequency is 2W a+(2W+R+1)b. These two large coefficients are coprime (R even and gcd(R,R+1)=1); their shortest nonzero homogeneous relation has coefficients larger than 2H. Condition 2 therefore holds with K=0. Every speed is coprime to w since its residue is ±1 or ±R^i, and w is prime to 7. The bank is positive, distinct and comparable, but w is smaller than max speed. Hence Q_v(w)/(2pi² w²) converges to the independent rank-two table, with O(1/H) error.

### B. One exact collision: K=Z(r1-r2), w>max v
Let a=(1,R+1,R²+1,R³+1), set w=2 R^4 prod(a)+1 and

    v=((w+1)/2,(w-1)/2,
       (w+R+1)/2,(w-R-1)/2,
       (w+R²+1)/2,(w+R³+1)/2).

All six speeds are distinct positive integers below w. The scanning frame is clean: w is odd, coprime to every a_i, and to 7. Multiply the modular relation by two. In the short cube its residual is
(k1-k2)+(R+1)(k3-k4)+(R²+1)k5+(R³+1)k6.
This has magnitude < w and coefficients bounded well below R/2 for the chosen H; reduction base R forces k3=k4, k5=k6=0 and then k1=k2. Again precisely L survives. But now both pair sums equal w exactly, so k=a r1+b r2 maps to ell=a+b, and the only collisions are K. Therefore Q_v(w)/(2pi²w²) converges to the collided table, with O(1/H) error. Since w exceeds diameter and is clean, this is a physical large quadratic-energy family even in the balanced-size regime. It has a small exact homogeneous relation r1-r2, so this is correctly routed as a coherent/exceptional modular class rather than called incoherent.

Both examples show why the physical congruence fiber needs the *augmented* speed and its marked homogeneous identifications; short rank-two by itself does not determine either variance or mean.

## Three fresh archive lenses and cross-repo workflow

- [Petersen five-flag exact repair observer](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/research/project-zeros-five-flag-petersen-exact-repair-observer.md): the duad specifies which edge is shared, not just that two faces meet. Here K identifies exactly which pair-sum directions collapse. Could a marked repair observer distinguish quotient lattices with identical rank and variance?
- [Erdős 600 partial blowup and positive rounding](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/research/erdos600_partial_blowup_positive_four_vertex_rounding_20261214.md): shared physical contacts change the safe rounding budget. Here the diagonal restriction is a literal overlap rather than independent marginal rounding. Can three pair sums be handled with a similar exact Bernstein-cell bank?
- [All-order switching Burnside with twisted parity](https://github.com/eliottcassidy2000/math/blob/0ec78826e5c3a29144f25ef270024598530b0981/research/littlewood-crypto028-all-order-switch-burnside-twisted.md): common cycle valuation is necessary rather than separate evenness. Here common Fourier frequency is the equality that must be retained when summing coefficients. Can a simultaneous character twist give a higher-rank quotient probe with no fiber collapse?

The [abstract-structures marked verification track](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ph-unique-fibers.md) reminds us that an auxiliary variable is safe only when the marked witness condition is preserved; the K-quotient preserves named coincidence classes. The [translations smaller Frobenius orbit registers](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md) uses character identities on named summands, a useful contrast with a projection that retains only a scalar energy. The [numerology 2 record](https://github.com/eliottcassidy2000/numerology/blob/main/2/README.md) treats the power-two threshold separately from other appearances; here two pair sums give a rank-two subplot and a one-equation collision. The peer's [named moving-run correction](https://github.com/eliottcassidy2000/each-problem/commit/609b99cecf67773796261c6815c7c4cb6de5a439) also requires subtracting excluded shared contacts rather than multiplying individual PGFs. This is the exact Fourier-projection version: even the centering changes after identifying two coordinate sums.

## Replay

43,218 literal completion panels (six s, three sign choices, seven^4 marked input tuples), exact Bernstein moments, six arithmetic family instances, and 31,979 short physical modular vectors in the colliding family. The asymptotic argument and clean-frame proof above are symbolic.

```python
from fractions import Fraction as F
from itertools import product
from math import prod,gcd,lcm,comb
def completion(s,p,q,r,t):
    C={0,p,q,r,t}
    if s in C:return 0
    return {4:2,5:11}.get(len(C),0)
def moments(s,signs):
    M=[[F(0) for _ in range(7)] for i in range(7)]
    for p,q,r,t in product(range(7),repeat=4):
        d=completion(s,p,q,r,t)
        check=sum({0,p,q,r,t,a,b}==set(range(7))-{s} for a,b in product(range(7),repeat=2))
        assert d==check
        j=(p+signs[0]*q+(signs[0]==1))%7
        k=(r+signs[1]*t+(signs[1]==1))%7
        M[j][k]+=F(d,7**4)
    # bilinear basis integration, diagonal polynomial integration
    G=((F(1,3),F(1,6)),(F(1,6),F(1,3)))
    mu=F(0);sq=F(0);mud=F(0);sqd=F(0)
    for i,j in product(range(7),repeat=2):
        a=[[M[(i+u)%7][(j+v)%7] for v in range(2)] for u in range(2)]
        mu+=sum(map(sum,a))/196
        sq+=sum(a[u][v]*a[p][q]*G[u][p]*G[v][q] for u,v,p,q in product(range(2),repeat=4))/49
        if i==j:
            b=[a[0][0],a[0][1]+a[1][0]-2*a[0][0],a[0][0]+a[1][1]-a[0][1]-a[1][0]]
            mud+=sum(x/F(k+1) for k,x in enumerate(b))/7
            sqd+=sum(x*y/F(k+l+1) for k,x in enumerate(b) for l,y in enumerate(b))/7
    var=sq-mu*mu;vard=sqd-mud*mud
    return mu,var,mud,vard
for s in range(1,7):
    a=moments(s,(1,1));b=moments(s,(1,-1));c=moments(s,(-1,-1))
    assert a[0]==b[0]==c[0]==F(360,7**5)
    print(s,'++',a,'+-',b,'--',c)
print('43218 exact completion panels')
for R in [14,28,42,84,140,280]:
    # collision-free rank2 bank with w much smaller than v
    w=R**4+1;W=R*R
    v=[W*w+1,W*w-1,W*w+R,(W+R+1)*w-R,W*w+R**2,W*w+R**3]
    assert gcd(w,7*lcm(*v))==1
    # rank2 with one homogeneous identification; w > all speeds
    A=[1,R+1,R**2+1,R**3+1]
    w=2*R**4*prod(A)+1
    v=[(w+1)//2,(w-1)//2,(w+R+1)//2,(w-R-1)//2,(w+R**2+1)//2,(w+R**3+1)//2]
    assert len(set(v))==6 and w>max(v) and gcd(w,7*lcm(*v))==1 and v[0]+v[1]==v[2]+v[3]==w
    if R in [14,28,42]:
        H=1 if R==14 else 2
        for k in product(range(-H,H+1),repeat=6):
            if sum(x*y for x,y in zip(k,v))%w==0: assert k[0]==k[1] and k[2]==k[3] and k[4]==k[5]==0
    print('clean colliding family R=',R,'digits',len(str(w)))

```
