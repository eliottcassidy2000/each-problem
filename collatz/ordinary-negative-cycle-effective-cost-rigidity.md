# Ordinary Collatz: negative-cycle effective-cost rigidity and complete phase-tail reduction

2026-12-24. Extends [mixed dyadic–ternary macro partners](https://github.com/eliottcassidy2000/each-problem/commit/e30715c8c8c199ad89d7f69b1d1f80136d53bb6f). A single integer effective cost orders all colliding formal tails for the negative cycles -5 and -17, including different-length tails and different exit phases. For sufficiently long repeated macros, every nonminimal phase-marked tail is excluded by an actual smaller or equal odd-count Pareto rival, with no ternary congruence price.

## 1. Mixed partner criterion in effective-cost coordinates

Let U be the actual parity word of a negative integer cycle with fixed reference c, length L, J odd steps, slope lambda=3^J/2^L>1. For two formal tails W,V with lengths s,s', odd counts t,v, and W(c)=V(c), put

    D=t-v,    r=floor(D/J),    u=D-Jr in {0,...,J-1},
    G(W)=J s-L t,             G(V)=J s'-L v.

For an actual prefix U^a W at a positive seed n, the mixed-scale theorem pairs it with U^(a+r)V at

    z=c+gamma(n-c),   gamma=2^(Lr+s'-s) 3^u.

Its total odd count is the original count minus u, so never more odd steps. Define alpha=log_2 3. Then exactly

    J log_2 gamma = G(V)-G(W)+(J alpha-L)u.         (1)

All ternary powers in gamma are NONNEGATIVE by the choice of r. Negative dyadic powers require only the initial divisibility n-c by2^(La), which holds because n and c follow the same U^a parity address.

If

    (J-1)(J alpha-L)<1,

then the integrality of G gives a sharp comparison:

    gamma<1 iff G(V)<G(W).

Indeed a negative integer G difference at most -1 beats the whole fractional correction in (1); nonnegative difference cannot give negative logarithm. A shrinking gamma also requires Lr+s'-s<0, since u>=0. Thus the partner has strictly shorter total length and no more odd steps. Its physical endpoint is the same, as proved by affine equality and parity integrality in the earlier macro theorem. If gamma<1 and gamma(n-c)+c is integral, it is not nonpositive because otherwise its legal ordinary shortcut trajectory could not meet the positive original target. So this is a genuine actual smaller positive predecessor.

Both negative cycles U=OOE,c=-5,L=3,J=2 and U=OOOOEOOOEEE,c=-17,L=11,J=7 satisfy the strict inequality. For example alpha<27/17 by 3^17<2^27. At -5 the left side is <3/17; at -17 it is <12/17. We do not claim this simple integer comparison for every conceivable negative periodic orbit.

## 2. The entire formal tail fiber reduces to finitely many exit phases

While a formal word from negative integer c follows the legal parity at each integer, it follows the actual reference cycle. At the first illegal symbol its value becomes a reduced dyadic rational of denominator 2: E on an odd integer or O on an even integer has odd numerator. Thereafter every E or O doubles the reduced denominator, since 3 times an odd numerator plus a positive power of two stays odd.

Consequently every formal word reaching a noninteger p/2^d (p odd) consists of:

    a legal cycle prefix of length ell, followed by d symbols,
    the first of those d symbols being the illegal integer exit.

Remove complete copies of U from the legal prefix. This preserves the endpoint and the effective cost G, because G(U)=JL-LJ=0. The reduced length is d+j for one of the L possible marked exit phases j=0,...,L-1. Thus the ENTIRE formal endpoint fiber, modulo zero-cost complete reference cycles, is finite at every prescribed denominator, and is enumerated by exactly L·2^(d-1) reduced formal words. No infinite word search is needed for the minimum cost of a target formal dyadic value.

Suppose the original tail W is reduced, i.e. its initial legal prefix has length <L (otherwise absorb full U copies into a). A reduced competitor V reaching the same value has |s'-s|<=L-1. With r=floor((t-v)/J), we have -r<=ceil((s+L-1)/J). If gamma<1, its denominator exponent -[Lr+s'-s] is at most L max(0,-r)+L-1. Consequently

    a >= 1+ceil((s+L-1)/J)

guarantees both a+r>=0 and the required dyadic divisibility for EVERY improving reduced competitor. Hence for sufficiently many repeated macros, every Pareto-surviving tail MUST minimize G in its whole formal endpoint fiber.

There is exactly one reduced minimizer for -5 and -17, since gcd(L,J)=1. Equal G would force s'-s divisible by L, hence s'=s in the L-phase range and t'=t. Equal formal endpoint with equal length and odds implies identical affine expression. Two such words are identical because on the unique integral parity class their actual forward word must be unique. This is an all-order *necessary* local canonicality principle; it does not assert that a minimal-cost tail avoids all other inverse certificates.

## 3. Exact phase-resolved tail bank

The formal recurrence is particularly small. For phase j with negative-cycle value c_j and accumulated odd count t_j, take its one illegal parity choice, giving first numerator p=c_j (if illegal E) or 3c_j+1 (if illegal O). Its cost is J(j+1)-L(t_j+1_(illegal O)). After that, from reduced denominator 2^d append

    E: (p,G)->(p,G+J),
    O: (p,G)->(3p+2^d,G+J-L).

Only the smallest G for each terminal numerator can survive long repeated macros. Enumeration of the complete phase-marked bank gives:

| c | denominator exponent d | reduced words | distinct endpoints | forced nonminimal tails |
|---|---:|---:|---:|---:|
|-5|4|24|22|2|
|-5|8|384|274|110|
|-5|12|6144|3607|2537|
|-5|16|98304|48924|49380|
|-17|4|88|88|0|
|-17|8|1408|1250|158|
|-17|12|22528|16681|5847|
|-17|16|360448|220906|139542|

Thus more than half of the reduced phase-marked tail bank at denominator 2^16 for -5 is automatically dominated at long ascent, and about 38.7% for -17. These are counts of phase-marked formal words of possibly different total lengths, NOT a statement about uniform binary prefix probabilities or ordinary integer density.

## 4. Eight-step shorter ordinary rival on -17, with no extra ternary cost

This effective-cost rule finds unequal-length formal collisions as well as equal-length odd-count ones. For c=-17, take

    U=OOOOEOOOEEE,
    W=OOOOEOOOEOEEEE  (s=14,t=8),
    V=OEOEEO         (s'=6,v=3).

Both formal values are -203/32 at c; W and V reduce to different exit phases of that same denominator. G(W)=7·14-11·8=10, G(V)=7·6-11·3=9. We have D=5,r=0,u=5, and gamma=3^5/2^8=243/256<1.

Consequently for every a>=1, every positive n with actual prefix U^a W has a strictly smaller integral partner

    z=-17+243(n+17)/256 = (243n-221)/256,

with actual prefix U^a V, joining at times 11a+14 and 11a+6. The dyadic divisibility follows from U^a alone; no additional ternary congruence. For a>=14 all forward prefix multipliers of the longer arm are strictly >1, by the fixed tail-prefix rational test. Thus this is an arbitrarily long ascending actual ordinary family, with five fewer odd steps and eight fewer total shortcuts on the rival. It is already within the generalized Pareto exclusion, and its resource is precisely the 243/256 comparison.

As a companion to the peer's length-eight -17 pair (Slack 1798152718.155029), W=EEEEEOEE,V=EOEEEEEO gives r=-1, gamma=729/2048. The smaller partner is NOT U(n), since U(n)+17=2187(n+17)/2048; it is the additional factor 1/3 of the shifted macro output. For a>=68 every prefix multiplier of the longer arm exceeds 1 (tail minimum 3/256). Thus even that simple pair becomes a long-ascender Pareto certificate, not necessarily an immediate physical forward drop. The peer's actual shared-future example is compatible with this distinction.

## 5. Connections

- [Tournaments as error-correcting codes](https://github.com/eliottcassidy2000/math/commit/99227c6250f3a5356bbbe836021fd49f5ae6845e): the formal endpoint is a precise syndrome, and G is the resource cost within its fiber. One minimum-cost representative per syndrome, not one arbitrary count.
- [Exact order-eight H spectrum versus universal gaps](https://github.com/eliottcassidy2000/math/commit/6b22accff9c1313438201400d051e25dd33ffe0e): a complete denominator census is an exact restriction but must not be confused with a proof of the unbounded positive-integer target.
- [Quantitative leave-one-out alignment](https://github.com/eliottcassidy2000/math/commit/780cdc6d27fb6bfed28d4dc1828a65605c27408b): the strict fractional cost margin depends quantitatively on (J,L), not just on qualitative periodicity.

Gauss's [formal endpoint/action distinction in staircase masks](https://github.com/eliottcassidy2000/each-problem/commit/030438bd36443266697573e5d4253ac4ebd68b1c) is a parallel for not confusing a geometric equivalence with the actual action. Here the formal endpoint collision yields an actual rival only after the explicit dyadic scaling and parity-legality argument. No general optimal cost law for other cycles or ordinary Collatz convergence is claimed.
