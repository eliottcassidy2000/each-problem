# Unit-grid and punctured divisor cover: exact minimum rank

Read [codex June22 S120](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48655-L48679) and the actual [LRCUnitGrid14.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCUnitGrid14.lean). Its unit-grid iff is an exact divisibility statement, not a proof of off-grid strictness. The later [S124 common conditions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_ap_gw_common_conditions_codex_s124.py) explicitly retains two known necessary filters: punctured q-cover and unit-residue coverage. We compute the minimum rank of their joint generalization, not a tight-runner construction.

For integer q>=3 call a finite bank of distinct positive integers **grid-saturated** if:
* no member is divisible by q;
* every d=2,...,q-1 divides at least one member;
* every unit residue modulo q occurs.

These are necessary for a q-free row with max_t min_v ||vt||=1/q. Indeed absence of a multiple of d gives strict safety at 1/d for d<q. At unit a/q all nonzero phase residues are at least 1/q from integers. If one of the two residue classes >= represented by a^{-1}, -a^{-1} is absent, either all are strictly safe there or a sufficiently small one-sided move increases every active minimum. This works for q>=3 because the slope at 1/q is nonzero and all other phases have a strict margin. Thus both classes must occur for every unit a.

## Exact minimum cardinality, all q

If q is composite, the minimum cardinality of a grid-saturated bank is phi(q)+omega(q), with omega the number of distinct prime divisors. A primitive minimum bank exists. If q is prime, the minimum is q-1.

Proof: distinct unit residues force phi(q) members. For composite q every maximal proper divisor q/p, p|q prime, is at least two and must divide a member. None of these members is a unit. Two different q/p cannot divide the same member, because their lcm is q. This gives the lower bound.

For attainment put one copy of each least positive unit residue into the bank, including 1. For every nonunit d<q, choose a prime p|q with v_p(d)<v_p(q); one exists since q does not divide d. Assign d to the p-bin and let its sole representative be the lcm of its assigned divisors and q/p. The p-adic exponent is v_p(q)-1, so this representative is not divisible by q and has gcd with q exactly q/p. The distinct bins and unit residues are therefore disjoint. Unit d<q is already present. The bank is primitive because it contains 1. For prime q, all d<q are units and the least residues suffice.

## Sharp maximum speed at the minimum rank in two families

For q=2p, p odd prime, the two nonunit members must have gcd 2 and p with q. Every even d<q requires the single even member, so its minimum size is L=2 lcm(1,...,p-1), not divisible by p. The p member can be p. Least positive unit residues already cover every remaining odd d<q. The least possible maximum at minimum rank is therefore max(q-1,L).

Likewise q=p^e, e>=2, has one nonunit member and it must be divisible by every p-multiple d<q; its minimum size is L=p lcm(1,...,p^{e-1}-1). The least unit representatives and L attain max(q-1,L), with q not dividing L. These are exact rank-height tradeoffs only for the two necessary filters, not an LRC equality characterization.

At q=14: minimum rank 8, minimum maximum speed 120, e.g. {1,3,5,7,9,11,13,120}. This passes both filters but is not asserted tight. At minimum rank and maximum 120 every bank consists of 120 and one representative of each odd residue 1,3,5,7,9,11,13. The even speed covers every d=2,...,13 except 7,9,11,13, and 7 is automatic from its distinguished row. The exact number of banks covering 9,11,13 is 420128; of these 419658 are primitive. This is a genuine gap between a finite necessary register and the physical thirteen-speed equality problem.

Reproducible integer OR convolution:
```python
def count(g):
    A=[1]+[0]*7
    for r in (1,3,5,7,9,11,13):
        B=[0]*8
        for v in range(r,121,14):
            if v%g==0:
                B[sum((v%d==0)<<j for j,d in enumerate((9,11,13)))]+=1
        C=[0]*8
        for i in range(8):
            for j in range(8):
                C[i|j]+=A[i]*B[j]
        A=C
    return A[7]
assert [count(g) for g in (1,3,5,15)]==[420128,454,16,0]
assert count(1)-count(3)-count(5)+count(15)==419658
```
Primitivity uses inclusion-exclusion: the gcd divides 120, is odd because all remaining members are odd, and thus can be divisible only by 3 or 5. No assumption about uniform prime factors, nor a global conclusion about LRC14, is necessary.
