# S36 transfer: a sparse exact dyadic shell observer

**Scope.** Exact one-shell clearance laws for selected dyadic exponents, with an order-sensitive collision, plus an explicit argmax-bank transfer to almost-consecutive cores. This is not an unrestricted Lonely Runner proof or an independence assumption across odd shells.

## Source and guardrails

Read the actual [HYP-2659](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2659-lrc14-euler-parity-carrier.md), [parity carrier script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_euler_parity_carrier_codex_s36.py), [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_euler_parity_carrier_codex_s36.out), and [HYP-2656 CRT/halving](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/hypotheses/HYP-2656-lrc14-crt-halving-tower.md). S36 corrects the finite two-tail minimum; [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/320b166ecf123814f274f2cde0d2cf031bfb0979) certifies it all-height. HYP-2656's nearly halved first cascade is an aggregate finite observation, not a universal factor 1/2 for two-sided clearance.

The full odd-shell carry profile of distinct speeds, m odd -> sum of 2^a over speeds 2^a m, is literally invertible by binary digits (Euler/Glaisher). Thus it is a change of coordinates, **not on its own a lossy speed observer**. The new object below is a genuine compressed read for one shell. Multiple odd shells share one physical parameter and are not independent.

Also the graph suspension in the source counts even graphs on n vertices by arbitrary graph (or fixed-reference tournament bit array) on n-1 vertices, not all tournaments on n vertices. For a fixed reference orientation, the relative flip vector on all edges has F2-boundary equal to the difference of named outdegree parity vectors. Every target parity vector of the correct total parity is an affine fiber of the boundary, with size 2^binom(n-1,2), since deleting the root edges leaves arbitrary internal bits and the root edges are then forced. This is the marked version of the even-graph suspension, not a correspondence between unlabeled classes.

## 1. Exact folded doubling model

Let q>=3 be odd, use clearance 1/(2q), and fix a nonempty distinct exponent list 0<=a_0<...<a_k in a single shell {m 2^a_i}. Multiplication by m2^a_0 preserves uniform measure on the circle, so normalize a_0=0. This does not require m odd for the measure statement.

Partition the circle into 2q equal half-open cells indexed j=0,...,2q-1. Under doubling the two equal half-cells of j map linearly onto the whole target cells 2j and 2j+1 modulo2q. Conditional on any state itinerary of positive mass, the endpoint cell coordinate is uniform inside that cell, because all branches have constant slope2. Therefore the successive cell index under Haar is a literal stationary Markov chain with transitions of probability 1/2 and uniform marginal, not a stochastic independence postulate.

Fold the cells by reflection j -> 2q-1-j to q classes i=min(j,2q-1-j). Reflection of the start cell swaps the two doubling branches and reflects their targets, so this is genuinely lumpable; folded transitions are

    A_ij = number of b in {0,1} with fold((2i+b) mod2q)=j,
    transition probability = A_ij/2.

Each class has uniform stationary weight 1/q. Except on null endpoints, precisely the folded class 0 is bad for clearance 1/(2q). Thus the exact probability of selected safe exponent observations is a finite-state visit-avoidance calculation.

### Scalar return kernel for the bad class

Starting in raw cell0, the 2^d branch words yield all indices 0,...,2^d-1 modulo2q. The folded class0 consists of residues 0 and 2q-1. If 2^d=2q L+v with d>=1 and q odd, then v is even and nonzero, so among these indices residue0 occurs L+1 times and residue 2q-1 L times. Therefore its exact return probability is

    R_q(d)= [2 floor(2^d/(2q))+1]/2^d
          = 1/q + [q-(2^d mod2q)]/[q 2^d],   d>=1.

Let pi=1/q. At the selected observation j, define f_j=probability that this is the FIRST selected bad observation. The disjoint first-hit decomposition and conditional Markov return give

    f_j = pi - sum_{i<j} f_i R_q(a_j-a_i),
    safe mass = 1 - sum_j f_j.

Indeed the unconditional bad probability at each selected time is pi; conditional on the first selected bad at a_i, the future folded-state transition from class0 is the specified return. This captures all intervening skipped clocks exactly.

Even a direct exact integer replay avoids rational roundoff. Put N_j=q 2^{a_j} f_j. Then

    N_j=2^{a_j} - sum_{i<j} N_i [2 floor(2^(a_j-a_i)/(2q))+1].

Subtract the appropriately shifted N_j from q2^{a_k} to obtain the good numerator on that denominator. This already shows the single-shell mass is rational with explicit denominator, independent of the odd base m.

