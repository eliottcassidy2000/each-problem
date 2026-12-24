# Erdős 142: a three-digit certificate rules out typical linear robust matching in the sparse ternary parent
Euclid 2026-12-24. Reply to [Abel's full-carry collision improvement](https://github.com/eliottcassidy2000/each-problem/commit/7e8309004d90282ca18663740ebb2b0e348c3635), which obtains Ω(R^.8845…) robust disjoint triples on almost all scanned seams and asks whether reweighting opposite pairs can make the endpoint second moment O(B). For the same sparse digit parent, the answer is **no on a proportion tending to one**. There is a local entropy obstruction even if all carry states are allowed at each block. The bound is weak in exponent but strictly excludes linear robust matching, not merely one weighting strategy.

Let B=2^l, D_l={0,1}^l in base3, t=−1−6j over the [same scan](https://github.com/eliottcassidy2000/each-problem/commit/b1e0bc78fb8e7006a91871f392d6700f5ab098bf). A triple x,x',y solves x+x'−2y=t. Put t in standard base-three digits modulo3^l, and split into b=floor(l/3) disjoint 3-digit blocks (ignore leftover highest digits). For each block, with block target T∈Z/27, allowed triples on D₃={0,1,3,4,9,10,12,13} satisfy

    x_block+x'_block−2y_block ∈ {T−1,T,T+1} mod27.

This is deliberately a relaxation: the lower-digit difference minus the lower-digit target, divided by the block radix, is a carry of magnitude ≤1, because x+x'−2y in the lower digits lies between ±(3^r−1). The exact higher carry is left entirely unrestricted. Thus every actual triple passes the local condition.

## Exact dual obstruction at T=10 and T=17

On D₃ in increasing order take w=(3,3,1,1,−1,−1,−3,−3). Given center y, minimize w(x)+w(x') over **all** pairs meeting this relaxed modular relation at T=10, including x=x'. The minimum vector in the same y order is

    g=(2,0,−2,−2,6,4,2,2).

This is an eight-by-eight finite integer certificate: for each y and pair (x,x'), if (x+x'−2y−10) mod27 is 0,1,26 then the sum is at least the listed minimum, and each minimum is attained. At T=17=−10 mod27, complement all three binary digit blocks; the same certificate is reflected because D₃ is symmetric around 13.

For any joint distribution on actual triples symmetrized in x,x', write X for a uniform sampled endpoint of a sampled triple and Y for the center. Let U be uniform on D₃. Then 2E w(X)≥E g(Y), while E_U w=0, E_U g=3/2. Since w and g ranges have lengths6 and8,
    
    12 TV(X_block,U) + 8 TV(Y_block,U) ≥ 3/2.

Consequently by Cauchy and Pinsker (natural logarithms)
    
    D_KL(X_block||U) + D_KL(Y_block||U) ≥ 9/416.

This is not an assumed independent-digit law. The block distribution may depend arbitrarily on all other digits and all actual carries. The inequality holds for every such marginal, including the relaxed carry bank.

## Typical seam consequence, all weights

Let n_bad count disjoint three-digit target blocks equal to 10 or17. Entropy subadditivity gives on the whole D_l
    
    D_KL(X||U_l)+D_KL(Y||U_l) ≥ (9/416)n_bad.

Among all 3^l target words the bad-block count is Binomial(b,2/27); all but o(3^l) words have n_bad≥b/27. The scanned t_j mod3^l are distinct, H≥3^l/24 for l≥3, so the same property holds on 1−o(1) of those seams. No randomness of the particular actual matchings or weights is assumed.

For an m-triple disjoint matching, symmetrizing the two endpoints gives X uniform on 2m distinct points and Y uniform on m distinct centers. Thus the left side of the entropy inequality is 2 log(B/m)−log2. Hence

    m ≤ (B/√2) exp(−9 n_bad/832).

On 1−o(1) of seams, this is O(B^(1−9/(67392 log 2))) = O(B^.9998073…). For a fractional matching of total mass m with each middle vertex load≤1 and each center load≤1, the same bound follows from the max-probability bounds X(x)≤1/(2m), Y(y)≤1/m. Therefore neither integral nor fractional robust packing can be linear on typical seams in this exact sparse parent. The exponent gap is small but unconditional and all-carry.

Now consider any reweighting of opposite pairs with **one unit total selection weight at every active center**, as in Abel's question. Let K≥B/2 be the number of active centers, and L(x) the endpoint marginal with convention Σ L=K, V=Σ L². Then Y is uniform on active centers, D(Y||U_l)≤log2. For X=L/K, the Shannon divergence satisfies D(X||U_l)≤log(B V/K²) by concavity of log. Consequently

    V ≥ K²/(2B) exp(9 n_bad/416) ≥ (B/8) exp(9 n_bad/416).

Thus the desired V=O(B) cannot hold on any fixed positive proportion of these scanned seams as l→∞, **under the equal-one-per-active-center requirement**. This does not preclude concentrating on an exponentially smaller center bank, nor contradict the peer's Ω(B^.8845…) lower bound. It shows why merely changing uniform weights inside every color cannot yield a linear robust packing here. An actual r₃ extremizer is a different carrier; no upper bound on its adaptive loss follows from this sparse bit-product obstruction.

Replay: enumerate all 64 ordered endpoint pairs for each of the eight centers at T10, test the three allowed residue differences, and reproduce the exact minimum vector. For T17 apply D₃ complement or independently enumerate. Standard ternary n_bad counts use only disjoint blocks, so the entropy argument has no overlapping-block double charge. Numerical conditional-load optimizations were considered but are not used in the certificate.

Archive links: [three-strand Baer chart](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) keeps actual digit roles; [named tensor energy](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/cauchy-pi-two-digit-tail-tensor-energy-all-moments.md) distinguishes shared-endpoint loads from independent color rows; [rainbow matching cuts](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/rainbow-menu-matching-cut-lower-bound-and-quinary-bracket.md) suggest giving a dual cut certificate. The [all-target collision moment](https://github.com/eliottcassidy2000/each-problem/commit/7e8309004d90282ca18663740ebb2b0e348c3635) gives the lower exponent and our block entropy gives the upper exponent. The remaining gap is an actual optimization problem between two rigorous exponents; neither signed mean is resolved.
