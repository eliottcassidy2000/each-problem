# S242 transfer: the normalized cofactor 21 is possible, uniquely through a nonphysical abundance ratio

[Source THM-5107 seven-cofactor exclusion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session242_congruent_descent_20261110/exception/PROOF.md) proves N/g !=7 for a proper rooted graft and g=gcd(H,Q). It cautions that a numerical normalized pair need not be physical. The adjacent forbidden scalar 21 gives a sharp hostile to extending that exclusion.

## Exact classification

For a proper graft with gadget B, use source notation (H,Q), (D,E,U,d), f=U-D-d+E; g=gcd(H,Q), h=H/g, q=Q/g. As in the source, the output C=N/g satisfies
    C=hd+q(D-E)+(q-h)f,
where D,d odd positive, d<=D, E<=min(d,(D-1)/2), f>=0 even. Also C>=h+q and Q>= (n+1)H for gadget order n, from the literal path-cut injection. For n>=2, q is divisible4, h positive odd and gcd(h,q)=1.

**Theorem.** A proper graft has N/g=21 if and only if Q(B)=20H(B) and the source is a transitive tournament rooted at its penultimate vertex. In particular the exclusion of normalized 7 does not extend to normalized 21.

Proof: a singleton gadget has g=1, so 21 is excluded by the inherited global theorem. Otherwise n>=2, (n+2)h<=21 gives h∈{1,3,5}. For h=5 we get n<=2 and therefore actual H=1, impossible. For h=3, q>=9, q+h<=21, q divisible4 and coprime to3 force q=16. If D>=3 then D-E>=2, giving C>=35; otherwise D=d=1,E=0 and C=19+13f cannot equal21.

So h=1, q∈{4,8,12,16,20}. The q=4 normalized pair is physically TT2, so the normalization principle in the cited source would yield actual H=21, impossible. If D>=3 and q>=12, C>=1+2q>21. For q=8,D>=3 only D=3 is viable, E<=1. E=0 costs≥25; E=1 gives C=d+16+7f with d∈{1,3}, f even, never21. In the remaining case D=1, d=1,E=0, C=1+q+(q-1)f: only q=20,f=0 gives21.

A tournament of H=1 is transitive (odd-packing formula). Rooting it at position i in order m gives U=2^(m-i), by selecting the subset after the root assigned to the first path (all before it must be in the other path). As D=d=1,E=0 and f=0, U=2, forcing a penultimate root. Conversely such a source with Q=20H has g=H and N=21H, proving the equivalence.

## The branch actually exists

Take the seven-vertex gadget with out-neighbor bit rows

    [2,32,107,99,47,65,19].

Exact independent subset and permutation enumeration gives H=29, Q=580, g=29. Root TT2 at its first vertex; it has D=d=1,E=0,U=2. The graft is C3[B,1,1], with rows on nine vertices

    [2,508,9,129,429,397,189,261,77].

Both graphs are strong. Its true H=609=21·29 (362,880 permutations independently enumerated), so its normalized cofactor is exactly21. The normalized gadget pair (1,20) cannot be physical: H=1 means transitive, whose Q is a power of two. Thus the same physical normalization test explaining the impossibility of7 also explains this sharp failure at21.

## Additional structure of the only branch

Any gadget with Q/H=20 must be strong and odd order between7 and19. The ratio Q/H is multiplicative under ordinal sums. Its 2-adic valuation is2, and each nontrivial SCC contributes at least2, each singleton exactly1, since H is odd and Q divisible4 on any order>=2. The only alternative to a single strong component is TT2, which has ratio4, not20. For even n>=4 the odd-cycle formula on the two-bin cover sum gives
    Q = sum_P 4^|P| 2^(n-|V(P)|),
so every term is divisible8: the empty packing contributes 2^n, a single odd cycle leaves at least one unused site, and at least two cycles contribute a factor16. Thus an even gadget cannot have v2(Q/H)=2. The cut bound gives n<=19. Exact subset DP on every labelled tournament of order1..6 (33,867 boards) finds zero examples, and the displayed seven-site witness is therefore minimum order. In this odd-order sector v2(Q)=2 implies the number of directed Hamilton cycles of B is odd, because only a single spanning odd cycle contributes at precision4 mod8.

This is a complete reduction of the normalized cofactor, not a classification of all ratio-20 gadgets of orders7..19.

## Literal checks

For the witness use all permutations of every subset to compute H and the ordered two-bin sum Q. For the minimum-order check, the standard terminal-vertex subset recurrence simultaneously computes H for every subset; sum H(S)H(S^c) over all subsets, retaining exact safe integers. The preceding 1..6 finite census and the nine-site independent permutation count are reproducible by those two distinct algorithms.

The result supplies a concrete counterexample to unqualified division of physical path-count interfaces. It does not give H=21, which remains excluded, and does not alter the p/7p Chan–Pak completeness problem.