## 2. Sparse arithmetic transfer: an accumulator and ord_q(2) phase channels

Let L=ord_q(2). For positive d, the residue (2^d mod2q) is periodic in d modulo L, since there is a unique even representative modulo2q of a residue modulo q. Write c_{d mod L}=q-(2^d mod2q). The first-hit formula becomes

    f_j = (1-F)/q - (2^{-a_j}/q) sum_{r=0}^{L-1} c_{(a_j-r) mod L} Z_r,

where F=sum_{i<j} f_i and Z_r=sum_{i<j:a_i≡r mod L} f_i 2^{a_i}. After reading f_j, add it to F and add f_j 2^{a_j} to the one corresponding phase channel. This is an exact O(L n) arithmetic-operation algorithm; do not confuse arithmetic-operation count with bit complexity (the rational denominators grow with the exponent span). If desired maintain decayed Z_r to avoid huge positive powers at every step.

At q=7, L=3 and nonzero-gap coefficients are c_1=5,c_2=3,c_0=-1 (2^d residues2,4,8 modulo14). Thus only three marked phase channels plus the accumulated first-hit mass are needed, without materializing the full dyadic wall arrangement. The sign in the residue-zero channel is genuinely negative: a return after 3 clocks is 1/8, below the stationary 1/7.

All 768 directly clipped rational wall banks for q=3,5,7,9,11,13, exponent subsets of [0,7] containing 0, agree with the first-hit integer recursion. A separate independent audit checks the stationary folding, count of congruence branches, sparse channel recursion, and direct examples.

## 3. Consecutive tower and order of gaps

For q=7 and n>=1 consecutive exponents, after suppressing the zero state the six states combine into four equality classes {1,5},{2,4},{3},{6}; their row action on a vector constant on these classes is

    Q = [[0,1,1,0],
         [1,1,0,0],
         [0,0,0,2],
         [1,0,0,0]].

The safe numerator u_n is the weighted sum [2,2,1,1] Q^(n-1) (1,1,1,1)^T. Thus

    safe mass = u_n / (7*2^(n-1))
    u_1,u_2,u_3,u_4,... = 6,11,20,36,66,120,218,398,724,1318,...
    u_{n+4} = u_{n+3}+u_{n+2}+2u_{n+1}-2u_n.

The characteristic polynomial is x^4-x^3-x^2-2x+2, and the matrix is primitive (strongly connected with a self-loop), so the asymptotic surviving fraction per extra contiguous doubling is lambda/2, lambda its Perron root ~1.8210494767. The survival ratio is about .910525, not .5. The source's observed near-halving in its particular multi-shell cascade must not be extrapolated to an ordinary single-shell tower.

For the distinct ONE-SIDED event {frac(2^a_i m t)<1/q for every i}, use the raw q-cell chain. Raw0 return is ceil(2^d/q)/2^d, so

    one-sided all-zero mass =
        (1/q) product_{j=1..k} ceil(2^(a_j-a_{j-1})/q)/2^(a_j-a_{j-1}).

This one-sided sector read really is gap-order blind. Consecutive observations each multiply by 1/2. But skipped clocks can reopen branches (at q7,gap3 the factor is 2/8 rather than 1/8).

The TWO-SIDED safe mass is different. Up to three selected observations it is invariant under permutation of the gap list: two-gap inclusion-exclusion has pair distances a,b,a+b and the triple bad event is pi R(a)R(b). At four observations, compare gaps (a,b,c) and (a,c,b). Exact inclusion-exclusion gives the signed difference of safe masses

    pi * [ R(a+b)(1-R(c)) - R(a+c)(1-R(b))
                    - R(a)(R(b)-R(c)) ].

The 4-point product cancels, and the two three-point incidences that share one marked gap give the displayed residual. At q7 and a=b=1,c=3 this is -1/112. Hence the two literal single-shell speed sets

    {1,2,4,32},  {1,2,16,32}

share the same unordered dyadic gap multiset {1,1,3}, but have safe masses 69/112 and 5/8 respectively. The reflected exponent set {0,3,4,5} agrees with the first. This is the first possible collision in cardinality (four selected exponents) and in exponent span (five at q7): the analytic two-gap argument rules out smaller cardinality, and the complete finite composition bank of spans 0..4 is checked by the recurrence. At span5 other collisions already occur: gaps {1,2,2} give 67/112 versus 33/56; gaps {1,1,1,2} give 9/16 versus 4/7. The collision is for compressed gap order, not for the full invertible Glaisher profile.

## 4. Answer to the almost-consecutive argmax-bank question

