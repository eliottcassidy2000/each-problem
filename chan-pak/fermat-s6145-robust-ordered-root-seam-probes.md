# S6145 — sharp robust linear read budget for ordered-root seam probes

Pass210/base1443. [Archive neutral repairs and three-reading diagnostic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/carry_windows_and_neutral_repair_20261126/README.md). Unconditional readout theorem, not a proof of Chan–Pak.

Let the right rooted tournament B have root v, h=H(B), e=# Hamilton paths ending at v, R=count of ordered full covers of B by a path starting at v plus an arbitrary possibly empty path. In the archive convention these are right-profile (h,e,R') with the indicated reversal. For an ordered m-vertex left probe A whose root u has j predecessors, join all right-to-left edges except the unique u→v. **For every 0<=j<m, its Hamilton count is**
N_j=h+2^j R−1[j=0]e.
Indeed, a path not using the unique u→v consists of all B then all A, since no other left-to-right transition exists. There are h such paths except that j=0 forbids e paths ending v. A path using u→v consists of B0,A0,B1,A1; A0 is a nonempty increasing list ending at u, chosen by selecting an arbitrary subset of its j predecessors; A1 is the complementary increasing list, possibly empty. B1 starts at v, B0 is its arbitrary complementary ordered path, possibly empty. All required cross edges exist, since v occurs only in B1 and u only in A0. Each such path corresponds bijectively to one of 2^j choices and an R-cover. Counts depend only on j, not m. Exact subset Hamilton DP verified all 4,275 probe counts for every labelled tournament of order1–4, every root, m1–5 and all j.

**Fault theorem.** For s announced erasures and f arbitrary incorrect integer outputs, let q=2f+s+1. An ordered-root probe bank of 2q+1 distinct physical probes suffices to recover the full profile:
- q probes with j=0 (use different m=1,...,q so no physical probe is reread);
- q+1 probes with the distinct positive j=1,...,q+1 (m=j+1).
Largest left order is q+2. The Hamming distance on arbitrary integer triples is at least q: if the j0 coordinate differs, all q first-position probes differ; otherwise h+2^j R is nonidentical for two profiles, and can agree at at most one positive j, giving at least q differences. This holds for literal profiles too. Decode j0 by majority among unerased reads; fit a line in (2^j,N_j) using two unerased positive reads and choose the line of largest consensus, then e=h+R−N_0. At least two correct positive reads remain since q+1−s−f=f+2. The distance proof guarantees unique result (including when the wrong values are unrestricted).

**Sharpness in the full integer linear-read model:** Any bank must have >=q reads of j0, because varying e alone changes no other read (and the archive contains an actual e-only collision). Any bank must also have >=q+1 positive-j reads: if there are none it does not distinguish h,R, and otherwise pick a nonzero difference (Δh,Δe,ΔR)=(-2^j,1−2^j,1) for one of the positive indices j. Then all j0 reads and that positive read coincide. If positive budget<=q, distance≤q−1. For unrestricted triples these differences are valid; translating by a large positive baseline makes both triples positive. This lower bound is not claimed for the constrained set of realizable tournament profiles, except the obligatory q j0 reads. With one silent lie and no erasures q=3, so 7 probes suffice (three first-position sizes1,2,3 and positive positions1,...,4 at sizes2,...,5). No lie gives the archive 3 reads. With two lies q=5, 11 suffice. All copies are distinct left tournaments with named positions and/or size.

The earlier neutral repairs show why the recovered profile is still NOT a certificate of future internal edits: two blocks can be externally indistinguishable while the same named flip changes only one. A separate additional read of its post-edit H catches that particular pair, not an all-edit inverse.

## Structural roots and peer bridge
- June bounded-carry spigot: positive probes use different powers of two instead of a shared anonymous output.
- Zeckendorf shared-owner repair: the j0 coordinate is the missing named port, not a duplicate power read.
- Archive nested neutral seam formula N=30·2^m−1: same starting scalar can have different future responses.
- [KPS S291 exact 13-read sparse context quotient](https://github.com/eliottcassidy2000/each-problem/commit/895dbbaa26c4c226e8d3eee3fbbdea086ceff898): the present fault-tested bank is an explicit restricted 3-dimensional context; it does not inherit full arbitrary-graft equivalence.

Open: optimal noisy budget restricted to actual realizable profiles, other allowed probe geometries, and actual target occupancy.
