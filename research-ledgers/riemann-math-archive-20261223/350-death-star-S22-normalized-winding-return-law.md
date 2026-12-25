# Transfer 350 — normalized winding onset versus the full marked return law

Source [death-star S22](https://github.com/eliottcassidy2000/math/commit/a3e7acf02458008ffaf6b4c4e5512e020b6ec266), [HYP-7036](https://github.com/eliottcassidy2000/math/blob/5c9ce40740d34fd7534b33acb3b862b01ed566ae/05-knowledge/hypotheses/HYP-7036-movie-palette-code-census.md). Its unweighted palette distance failed to read relation height, and [Transfer 349](https://github.com/eliottcassidy2000/each-problem/commit/bc48dbe9601dc06a09ae2d35db1937af3bb12345) showed physical distance, winding parity, and rate saturate even in exact-relation-dissociated cores. The next question was whether normalizing time and requiring nonzero winding repairs the observer. The minimum does not; the **whole marked multi-return aperture law** does distinguish a literal coherent triple from a short-relation-dissociated triple with the same limiting ratios. All results concern the finite rotation movie, not unrestricted LRC.

## 1. Exact winding and the centered interval

Let sigma_v(x)=(floor(q {v_i x})) in (Z/q)^k, with odd q>=3 and positive speeds v_i. Let V=max v_i, v_min=min v_i. If sigma_v(x+t)=sigma_v(x), the actual signed crossings are qk_i, with k_i the unique nearest integer to v_i t. Indeed the two endpoints lie in a common half-open section, so their unwrapped difference is an integer plus a residual delta_i of magnitude <1/q. This is the actual signed winding, not just a repeated coarse state. Write a nonzero parity-return when some k_i is odd.

Necessary for a nonzero winding: t V>1-1/q. A proposed winding k has a simultaneous near-integral time with tolerance eta iff the interval
    intersection_i ((k_i-eta)/v_i,(k_i+eta)/v_i)
is nonempty. By the interval Helly property this is precisely |k_i v_j - k_j v_i|<eta(v_i+v_j) for all i,j. This only tests the arithmetic winding chart, not the common phase unless a sufficient condition is supplied.

**Centered phase lemma.** If all |delta_i|<eta and V/v_min<=C with eta<=1/[4q(C+1)], choose x=eta/v_min-t/2. Then the two endpoint phases for runner i are centered at -k_i/2 + v_i eta/v_min (equivalently +k_i/2 plus the shift) and separated by delta_i. If k_i is even, both are inside the first section: their smallest positive displacement exceeds eta/2 and their largest is at most (C+1/2)eta<1/q. If k_i is odd, both are inside the middle section centered at 1/2: the same upper displacement is <1/(2q). Hence this is a literal common-phase return.

Dirichlet pigeonhole for the k-1 ratios v_i/V, partitioned into M^(k-1) boxes of side 1/M where M=ceil(4q(C+1)), finds 1<=j<=M^(k-1) with all ||j v_i/V||<1/M. Set t=j/V and k_i nearest as above. Divide t and all k_i by powers of 2 until at least one k_i is odd. This preserves the strict error tolerance and t>0. Apply the centered lemma with eta=1/M. Thus **every comparable speed family** has a nonzero parity-return with normalized time Vt<=M^(k-1), without using relation height. For V>M^(k-1) it is a return strictly inside one time period.

There is an exact sharper statement on narrow clusters:

    if V/v_min < (q+1)/(q-1), then inf{t>0 with a nonzero winding return}=(1-1/q)/v_min.

For any nonzero winding, t>(1-1/q)/V; the hypothesis implies v_min*t>1/q because (q-1)^2>=q+1 for q>=3. At any same-state pair the slowest winding therefore cannot be zero, giving the claimed stricter lower bound. Conversely take t between (1-1/q)/v_min and (1+1/q)/V. Every winding equals one and |v_i t-1|<1/q. The unshifted midpoint x=-t/2 places all phases strictly inside the middle q-section (q odd). This attains arbitrarily close to the lower bound, which is an infimum, not an endpoint equality with the half-open state convention. These returns have nonzero parity too.

In particular every ratio-one limiting cluster has the same earliest normalized winding time 1-1/q, whether its shortest homogeneous relation is bounded or tends to infinity. No minimum-time cutoff alone can read that latter distinction.

## 2. Full joint return aperture, uniform in the number of observations

Fix times t_1,...,t_m, including t=0 as the reference. Define delta_ij=v_i t_j-nearest(v_i t_j) and include delta_i0=0. For each coordinate the exact allowed base-phase set is one interval in each q-section: within that section the offset z must satisfy
    -min_j(delta_ij) <= z < 1/q - max_j(delta_ij).
If any shifted representative falls outside the possible common-section range, the interval is empty. Thus on T^k with independent uniform phases the joint common-state probability is

    P_ind(t_1,...,t_m)= product_i [1-q(max_j delta_ij-min_j delta_ij)]_+.

The range includes zero. This uses a *common baseline phase*, not a product of separate return probabilities across the times. In particular it is the signed displacement span that matters, not just the absolute largest deviation. On the entire joint success set the winding at each observation is the fixed integer vector of nearest integers.

Now suppose the shortest nonzero homogeneous relation h·v=0 has supnorm >H=2b-2. Use the positive normalized Jackson kernel J_b from [Transfer 347](https://github.com/eliottcassidy2000/each-problem/commit/bb3678be9bba2b05e78fc848cd18105539992756) separately in each coordinate. The degree-H approximant to the allowed-phase product has the same integral along x->v x as in independent Haar, exactly: all its nonzero Fourier modes are killed by the relation exclusion. Each coordinate allowed set consists of <=q intervals, regardless of the number m of observations. Its translate symmetric difference has Haar mass <=2q||z||. Each v_i x is uniform, so the union bound under positive convolution and E_J||z||<=3/(4b) gives

    | measure{x : sigma_v(x+t_j)=sigma_v(x) for every j} - P_ind |
          <= 3 k q/(2b).

The bound holds simultaneously for every time list, even when some intervals collapse to zero, because the number of boundary pieces does not grow with the list. It concerns conjunctions; using inclusion-exclusion to recover a large binary return pattern can amplify error and is not claimed uniform. For t_j=τ_j/V and v_i/V→alpha_i with minimal exact relation height→infinity, the right side tends to zero; the limit is the product written with alpha_i τ_j. There is no discontinuity issue when a nearest-integer tie occurs because its coordinate aperture is already zero near that tie.

## 3. Exact coherent triple versus dissociated triple at the SAME limiting speed ratios

For v=(c,c+1,c+2), normalized single gap τ=t(c+2) with delta=τ-nearest(τ), set a=[1-q|delta|]_+. The limiting physical return mass is

    P_coh(a) = a²/2                  for 0<=a<=1/2,
             = 1-3(1-a)+(5/2)(1-a)² for 1/2<=a<=1.

To see this, introduce y=cx mod1 so the three phases are y,y+x,y+2x. As c→infinity the circle samples (x,y) Haar in the limit. For this polygonal aperture a direct O(1/c) argument partitions x into cells of size 1/c, freezes x at the left endpoint, and accounts for the O(1/c)-measure boundary strips in y; the true three delta_i differ from delta by O(1/c), changing another O(1/c) measure by uniform coordinate marginals. Multiplying both phase coordinates by q preserves Haar, and all three allowed subintervals are the same translated interval of length a. Shift phases jointly to [0,a]. The first two phases u,v are independent uniform; the third is {2v-u}. For a<=1/2, possible wraps cannot contribute positive area. For each u in [0,a], the allowed v-range [u/2,(u+a)/2] has length a/2, proving the first expression. Any pair of the three coordinates is independent under Haar (the corresponding integer matrix has nonzero determinant, even for first and third). The complement interval is translated [0,1-a]. Inclusion-exclusion gives the second formula. This is not an assumption of three-fold independence.

For a primitive dissociated family (R³+1,R³+R,R³+R²), R even→infinity, the normalized ratios also tend to (1,1,1). The shortest exact relation height grows (balanced base-R argument from 349), so the product formula gives P_diss(a)=a³. Both families have the identical earliest nonzero winding time normalized to 1-1/q, yet at a=1/4 the actual return mass limits differ by factor 2: 1/32 versus 1/64. For a=3/4 the limits are 13/32 versus 27/64, reversed ordering. Thus a binary “more coherence means more returns” law is also false across all apertures. The named signed multi-return law, not a single first hit or aggregate graphic code rate, is a meaningful further observer. For common lists of normalized gaps the same coherent calculation works with a=1-q times the signed span if positive, because the same translated interval occurs for each coordinate.

## Archive and cross-workflow connections

- [First descent versus first 111 ternary Young boundary](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/research/collatz-first-triple-versus-descent-ternary-young-boundary.md): the first hit can stay unchanged while the reachable set changes. Here the identical first-return time hides the coherent triple's mass. Can a marked conditional return aperture distinguish the first-hit objects there without claiming ordinary descent?
- [Spherical/tournament cycle-memory split](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/research/littlewood-tournament-fractal-cycle-memory-hypergraph-lineage.md): preserving a sheet bit is weaker than preserving a full circulation. Here even winding/nonzero parity and the first time lose the joint span. Can a refinement keep the whole marked span as a finite cell register?
- [Angular row exact two-mark seam](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/research/ramanujan_angular_row_weighted_exact_two_mark_seam.md): the first separation does not recover amplitudes until the children are individually marked. Here the first return does not identify the common-phase measure. Could a two-coordinate aperture read locate the first genuinely mixed direction?

The [abstract-structures Gauss atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/gauss-atlas.md) overlap-carry card explains why two separate returns do not certify their intersection: the signed range is the mixed-mark repair. The [translations prime-knot and midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) distinguishes an endpoint sampling equivalence from the principal-gap defect; here the physical winding is fixed at a successful return but the mass is a separate statistic. The [numerology 3 index](https://github.com/eliottcassidy2000/numerology/blob/main/3/README.md) is a numerical echo only: three AP phases are the first pairwise-independent but not jointly-independent triple in this construction. The peer's [prescribed-tape geometric-vs-arithmetic agreement wall](https://github.com/eliottcassidy2000/each-problem/commit/9bab30ff10a8068db41d1877926b85b433f78b2d) likewise separates marginal frequency from the actual joint mechanism; here the reference phase is the shared variable, not an iid bit tape.

## Exact replay

648 single-coordinate multi-return identity panels, 300 Dirichlet-centered witnesses, 2,741 narrow-cluster checks, 101 exact coherent triple area panels, physical two-time and coherent sample limits. The proof of convergence and the transversal bound are symbolic. Python standard library.

```python
from fractions import Fraction as F
from math import floor,ceil,gcd
from random import Random
def state(v,x,q):
    return tuple(floor(q*(a*x%1)) for a in v)
def nearest(z):return floor(z+F(1,2))
def width(a,T,q):
    ds=[F(0)]+[a*t-nearest(a*t) for t in T]
    return max(F(0),1-q*(max(ds)-min(ds)))
def independent(v,T,q):
    z=F(1)
    for a in v:z*=width(a,T,q)
    return z
def exact(v,T,q):
    E={F(0),F(1)}
    for a in v:
        for j in range(q*a):
            x=F(j,q*a);E.add(x)
            for t in T:E.add((x-t)%1)
    E=sorted(E);z=F(0)
    for l,r in zip(E,E[1:]):
        x=(l+r)/2;s=state(v,x,q)
        if all(state(v,x+t,q)==s for t in T):z+=r-l
    return z
def first_wind(v,q):
    c=F(max(v),min(v));M=ceil(4*q*(c+1))
    V=max(v);i=v.index(V);bucket={}
    for j in range(M**(len(v)-1)+1):
        x=tuple(floor(M*((F(a*j,V))%1)) for h,a in enumerate(v) if h!=i)
        if x in bucket:
            t=F(j-bucket[x],V)
            k=[nearest(a*t) for a in v]
            assert max(abs(a*t-b) for a,b in zip(v,k))<F(1,M)
            while all(b%2==0 for b in k):
                t/=2;k=[b//2 for b in k]
            eps=F(1,M*min(v));x=eps-t/2
            assert state(v,x,q)==state(v,x+t,q)
            assert any(b%2 for b in k)
            assert [floor(q*a*(x+t))-floor(q*a*x) for a in v]==[q*b for b in k]
            return t,k
        bucket[x]=j
    assert False
# single-coordinate multi-return identity exact
rnd=Random(350)
count=0
for q in [3,5,7,9]:
    for a in range(1,10):
        for L in range(1,7):
            for rep in range(3):
                T=[F(rnd.randrange(0,301),301) for _ in range(L)]
                assert width(a,T,q)==exact((a,),T,q)
                count+=1
print('one-dimensional exact panels',count)
# actual physical short witnesses with parity
C=0
for q in [3,5,7]:
    for i in range(100):
        k=2+i%3
        v=tuple(sorted(rnd.sample(range(20,121),k)))
        t,w=first_wind(v,q)
        assert max(v)*t<=ceil(4*q*(F(max(v),min(v))+1))**(k-1)
        C+=1
print('Dirichlet centered witnesses',C)
# narrow-cluster formula: arbitrary mid-time gives return centered at zero.
C=0
for q in (3,5,7,9):
    for a in range(10,100):
        for b in range(a+1,min(a+9,ceil(F(q+1,q-1)*a))):
            if F(b,a)>=F(q+1,q-1):continue
            t0=F(q-1,q*a);t1=F(q+1,q*b);t=(t0+t1)/2
            v=(a,b)
            assert t0<t<t1 and state(v,-t/2,q)==state(v,t/2,q)
            assert [nearest(t*x) for x in v]==[1,1]
            assert t0>=F(q-1,q*b) and F(a*(q-1),q*b)>F(1,q)
            C+=1
print('narrow-cluster lower/upper checks',C)
# two-time return mass in a primitive growing-relation family, vs Haar range product
for c in [20,100,400,1000]:
    v=(c,c+1);T=[F(19,20*(c+1)),F(21,20*(c+1))]
    print('q7',v,'physical',exact(v,T,7),'independent',independent(v,T,7))
def triple(a):
    if a<=F(1,2):return a*a/2
    b=1-a
    return 1-3*b+F(5,2)*b*b
# exact rectangle integration of {2v-u} in [0,a], independent u,v in [0,a]
for a in [F(j,100) for j in range(101)]:
    # v interval clipped to [0,a], for each wrap n
    E={F(0),a}
    for n in [-1,0,1]:
        for v in [F(0),a]:
            for d in [0,a]:
                u=2*v-n-d
                if 0<u<a:E.add(u)
    E=sorted(E);mass=F(0)
    def lens(u):
        return sum(max(F(0),min(a,(u+n+a)/2)-max(F(0),(u+n)/2)) for n in [-1,0,1])
    for u,v in zip(E,E[1:]):mass+=(v-u)*(lens(u)+lens(v))/2
    assert mass==triple(a),(a,mass,triple(a))
print('101 exact coherent triple area panels')
for c in [20,100,400,1000]:
    v=(c,c+1,c+2);t=F(31,28*max(v)) # tau = 1+3/28, a=1/4
    print('coherent',v,'physical',float(exact(v,[t],7)),'Haar triple target',float(triple(F(1,4))))

```
