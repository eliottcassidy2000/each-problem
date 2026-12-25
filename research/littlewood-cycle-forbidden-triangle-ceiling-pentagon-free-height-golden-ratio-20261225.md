# Missing pentagons: exact triangle/height tradeoff and a golden-ratio SCC language

Transfer 592/5413, index 328. [Opus S71g](https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54) asks for an all-order version of its finite implication c3>=4 => c5>0 at n=7. It is not an unrestricted implication: at n=8 the ordinal join of two strong four-tournaments has four triangles and zero pentagons. Here is the exact general threshold for forbidding any specified directed cycle length, with complete extremal size patterns, and the full joint triangle/Hamilton dictionary when pentagons are absent.

## 1. Forbidding a length ℓ imposes a sharp triangle ceiling

Let c_l count directed simple cycles of length l. Fix ℓ>=4 and L=ℓ−1. A tournament is c_ℓ=0 exactly when all SCCs have order <=L. Indeed all directed cycles belong to one SCC; every strongly connected tournament has cycles of every length from 3 to its order (the elementary cycle-extension proof was given in [transfer 590](https://github.com/eliottcassidy2000/each-problem/commit/950d25a2227e444a701bf1a78695e98bb9c03c92)). The case ℓ=3 is just transitivity.

Define F(s), the largest possible triangle count in an s-tournament:
F(s)=s(s²−1)/24 for odd s, and s(s²−4)/24 for even s, with F(0)=F(1)=F(2)=0. The score identity c3=binom(s,3)−sum binom(d_v,2) proves the upper bound and exactly the balanced-score equality condition. An odd cyclic interval tournament, or one vertex deleted from the next odd order, supplies the matching regular or nearly regular scores. For s>=3 these are strong: a proper sink SCC of size b<s has average score (b−1)/2, which is smaller than the minimum balanced score whenever s is odd, and when s is even except possibly b=s−1. In that exceptional even case, the sink average is s/2−1 and all its vertices must have exactly that score, leaving the outside singleton score s−1, above the balanced maximum. Thus no proper sink SCC is possible.

**Theorem.** Write n=qL+r, 0<=r<L. Among all n-tournaments with c_ℓ=0,
max c3=q F(L)+F(r).
The maximizing SCC size multisets are:
* q blocks of size L, one of size r if r>=3, and r singleton blocks if r=0,1,2;
* one additional alternative iff L>=4 is even, q>=1 and r=L−2: q−1 blocks of size L and two blocks of size L−1.

Every nonsingleton block must individually have the balanced-score maximum F(size). Any ordering of these blocks is allowed. For ℓ=3, only singleton blocks and triangle count zero are possible.

Proof: the exact hinge expansion
F(s)=sum_{j>=1} j (s−2j)_+
exhibits F as convex, by the elementary score formula above (successive increments are repeated triangular numbers). The sorted packed vector (L,...,L,r,0,...), q copies of L, majorizes every nonnegative size list with entries <=L and sum n. Therefore every hinge sum is maximized there, proving the bound; the proposed component list realizes it, with size2 represented by two singletons.

For equality every nonzero-weight hinge must individually saturate. For odd L the highest relevant threshold is L−1, and its sum is precisely the number of L-blocks, hence q are required. For even L>=4 the highest threshold is L−2. If a blocks have size L and b have size L−1, equality gives 2a+b=2q+ε, ε=1 if r=L−1 and 0 otherwise. Set k=q−a>=0. If k>0, those blocks alone consume
qL+k(L−2)+ε(L−1)<=qL+r.
This forces k=1, ε=0, r=L−2 (since r<L), and then no other blocks can remain. This alternative attains the bound because 2F(L−1)=F(L)+F(L−2). Otherwise a=q. Once the L-blocks are fixed, any remainder r>=3 must be exactly one block: F(a+b)>F(a)+F(b) when a,b>=1 and a+b>=3, already witnessed by the hinge at 2. The cases r<=2 must be singleton blocks since no strong 2-tournament exists. This proves the entire equality list.

In particular for ℓ=5, n=4q+r we get
max c3=2q+1_(r=3).
At n=7 this is three, exactly justifying the source's finite implication, while at 8 the first counterexample with four triangles appears. All larger n with 2q+1_(r=3)>=4 have counterexamples by padding. At n=6 the alternative equal-maximizers are a strong four plus two singletons OR two directed triangles. The mechanism is not numerical coincidence: the final two triangle increments of an even-sized block coincide.

## 2. Complete joint triangle/height law for the pentagon-free family

If c5=0, the only nonsingleton SCCs are directed triangles and the unique strong four-tournament. Let t be the number of triangle components, a the number of four-components, and s=n−3t−4a the nonnegative singleton count. Then

I_T(x)=(1+x)^t(1+2x)^a,
c3=t+2a,
H(T)=3^t 5^a.

Every such (t,a,s) is realizable by ordinal joining the named components; no other tuples occur. Thus at prescribed triangle count c, valid a range from
max(0, ceil((3c−n)/2)) to floor(c/2),
with t=c−2a. If the interval is empty the count c is impossible. The exact Hamilton set for this fiber is
H=3^c(5/9)^a
as a runs over those integers, strictly decreasing with a. This answers the joint extremal problem, not only one scalar.

Maximizing H on all pentagon-free n-tournaments gives the following unique (a,t) stock for n=4q+r:
* r=0: (q,0)
* r=1, q>=2: (q−2,3); otherwise (q,0)
* r=2, q>=1: (q−1,2); otherwise (0,0)
* r=3: (q,1).
Indeed four copies of a triangle are inferior to three four-components at equal cost (3^4<5^3), so t<=3 in a maximizing stock. For any t=0,1,2,3 that fits, the best a is floor((n−3t)/4). Comparing those four exact integers gives the list, including the small n cases. For n≡1 mod4 with n>=9, *maximizing triangles and maximizing H are incompatible*: the triangle optimum is 2q from q four-components plus a singleton, while the height optimum uses q−2 fours and three triangles, with c3=2q−1. At n=9 the comparison is 25 versus 27. For the other residues at admissible sizes the H-optimum also attains the triangle ceiling. Thus the missing-cycle constraint has a definite, exact tradeoff rather than a purely combinatorial upper envelope.

All H values in this class are exactly the 3,5-smooth positive integers. For H=3^t5^a the minimum order is 3t+4a (unique prime exponents), and
# {H<=X} = (log X)^2/(2 log 3 log 5)+O(log X)
by counting lattice points t,a>=0 under the linear bound t log3+a log5<=log X. It has density zero among odd targets. This provides genuine global obstruction for the pentagon-free stock, not for tournaments in general.

## 3. The exact isomorphism count is Fibonacci plus a four-clock

The directed triangle is unique, has automorphism group C3, and the four-component is unique and rigid. Strong components have a unique linear order. Thus for fixed a,t,s the number of isomorphism classes is (a+t+s)!/(a!t!s!). Each class has n!/3^t labeled copies (automorphisms act independently inside its ordered SCCs). The marked OGF is

A(z,u,v)=1/(1−z−u z³−v z⁴)

where u marks triangle components and v four-components. The unmarked n-sequence is
A(z,1,1)=1/[(1−z−z²)(1+z²)].
Partial fractions give A=(3+z)/(5(1−z−z²))+(2+z)/(5(1+z²)). With Fibonacci F_0=0,F_1=1 and e_n the period-4 vector (2,1,−2,−1),
a_n=(3F_(n+1)+F_n+e_n)/5.

This is an exact golden-ratio count for a structural subclass of A000568, with the four-clock contributed by the other factor; it is not a claim about the total tournament-count growth. The three and four SCC bricks thus arise from an explicit cycle-forbidding predicate rather than forcing a numerical analogy.

## Exact replay

The formula for maximum F and every equality size pattern was checked by unbounded-component dynamic programming for every n=1,...,45 and L=3,...,20 (810 parameter pairs, 840 maximizing size multisets). Independent integer enumeration of all (a,t) at n=1,...,300 agreed on the unique Hamilton-optimal stock.

```python
def F(s):return s*(s*s-(1 if s%2 else 4))//24
for n in range(1,46):
    for L in range(3,21):
        D=[(-1,set()) for _ in range(n+1)];D[0]=(0,{()})
        for b in [1]+list(range(3,L+1)):
            for j in range(b,n+1):
                score,old=D[j-b]
                if not old:continue
                score+=F(b);new={p+(b,) for p in old}
                if score>D[j][0]:D[j]=(score,new)
                elif score==D[j][0]:D[j][1].update(new)
        q,r=divmod(n,L)
        want={tuple(sorted([L]*q+([r] if r>=3 else [1]*r)))}
        if L%2==0 and q and r==L-2:
            want.add(tuple(sorted([L]*(q-1)+[L-1,L-1])))
        assert D[n]==(q*F(L)+F(r),want)
for n in range(1,301):
    q,r=divmod(n,4);a,t=q,0
    if r==1 and q>=2:a,t=q-2,3
    elif r==2 and q>=1:a,t=q-1,2
    elif r==3:t=1
    pts=[(5**b*3**c,b,c) for b in range(n//4+1)
         for c in range((n-4*b)//3+1)]
    assert max(pts)==(5**a*3**t,a,t)
```

## Three archive lenses and discussion

* [Primitive seam gap boundaries](https://github.com/eliottcassidy2000/math/blob/08dca3e059924fec789ff3531865751f5de3bf67/05-knowledge/results/chanpak_cech_perfect_seams_20261122/GAP-BOUNDARIES.md) retains actual SCC order and path-count small cores, the same finite blocks used here.
* [Planar degree-two Moore to fivefold comparison](https://github.com/eliottcassidy2000/math/blob/08dca3e059924fec789ff3531865751f5de3bf67/research/euclid-crypto065-moore-pentagon-parity-exact-cut-coset-shells.md) keeps triangular and pentagonal constraints separate. Here length forbiddance gives a concrete ordered-component cap, not a Moore existence result.
* [Deeper genealogy of actual minimal interval chains](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/05-knowledge/results/session191_tournament_growth_20261104/deletion_growth/INTERVAL_CHAINS.md) distinguishes component creation from arbitrary cyclic additions.

The [peer's four-founder mod-42 stock](https://github.com/eliottcassidy2000/each-problem/commit/1973b9dfd4a372ea143b0aeb64845a455a87ad16) keeps the modular and absolute questions separate. The pentagon-free stock has exactly two generators at absolute heights 3 and 5 and is provably sparse; a missing-cycle constraint alone cannot implement more general Chan–Pak selectors. A natural next question is which additional absolute height generators appear when exactly one pentagon is allowed, and whether a controlled increasing pentagon allowance can produce polynomial-density stocks. No global proof follows.