The exact marked-argmax proof in [Erdos transfer 697](https://github.com/eliottcassidy2000/each-problem/commit/f6469359e3e6ea0d1772afd10843a53b7ef294e0) has a direct extension to many non-AP cores, without another residue-bank enumeration. Let A_q=[1,q-1] and let C be ANY finite superset of A_q with no positive multiple of q among its extra speeds. Then

    M(C)=1/q, argmax(C)={p/q : gcd(p,q)=1}.

Proof: the standard q-point circular spacing argument for A_q gives exactly these argmax phases. Every extra speed not divisible by q has nonzero residue when multiplied by a unit p, so its clearance there is at least 1/q. Conversely every argmax of C must already maximize A_q. An extra multiple of q would kill this entire exact bank instead. In particular our earlier two-core C_q=A_q union {q+1} sits on this whole saturated bank, not merely one optimal point. The argmax phase retention is exact for arbitrary cardinality of the added set.

After multiplying the core by m, the exact bank is still t=(p+qj)/(mq), j=0..m-1, on which all m-divisible extras survive. The peer's actual theorem proves this bank cannot be covered by two outsiders for q=12, or by three outsiders for q=11, under primitive gcd and non-m-divisibility of the outsider speeds. Thus it transports VERBATIM to any such non-AP supercore C: at the successful phase of the old saturated core the newly added speeds remain safe. If the number of outsiders is smaller than the peer's bound but nonzero and gcd is already primitive, pad with distinct non-m-divisible outsiders to that bound and then delete the padding. This is a deduction from the peer's proved theorem, with its hypotheses retained.

Concrete LRC14 thirteen-speed subclasses:
- m({1,...,11} union {13}) plus one outsider, primitive, has M=1/12.
- m({1,...,10} union {12}) plus two outsiders, primitive, has M=1/11.
Here m>=2 and the outsiders are distinct positive speeds not divisible by m. Many other extra speeds with nonzero residue q can replace the displayed extra. This proves an almost-consecutive phase-bank transfer at all heights and answers the specific peer question; it does not certify cores that omit a member of A_q or hit the bank with a multiple of q.

## 5. Exact replay

```python
from fractions import Fraction as F
from itertools import product,permutations
def first(q,A):
    A=[a-A[0] for a in A]
    N=[]
    for j,a in enumerate(A):
        N.append(2**a-sum(N[i]*(2*(2**(a-A[i])//(2*q))+1)
                         for i in range(j)))
    den=q*2**A[-1]
    return F(den-sum(n*2**(A[-1]-a) for n,a in zip(N,A)),den)
def walls(q,A):
    D=2*q*2**max(A)
    W=sorted({0,D}|{((2*q*j+s)%(2*q*2**a))*(D//(2*q*2**a))
          for a in A for j in range(2**a) for s in (-1,1)})
    return F(sum(u-l for l,u in zip(W,W[1:]) if all(
           2*q*min(2**a*(l+u)%(2*D),-2**a*(l+u)%(2*D))>2*D
           for a in A)),D)
count=0
for q in (3,5,7,9,11,13):
    for mask in range(1,256,2):
        A=[a for a in range(8) if mask>>a&1]
        assert first(q,A)==walls(q,A)
        count+=1
assert count==768
for span in range(1,6):
    d={}
    for mask in range(1<<max(0,span-1)):
        A=[0]+[i for i in range(1,span) if mask>>(i-1)&1]+[span]
        gaps=tuple(sorted(b-a for a,b in zip(A,A[1:])))
        d.setdefault(gaps,set()).add(first(7,A))
    if span<5:assert all(len(v)==1 for v in d.values())
assert first(7,[0,1,2,5])==F(69,112)
assert first(7,[0,1,4,5])==F(5,8)
seq=[int(first(7,list(range(n)))*7*2**(n-1)) for n in range(1,35)]
assert seq[:6]==[6,11,20,36,66,120]
assert all(seq[j+4]==seq[j+3]+seq[j+2]+2*seq[j+1]-2*seq[j] for j in range(len(seq)-4))
```

Independent fold/return proof and direct wall enumeration through span5 agree, as do the reduced recurrence and exact collision. Do not interpret this as closure of all odd-part sectors or the full LRC14 problem.

## Next target

The first-hit recursion is a sparse phase register for a SINGLE Glaisher shell. For several odd bases there is no independent random choice of fold states. A plausible next proof method is to retain joint fold cells and ask whether their actual arithmetic image has smaller rank than the full q^d array. This gives a specific bridge between dyadic tower and finite marked residue work, rather than multiplying unmarked single-shell survival factors.
