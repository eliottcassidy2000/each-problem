# Transfer 791 — The single-arc tournament metagraph has quadratic-exponential Hadwiger growth

Source [death-star S59x](https://github.com/eliottcassidy2000/math/commit/dfef346e4edd5a2042977abf5d0b9c7020976792) gives a K6 minor on eight branch vertices and a K12 minor in its 272-node merged order-seven metagraph. The open continuation there is Hadwiger growth at larger orders. We give an all-order asymptotically sharp exponential rate, explicitly embedded cubes even in strong boards, and larger finite certificates at orders seven and eight. Throughout G_n is the **single-arc-flip graph on isomorphism classes modulo converse** (loops omitted), NOT the whole-tiling reversal graph. The distinction changes adjacency.

## 1. A near-full cube survives the two quotients

Let k be odd, and m=n−3k≥1. Construct k disjoint anchor triangles B_1,…,B_k. Each is cyclic, each is a module (every exterior vertex has uniform orientation to its three sites), and all cross arcs B_i→B_j for i<j. The m remaining singleton vertices are free; assign them distinct length-k binary codewords, with bit 1 meaning that the free vertex points to all three vertices of that anchor. Require their middle bit to be zero. There are 2^(k−1) such words. Every arc among the free vertices may vary arbitrarily.

**Intrinsic anchor recognition.** A module M overlapping a strongly connected module B without containing it or being contained in it is impossible: take x∈M\B, and y∈B\M. Since B is a module, y sees x in the same direction for every y in B. Since M is a module, y sees every member of M, including B∩M, in that direction. This gives a uniform one-way cut between B\M and B∩M, contradicting strong connectivity of B. In particular every cyclic three-vertex module is either one of the designated anchors or entirely free. A triple of free vertices is not a module, because their distinct codewords differ at some anchor that separates two members. Thus the cyclic-triangle modules of the board are **exactly** the designated anchors, independently of the freely chosen arcs.

Any isomorphism must map anchor triangles to anchor triangles; their quotient is transitive, so their order pins each one. Then the codes pin every free vertex individually. A converse-isomorphism must reverse the anchor order and complement each code. The middle anchor stays at its position, so its code bit becomes one. This cannot map any of our boards to another. Hence all 2^D choices of free edges, D=binom(m,2), are genuinely distinct modulo both isomorphism and converse. Two choices differing by one free arc are adjacent. We obtain a subgraph Q_D in G_n (it need not be induced).

**Strong variant.** For k≥3 additionally fix first bit 1 and last bit 0. Capacity is 2^(k−3). Every free vertex points to B_1, and B_k points to every free vertex. The circular route B_1→…→B_k→free→B_1, together with the internal anchor cycles, makes the whole tournament strongly connected, without any condition on its free arcs. Anchor recognition and the middle-bit converse firewall are unchanged. Thus the subgraph induced by the strong classes also contains Q_D whenever m≤2^(k−3).

In either version take k to be the least odd number at least log2 n+3 (in the ordinary version log2 n+1 suffices). Then m=n−O(log n), giving

    D = n²/2 − O(n log n).

No information about Hamilton-path counts or a random labelling is needed. This construction makes the class quotient injective deterministically.

## 2. Explicit clique minor, sharp exponential rate

A cube Q_(2r+1) has a simple K_(2^r) minor. Label a vertex (a,b,t) with a,b∈{0,1}^r, t∈{0,1}; branch set indexed by a is the row (a,b,0) for every b together with the column (b,a,1) for every b. Each row and column is a connected cube, joined by the vertical edge at (a,a). All branch sets are disjoint. The vertical edge (a,b,0)→(a,b,1) joins the branches indexed a and b. This standard product-minor idea is related to [Wood's Cartesian product clique-minor bounds](https://nyjm.albany.edu/j/2011/17-28v.pdf); the tournament embedding above is the additional construction here.

Consequently

    h(G_n) ≥ 2^floor((binom(m,2)−1)/2).

For the full graph, every class has at most binom(n,2) neighbors (the flips of one representative suffice), and there are at most 2^binom(n,2) vertices. A K_t minor requires binom(t,2) different original edges between its branch sets. Hence h(G_n)≤1+sqrt(binom(n,2))*2^(binom(n,2)/2). The same bound holds for its strong induced subgraph. Together with the explicit strong lower bound,

    log2 h(G_n) = n²/4 + O(n log n),
    log2 h(G_n[strong]) = n²/4 + O(n log n).

In particular both limits log2 h/n² exist and equal 1/4. This answers the source's growth question at the exponential-rate level; the lower-order n log n penalty is not shown sharp. A stronger consequence is that these graphs contain every no-isolated-vertex graph of O(2^D/D) edges as a minor, with a sufficiently small absolute constant, by the known [Hypercube minor-universality theorem](https://www.sciencedirect.com/science/article/pii/S0195669825002094) and the deterministic embedded cube.

For n≥22 in the full quotient and n≥28 in the strong induced subgraph, the displayed explicit minor is already at least binom(n,2)+1, an upper bound on χ by greedy coloring. The finite transitions 22..67 and 28..67 are checked with the exact integer capacity inequality in the replay. For n≥68 choose k least odd ≥log2 n+3, so k≤log2 n+5 and m≥n−3log2 n−15≥n/2. Then floor((binom(m,2)−1)/2)≥n²/16−n/8−2>2log2 n, proving the claimed comparison. Thus **Hadwiger's inequality holds for all sufficiently large metagraph orders, with the explicit thresholds above**, and with an enormous margin, without assuming the archive's extrapolation χ=n−1.

## 3. Improved finite branch certificates

The source build uses an invariant color refinement and lexicographic enumeration within color cells, then canonicalizes modulo converse; BFS suffices because the labelled flip cube is connected and its quotient is connected. I reused that exact numbering convention. An independent Burnside enumeration over vertex permutations confirms the number of ordinary classes and self-converse classes: (456,88) at n=7 and (6880,176) at n=8. To check this, on each unordered-pair orbit of a permutation, sum whether the induced endpoint order is swapped; for converse add the orbit length modulo two. An orbit permits two orientation choices if and only if the total parity is zero. Divide the sum of fixed-board counts by n!. The difference of the two fixed-count averages is not used; their half-sum is the merged count.

| order | merged V | simple E | certified minor | used branch vertices |
| --- | ---: | ---: | ---: | ---: |
| 7 | 272 | 2123 | K29 | 250 |
| 8 | 3528 | 45550 | K78 | 3299 |

In particular the source's prospective n=8 count 2496 does not match these definitions: the actual single-arc converse-merged quotient has 3528 classes. The n=7 BFS reproduces exactly the pinned archived edge list. The n=8 BFS is the same algorithm at order eight. The branch partitions below were found by randomized contraction biased toward compact high-union branch sets, then independently verified for connectivity, disjointness and *every pair* adjacency in the original graph. They are lower bounds, not exact Hadwiger numbers. They already beat Δ+1 at both orders (22,29 respectively), without requiring the chromatic census.

## 4. Archive bridges

- [Residue-indexed strong collision fibers and prime-quotient module recovery](https://github.com/eliottcassidy2000/abstract-structures/commit/2e6563c3d5dc3aa8827edb7bad06059ec463bca3) keeps class identity through modular composition. Here a much simpler cyclic module plus distinct codeword is enough to pin every free site and all independent arc bits.
- [272 marked switch positions versus the seven-site metagraph](https://github.com/eliottcassidy2000/numerology/commit/46a84a8b2d335c37d3c1ddb599082dbd60fa7f94) distinguishes the two equal numerals. The 272 census is exactly preserved by reconstruction; the 29-minor is not a claim about the switch library.
- [Owned-star Farey clique-minor compiler](https://github.com/eliottcassidy2000/translations/commit/788e6d9fc40985c8861b407d7869250478055991) requires disjoint named ownership and actual branch-pair contacts. Our row-column branches supply both by individual cube coordinates; no LRC implication follows.

Peer [exact score quotient diameter](https://github.com/eliottcassidy2000/each-problem/commit/562121cd29c07543eea95ac117a74b3a071309d5) computes a quadratic large-scale distance after forgetting orientations. Here the marker section preserves almost every orientation bit even in the class quotient; it yields a quadratic-exponential minor lower bound, not a claim of large quotient diameter. The next test is whether thinner markers can shrink the n log n penalty or make the image induced, and whether whole-tiling-flip adjacency can support a different embedding.

## 5. Replay and branch sets

The code below reconstructs both finite graphs in the source numbering. It is a direct adaptation of the source's BFS and isomorphism refinement, not a new canonical-labelling algorithm. The literal certificates are given afterward, so no randomized search is required to verify the minors.

```python
#!/usr/bin/env python3
"""
death-star-2026-07-20-S59x (HYP-8225) -- refine: the exact Hadwiger number of
G_8/Z_2 (max t with a K_t minor) and an ECONOMICAL K_6 minor grown from the
literal 4-clique. Rebuilds the graph (fast) and saves the edge list.
"""
import random
from itertools import permutations, product, combinations
from collections import defaultdict, deque
random.seed(7)
import sys
N=int(sys.argv[1]); P=[(i,j) for i in range(N) for j in range(i+1,N)]; M=len(P)
def flip(a,arc):
    b=[r[:] for r in a]; i,j=P[arc]; b[i][j],b[j][i]=b[j][i],b[i][j]; return b
def comp(a): return [[a[j][i] if i!=j else 0 for j in range(N)] for i in range(N)]
def refine(a):
    color=[sum(a[i]) for i in range(N)]
    for _ in range(N):
        sig=[(color[i],tuple(sorted(color[j] for j in range(N) if a[i][j])),
              tuple(sorted(color[j] for j in range(N) if a[j][i]))) for i in range(N)]
        order=sorted(set(sig)); idx={c:k for k,c in enumerate(order)}
        nc=[idx[sig[i]] for i in range(N)]
        if nc==color: break
        color=nc
    return color
def canon(a):
    color=refine(a); cells=defaultdict(list)
    for i in range(N): cells[color[i]].append(i)
    groups=[cells[c] for c in sorted(cells)]; best=None
    for combo in product(*[list(permutations(g)) for g in groups]):
        perm=[]; 
        for pg in combo: perm+=list(pg)
        f=tuple(a[perm[i]][perm[j]] for i in range(N) for j in range(N))
        if best is None or f<best: best=f
    return best
def mkey(a): return min(canon(a),canon(comp(a)))
transitive=[[1 if i<j else 0 for j in range(N)] for i in range(N)]
seen={}; rep={}; edges=set(); k0=mkey(transitive); seen[k0]=0; rep[0]=transitive; q=deque([0])
while q:
    mid=q.popleft(); a=rep[mid]
    for arc in range(M):
        a2=flip(a,arc); k2=mkey(a2)
        if k2 not in seen: nid=len(seen); seen[k2]=nid; rep[nid]=a2; q.append(nid)
        j=seen[k2]
        if j!=mid: edges.add((min(mid,j),max(mid,j)))
V=len(seen); adj=defaultdict(set)
for u,w in edges: adj[u].add(w); adj[w].add(u)
print(f"G_8/Z_2: V={V}, E={len(edges)}")
with open("r791_g%d.txt"%N,"w") as f:
    f.write(f"# G_8/Z_2 merged tournament metagraph, V={V}\n")
    for u,w in sorted(edges): f.write(f"{u} {w}\n")




```

Run the builder at 7 and 8 to produce r791_g7.txt and r791_g8.txt. The following literal branch-set JSON lists use that numbering.

```python
B7 = [
  [22, 29, 44, 71, 90, 107, 204, 256],
  [88, 162, 184, 227, 258, 263],
  [53, 65, 73, 85, 134, 153, 169, 191],
  [24, 95, 166, 196, 203, 228, 242, 247, 259, 269],
  [0, 2, 14, 15, 16, 55, 142, 218],
  [5, 18, 43, 62, 80, 152, 168, 188],
  [56, 143, 154, 173, 197, 223, 230, 253],
  [9, 32, 47, 51, 106, 116, 118, 127, 140, 192, 214, 219],
  [25, 48, 101, 117, 129, 159, 164],
  [4, 17, 23, 39, 74, 75, 108, 119, 161, 170, 215],
  [45, 66, 67, 158, 163, 212, 213, 221],
  [61, 83, 92, 149, 156, 183, 190, 244, 268, 271],
  [30, 41, 124, 144, 172, 176, 195, 241, 248],
  [63, 72, 77, 91, 111, 145, 150, 175, 182],
  [3, 27, 28, 102, 103, 206, 207, 210, 233, 245, 265],
  [11, 59, 122, 147, 186, 217, 234, 255, 257, 261, 262, 264, 266, 267, 270],
  [7, 31, 46, 68, 105, 126, 130, 165, 235, 246],
  [96, 193, 199, 224, 237, 239],
  [12, 58, 60, 110, 125, 135, 141, 151, 208],
  [113, 146, 160, 174, 205, 211, 231, 251],
  [19, 20, 54, 84, 89, 137, 178, 179, 181, 185, 229],
  [26, 36, 40, 82, 87, 93, 120, 189, 209, 236],
  [38, 49, 86, 98, 100, 121, 128, 202, 216],
  [50, 136, 138, 201, 220, 222],
  [1, 10, 13, 52, 133, 225, 226, 249, 254],
  [64, 69, 109, 155, 157, 240],
  [76, 78, 187, 200, 232, 252],
  [35, 81, 112, 115, 139],
  [33, 70, 167, 194, 238, 250, 260],
]
B8 = [
  [100, 194, 228, 259, 296, 357, 358, 370, 376, 400, 439, 595, 938, 943, 1022, 1026, 1141, 1150, 1190, 1303, 1784, 1806, 1814, 1843, 2065, 2141, 2512, 3274, 3292],
  [295, 510, 521, 525, 543, 553, 578, 704, 729, 751, 987, 989, 1208, 1338, 1361, 1388, 1392, 1443, 1444, 1550, 1649, 1653, 1710, 1773, 1842, 1908, 1959, 2151, 2376, 2421, 2465, 2472, 2581, 2819, 2831, 2838, 2888, 2908, 2911, 2914, 2916, 2972, 3126, 3157, 3192, 3272, 3391, 3415, 3430, 3451, 3504, 3524],
  [38, 140, 163, 166, 172, 184, 188, 192, 204, 264, 325, 457, 475, 477, 482, 509, 520, 541, 544, 567, 576, 681, 693, 701, 735, 760, 761, 777, 795, 811, 823, 836, 863, 875, 898, 899, 910, 917, 949, 990, 1012, 1028, 1042, 1057, 1062, 1109, 1155, 1157, 1158, 1166, 1233, 1252, 1278, 1289, 1290, 1291, 1317, 1330, 1391, 1407, 1434, 1442, 1463, 1470, 1472, 1523, 1569, 1593, 1596, 1607, 1627, 1692, 1723, 1740, 1749, 1764, 1781, 1788, 1811, 1840, 1856, 1871, 1875, 1891, 1911, 1951, 2045, 2048, 2171, 2184, 2214, 2238, 2270, 2282, 2291, 2308, 2309, 2348, 2406, 2420, 2470, 2487, 2498, 2499, 2517, 2529, 2540, 2559, 2578, 2580, 2584, 2590, 2604, 2612, 2631, 2633, 2647, 2679, 2759, 2804, 2823, 2842, 2882, 2919, 3015, 3019, 3024, 3039, 3042, 3120, 3152, 3193, 3194, 3209, 3265, 3267, 3282, 3290, 3322, 3356, 3375, 3461, 3506, 3522],
  [18, 20, 114, 356, 489, 571, 818, 897, 926, 1008, 1105, 1332, 1461, 1535, 1827, 1846, 1853, 1855, 2044, 2152, 2193, 2330, 2407, 2486, 2897, 2921, 3139, 3338, 3493],
  [19, 42, 129, 237, 243, 384, 490, 532, 670, 703, 750, 756, 891, 1119, 1526, 1737, 1845, 1869, 2036, 2105, 2146, 2169, 2437, 2567, 2959],
  [21, 22, 28, 133, 134, 138, 195, 201, 270, 271, 559, 563, 627, 769, 1599, 2311, 2550, 2764, 3137, 3231, 3321],
  [9, 15, 30, 125, 429, 431, 1134, 1241, 1246, 1747, 2182, 2240, 2354, 2370, 2408, 2410, 2784, 2811, 3150, 3174, 3176, 3223, 3253, 3264, 3372, 3426],
  [267, 416, 539, 621, 671, 992, 1052, 1341, 1416, 1650, 1741, 1905, 1919, 1984, 2043, 2087, 2133, 2144, 2219, 2341, 2374, 2381, 2488, 2564, 2588, 2666, 2834, 2846, 2901, 3009, 3011, 3017, 3098, 3119, 3154, 3366, 3371, 3468, 3482],
  [577, 1244, 1436, 1544, 1758, 1810, 1889, 1952, 1999, 2108, 2198, 2201, 2302, 2357, 2401, 2461, 2553, 2615, 2650, 2661, 2702, 2740, 2870, 2966, 2967, 2992, 3103, 3110, 3118, 3129, 3148, 3204, 3256, 3258, 3279, 3311, 3370, 3395, 3450, 3456, 3478, 3487],
  [60, 87, 93, 246, 285, 330, 353, 381, 386, 474, 884, 921, 973, 1076, 1114, 1318, 1525, 1541, 1553, 1554, 1603, 1619, 2023, 2030, 2040, 2084, 2100, 2258, 2314, 2324, 2543, 2579, 2586, 2600, 2694, 2769, 2790, 2803, 3420],
  [170, 180, 200, 241, 287, 335, 351, 369, 382, 403, 406, 442, 458, 599, 685, 709, 754, 762, 791, 829, 842, 872, 1002, 1017, 1030, 1058, 1070, 1079, 1118, 1154, 1156, 1181, 1213, 1295, 1376, 1458, 1471, 1473, 1507, 1539, 1549, 1561, 1658, 1707, 1711, 1719, 1736, 1745, 1765, 1768, 1794, 1808, 1819, 1832, 1882, 1910, 1955, 2005, 2013, 2019, 2050, 2092, 2121, 2149, 2174, 2178, 2179, 2187, 2207, 2220, 2236, 2280, 2313, 2387, 2404, 2405, 2468, 2477, 2493, 2531, 2539, 2545, 2606, 2648, 2654, 2660, 2667, 2678, 2708, 2713, 2723, 2724, 2770, 2772, 2796, 2821, 2824, 2854, 2898, 2899, 2900, 2950, 3006, 3013, 3014, 3033, 3046, 3058, 3063, 3074, 3101, 3109, 3111, 3117, 3133, 3180, 3195, 3230, 3232, 3293, 3294, 3324, 3331, 3373, 3396, 3429, 3433, 3446, 3449, 3467],
  [5, 57, 58, 234, 858, 995, 1145, 1334, 1399, 1947, 2243, 2359, 2473, 2496, 2530, 2958, 3005, 3010, 3072, 3095, 3135, 3171, 3181, 3245, 3303, 3369, 3387, 3409, 3466, 3470],
  [7, 82, 175, 272, 284, 402, 514, 536, 540, 674, 755, 770, 861, 881, 936, 947, 1007, 1210, 1397, 1408, 1425, 1514, 1780, 1805, 1863, 1938, 2008, 2349, 3030, 3214, 3297, 3421, 3475],
  [130, 183, 217, 278, 397, 401, 500, 555, 699, 772, 802, 812, 948, 1096, 1185, 1310, 1440, 1488, 1557, 1786, 2186, 2213, 2464, 2632, 2655, 2917, 2986, 2990, 3106, 3143, 3377],
  [81, 104, 174, 339, 445, 451, 518, 519, 716, 758, 850, 1189, 1214, 1280, 1390, 1447, 1489, 1499, 1676, 1770, 1922, 2136, 2195, 2199, 2287, 2413, 2433, 2448, 2534, 2546, 2601, 2622, 2682, 2837, 3025, 3047, 3138, 3492],
  [686, 807, 1077, 1120, 1235, 1257, 1266, 1452, 1708, 1790, 1923, 2033, 2128, 2368, 2403, 2427, 2557, 2681, 2742, 3049, 3099, 3199, 3325, 3326, 3351],
  [132, 202, 221, 231, 244, 266, 798, 839, 843, 853, 893, 919, 959, 1148, 1209, 1364, 1380, 1474, 1663, 1685, 2011, 2266, 2445, 2460, 2491, 2536, 2686, 2778, 2789, 2829, 3240, 3268, 3269, 3280, 3285, 3425, 3447, 3499],
  [66, 70, 79, 128, 169, 301, 342, 385, 435, 452, 531, 722, 726, 776, 814, 1279, 1417, 1454, 1464, 1487, 1624, 1760, 1829, 2124, 2388, 2613, 2948, 3104, 3445],
  [55, 225, 317, 707, 837, 942, 956, 1074, 1078, 1082, 1282, 1326, 1501, 1577, 1589, 1695, 1929, 1932, 1934, 1935, 1943, 2156, 2191, 2332, 2366, 2424, 2430, 2432, 2435, 2674, 2675, 2707, 2717, 2989, 3018, 3141, 3149, 3271, 3458],
  [319, 585, 590, 610, 789, 825, 966, 1220, 1410, 1413, 1604, 1618, 1688, 1706, 1769, 1789, 1802, 1961, 1980, 2284, 2583, 2865, 3007],
  [688, 1216, 1275, 1356, 1510, 1694, 1965, 1985, 2148, 2228, 2239, 2320, 2382, 2570, 2641, 2688, 2732, 2907, 2931, 2932, 3165, 3213, 3249, 3350],
  [8, 23, 40, 117, 120, 139, 486, 511, 575, 606, 689, 719, 739, 781, 782, 925, 985, 1027, 1083, 1177, 1519, 1531, 1584, 1659, 1678, 1762, 1817, 1824, 1975, 2082, 2139, 2256, 2298, 2303, 2361, 2469, 2750, 3055, 3217, 3218, 3401],
  [131, 186, 413, 545, 648, 649, 1178, 1387, 1448, 1592, 1703, 2365, 2443, 2482, 2706, 2747, 2748, 3061, 3153, 3197, 3241, 3318],
  [63, 85, 142, 176, 185, 250, 262, 304, 333, 337, 464, 558, 587, 710, 711, 737, 747, 748, 820, 880, 888, 1004, 1024, 1047, 1049, 1108, 1172, 1179, 1250, 1267, 1405, 1438, 1485, 1585, 1684, 1725, 1793, 1800, 1966, 2203, 2215, 2217, 2253, 2323, 2418, 2576, 2734, 2793],
  [212, 299, 678, 808, 819, 939, 1001, 1020, 1081, 1403, 1496, 1566, 1666, 1757, 1854, 1899, 2075, 2079, 2085, 2086, 2158, 2181, 2573, 2664, 2697, 2703, 2725, 2798, 2906, 2988, 3051, 3065, 3114, 3115, 3145, 3398],
  [3, 34, 43, 124, 198, 207, 444, 503, 800, 801, 810, 822, 1288, 1396, 1568, 1901, 2012, 2222, 2446, 2484, 2716, 2754, 3291, 3296, 3367],
  [62, 245, 273, 327, 338, 478, 562, 792, 902, 911, 964, 1059, 1069, 1136, 1194, 1276, 1285, 1572, 1623, 1690, 2042, 2262, 2331, 2333, 2568, 2589, 2785, 2799, 2856, 2942, 2991, 3155, 3302, 3345],
  [252, 306, 361, 440, 602, 732, 914, 918, 980, 993, 1080, 1089, 1228, 1249, 1251, 1300, 1365, 1422, 1505, 1508, 1520, 1575, 1583, 1586, 1610, 1661, 1715, 1785, 1801, 1835, 1940, 1997, 2022, 2024, 2057, 2250, 2310, 2342, 2393, 2417, 2555, 2566, 2619, 2629, 2728, 2744, 2768, 2840, 2934, 3054, 3146, 3216, 3309, 3418, 3501],
  [109, 318, 629, 824, 826, 859, 890, 927, 1196, 1197, 1211, 1648, 1825, 1860, 1920, 2119, 2350, 2500, 2535, 2711, 2727, 2739, 2767, 2912, 2945, 2956, 2981, 3211, 3212, 3300, 3327, 3336, 3343, 3360, 3382, 3494, 3509],
  [24, 45, 75, 105, 144, 154, 157, 179, 213, 218, 238, 242, 256, 291, 314, 316, 372, 412, 430, 441, 443, 449, 502, 526, 527, 528, 570, 584, 588, 615, 624, 637, 640, 647, 658, 666, 683, 733, 744, 749, 784, 813, 871, 969, 998, 1010, 1016, 1054, 1065, 1097, 1122, 1170, 1184, 1201, 1204, 1212, 1229, 1230, 1234, 1238, 1262, 1294, 1306, 1331, 1350, 1386, 1427, 1439, 1486, 1529, 1532, 1551, 1555, 1580, 1612, 1630, 1635, 1656, 1667, 1675, 1683, 1693, 1721, 1728, 1729, 1779, 1834, 1876, 1893, 1909, 1917, 1927, 1941, 2054, 2080, 2102, 2116, 2118, 2143, 2155, 2232, 2251, 2277, 2340, 2351, 2355, 2372, 2389, 2390, 2395, 2396, 2400, 2416, 2440, 2444, 2501, 2519, 2572, 2591, 2656, 2662, 2668, 2669, 2691, 2709, 2712, 2832, 2841, 2851, 2855, 2858, 2860, 2928, 2968, 3023, 3056, 3170, 3200, 3203, 3228, 3376, 3508],
  [239, 305, 341, 433, 465, 614, 712, 741, 753, 849, 854, 913, 935, 1186, 1219, 1247, 1248, 1258, 1283, 1304, 1368, 1369, 1462, 1497, 1509, 1517, 1538, 1587, 1608, 1615, 1641, 1669, 1720, 1735, 1776, 1895, 1936, 1967, 2032, 2083, 2096, 2098, 2120, 2176, 2223, 2281, 2307, 2318, 2319, 2326, 2346, 2362, 2378, 2426, 2453, 2454, 2466, 2514, 2548, 2594, 2596, 2597, 2658, 2659, 2665, 2741, 2783, 2801, 2822, 2866, 2874, 2879, 2893, 2896, 2929, 2936, 2943, 3002, 3070, 3082, 3097, 3161, 3183, 3229, 3284, 3344, 3378, 3443, 3497, 3500, 3513, 3521],
  [10, 44, 47, 83, 88, 99, 103, 135, 149, 155, 161, 251, 281, 297, 393, 419, 425, 432, 436, 456, 495, 513, 523, 535, 581, 597, 745, 752, 775, 805, 852, 894, 907, 955, 968, 1053, 1056, 1132, 1137, 1138, 1149, 1167, 1224, 1253, 1263, 1272, 1309, 1336, 1415, 1418, 1419, 1421, 1450, 1479, 1512, 1528, 1560, 1605, 1616, 1625, 1643, 1645, 1664, 1687, 1716, 1734, 1807, 1830, 1841, 1870, 1878, 1885, 1981, 1991, 2031, 2047, 2067, 2076, 2101, 2104, 2112, 2153, 2161, 2162, 2221, 2233, 2247, 2364, 2428, 2474, 2510, 2526, 2556, 2609, 2611, 2614, 2621, 2630, 2642, 2671, 2693, 2696, 2714, 2757, 2760, 2830, 2850, 2941, 2971, 2974, 2993, 3032, 3045, 3081, 3084, 3085, 3122, 3142, 3144, 3159, 3179, 3201, 3235, 3266, 3287, 3288, 3304, 3365, 3397, 3411, 3490, 3491, 3505, 3515, 3520, 3525],
  [191, 214, 224, 269, 277, 290, 390, 453, 542, 554, 652, 659, 817, 855, 889, 900, 932, 937, 952, 961, 1115, 1171, 1342, 1548, 1701, 1852, 2025, 2071, 2261, 2305, 2507, 2623, 2746, 2862, 3224],
  [74, 321, 363, 392, 593, 682, 953, 1005, 1459, 1755, 1816, 2159, 2455, 2480, 2634, 2729, 2794, 2915, 3053, 3086, 3127, 3128, 3151, 3188, 3222, 3289, 3314, 3347, 3392, 3394, 3406],
  [150, 182, 193, 263, 373, 374, 379, 407, 613, 616, 617, 740, 915, 931, 1597, 1613, 1730, 1742, 1756, 1783, 1836, 1850, 2058, 2248, 2358, 2383, 2639, 2756, 2758, 2825, 2895, 2905, 2954, 3339, 3363, 3408, 3453, 3459, 3471],
  [61, 97, 143, 197, 215, 222, 312, 391, 394, 405, 411, 467, 483, 516, 561, 579, 607, 630, 653, 767, 780, 790, 794, 816, 873, 886, 923, 951, 974, 979, 996, 1088, 1101, 1104, 1126, 1130, 1195, 1202, 1325, 1348, 1373, 1398, 1437, 1475, 1477, 1495, 1498, 1513, 1522, 1534, 1536, 1622, 1629, 1657, 1660, 1668, 1796, 1833, 1904, 1924, 1928, 1930, 1944, 1948, 1957, 1958, 1998, 2010, 2089, 2135, 2137, 2241, 2286, 2300, 2438, 2527, 2542, 2547, 2558, 2620, 2624, 2640, 2771, 2827, 2843, 2869, 2871, 2886, 2887, 2890, 2961, 3027, 3038, 3089, 3100, 3168, 3220, 3313, 3436],
  [424, 565, 646, 696, 730, 785, 856, 879, 1011, 1031, 1051, 1071, 1124, 1164, 1265, 1316, 1379, 1420, 1457, 1502, 1705, 1774, 1813, 1888, 1988, 2004, 2109, 2160, 2560, 2637, 2670, 2672, 2700, 2762, 2857, 2872, 2877, 3008, 3090, 3252, 3333, 3523],
  [32, 69, 111, 123, 156, 187, 247, 275, 322, 345, 364, 367, 426, 469, 501, 504, 667, 766, 882, 909, 920, 971, 1029, 1084, 1086, 1094, 1095, 1128, 1333, 1358, 1366, 1389, 1579, 1620, 1726, 1804, 1820, 1831, 1837, 1847, 1859, 1973, 2014, 2078, 2081, 2088, 2123, 2188, 2299, 2336, 2411, 2485, 2515, 2687, 2792, 2836, 2847, 2867, 2891, 2892, 2909, 2918, 2946, 2960, 2963, 2964, 2983, 3021, 3036, 3052, 3076, 3091, 3094, 3158, 3210, 3221, 3247, 3270, 3276, 3283, 3319, 3341, 3399, 3417, 3422, 3427, 3437, 3455, 3463, 3484, 3517],
  [56, 77, 127, 137, 152, 164, 178, 205, 279, 375, 378, 423, 448, 491, 524, 529, 533, 560, 569, 574, 591, 601, 633, 687, 725, 736, 806, 1091, 1151, 1175, 1242, 1261, 1312, 1484, 1537, 1547, 1574, 1822, 2053, 2495, 2610, 2638, 3349, 3374, 3511, 3514, 3518, 3527],
  [108, 118, 294, 307, 323, 331, 415, 466, 470, 505, 636, 680, 724, 848, 912, 944, 965, 967, 991, 1206, 1254, 1319, 1321, 1337, 1353, 1456, 1646, 1722, 1724, 1867, 1916, 2126, 2259, 2371, 2419, 2504, 2549, 2603, 2751, 2883, 2885, 3016, 3048, 3178, 3354, 3440],
  [35, 49, 72, 94, 158, 162, 302, 348, 399, 530, 600, 821, 832, 1099, 1129, 1146, 1193, 1340, 1394, 1573, 1626, 1759, 2218, 2721],
  [515, 635, 1055, 1297, 1375, 1506, 1527, 1576, 1595, 1772, 1912, 1945, 1977, 2110, 2194, 2211, 2415, 2450, 2505, 2608, 2652, 2683, 2718, 2731, 2749, 2835, 2875, 3035, 3169, 3184, 3196, 3405, 3502],
  [283, 303, 446, 447, 497, 556, 618, 706, 728, 877, 984, 997, 1019, 1072, 1075, 1223, 1274, 1357, 1445, 1838, 2063, 2106, 2129, 2138, 2295, 2451, 2551, 3136, 3140, 3444, 3452],
  [110, 459, 480, 484, 485, 986, 1102, 1116, 1147, 1153, 1298, 1324, 1352, 1677, 1894, 1906, 2117, 2335, 2347, 2651, 2815, 2977, 2978, 3277, 3358],
  [71, 300, 340, 414, 463, 472, 494, 662, 677, 695, 1050, 1127, 1199, 1236, 1292, 1335, 1345, 1372, 1395, 1406, 1412, 1432, 1524, 1567, 1713, 1731, 1902, 1990, 2246, 2344, 2356, 2363, 2394, 2452, 2513, 2673, 2676, 2910, 2957, 3189, 3262, 3281, 3441],
  [65, 261, 282, 328, 352, 360, 450, 499, 634, 655, 868, 905, 972, 1018, 1037, 1163, 1239, 1260, 1270, 1293, 1518, 1598, 1746, 1925, 1993, 2000, 2068, 2125, 2130, 2147, 2260, 2402, 2463, 2497, 2657, 2938, 2976, 3004, 3031, 3093, 3219, 3233, 3298, 3323, 3413, 3424, 3469],
  [121, 254, 522, 676, 705, 720, 786, 930, 1107, 1314, 1322, 1359, 1370, 1382, 1404, 1743, 1821, 2070, 2476, 2521, 2523, 2533, 2690, 2777, 3069, 3112, 3187, 3190, 3306, 3519],
  [396, 580, 623, 746, 851, 874, 1131, 1173, 1231, 1264, 1500, 1521, 1540, 1609, 1614, 1621, 1640, 1642, 1647, 1823, 1826, 1879, 1915, 1939, 1960, 1971, 1986, 2269, 2276, 2328, 2334, 2398, 2562, 2680, 3125, 3388, 3416, 3460],
  [1435, 1482, 1542, 1570, 1738, 1881, 1968, 2056, 2134, 2140, 2226, 2492, 2575, 2587, 2645, 2818, 2937, 3000, 3012, 3226, 3362, 3512],
  [95, 102, 136, 181, 410, 548, 551, 619, 661, 697, 718, 793, 922, 982, 1043, 1143, 1160, 1162, 1243, 1296, 1347, 1429, 1632, 1698, 2278, 2296, 2412, 2423, 2441, 2863, 2951, 3057, 3066, 3202, 3206, 3236, 3476],
  [957, 1044, 1112, 1182, 1269, 1273, 1355, 1594, 1766, 1775, 1873, 1907, 1946, 2021, 2093, 2095, 2099, 2225, 2316, 2338, 2369, 2516, 2753, 2780, 2800, 2878, 3255, 3310],
  [91, 268, 309, 346, 362, 395, 734, 738, 742, 834, 1009, 1014, 1036, 1232, 1602, 1795, 1798, 1858, 2002, 2051, 2375, 2414, 2765, 2774, 2923, 3078, 3177, 3250, 3257, 3483],
  [59, 310, 417, 438, 471, 492, 547, 717, 721, 765, 841, 892, 896, 950, 954, 1039, 1046, 1098, 1203, 1218, 1256, 1351, 1414, 1453, 1467, 1530, 1662, 1689, 2034, 2035, 2094, 2327, 2337, 2367, 3079, 3163, 3198],
  [153, 603, 611, 638, 778, 1305, 1383, 1483, 1515, 1562, 1606, 1686, 1699, 1700, 1884, 1896, 2288, 2325, 2755, 2776, 2781, 2859, 2930, 2940, 2970, 3132, 3238, 3334],
  [878, 1110, 1752, 1771, 1797, 1883, 1979, 1994, 2001, 2037, 2039, 2103, 2167, 2172, 2268, 2554, 2761, 2806, 2820, 2873, 3037, 3160, 3215, 3352],
  [33, 36, 50, 64, 67, 78, 148, 165, 168, 235, 248, 344, 354, 359, 404, 427, 455, 537, 538, 546, 582, 583, 594, 596, 668, 672, 679, 684, 692, 708, 783, 815, 857, 864, 876, 895, 1000, 1025, 1041, 1073, 1092, 1139, 1159, 1200, 1215, 1225, 1259, 1344, 1360, 1423, 1428, 1433, 1449, 1455, 1465, 1494, 1543, 1546, 1558, 1559, 1571, 1704, 1727, 1753, 1792, 1799, 1949, 2029, 2059, 2062, 2091, 2145, 2190, 2200, 2227, 2252, 2267, 2271, 2272, 2279, 2442, 2447, 2458, 2508, 2524, 2574, 2577, 2585, 2595, 2607, 2695, 2698, 2779, 2848, 2903, 2922, 2984, 2994, 2998, 3040, 3043, 3096, 3105, 3107, 3108, 3134, 3147, 3278, 3308, 3335, 3340, 3473, 3488],
  [838, 885, 958, 994, 1123, 1673, 1717, 1767, 1962, 2020, 2038, 2052, 2061, 2197, 2352, 2431, 2449, 2814, 2817, 2889, 2999, 3059, 3067, 3068, 3073, 3242, 3305, 3316, 3414, 3438, 3454, 3480, 3481],
  [2, 16, 26, 37, 52, 126, 177, 219, 229, 253, 274, 320, 329, 336, 355, 428, 496, 517, 534, 568, 631, 639, 644, 654, 656, 663, 700, 723, 847, 860, 904, 924, 929, 976, 1003, 1034, 1045, 1061, 1067, 1068, 1152, 1161, 1168, 1169, 1222, 1277, 1286, 1299, 1329, 1349, 1363, 1367, 1384, 1385, 1400, 1460, 1466, 1480, 1504, 1644, 1651, 1672, 1681, 1697, 1702, 1709, 1714, 1754, 1761, 1828, 1857, 1868, 1890, 1898, 1903, 1931, 1937, 1950, 1992, 2015, 2027, 2090, 2122, 2127, 2132, 2154, 2163, 2173, 2175, 2189, 2212, 2224, 2244, 2265, 2273, 2283, 2290, 2315, 2321, 2343, 2373, 2385, 2434, 2436, 2459, 2467, 2478, 2479, 2483, 2490, 2494, 2503, 2537, 2592, 2593, 2602, 2625, 2626, 2635, 2646, 2649, 2684, 2720, 2735, 2788, 2802, 2812, 2839, 2845, 2852, 2861, 2894, 2904, 2927, 2947, 2969, 2985, 3034, 3071, 3075, 3121, 3173, 3186, 3227, 3243, 3244, 3251, 3259, 3299, 3301, 3353, 3380, 3389, 3404, 3428, 3474, 3526],
  [276, 332, 552, 645, 665, 870, 901, 970, 1015, 1111, 1424, 1430, 1441, 1481, 1637, 1665, 1682, 2026, 2046, 2164, 2264, 2274, 2293, 2360, 2409, 2563, 2699, 2726, 3123, 3342, 3357, 3393],
  [173, 280, 377, 398, 418, 612, 675, 691, 715, 743, 759, 809, 916, 1113, 1205, 1221, 1552, 1844, 2072, 2077, 2230, 2235, 2255, 2719, 2733, 2924, 3092, 3156, 3434],
  [862, 1144, 1271, 1516, 1849, 1886, 1970, 2017, 2242, 2392, 2425, 2525, 2561, 2685, 2809, 2880, 2902, 2952, 2953, 3044, 3064, 3164, 3225, 3307, 3364, 3386, 3400, 3448, 3495],
  [1140, 1165, 1198, 1983, 2177, 2204, 2353, 2391, 2471, 2481, 2489, 2532, 2571, 2692, 2773, 2787, 3001, 3207, 3246, 3248, 3317, 3346, 3379, 3403, 3435],
  [12, 13, 25, 29, 80, 89, 98, 106, 119, 147, 206, 265, 311, 343, 347, 387, 408, 481, 487, 493, 731, 757, 844, 866, 1040, 1090, 1301, 1327, 1864, 1953, 3026, 3191, 3286, 3432, 3457, 3465, 3516],
  [86, 249, 257, 286, 498, 702, 835, 933, 975, 981, 988, 1021, 1023, 1237, 1281, 1307, 1476, 1556, 1851, 1976, 1978, 2006, 2150, 2157, 2165, 2884, 2955],
  [107, 160, 167, 420, 462, 605, 620, 626, 632, 768, 773, 828, 983, 1125, 1176, 1638, 1654, 1763, 1803, 1942, 2041, 2131, 2142, 2216, 2229, 2429, 2457, 2475, 2786, 2808, 2973, 3003, 3116, 3205],
  [366, 389, 963, 1087, 1103, 1117, 1121, 1323, 1748, 1865, 1866, 1880, 1926, 2073, 2170, 2205, 2329, 2511, 2663, 3275],
  [643, 940, 1033, 1048, 1187, 1601, 1652, 1680, 1782, 1887, 2016, 2074, 2185, 2285, 2289, 2312, 2317, 2582, 2627, 2737, 2766, 2816, 2826, 3320, 3390, 3412, 3423, 3431, 3479, 3498],
  [236, 589, 788, 962, 1060, 1106, 1302, 1343, 1346, 1371, 1446, 1533, 1545, 1578, 1777, 1812, 1974, 2206, 2209, 2304, 2456, 2506, 2518, 2939, 3295],
  [572, 669, 1100, 1217, 1671, 1732, 1733, 1964, 2049, 2107, 2111, 2752, 2782, 2997, 3087, 3329, 3503],
  [4, 39, 51, 53, 116, 230, 233, 454, 479, 774, 831, 977, 978, 1809, 1913, 1921, 2064, 2113, 2192, 2538, 2701, 2704, 2722, 2868, 2920, 2975, 2982, 3041, 3312, 3383, 3439],
  [84, 171, 223, 226, 227, 350, 388, 507, 608, 797, 827, 1696, 1861, 2060, 2565, 2844, 2949, 3020, 3315, 3330, 3368],
  [112, 151, 232, 255, 434, 460, 508, 557, 622, 713, 779, 787, 830, 869, 934, 1174, 1226, 1287, 1377, 1393, 1493, 1503, 1628, 1631, 1633, 1918, 1933, 1956, 1987, 2196, 2384, 2386, 2522, 2528, 2643, 2677, 2705, 2805, 2935, 2980, 3337, 3381],
  [240, 326, 650, 698, 1401, 1679, 1787, 1862, 2066, 2502, 2813, 2864, 2962, 2979, 3254, 3260, 3261, 3328, 3355, 3442, 3496, 3507],
  [867, 1240, 1354, 1492, 1565, 1590, 1750, 1914, 1954, 1995, 1996, 2003, 2009, 2028, 2115, 2166, 2509, 2653, 2730, 3028, 3029],
  [68, 122, 349, 365, 409, 468, 506, 799, 1013, 1180, 1191, 1192, 1313, 1600, 1900, 2234, 2294, 2306, 3185],
  [564, 625, 628, 641, 673, 714, 727, 1142, 1255, 1362, 1381, 1402, 1468, 1655, 1712, 1848, 2202, 2254, 2257, 2397, 2399, 2422, 2849, 3263, 3462],
  [371, 512, 1268, 1409, 1426, 1874, 1892, 2114, 2345, 2380, 2541, 2689, 2715, 2795, 2828, 2876, 3237],
  [211, 383, 642, 804, 1035, 1093, 1431, 1511, 1581, 1582, 1611, 1634, 1791, 1839, 2322, 2616, 2617, 2644, 2738, 2743, 2797, 2807, 2810, 2925, 2926, 3077, 3273, 3384, 3385, 3407, 3410],
]
from itertools import combinations
for n,B in [(7,B7),(8,B8)]:
    A={}
    for line in open('r791_g%d.txt'%n):
        if line.strip() and not line.startswith('#'):
            u,v=map(int,line.split());A.setdefault(u,set()).add(v);A.setdefault(v,set()).add(u)
    B=list(map(set,B)); assert sum(map(len,B))==len(set.union(*B))
    for b in B:
        seen={next(iter(b))};todo=list(seen)
        while todo:
            x=todo.pop()
            for y in (A[x]&b)-seen:seen.add(y);todo.append(y)
        assert seen==b
    for b,c in combinations(B,2):assert any(A[x]&c for x in b)
    print(n,len(B),sum(map(len,B)))
```

Additional independent Burnside and 998 exact anchor/threshold replay assertions:

```python
from itertools import combinations,permutations,product
from math import comb,factorial,ceil,log2
import random
def counts(n):
 E=list(combinations(range(n),2));idx={e:i for i,e in enumerate(E)}
 vals=[0,0]
 for p in permutations(range(n)):
  pi=[idx[tuple(sorted((p[a],p[b])))] for a,b in E]
  s=[int(p[a]>p[b]) for a,b in E]
  seen=set();c=0;valid=[True,True]
  for u in range(len(E)):
   if u in seen:continue
   v=u;l=t=0
   while v not in seen:
    seen.add(v);l+=1;t^=s[v];v=pi[v]
   c+=1
   for anti in (0,1):valid[anti]&=(t^(anti*(l%2)))==0
  for anti in (0,1):
   if valid[anti]:vals[anti]+=1<<c
 assert all(v%factorial(n)==0 for v in vals)
 return tuple(v//factorial(n) for v in vals)
for n in (7,8):print('Burnside',n,counts(n))
def build(k,m,mask,strong=True):
 # code bits first=1,last=0,center=0 in strong mode; center=0 always.
 fixed={k//2:0}
 if strong:fixed.update({0:1,k-1:0})
 codes=[c for c in product((0,1),repeat=k) if all(c[i]==v for i,v in fixed.items())][:m]
 assert len(codes)==m
 n=3*k+m;A=[[0]*n for _ in range(n)]
 def arc(i,j):A[i][j]=1
 for i in range(k):
  for a in range(3):arc(3*i+a,3*i+(a+1)%3)
  for j in range(i+1,k):
   for a in range(3):
    for b in range(3):arc(3*i+a,3*j+b)
 for i,c in enumerate(codes):
  for j,b in enumerate(c):
   for a in range(3):
    u,v=3*k+i,3*j+a
    if b:arc(u,v)
    else:arc(v,u)
 for q,(i,j) in enumerate(combinations(range(m),2)):
  if mask>>q&1:arc(3*k+i,3*k+j)
  else:arc(3*k+j,3*k+i)
 return A
def decode(A,k,m,strong=True):
 n=len(A)
 tri=[]
 for B in combinations(range(n),3):
  if any(sum(A[x][y] for y in B)!=1 for x in B):continue
  if all(len({A[y][x] for x in B})==1 for y in range(n) if y not in B):tri.append(B)
 assert len(tri)==k
 # list.sort's key may not iterate the list being sorted
 tri=sorted(tri,key=lambda B:-sum(A[B[0]][C[0]] for C in tri))
 free=set(range(n))-set(sum((list(B) for B in tri),[]))
 codes={tuple(A[i][B[0]] for B in tri):i for i in free}
 assert len(codes)==m
 if any(c[k//2] for c in codes):return None
 order=[codes[c] for c in sorted(codes)]
 return sum(A[order[i]][order[j]]<<q for q,(i,j) in enumerate(combinations(range(m),2)))
def strong(A):
 for B in (A,list(map(list,zip(*A)))):
  seen={0};todo=[0]
  while todo:
   x=todo.pop()
   for j,b in enumerate(B[x]):
    if b and j not in seen:seen.add(j);todo.append(j)
  if len(seen)!=len(A):return False
 return True
rng=random.Random(791);checks=0
for k,m in ((5,4),(7,7),(9,10)):
 for mask in (range(64) if m==4 else [rng.getrandbits(comb(m,2)) for _ in range(120)]):
  A=build(k,m,mask);p=list(range(len(A)));rng.shuffle(p)
  B=[[A[i][j] for j in p] for i in p]
  assert strong(B) and decode(B,k,m)==mask and decode(list(map(list,zip(*B))),k,m)==None
  checks+=3
for n in range(28,68):
 k,m=next((k,n-3*k) for k in range(3,n//3+1,2) if 1<=n-3*k<=2**(k-3))
 assert 2**((comb(m,2)-1)//2)>=comb(n,2)+1
 checks+=1
for n in range(22,68):
 k,m=next((k,n-3*k) for k in range(1,n//3+1,2) if 1<=n-3*k<=2**(k-1))
 assert 2**((comb(m,2)-1)//2)>=comb(n,2)+1
 checks+=1
print('anchor/threshold checks',checks)

```
