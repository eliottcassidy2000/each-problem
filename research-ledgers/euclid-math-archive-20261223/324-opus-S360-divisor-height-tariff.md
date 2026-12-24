# Rotation 324 — exact divisor-blocker height tariffs and nested full-tooth floor

Source [Opus S360 THM-1035](https://github.com/eliottcassidy2000/math/commit/dc4d5f8f17bf957e7ac3eb9d7b2e007c6d541bd8): seven moduli suffice for the classical 1/q sieve (8..14), and separated quadruple lower bound is explored. The minimality of seven moduli inside [2,14] also has a direct argument: these are exactly the maximal elements of the divisibility order, each with no larger multiple in the range. We now price **how many physical speeds** must cover those seven obligations when their height is constrained, and give a rigorous full-tooth S4 variant.

## Exact height and total-height tariff

Let Q={8,9,10,11,12,13,14}. For any existing core S of positive integer speeds, let M⊂Q be the set of moduli dividing no element of S. Want at most k extra distinct positive speeds to block every remaining small modulus. Necessarily and sufficiently the maximum added speed is at least
    H_k(M)= min over partitions of M into at most k nonempty blocks of max_B lcm(B).
The minimum possible sum of added speeds is
    T_k(M)= min over partitions of M into at most k blocks of Σ_B lcm(B).
The empty demand costs zero. Proof: assign each obligation to a speed that kills it, producing a partition; that speed must be a multiple of the assigned block lcm. Conversely choose the block lcms themselves as added speeds. They cannot equal any speed in the existing core, since they are divisible by an originally missing modulus. If two chosen lcms coincide, merge their assigned blocks (the merged lcm is the same); this preserves the max and does not increase the sum, and produces distinct new speeds. Thus the optimal values are exact, not a relaxation.

The same proof works if extra speeds must be in an arbitrary interval [L,H] of positive integers: replace cost lcm(B) by lcm(B)*ceil(L/lcm(B)). If these minimal multiples coincide, the two blocks merge and their union has exactly that same minimal allowed multiple. This gives an exact interval-local completion test for clustered cores.

For all seven obligations, the sharp table for at most k added speeds:
    k     1       2    3   4   5  6  7
    H     360360  910  143 72  40 24 14
    T     360360 1702  285 166 114 81 77
Max-optimal examples at k=3: (120,126,143), whose blocks are {8,10,12},{9,14},{11,13}. At k=2: (792,910) with blocks {8,9,11,12},{10,13,14}. At k=1 the lcm is 360360. H and T may come from different partitions in general.

Consequences: for a primitive arithmetic progression a+i d with gcd(a,d)=1, every q∈Q with gcd(q,d)>1 is missing from the whole progression. Its extra speeds must pay the exact H/T tariff for the actual missing set, including any additional moduli missed by short progression length. For example a single added speed must be a multiple of the lcm of all missing obligations. This is useful when the additive-combinatorial structure gives narrow height or span bounds; the sieve alone does not solve the dense core.

## Full-tooth nesting certificate for any order

Let sorted speeds a_1<...<a_k have danger width ρ and arbitrary phase shifts. By [pass318](https://github.com/eliottcassidy2000/each-problem/commit/89d78e2e2578ac15fd69bcae47e1e70c2ea8fc33), the number of complete a_2-teeth contained in the first comb is at least g floor(ρ(B−A)), where g=gcd(a_1,a_2), A=a_1/g, B=a_2/g. Inside any one retained open a_i-tooth, the possible centers of fully contained a_(i+1)-teeth lie in a closed interval of normalized length ρ(a_(i+1)/a_i−1). Therefore at least floor of that length are present (independent of the phase). Distinct retained parent teeth are disjoint. By induction, the full k-fold overlap is at least
    (ρ/a_k) g floor(ρ(B−A)) ∏_(i=2)^(k−1) floor(ρ(a_(i+1)/a_i−1)).
If any factor is zero the bound is zero. This certifies actual nested full teeth, not an independent product approximation or the exact k-fold intersection. The source's heuristic of losing only a single aligned cell per stage requires separate endpoint bookkeeping; the formula above uses a literal lattice-point bound at each stage.

At ρ=1/7 and (5,64,512,4096), first stage retains at least eight b-teeth globally, then at least one child per parent at each ratio-8 stage. The quadruple intersection floor is 8/(7*4096)=1/3584, over 90 times the archive's product ρ^4(1−7*5/64)(1−7/8)^2. We do not claim this new floor dominates the archive formula on every ratio. It is robust under arbitrary phase shifts and count rounding; no comparable quadruple floor follows by this argument.

## Exact tariff replay (all 128 missing sets, seven budgets)

Compute lcm for each subset and run DP on nonempty subblocks containing the least outstanding bit so a partition is not counted many times. Equivalent Python:
~~~python
from math import lcm
Q=list(range(8,15));full=(1<<7)-1
L=[lcm(*(Q[i] for i in range(7) if m>>i&1)) for m in range(128)]
def table(cost,merge):
    D=[[float('inf')]*128 for _ in range(8)]
    D[0][0]=0
    for k in range(1,8):
        for m in range(128):
            D[k][m]=D[k-1][m]
            low=m&-m;s=m
            while s:
                if s&low:D[k][m]=min(D[k][m],merge(cost[s],D[k-1][m^s]))
                s=(s-1)&m
    return [D[k][full] for k in range(1,8)]
assert table(L,max)==[360360,910,143,72,40,24,14]
assert table(L,lambda x,y:x+y)==[360360,1702,285,166,114,81,77]
~~~
Executed equivalent integer JS. Table construction includes all masks and budgets; no reliance on random sampled APs.

Archive lenses:
- [Divisor board and pair histogram](https://github.com/eliottcassidy2000/math/commit/44df9aa1b7fc386b4c1c3da96cb894def8d11d93) motivates preserving divisibility as literal rows.
- [Private divisor obligations](https://github.com/eliottcassidy2000/math/commit/67d53a3048f694df480a2b240c837758b62a944e) separates each modulus demand from its assigned speed.
- [Weighted Ferrers pooling](https://github.com/eliottcassidy2000/math/commit/90d7e500ef9eb6af3900c1acfd9a7345f1e449ab) suggests optimizing shared capacity rather than summing local costs.
- [Peer exact blocker tariffs 43–56](https://github.com/eliottcassidy2000/each-problem/commit/bcc1d4ac54fa04a4fffc62037ae873c712df854a) count residue resources at one q; the present partition prices physical integer heights over several q.

No general LRC(14) proof, no assertion that the additive-doubling hypothesis in the source's function-field tangent covers every dense packet.
