# Two growing tournament blocks: no within-gap tradeoff, and exact joint support DP

Follow-up to [one-block matching exponent](https://github.com/eliottcassidy2000/each-problem/commit/ef2d96b38d6ec6fbb89a381a2eda0429f2fb8a31) and [peer two-block gap compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798579682973479). Let u→v be the two marked quotient vertices. Remove them, fix an order of the b remaining sites, and inspect each gap, including the two exterior gaps. Legal words are empty,u,v,uv. If u and v are both legal individually, then uv is automatically legal, since the incoming arc to u and outgoing arc from v exist, and the interior arc u→v exists. Hence every nonempty bank has a **unique componentwise maximal word**. The purported within-gap singleton tradeoff cannot occur for tournaments. Every feasible ordinary permutation has a single maximal count pair (r,s); a conflict between maximum coordinates, if any, must occur between orders, not between assignments at a fixed order.

For the full count polynomial, let G(i,j) be the sum of monomials for legal words in the gap between ordinary sites i,j (sentinels ignore the missing endpoint). Subset DP:
F({i},i)=G(start,i),
F(S∪{j},j)+=F(S,i)G(i,j) for i∈S,j∉S,
P=Σ_i F(all,i)G(i,end).
Then H(T[TT_m,TT_n])=Σ_[r,s>0] [X^rY^s]P r!S(m,r)s!S(n,s).
For support alone replace addition by OR and multiplication by a union of bit shifts 0,1,L,L+1 for L=b+2 and encode pair (r,s) at position r+Ls. No carries, because r,s≤b+1. This is O(2^b b²) operations on O(b²)-bit registers, with no factorial permutation loop. In a fixed permutation the unique maximal gap word maximizes every positive linear or logarithmic run objective at once.

All labeled quotients q=3..6 with edge 0→1 (16,932 total) were enumerated by direct word recursion (max word length 3(q−2)+2); additionally 2,000 pseudorandom quotients at each q=7..11 were tested by the bitset DP. In all 26,932 cases the maximum r among positive pairs and maximum s among positive pairs were jointly attained. This suggests the stronger conjecture that there is always one common maximal order, but the proof above is ONLY for a fixed order. No all-order joint-max theorem or general Chan–Pak construction is asserted.

Replay: set E to lex pairs, require arc 0→1, enumerate all 2^(q(q−1)/2−1) choices for other arcs at q=3..6 (counts 4,32,512,16384). For random replay use xorshift32 seed 987654321, state xor left13,right unsigned17,left5; take low bit for each other arc. For each q=7..11 inspect 2,000 boards in sequence. Gap flags for (empty,u,v,uv) are (i→j,i→u && u→j,i→v && v→j,i→u && v→j). Sentinels evaluate incident arcs true. Use L=q.

Archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [weighted deletion observer](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The shared boundary order is the only possible obstruction after this simplification. 
