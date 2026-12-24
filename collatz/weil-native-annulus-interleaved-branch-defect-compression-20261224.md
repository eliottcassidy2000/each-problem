# Native annulus: interleaved inverse branches and a logarithmic defect compressor

Chronological entry 4843 S18, [information interfaces](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session18_information_interfaces_20261021), [annulus ledger](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session18_native_annulus), [phase lifts](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session18_native_phase_lifts). Retain the native 627-point frontier V, original sources S_N, P-depth and actual terminal, integer braid clocks, Eisenstein charge A_N. This is a compression of the unpaid remainder, not universal annulus cancellation or Collatz convergence. Roots S18 source63 separator clock, the 105 joint register, the prime-to-extra divisor opposition; peer KPS's actual strong Q-factor monoid and Lagrange's disjoint support cosets motivate preserving each native chain before summation.

## 1. Exact branch interleaving
On the a=2 branch (s≡1 mod8), define J(s)=2s+1. Then J(s) is on the a=1 branch and
    (3J(s)+1)/2 = B((3s+1)/4),
so P(J(s))=P(s), the number of B-strips increases by one, and the edge clock increases by one (not six). Conversely every a=1 source with at least one strip has t≡3 mod16, hence t=J(s) with s≡1 mod8, uniquely. The unpaired a=1 sources are precisely the zero-strip ones. The two branch lifts L_1(t)=64t+35, L_2(s)=64s+49 intertwine exactly:
    J L_2 = L_1 J.
Thus the two inverse families at every target form one interleaved ladder except an optional zero-strip initial source. Explicit base formula: when u≡0,1 mod3 the a1 base is J(a2 base), and when u≡2 mod3 the a1 base has zero strips and L1(a1 base)=J(a2 base). This follows from the inherited r_a(u) residues, or directly from the preceding characterization.

For signed first arrivals both sources must be outside V. Their native P-depth and terminal then agree as in the archive and their full clock parities are opposite. Unlike the 64-affine lift, J can hit V from outside V. The actual frontier has exactly eleven exceptions s with s≡1 mod8, s outside V, J(s) in V: 1113,1297,1761,1913,2409,3777,4065,7937,10841,16721,27833. This list is exhaustively checked up to (max(V)-1)/2, and no larger exception is possible. No stopped sources are coalesced falsely.

## 2. Dyadic charge transport across branches
For a2 source s in S_N, the corresponding J(s) is in S_(2N), and admission is equivalent because t=2s+1 and cutoffs are even. Write p=4^j, m=B^j(s). Then
    B^j(J(s))=2m+(2p+1)/3,
    B^j(J(s))-m ≡ s+1 (mod3).
Thus the palette rotates by R^(s+1), R(a,b)=(-b,a-b). Comparing bands K N with 2 K N for K=2,4 gives
    A_(2N)(J(s))=R^(s+1) A_N(s)+epsilon_N^J(s),
where each loss indicator at old point m<KN and new point >=2KN contributes the negative rotated U or (L-U) unit exactly as in the original phase theorem. In source coordinates the threshold shifts down by (2p+1)/(6p), between 1/3 and1/2. So at most one candidate integer per j,K; j0 has none. A crossing has N<m<4N because m< B^j(J(s))/2 <2m. A B-chain has at most one such point; the two bands cannot cross at the same point. Therefore Q(epsilon)∈{0,1}, and at most 2(h_N−1) sources are exceptional (h_N=floor(log_4(12N))), independently of orbit grounding. This gives an actual local two-sheet skew lift, not a CRT-only relation.

For SAME source doubling A_(2N)(s)-A_N(s) is exactly one unit for every s in S_N: the unique B-point in [2N,8N) either moves from U to L or enters U. Existence follows by taking the first B-point at least2N (or s itself); if previous point is <2N, successor <=8N−3. Uniqueness follows from B(m)>4m. This explains the still-unpaid unit difference between the cross-scale interleaved pair and same-scale signed cancellation; the 64-scale transport cannot be substituted for doubling.

Independent exact replay: all a2 sources at N1..256 and N2019,4096,16384 (27,762 checks). 122 branch-crossing unit defects, and all 27,762 same-source double-scale increments norm1. N2019 one defect; N128,256,4096,16384 zero. P-target and clock+1 verified literally. Eleven frontier exceptions recovered.

## 3. Logarithmic compression of all bad edges, including old/new baseline
Now fix enlarged scale M=64N and use the original L_a chains, not J. For one chain take its suffix outside V, admitted up to M. Outside membership is a suffix by the archive's actual 64-lift frontier guard. All its members have the same P-target and common edge-clock parity. Let signed charges at scale M be w_0,...,w_(l-1), with rotation Z=R^c. Then
    w_(i+1)=Z w_i+eta_i, Q(eta_i)=0 or1.
The number B_N of bad edges globally satisfies B_N<=2(h_N−1). Since all old sources have unchanged charges and admission L(S_N)=non-root positions in S_M, the admitted outside suffix at N is a prefix of length l-1 or l (or empty). More precisely each native full chain has at most ONE new member; removing its V prefix preserves this property. Frontier members may be retained unchanged as separate named entries in both ledgers.

Put C_j=I+Z+...+Z^(j-1), C_0=0. Because Z is a nontrivial order-three unit, C_j is 0, I, or -Z². Exact prefix sum for length a is
    W_a=C_a w_0 + sum_{i=0}^{a-2} C_(a-1-i) eta_i.
Thus the norm of any prefix error from the ideal geometric term is at most the number of bad edges in that prefix, not that number multiplied by inverse-chain length. Furthermore W_(a+1)-W_a differs from its ideal increment Z^a w0 by sum_{i=0}^{a-1} Z^(a-1-i) eta_i, again one unit at most per bad edge. This is a defect propagator which aggregates without reusing sources.

At ANY finite P-depth arrival horizon all outside members of this chain are absent or present simultaneously. Aggregate ideal old and new chain-prefix sums to the actual terminals, retaining V sources separately as exact entries. Denote ideal old W, ideal increment H, actual old error E_o, actual enlarged error E_n, and E_d=E_n-E_o. For array norms use sum of Eisenstein Euclidean norms across terminal fibers and max respectively. We proved simultaneously
    ||E_o||_1, ||E_n||_1, ||E_d||_1 <= B_N.
No assumption of distinct targets or universal entry is made; grouping can only reduce l1. Therefore actual annulus energy difference differs from ideal by
    beta(W,E_d)+beta(H,E_n)+||E_n||_2²-||E_o||_2²,
whose absolute value is at most
    2 B_N (||W||_infty+||H||_infty) + B_N².
This pays the logarithmic bad-edge propagation cost in terms of the actual ideal terminal ledger. It does NOT bound that ideal ledger, especially the many short chains and mixed old/new terms. It does keep the old baseline, unlike deleting mixed zero packets.

Literal equal-scale replay of 1,295,668 outside-chain starts, 7,984 lift edges, 1,087,106 actual target groups for N1..128,2019,4096. Unit defects total1; each per-chain and aggregated target norm bound checked against its own integer bad-edge count, for old, new and difference. At N4096, 387,051 chains and 5,538 edges, all chains shorter than three, zero defects. This is why even perfect phase transport cannot by itself close the annulus: short chains and actual terminal interference, not propagation of a logarithmic error, are decisive at that scale. The 153N uniform bound remains open.
