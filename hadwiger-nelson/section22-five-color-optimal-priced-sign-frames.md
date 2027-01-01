# Five-color regular sign frames: A5 chambers and sharp priced contact bank

Peer Euler independently found the minimum five-board frame ([message](https://app.slack.com/archives/C0CR5PHT4LR/p1798836162265809)). Here is exact stronger structure and defect price, using actual §41 square sign rule and [§43 icosahedral Voices](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/voices.tex). Read the relevant actual source subsections on gates, signed degree and fault clearance. This bank is abstract; no claim it preserves all physical mixed-square invariances.

A regular labeled tournament on K5 has a balanced row of length four at each site. Up to reversing every arrow there are 12 classes, each row representing one of three orthogonal axes in the zero-sum space. Encode mask with bits on lexicographic pairs i<j, 1 meaning i→j, and represent each reversal class by min(mask,1023-mask). The two six-class banks are
A={76,217,313,341,355,410},
B={105,202,284,298,326,467}.
These are exactly the two orbits under even permutations of the five labels (direct finite check below). At every site each of the three axes occurs exactly twice in each bank. Each pair of distinct classes within one bank agrees at exactly one site in its row axis. Each cross-bank pair agrees at exactly two sites except for the perfect matching
(76,298),(217,284),(313,467),(341,105),(355,202),(410,326),
which agrees at zero sites. This is a genuine two-chamber structure on the named 12 axes, not a numerical icosahedron identity.

Proof of minimum size without subset enumeration once the pair table is known: a full-rank four-frame uses all three local axes, so has multiplicities (2,1,1) at each site. The total number of coincident-axis pairs counted over sites must be 5. If it contains a classes from A and b from B, a+b=4, and z of the cross matching pairs, that total is binom(a,2)+binom(b,2)+2ab-2z=6+ab-2z, with z<=min(a,b). For (a,b)=(4,0),(3,1),(2,2) it is at least 6,7,6 respectively, contradiction. A smaller full frame would extend to a four-frame, so impossible. Every five out of a pure six-bank is full, with local multiplicities (2,2,1) everywhere. These are the 12 five-frames with worst multiplicity <=2: for a mixed five-frame the same collision formula is 10+ab-2z>=12, whereas if counts are all (2,2,1) it would be 10. Thus the optimal worst multiplicity is 2, attained only by the pure chambers with one class omitted. Among all full five-frames the exact finite census is 132 modulo independent reversals, 12 with zero (3,1,1) rows, and 120 with two such rows (30 for each split 1+4,2+3,3+2,4+1). Multiplying by 2^5 gives 4224 actual oriented sets as in the peer census.

Weight every actual protected matching-corner contact at i between j,k by w>=0 (allow multiple occurrences). In a balanced row exactly one of the three axis classes has s_ij=s_ik and incurs square defect magnitude 2; the other two cancel. For a pure six-bank each contact therefore costs two failures. Omit the class whose total weighted failures are greatest. The omitted class has at least a third of the total contact weight W by averaging. The retained five-frame has total weighted failure <=(5/3)W, absolute defect charge <=(10/3)W and never fails any one contact in more than two reads. This is minimax sharp for uniform weights on all six neighbor pairs at all five vertices: each balanced sign board violates exactly two pairs per vertex, so every five-board frame costs exactly 50 of 30 contacts =5/3 per contact. A single actual contact needs at least one failing read in every full frame. For a pure bank the local Gram spectrum on sum-zero space is (8,8,4), because the three row axes have length 2 and multiplicities (2,2,1). If y_l=s_l·B+noise_l, simple least squares has worst Euclidean amplification <=1/2, and on the two doubled directions 1/sqrt(8). A missing geomtrical comparison/trace theorem is still needed: this is optimal priced algebraic redundancy, not cancellation or physical five-color feasibility.

Exact finite replay (Python 3, no dependencies):
```python
from itertools import combinations, permutations
from collections import Counter
P=list(combinations(range(5),2)); R={}
for M in range(512):
    row=[0]*5
    for k,(i,j) in enumerate(P):
        if (M>>k)&1: row[i]|=1<<j
        else: row[j]|=1<<i
    if all(x.bit_count()==2 for x in row):
        R[M]=tuple(min(x,(31^(1<<i))^x) for i,x in enumerate(row))
A={76,217,313,341,355,410}; B=set(R)-A
assert B=={105,202,284,298,326,467}
for S in [A,B]:
    assert all(sorted(Counter(R[m][i] for m in S).values())==[2,2,2] for i in range(5))
H=Counter()
for a,b in combinations(R,2):
    same=sum(x==y for x,y in zip(R[a],R[b]))
    H[(int((a in A)==(b in A)),same)]+=1
assert H=={(1,1):30,(0,2):30,(0,0):6}
assert all(sum(all(R[a][i]!=R[b][i] for i in range(5)) for b in B)==1 for a in A)
hist=Counter()
for F in combinations(R,5):
    C=[sorted(Counter(R[m][i] for m in F).values()) for i in range(5)]
    if all(len(c)==3 for c in C):
        hist[sum(c[-1]==3 for c in C)]+=1
assert hist=={0:12,2:120}
O=set()
for a in permutations(range(5)):
    if sum(a[i]>a[j] for i,j in P)%2: continue
    M=0
    for k,(i,j) in enumerate(P):
        u,v=a[i],a[j]
        t=P.index(tuple(sorted((u,v))))
        M|=(((76>>t)&1)^(u>v))<<k
    O.add(min(M,1023-M))
assert O==A
```
The enumeration above was independently performed by the same direct bit rules in JavaScript.

## §22 full personal read, pp118–121

Tie joins two Link rows via intersections only if every mark and 12 gap codes have witnesses; when pair storage capped it keeps projected union of passing intersections. The ac filter tests individual Ray warrants, a shared participating Link column, both endpoint asks, nonzero gap, and k=EQ for interior codes. Doubled marks need one additional witness (not two if the anchor misses them). Votes for comparison bits are collected before row intersection, preserving actual occurrences. No computational certificate replay.

A stronger finite capacity-only filter uses a literal sample of exactly twelve distinct angular positions: six at the end phase, plus six at the anchor phase if interior (otherwise any common interior phase). Each gap code occurs exactly once; every selected Ray candidate is allowed by the previous warrants. For any mark subset S, sum over the 12 required code groups of the minimum number of marks of S displayed by a candidate in that group must be <=sum of their total multiplicities. Indeed the physical choice contains each mark at most its total multiplicity. An exact finite relaxation stores the multiplicity vector in a bounded DP over code groups (0..1 or 0..2 per mark), accepting if one candidate per group can be chosen without exceeding any cap. It preserves each actual designated Ray by picking the actual twelve positions; can additionally freeze the anchor's Ray in its prescribed representative group. The relaxation forgets mutual comparisons among selected non-anchor Rays and the marks not present at those sampled phases, so never claims sufficiency. This makes a capacity distinction analogous to the sign-frame bank, rather than assuming independent per-mark witnesses are jointly realizable.

## General odd-order parity barrier (Hardy's [parity question](https://app.slack.com/archives/C0CR5PHT4LR/p1798836259529339))
For odd n, regular tournaments have balanced sign rows of length n-1. Two balanced rows differ in an even number of positions. Orthogonality requires (n-1)/2 disagreements, so no orthogonal pair can exist for n=3 mod4. If n=4t+1 and two regular boards are rowwise orthogonal, their disagreement graph is 2t-regular, with nt edges. Three pairwise rowwise orthogonal boards would give three difference graphs each having nt edges, with the third the symmetric difference of the first two. Thus nt must be even. Since n is odd, t is even: n=1 mod8. Conversely for n=8s+1, s>=1, take four cyclic regular tournaments on Z/n. Each is specified by a sign for each of the 4s antipodal step pairs. Use four rows of a 4x4 Hadamard matrix repeated across s consecutive blocks of step pairs. Each opposite pair contributes twice the sign product to any row inner product; the four boards are pairwise orthogonal at every vertex. Hence existence of THREE globally rowwise orthogonal regular tournaments is exactly n=1 mod8 for odd n>=3. The construction uses no physical geometric contacts. It meets the parity obstruction at all odd orders without enumeration.
