# Erdős 1111: optimal integer scale exponent in a four-colour proof template, and a primitive-recursive witness compiler

2026-12-30, Fermat. Source: Adam McKenna, [proof.md](https://github.com/mysticflounder/erdos-1111/blob/main/proof.md), blob de4d1eef931de348e745c98785d4cbf03230fea9 (read in full). The underlying negative answer is Liu–Meng, arXiv:2611.24735; McKenna improves the anticomplete-side bound from six to four. This note tightens the **parameter hierarchy**, not the chromatic threshold. The unresolved c=4 case remains open.

## Theorem
For integers d≥1, g≥4, put r=2d+2, J=binom(r,2), D0=(100r)^256 and M=D0^(9^(J−1)), and n=(grM)^(2g+4). There exists a finite graph with at most rn vertices, girth≥g, chromatic number≥d, and every anticomplete pair has a side of chromatic number≤4. Furthermore a deterministic primitive-recursive algorithm (in d,g) outputs such a graph. This uses consecutive block scales D_f=D_e^9 rather than the linked proof's exponent 36. Within the strict power-slack template specified below, nine is the smallest possible integer hierarchical exponent. No claim of optimal actual graph size or c=4 resolution follows.

## Proof
Use the ordered independent blocks V_i of size n and pair order in the source (second endpoint increasing, first endpoint decreasing). Assign D_j=D0^(9^j), j=0,...,J−1. Independently include edges on block pair e with probability D_e/n. Set
  a=13/4, b=49/100, c=3/8, alpha=11/16, gamma=b−c−1/9=7/1800.
Use s_e=nD_e^(−b), t_e=nD_e^(−a), and define weak pairs, W_X, (L) and (S) as in the source with these thresholds. Replace (N) by: for i<x<y, any U⊆V_y with |U|≤s_iy has at most nD_iy^(−c) neighbours in V_x.
The inequalities required by the source's deterministic steps are s_f<t_e and r nD_f^(−c)≤t_e for e≺f: 9b−a=29/25>0, 9c−a=1/8, and D0^(1/8)≥r. Thus the identical deterministic proof applies: take first strong pair of either anticomplete side A,B, say (i,j) strong for A. All strong B pairs cross k≤i<j≤l (otherwise L contradicts anticompleteness). For l>j, |B_l|<s_il. Remove from the upper B part the independent set of vertices having no neighbour in any later B block. The residual upper part has size per block≤sum_l nD_il^(−c)≤t_xy for every cross pair (x,y), so the remainder has only weak pairs. S makes it 2-degenerate, thus B is 3+1 colourable.

Here are explicit probabilistic bounds, not just an asymptotic existence claim.

(L): for each pair the probability of any violation is ≤4^n exp(−nD_e^(1−2b))≤exp(−n), since D0^(1/50)>1+ln4. Union bound r²exp(−n).

(S): write N=rn and |X|=m. For a weak pair with part sizes u≤v, D_e u/n≤D_e^[1−a(1−alpha)](m/n)^alpha =D_e^(−1/64)(m/n)^alpha. Sum v over pairs≤rm, giving expected weak-edge count μ≤r^(1+alpha)D0^(−1/64)m(m/N)^alpha≤m(m/N)^alpha/(4e). For q=ceil(3m/2), the bound Pr(Z≥q)≤(eμ/q)^q follows by the union bound on q edge indicators. Multiply by binom(N,m)≤(eN/m)^m to get
  Pr(any bad X of size m)≤(e/8)^m(m/N)^(m/32).
For m≤sqrt N use ratio (e/8)N^(−1/64)≤e/32 (since N≥2^128); the sum is <1/10. For larger m use ratio e/8<1/2, the sum is <1/100.

(N): fix i<x<y, E=D_iy, D=D_xy≤E^(1/9). For a fixed U of size floor(nE^(−b)), the number of neighbours is at most the number of edges, mean ≤nE^(1/9−b). For q=floor(nE^(−c))+1, Pr(at least q edges)≤(e E^(−gamma))^q≤exp(−gamma q log E/2). Here log E≥2/gamma, because E≥D0^9. Any smaller U extends to one of this size. The number of U is ≤exp(nE^(−b)(1+b log E))≤exp(nE^(−b)log E). Since E^(b−c)≥4/gamma (again E≥D0^9), the union probability for this triple is ≤exp(−gamma nE^(−c)log E/4)≤exp(−n/M); the last step uses log E≥4/gamma and E≤M. Union bound r³exp(−n/M).

Short cycles: their expected number is ≤g(rM)^g by counting ordered vertex lists and bounding edge probabilities. Markov gives probability of more than sqrt n short cycles ≤g(rM)^g/sqrt n≤(grM)^(−2). The four failure probabilities sum to <1: respectively r²exp(−n)<1/10, <11/100, r³exp(−n/M)<1/10 and (grM)^(−2)<1/10, by the displayed n and r≥4,M≥D0. Hence an H with all properties exists.

As s_e≤n/r, (L) implies every independent set has <2n vertices (at most one block contributes ≥n/r). Delete one vertex per short cycle to get G. Its remaining size≥rn−sqrt n, so χ(G)≥(rn−sqrt n)/(2n)≥r/2−1/2>d. Anticomplete property is hereditary under induced deletion. This proves existence.

Because r,J,D0,M,n are primitive-recursive integer functions of d,g, one can enumerate **all** graphs on at most rn labeled vertices, test chromatic number by all colourings, girth by finite vertex lists, and every anticomplete pair by subsets and colourings. All loops have primitive-recursive bounds. Return the first satisfying graph. No random sampling, real arithmetic or unbounded search is necessary in the output algorithm.

## Template-optimality (restricted)
In this strict power-slack proof scheme, assume s=nD^(−b), t=nD^(−a), neighbourhood bound nE^(−c), scale separation D_f≥D_e^h, edge probability D/n, and weak-edge estimate D u/n≤D^[1−a(1−alpha)](m/n)^alpha. Require:
- 1−2b>0 for the crude all-pairs L union bound;
- 3alpha/2>1 and a(1−alpha)>1 for strict S slack;
- hc>a, b−c>1/h for strict neighbourhood hierarchy and N tail.
Then a>3, h b> a+1>4, whereas b<1/2, forcing h>8. Our rational parameters satisfy all strict inequalities, so h=9 is optimal **among integer h in this specific template**, not among all possible approaches to the graph problem.

## Cubic rational solubility: what exactly must transfer
For integer homogeneous ternary cubics with coefficient max-norm≤H, a uniform primitive-recursive bound B(H) on the least primitive nonzero integer zero of each soluble cubic is equivalent to a primitive-recursive *witness-or-no-witness* algorithm. Forward: exhaustive bounded search of triples. Reverse: take the maximum output height over the finite coefficient cube, using bounded primitive recursion, discarding no-witness outputs. A yes/no decision procedure alone is not asserted equivalent at primitive-recursive complexity because extracting a witness by unbounded search can exceed that class. For smooth plane cubics, local points alone are insufficient: Poonen's [families of plane cubics violating the Hasse principle](https://www-math.mit.edu/~poonen/papers/cubics.pdf) show why. Conditional computability under finiteness of Sha is discussed in [Computing rational points on curves](https://math.berkeley.edu/~poonen/papers/millennial.pdf); it supplies no primitive-recursive height bound here. The graph proof gives the precise kind of numerical termination tariff that a cubic descent would need, but no transfer of the graph bound to arithmetic is claimed.

## Connections and remaining task
The earlier archive's marked weak reset charges and carry chambers suggest separating a literal finite witness from the cost of proving its existence. The 3+1 split resembles tetrahedral completion and the c4 frontier asks whether the independent upper tail can be absorbed into the three existing colours. This proof only prices the four-colour construction. The c4 case requires either a new high-chromatic construction with every anticomplete pair having a 3-colourable side or a positive theorem forcing two 4-chromatic sides. The original proof's eleven-block heuristic is not a theorem; neither is general cubic rational-solubility decidability here.
