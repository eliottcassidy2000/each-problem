# S98: projective-plane-sized Hamilton counts on four infinite doubling rays

AI-assisted transfer 1035. Actual [S98 receipts](https://github.com/eliottcassidy2000/math/commit/459402ec016781c0bac519837f96486a3b26df28), [full script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/cayley_dickson_extended.py), and the surviving [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cayley_dickson_extended.out) read. The output only retains parts 7–9. It identifies the plane sizes 7,21 as the known forbidden values and asserts the next size 73 is realizable, which does not prove every later size is realizable. Here is a genuine infinite extension.

Write S_k=|PG(2,2^k)|=2^(2k)+2^k+1 and Q_k=2^(2k)-2^k+1. Then S_(2k)=S_k Q_k. The ordinal join of tournaments multiplies their Hamilton-path counts, since every Hamilton path must traverse the first block then the second.

**One-apex exact identity.** For a transitive ordered core, let a binary word w record which core vertices are dominated by the apex (bit1). A directed odd cycle necessarily uses the apex. If it leaves to position i with w_i=1 and returns from j>i with w_j=0, the intermediate vertices form an increasing even subset of the j-i-1 positions. Thus the odd-cycle packing formula gives

    H(w)=1+sum_{zero positions j} (P_j + (P_j mod 2)),

where P_j is the integer represented by the binary prefix strictly before j (empty prefix 0). Indeed the contribution is 2 times the number of even intermediate subsets over all earlier ones, which gives binary positional weights and a double last bit. Two directed cycles cannot be disjoint because both contain the apex.

For integers a>=2, b>=1, take the symmetric three-one word
    w=1 0^(a-1) 1 0^b 1 0^(a-1).
Put t=2^a and B=2^b. A zero run of length r>=1 after odd prefix P contributes P(2^r-1)+1. The three runs have prefixes 1, t+1, 2B(t+1)+1, so direct addition simplifies to

    H(w)=1+(t^2-1) B.

In particular EVERY EVEN k>=4 has Q_k realized by a tournament of order 2k+2: set a=k/2, b=k. No numerical search is involved in this all-k subconstructor. Therefore whenever S_k is realizable for any even k>=4, so is S_(2^j k) for every j>=0, with an additional 2k(2^j-1)+2j vertices.

**Four unconditional rays.** The following exact small seeds suffice for k in {3,4,5,7} times every power of 2, with total order O(k).
- H73 at order7, mask305; H91 at order7, mask304. Mask uses lexicographic unordered pairs starting bit0; 1 reverses the smaller-to-larger arc.
- S_4=273=3*91, using a C3 plus the seven-vertex mask304; S_3=73 from mask305.
- S_6=S_3 Q_3=73*3*19; 19 is the one-apex word 10100. Thus k=3 and its doubling ray are closed.
- S_5=1057 is order9 mask8520066490. Q_5=993=3*331, where 331 is word101101000. Thus S_10 and all its doublings are realized.
- S_7=16513 is word101010010111100. Q_7=16257=3*5419, where 5419 is order10 mask15870466978640. Thus S_14 and all its doublings are realized.
All masks were verified by a fresh independent exact subset-DP, and word counts by integer prefix recurrence. The two larger masks were found by a deterministic seeded random search; their validity does not depend on that search or a probability claim. At even k=4..50 the general word identity was also replayed with exact integers (24 checks). A scan of 10,000 order12 boards did not yield S_9=262657, which is not evidence of nonrealizability. The full claim for all k>=3 (let alone Chan-Pak for all odd values except 7,21) remains open.

**Exact triangular staircase coincidence.** The equality binom(n,2)=2^(2k)+2^k+1 for k>=1 has exactly (n,k)=(7,2). Let q=2^k and x=2n-1. Then x^2=8q^2+8q+9, hence (x-3)(x+3)=8q(q+1). The two even factors differ by 6, so exactly one has 2-adic valuation1, and the other has valuation k+2. Thus x+3>=4q. But for q>4, (4q-3)^2-(8q^2+8q+9)=8q(q-4)>0, implying x+3<4q, contradiction. Check q=2 and4 directly. This proves the unique literal arc-count match, not the speculative algebraic explanation of Hamilton gaps. The separate archive's claim XOR group algebra has no zero divisors is false over R already for an involution g: (1+g)(1-g)=0; the group operation alone is not a ring multiplication on its whole group algebra.

This is an infinite constructive slice of the projective-size problem with explicit certificates; it does not resolve the remaining rays or assert any new prime occurrence.
