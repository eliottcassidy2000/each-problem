# Passage 71: exact cyclic trace-gluing rank and the minimum arithmetic carrier

Conversation corpus passage 71, lines 38829–39412 (bytes 929832–945673, SHA256 9ad2daca966414198b871c88629e3d7dfdd69f7b03ff6217bd4c6e3c82f598aa). This is a lattice theorem extending the rank-one complete comparison trace in this passage. The triangular-factorial target in the same passage is separately [resolved from the pinned cyclic height theorem](https://github.com/eliottcassidy2000/proven-conjectures/blob/be2c7d9b379976efc71ec324edbff8346c866ddf/proved/triangular-factorials-cyclic-height.md), with dependency and attribution. No raw transcript or personal content is reproduced.

## 1. Trace correction for an arbitrary finite cyclic action

Let M be a finite-rank free abelian group, with g^n=1, n>=2 (the action is not required faithful). Set

    N = 1+g+...+g^(n-1), F=M^g, K=ker N,
    r=rank K, s=rank F, G=M/(F+K),
    D=K/(n-N)M, T=F/NM.

The rational decomposition M_Q=F_Q ⊕ K_Q follows from N^2=nN. F and K are primitive lattices; nM lies in F+K. G is the actual integral gluing group, not D. T is the degree-zero Tate cohomology group for the cyclic action.

**Theorem 1.** There are natural injections and exact sequences

    0 -> G -> F/nF -> T -> 0,       m maps to Nm mod nF,
    0 -> G -> K/nK -> D -> 0,       m maps to (n-N)m mod nK.

For the first, if Nm=nf for f in F then m-f lies in K; for the second, if (n-N)m=nk for k in K then m-k lies in F. Both converses are immediate, and the quotients are as stated. These maps do not require a choice of basis or inverse over Z.

Consequently (noncanonically)

    D ⊕ (Z/n)^s ≅ T ⊕ (Z/n)^r.            (1)

Indeed for each prime power p^e||n, the p-primary G embeds in homogeneous cyclic groups of exponents p^e with ranks r and s. Such a subgroup with nontrivial invariant factors p^a_i can be made diagonal by Smith normal form of its inverse image in Z^r, respectively Z^s. Its quotient has factors p^(e-a_i) plus p^e for each unoccupied direction. This gives (1) prime by prime and then CRT. Trivial factors are omitted.

For a single d-site rotation orbit (d|n), K is the zero-sum lattice and F is the constant line, N=(n/d)J. Thus G=Z/d, T=Z/(n/d), and D=Z/(n/d) ⊕ (Z/n)^(d-2) for d>=2. For d=1, D=0. At d=n this recovers the complete comparison critical group of the passage. Taking direct sums handles permutation actions with arbitrary cycle types.

### Canonical duality, not merely equal Smith orders

Let M' be the integral dual, acted on contragrediently, and K'=ker N'. There is a perfect pairing

    D(M) × D(M') -> Q/Z,       ([k],[l]) -> l(k)/n modulo Z.

It is well defined since l kills F (and k kills F' under the dual pairing): evaluating (n-N)m gives n l(m). To show nondegeneracy, let pi=1-N/n be the rational complementary projection. K' is primitive in M', so its integer-valued dual is the projection pi(M) inside K_Q: every homomorphism K'->Z extends to M', since the quotient is free. If k pairs integrally with every l/n, then k/n lies in pi(M), hence k lies in (n-N)M. The identical argument on the other side proves both radicals are precisely the denominators divided out. Finite groups with zero radicals on both sides give a perfect pairing. This retains the integral comparison, beyond a determinant or a dimension.

## 2. Sharp minimum number of nonfixed dimensions for any gluing group

**Theorem 2.** Fix n and a finite abelian group A killed by n. For each p|n write

    A_p = direct sum_i Z/p^(a_{p,i}),    a_{p,i}>=1.

There exists an integral action g^n=1 with gluing group G=A and fixed rank s if and only if s>=max_p number_of_i (with 0 for the trivial group), and its minimum possible nonfixed rank is exactly

    R(A) = sum_p sum_i (p^(a_{p,i})-1).             (2)

The assertion is about allowing actions of order dividing n. Requiring order exactly n can impose a further cost if the gluing exponent is a proper divisor of n.

### Lower bound

The map m -> (g-1)m modulo (g-1)K gives an injection

    G -> K/(g-1)K.

It is defined because N(g-1)=0; if (g-1)m=(g-1)k, then m-k is fixed, which proves injectivity. Let H=K/(g-1)K, finite since g-1 is invertible on K_Q. Over Q, the action on K has cyclotomic constituents Q[x]/Phi_d(x), 1<d|n. Let m_{p,j} be the multiplicity of the constituent with d=p^j.

Choose a rational filtration whose successive factors are the isotypic components, in any desired order, and intersect it with K. Each resulting lattice inclusion is primitive. The maps g-1 are injective on all factors, so the snake lemma supplies a corresponding filtration of H with successive quotients the individual lattice coinvariants. If the constituent has d=p^j, that quotient is killed by p: Phi_d(g)=0 on the lattice quotient and Phi_d(1)=p, while Phi_d(g)-Phi_d(1) is divisible by g-1. Its order is exactly p^(m_{p,j}), the absolute determinant of g-1 there. Thus it is elementary abelian of that dimension. At every other d, the p-primary part is zero, since Phi_d(1) is either a different prime (prime-power d) or 1. These elementary cyclotomic identities follow from product_{d|m} Phi_d(x)=x^m-1 on taking x->1.

For a fixed p, order the filtration so the p^1 constituent is the TOP quotient, then p^2, and so on. All other constituents have trivial p-primary quotient. Multiplication by p moves one layer down, hence for every h>=0

    log_p |p^h H_p| <= sum_{j>h} m_{p,j}.

The injection A_p into H_p implies

    sum_i max(a_{p,i}-h,0) <= sum_{j>h} m_{p,j}.      (3)

Let w_j=phi(p^j). The nonfixed rank contributed by these constituents is sum_j w_j m_{p,j}. Its telescoping expression is

    w_1 sum_j m_{p,j}
       + sum_{h>=1}(w_(h+1)-w_h) sum_{j>h} m_{p,j}.

Every coefficient is positive. Substituting (3) yields at least sum_i sum_{j=1}^{a_{p,i}} phi(p^j) = sum_i(p^(a_{p,i})-1). Summing p and ignoring any non-prime-power constituents proves (2) as a lower bound. The fixed-rank lower bound is immediate from G embedded in F/nF.

### Sharp witness with no wasted cyclotomic modes

First suppose A=Z/q, q|n. For each maximal prime power t=p^a||q take the regular permutation lattice L_t=Z^t with cyclic rotation and augmentation eps_t. Form the fiber lattice

    M_q = { (x_t): eps_t(x_t) is the same integer for all t }.

Use the same one-step rotation in each block. It has order q (and hence divides n). For q=1 take the trivial rank-one lattice.

For q>1, a basis is x0=(e0 in every block) plus the within-block differences e_j-e0, 1<=j<t. These differences span the entire K; the common augmentation provides the remaining coordinate. The fixed lattice has rank one generated by f=((q/t)1_t)_t: a constant vector in each block must have common augmentation divisible by every t, hence by q. On M_q the norm sends an element of common augmentation a to (n/q)a f. So T=Z/(n/q), F/nF=Z/n, and G=Z/q. Its nonfixed rank is precisely sum_{t||q}(t-1). This meets (2).

Decompose arbitrary A into invariant factors Z/q_i, apply this construction to each factor and take direct sum. Add any number of trivial integral coordinates to raise fixed rank to the desired s. Each prime component contributes exactly its own summands in (2), proving all achievable minima. The zero group is realized by the trivial action. This construction proves sharpness simultaneously at all primes, not just separate residue existence.

### Examples and an observer limitation

- q=12: minimal nonfixed rank 3+2=5 (six total), rather than eleven.
- q=21: 2+6=8; q=60: 3+2+4=9; q=1440: 31+8+4=43.
- q=27 and 125: prime powers cannot compress their complete cyclic carriers; minimum nonfixed ranks 26 and 124. This is a precise distinction behind the archived 27/125 planar-versus-solid analogy, not an identification of those solids with the lattices.
- Regular n-site permutation and its rationally isomorphic split lattice F ⊕ K have the same complete character, including every power trace. Their G are respectively Z/n and 0. Thus no rational spectrum, even all traces of cyclic transport, recovers the integral comparison. This is exactly the sort of lost named data that distinguishes equal-spectrum Hamilton counts in the tournament program.

For a putative periodic Collatz orbit of length n the bare permutation module on orbit sites is always regular and gives the same G=Z/n and D=(Z/n)^(n-2) as any artificial n-cycle. No scalar trace-gluing argument on that module distinguishes existence of an actual positive Collatz cycle; a further arithmetic constraint on the specific edges is essential. The peer's [first-hit compiler reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798476894947219) retains precisely this distinction: an actual inverse edge, not just an abstract carrier, is needed for the conditional Chan–Pak implication. The current rank theorem is a real necessary cost for an enhanced integral observer, not a proof of Collatz or Chan–Pak.

For an arithmetic application take a torsion-free Mordell–Weil lattice modulo torsion with a cyclic Galois action. These formulas apply to the integral trace and its correction on that lattice. An asserted arithmetic construction with gluing group A must have at least R(A) nonfixed dimensions. This says nothing automatic about realization as a prescribed Sha group, or canonical comparison with synthetic cohomology. In the passage's rank-one-coordinate trace kernel situation, the regular permutation model is a special case of Theorem 1. The lattice statements here are unconditional and independent of the December 25 BSD manuscripts.

## 3. Exact replay and fresh archive links

Constructed 167 individual (n,q) blocks for 2<=n<=42 and q|n; verified g^n=I, N^2=nN, fixed rank one, primitive invariant generator, and full Smith factors of nI-N on K. Forty mixed-group direct sums with random integral unimodular shears verified the same nonzero Smith factors after forgetting the marked basis. The all-order proof above does not rely on these tests. The independent replay is included below.

- [Pell integral gluing at Collatz exponent 21](https://github.com/eliottcassidy2000/abstract-structures/commit/1c5cbad4a0016ba954542488d900a3b9bc23549e) shows a local-global cyclic-gate obstruction; here the exact rank cost of a gluing of order 21 is eight, not twenty, when the 3 and 7 modes share one common augmentation.
- [13-site difference-set phase visibility](https://github.com/eliottcassidy2000/numerology/commit/f11ac770104fdca172b0fb1015c8832aabbf2d88) measures five symmetric phase contrasts; the prime-power theorem instead requires twelve nonfixed integral directions to glue a cyclic order-13 line. Those are different observation models.
- [Primitive-polygon cotangent norms and Fisher ports](https://github.com/eliottcassidy2000/translations/commit/b613bfe907405cce10651559b2aee7a3fb58738a) uses exactly the prime-power exceptional cyclotomic norm. Here the determinant contributes one elementary p-layer per constituent and the extension filtration determines how the layers can form longer cyclic factors.
- The [peer's all-degree exterior comparison theorem](https://github.com/eliottcassidy2000/each-problem/commit/bcd63247654a99f04ce103a591d112f67d80ccff) handles the fixed complete-site contraction and its Pascal multiplicities. Here arbitrary cyclic actions and nontrivial integral gluing are allowed; the sharp rank cost is not visible in the rational decomposition. The [prime-atom Chan–Pak reduction](https://github.com/eliottcassidy2000/proven-conjectures/blob/eaf33df235f5d2743a0f52869882f26086cd9595/reviewed/chan-pak-prime-atom-equivalence.md) also separates primary atoms before recombining, but its realization problem is combinatorial, not solved by the lattice construction.

### Replay (Python/SymPy)

```python
from sympy import Matrix, eye, zeros, factorint, divisors, ZZ
from sympy.matrices.normalforms import smith_normal_form
from math import gcd
from random import Random

def block(n,q):
    parts=[p**a for p,a in factorint(q).items()]
    r=sum(t-1 for t in parts)
    g=eye(r+1)
    off=1
    for t in parts:
        g[off,0]=1
        for j in range(1,t):
            col=off+j-1
            for h in range(off,off+t-1):g[h,col]=0
            g[off,col]=-1
            if j+1<t:g[off+j,col]+=1
        off+=t-1
    N=zeros(r+1)
    z=eye(r+1)
    for _ in range(n):
        N+=z
        z=g*z
    assert z==eye(r+1) and N*N==n*N and N.rank()==1
    assert N[:,1:]==zeros(r+1,r)
    invariant=N[:,0].applyfunc(lambda v:v*q/n)
    # N(M)=(n/q)F with F primitive
    assert all(x.q==1 for x in invariant)
    from functools import reduce
    assert reduce(gcd,map(int,invariant))==1
    P=n*eye(r+1)-N
    assert P[0,:]==zeros(1,r+1)
    S=smith_normal_form(P[1:,:],domain=ZZ) if r else zeros(0,1)
    expected=([n//q]+[n]*(r-1)) if r else []
    assert [abs(S[j,j]) for j in range(r)]==expected
    assert r==sum(t-1 for t in parts)
    return g,N,r,expected

tests=0
for n in range(2,43):
    for q in divisors(n):
        block(n,q); tests+=1
print("single cyclic blocks",tests)
rng=Random(42)
for trial in range(40):
    n=rng.choice([6,8,12,15,18,20,24,30,36])
    ds=divisors(n)
    qs=[rng.choice(ds) for _ in range(rng.randint(1,4))]
    gs=[];Ns=[];rs=[];expected=[]
    for q in qs:
        g,N,r,s=block(n,q)
        gs.append(g);Ns.append(N);rs.append(r);expected+=s
    G=Matrix.diag(*gs); N=Matrix.diag(*Ns)
    r=sum(rs); s=len(qs); k=r+s
    # Random unimodular shear disguises marked coordinates.
    U=eye(k)
    for _ in range(5):
        a,b=rng.sample(range(k),2) if k>=2 else (0,0)
        if a!=b:U[a,:]+=rng.choice([-2,-1,1,2])*U[b,:]
    W=U.inv(); G2=U*G*W; N2=U*N*W
    assert G2*N2==N2 and N2*N2==n*N2
    # Full Phi cokernel free s plus D, so Smith nonzero factors are invariants of D.
    R=smith_normal_form(n*eye(k)-N2,domain=ZZ)
    S0=smith_normal_form(Matrix.diag(*expected),domain=ZZ) if expected else zeros(0)
    assert [abs(R[j,j]) for j in range(r)]==[abs(S0[j,j]) for j in range(r)]
print("mixed group & shear checks",40)
for n,q in [(12,12),(21,21),(60,60),(125,125)]:
    print(n,q,sum(t-1 for t in [p**a for p,a in factorint(q).items()]))

```
