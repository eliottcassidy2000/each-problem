# Exact all-order cycle-rich minimum

Source [Opus S41](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928), which asked for an all-order minimum beyond the n8=25 census. A tournament is cycle-rich here if every vertex belongs to a directed triangle, equivalently every strong component has at least three vertices (a vertex in a nontrivial strong component belongs to a triangle: otherwise its in/out shores are ordered and it cannot be in any directed cycle).

**Theorem.** For N cycle-rich vertices the sharp minimum, for N>=3, is:
N=3j: 3^j;
N=3j+1: 5*3^(j-1) (j>=1);
N=5: 9;
N=3j+2>=8: 25*3^(j-2).

Proof: SCC condensation is a transitive tower, so H multiplies over SCCs. The [Busch strong minimum](https://github.com/eliottcassidy2000/each-problem/commit/27f931aa13120894c9d0f965349a9963334ab67d), from Arthur Busch, EJC 13 (2006), N3, is f(3)=3,f(4)=5,f(5)=9,f(s+3)=5f(s) for s>=3. For a minimizing partition of N, replace any block s>=6 by 3 and s-3, strictly decreasing its factor by 3/5. Thus use 3,4,5 only. Replacing 3+5 by 4+4 lowers 27 to25; replacing 4+5 by 3+3+3 lowers45 to27; replacing 5+5 by 3+3+4 lowers81 to45. So 5 is absent except N=5. Replacing three 4-blocks by four 3-blocks lowers125 to81, leaving at most two 4-blocks. The residue modulo3 uniquely gives the listed partition. Ordinal sums of strong minimizers attain every formula. Strict replacements also characterize all minimizing SCC size partitions.

The minimum sequence N=3..12 is 3,5,9,9,15,25,27,45,75,81. It is nondecreasing. In particular n>=9 has minimum at least27 (not just25), while the unrestricted cycle-rich n9 minimum is27, not the 45 restricted to triangle matching <=2. Padding by singleton SCCs leaves the active-vertex count and H unchanged; the bound depends on that count, not whole order. This is a precise SCC optimization using a prior published theorem, not a new Hamilton extremal theorem for strong tournaments.