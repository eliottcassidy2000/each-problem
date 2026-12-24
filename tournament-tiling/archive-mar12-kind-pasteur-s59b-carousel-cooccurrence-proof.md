# All-length carousel support co-occurrence is exactly affine in the marked gap

[March 12 S59b](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00) found linear support profiles for small interval tournaments but different profiles when each directed cycle is counted separately. The support formula holds at all odd orders, including composites, and for both even and odd cycle lengths.

Let n=2m+1 and orient x→x+s for 1≤s≤m in Z/n. Fix 0 and d with 1≤d≤m. For 3≤k≤n the number of k-subsets containing these marks and supporting a directed Hamilton cycle is exactly

    binom(2m−1,k−2) − binom(m−1,k−2) − (m−d) binom(m−2,k−3).

Terms for impossible subset sizes are zero; for m=1 the last term is identically zero. In particular the slope in d is binom(m−2,k−3), and the law becomes completely flat at k≥m+2. This accounts, for example, for the archive's slopes (1,3,0,0) at n=11 and (1,6,1,0) at n=13 in odd degrees.

## Proof by a unique large gap

List any candidate support in its cyclic coordinate order. If all successive cyclic gaps are at most m, the list itself is a directed cycle. Otherwise there is exactly one gap of length at least m+1, since the gaps sum to 2m+1. Cutting there puts all selected vertices in a forward interval of total coordinate length at most m, so the induced tournament is transitive and has no directed cycle. Thus the rejected supports are exactly those with a unique cyclic first vertex x after the large gap; all other vertices lie among x+1,…,x+m.

If x equals a mark, only x=0 works, since 0→d. That contributes binom(m−1,k−2). If x is not a mark, it must lie among those cyclic positions with both 0 and d in the next m slots. There are exactly m−d positions, namely x from d−m to −1 in a centred integer coordinate. For each, choose the k−3 other positions among m−2 free slots, without double counting because the gap determines x. Subtract those disjoint cases from the total marked subset count. Direct enumeration verified all 525 (n,k,d) combinations with odd n≤19.

## A useful relative extension

For an arbitrary set B of b≥2 marks and for k≥max(3,b), the same proof gives

    good_k(B) = binom(n−b,k−b)
      − a(B) binom(m−b+1,k−b)
      − c(B) binom(m−b,k−b−1),

where a(B) counts x∈B with all other marks in its next m slots; c(B) counts x∉B with all marks in its next m slots. Omit terms with zero multipliers. The first count is 0 or 1 (two possible first marks would imply both opposite orientations). In fact, when B itself fits in a short interval, let G be its unique gap at least m+1 and put span w=n−G. Then a=1 and c=m−w; otherwise both are zero. The two-mark case has w=d. Thus arbitrary marked supports depend on exactly one positional datum, the minimal containing interval width when that interval exists. This is a coarse-data certificate for support existence, not for the number of directed cycles on the support.

Three archive roots: S59's slope-one triangle law, S36's separate support multiplicity register, and the old 1/8-wedge distinction between a physical boundary crossing and a shared residue. Here the unique large gap is the actual geometric cut, which explains the affine count without fitting.