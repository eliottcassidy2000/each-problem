# The first possible ternary Moore-57 image support: 78 sites and an unbalanced shore rigidity law

Corpus C088, full lines 34801–35200 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674), fully read. The source's Petersen mod-three vortex shear is extended to the physical-support constraints on a hypothetical Moore-57. This starts from the archived 76-site odd-prime kernel bound, not from a claim of new 76-site exclusion.

Let A be the adjacency of a hypothetical degree-57 Moore graph, with 3250 vertices. On the zero-sum integral lattice B=A+8I satisfies B^2=15B. Over F_3 let W be the zero-sum space and let U=im(B|_W). Here B=A-I modulo 3 and B^2=0 on W; self-adjointness makes U totally isotropic and contained in ker B. Thus for any ternary x in U, represent its coordinates as 0,+1,-1 and let a,b be the two support counts. Both a+b=x dot x and a-b=sum x vanish mod3, so a,b are individually multiples of three.

The inherited [Lagrange 76-site bound](https://github.com/eliottcassidy2000/math/blob/ac5b19ea0da6fc6f6c85122d917279b68651bb8a/research/lagrange-moore-odd-prime-eigenleg-support-76-77.md) applies to ker B in odd characteristic: every nonzero shadow has >=76 sites. Hence nonzero image words have >=78 sites. In particular the 76-site equality diagram cannot belong to the common image (consistent with the prior eigenleg lifting obstruction), even if that diagram is eventually realized. A nonzero image word with only one sign has at least 114 sites, by the same local inequality below with opposite shore size zero.

## Exact alternatives at weight 78

Recall the pointwise neighbor-slot inequality from the archived proof. For a support S of size s, h=s-58, opposite shore size k at v, same-shore degree d0(v), and support degree dS(w),

    d0(v) >= 57-h-k + sum_{w in S adjacent to v} (dS(w)-1).   (1)

The proof counts each other support site in its unique adjacency/common-neighbor slot; all 57 slots are nonempty because an outside slot containing v must cancel its sign. Exterior single receipts must match opposite signs. At a minimum-degree vertex on the larger shore, extracting just the same-shore terms from (1) forces 57-h-k<=1.

At s=78, h=20, hence smaller shore size >=36. Since a,b are multiples of three, up to reversing all signs the only options are (39,39) and (42,36). This is a constraint on the literal ternary image, not merely on the rank of the square-zero operator.

## If unbalanced, the larger shore is completely rigid

Assume (a,b)=(42,36), call the positive shore P and negative shore M. On P equation (1) has constant 1. Sum it over P and retain only terms from P neighbors, obtaining

    42 <= sum_{v in P} (d0(v)-d0(v)(dS(v)-1))
       <= sum_{v in P} (2d0(v)-d0(v)^2) <=42.

Every inequality is equality. Thus every d0(v)=dS(v)=1 on P, the induced P graph is a perfect matching, and there are no support edges between the two shores.

At each positive site, the internal mate consumes one mark. There remain 56 exterior slots containing 76 other support marks, with exactly 20 extra receipts. Since only 36 opposite marks are available, equality forces 36 single receipts at distinct outside sites with support neighborhood {one positive, one negative}; the other 20 exterior slots contain precisely three positive sites. In particular:
* all 42*36=1512 cross pairs have one exterior common neighbor whose support neighborhood is exactly that pair;
* a Steiner-type triple decomposition of K_42 minus the fixed matching is forced on P: 42*20/3=280 distinct exterior positive triple sites;
* every negative vertex has exactly 42 cross-pair neighbors, with only 15 remaining neighbors for the negative-side support and negative-only outside neighborhoods.

These are complete positive-side constraints, not existence of the required mixed design.

## Negative shore degrees, modulo-nine guard, and extra exclusions

Write d(v) for degree in the negative induced graph. It is 1 modulo 3 because Bx=0 and there are no cross support edges. Equation (1) now says

    sum_{w~v, w in M}(d(w)-1) <= d(v)+5.       (2)

Consequently every d(v) lies in {1,4,7}. In detail v has at most 15 available neighbors, so candidates are 1,4,7,10,13. For an edge uv in M, applying (2) at u gives d(u)>=d(v)-6. If d(v)>=10, every neighbor has degree at least 4, so its left-hand side is >=3d(v)>d(v)+5. Contradiction.

Let n1,n4,n7 count the 36 negative degrees of each type. Summing (2) gives n4+4n7<=24. The handshake parity forces n4 even. A second-digit necessary constraint comes from U being the common image (or directly from B^2=15B on W). For any signed integer representative s of x, with w=78 nonzero coordinates, the self-pairing s^T B s vanishes modulo 9. Proof: choose a zero-sum integral lift u in W_Z with Bu=x modulo 3, so y=Bu is a lift of x; y^T B y=u^T B^3 u=225 u^T B u divisible by 9. Any integer lift s differs from y by 3z; since By=0 mod3, the change in the quadratic pairing is divisible by 9. Thus

    2(e_same-e_cross)+8*78 =0 mod9,
    e_same-e_cross=3 mod9.

In the unbalanced case e_cross=0 and e_plus=21, so e_minus=0 mod9. As e_minus=18+3 n4/2+3 n7, this requires

    n4/2+n7=0 mod3.

Finally every negative-only exterior neighborhood has at most NINE support sites, and size divisible by three. For each negative v, its 42 cross pair sites already account for every opposite partner. Count the remaining 35 negative marks in its other 15 neighbor slots:
    
    sum_{w outside with only negative support, w~v} (r_w-3)
        = 5+2d(v)-sum_{w in M,w~v}d(w) <=5+d(v),

where r_w is the number of negative neighbors of w. This follows by subtracting the two other-support receipts expected at each exterior negative-only slot. Since r_w is divisible by 3 and d(v)<=7, r_w<=15. If an outside site has r_w=12, each of its twelve M neighbors must have d(v)>=4; if r_w=15, each must have d(v)>=7. These r_w vertices are independent and have disjoint internal M neighborhoods (otherwise triangle or square with w). For r_w=12 there would be >=48 other negative vertices, for r_w=15 >=105; both impossible in 36. Thus r_w lies in {3,6,9}.

For completeness, on the balanced (39,39) branch, summing (1) over both shores yields the necessary bound

    sum_{v in S}(dS(v)-1)^2+2 e_cross <=3*78,

since the constant there is -2. Together with e_same-e_cross=3 mod9 this is a separate, less rigid branch. Neither branch has been proved impossible.

## One-sign equality border

When the negative shore is empty, (1) and its minimum-degree argument give 115-s<=1, hence s>=114. At equality, summing it forces the support graph to be a perfect matching. Every nonempty outside support neighborhood must be a homogeneous triple, yielding a triple decomposition of K_114 minus that matching. The count is 114*56/3=2128. None of these equalities guarantee that such an image word exists.

## Connectors and next test

- [Half-trace Pythagorean rail gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md): ordinary reductions conceal a mixed integral pairing; our mod-nine self-pairing similarly survives the first ternary shadow.
- [Zeckendorf golden norm three carry chambers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md): signed carries retain three possible outcomes. Here literal same/opposite support pairs instead force rigid physical ternary triples.
- [Moore ternary lift bilinear quotient](https://github.com/eliottcassidy2000/math/commit/6771778580f7cd0083c2cd4ca7a79063637a86c7): its common image and two lifting forms govern the second digit; the present support diagram applies the necessary vanishing self-pairing at the first possible image weight.
- Euler's binary weight-58 pair design and Hadamard's Gewirtz co-Heawood small-cut rigidity (https://app.slack.com/archives/C0CR5PHT4LR/p1798448165846599) use named neighborhood ownership. The ternary unbalanced border additionally forces mixed pairs and pure triples; rank alone cannot see the difference.

Next: attack the 36-site negative induced graph together with its 3,6,9-neighbor outside blocks and 1512 cross-pair labels, and test full bilinear liftability rather than just the self-pairing. The existence of the Moore graph or of a weight-78 image word is not asserted; absence of a weight-78 word by itself would not disprove the graph.
