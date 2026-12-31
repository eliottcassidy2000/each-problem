# S106d transfer 573 — Prime-exponent chamber law for small strong components
Source: [S106d](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0), which frames numbers by prime-exponent coordinates. We replace the prime labels' informal meanings by a concrete exact realization cost. This is a restricted SCC grammar, not the unrestricted tournament Hamilton-path spectrum.

In the grammar each strongly connected component has at most five vertices. By exhaustive enumeration the nontrivial strong components have pairs (order,H)=(3,3),(4,5),(5,9),(5,11),(5,13),(5,15) with respectively 1,1,2,1,1,2 unlabeled types. A singleton has (1,1). For reproducibility, using bit e for arc i->j at lex ordered i<j, the minimal masks under all relabelings are at order 3: 2; 4:4; 5:8,10 (H=9), 12 (11),41 (13),40,76 (15). Exact labeled counts respectively 2,24,240,120,120,64, which sum to 544 strong labeled boards of order five. The enumeration tests strong reachability from every vertex and counts all directed Hamilton permutations; pseudocode below.

Every tournament has a unique ordered SCC decomposition with all cross arcs forward. A Hamilton path must pass through all components in that order, so the count multiplies. Consequently heights in this grammar are exactly h=3^a 5^b 11^c 13^d for nonnegative a,b,c,d. Let x=#H15 components, y=#H9 components. Necessarily 0<=x<=min(a,b), 0<=2y<=a-x. All other nontrivial components are determined. The unpadded order is
3a+4b+5c+5d-2x-y.
For fixed x optimize y=floor((a-x)/2). Increasing x by one improves the savings by 1 or 2, so the unique minimizing multiplicity vector has x=min(a,b), y=floor((a-x)/2). In particular
cost(h)=3a+4b+5c+5d-2 min(a,b)-floor((a-min(a,b))/2).
The same formula is the exact minimal order for h>1, with cost(1)=0 as empty word, or 1 for a nonempty tournament. At every n>=cost(h), singleton padding realizes h. For minimal positive order, the *number* of unlabeled minimizers is
2^(x+y) r! / [(a-x-2y)!(b-x)!c!d!x!y!],
r=a+b+c+d-x-y, the sum of the six multiplicities. Distinct ordered SCC words cannot be isomorphic. The two types for each H9 and H15 are counted independently.

The height count generating function by minimum cost is exact:
G(z)=1/(1-z^5)^3 [1/(1-z^4)+(z^3+z^5)/(1-z^5)].
Indeed if a<=b put b=a+u, cost=5a+4u+5c+5d. If a>b put a=b+v, v>=1, cost=5b+ceil(5v/2)+5c+5d; the v series is (z^3+z^5)/(1-z^5). Therefore the number of distinct heights attainable at order n in this grammar is [z^n]G(z)/(1-z), and equals (13/60000)n^4+O(n^3). The pole at 1 has order five and leading coefficient (1/125)(1/4+2/5)=13/2500; all other poles have order at most four. The height 1 is counted once for n>=1. This is a genuine polynomial-growth theorem for the restricted exponent lattice, rather than a claim of distribution of all H.

The full exact generating function of unlabeled boards by prime exponent and vertex order is
1/[1-z-z^3 A-z^4 B-z^5(2A^2+C+D+2AB)],
where A,B,C,D mark powers of 3,5,11,13. It also counts nonminimum orders and distinguishes the number of minimal witnesses from the count of distinct heights.

Replay enumeration:
for n=3,4,5, for mask=0,...,2^(n(n-1)/2)-1:
 build arcs; require reach(v)=all for each v; enumerate every permutation;
 H=count permutations whose successive arcs point forward;
 canonical=min adjacency-mask under those permutations; insert canonical into set indexed (n,H).
For H witnesses above 1 use only those component types, no empirical extrapolation.

Related archived ideas: [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [leading terms vs local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4), [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4). The exact chamber split explains why merely attaching a linear prime cost loses the mixed H15 saving. Adding larger strong types may destroy this cost formula; no assertion about unrestricted minimum order or forbidden H.
