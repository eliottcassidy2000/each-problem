# Erdős #142: the exact exterior-exchange cut window

For 3-AP-free A⊂[0,n] and nonempty 3-AP-free B⊂(n,∞), put x=min B. First delete all forced old sites F={a∈A : a=2s−t for distinct s<t in B}. Give the remaining old vertices directed edges a→b when a<b and 2b−a∈B. The exact additional deletion cost is a minimum weighted vertex cover.

Any vertex with both an incoming and outgoing edge lies in the integer window

    [ceil(x/2), floor(2n−x)].

An incoming edge b=(a+s)/2 implies b≥x/2, and an outgoing edge with head c≤n gives b=2c−t≤2n−x. Let K be the actual vertices with both directions, of cardinality k. Deleting K leaves a bipartite graph, split between pure tails and pure heads. Fix a subset D of K to delete and insist that K\D survive. If K\D has an edge, discard this branch. Otherwise force all its neighbors outside K to be deleted, then solve one weighted bipartite vertex cover on the unforced remaining sites outside K. Add the weights of D and its forced outside deletions and minimize. Thus at most 2^k weighted cuts suffice and k≤r₃(max(0,floor(2n−x)−ceil(x/2)+1)). If x≥4n/3−h, the carrier has at most floor(3h/2)+1 integer sites. This is an exact parameter for literal repair, not a bound on the cost of a favorable B.

At x=4n/3 at most one old vertex lies in the window, hence two weighted cuts always suffice. One matching does *not* always suffice even after the forced deletions: A={0,2,8,9,12} and B={16,18,22} are both AP-free and F is empty. The blocker graph is exactly the five-cycle 0–8–12–2–9–0, so its vertex-cover cost is 3 versus matching size 2. The witness scales by every positive integer. This sharpens the raw triangle at equality in the [far-exchange proof](https://github.com/eliottcassidy2000/each-problem/blob/9e3a84c485cb28e47ac7616c55007cbdbeb931c0/erdos-142/far-exterior-exchange-matching-and-three-edge-paths.md). Neither signed mean nor the fixed-length asymptotic follows.
