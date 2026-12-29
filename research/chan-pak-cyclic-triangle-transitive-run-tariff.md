# Repeated triangle runs constrain growing transitive blocks

For a tournament quotient Q, replace site v with any nonempty transitive block of size m_v. Any Hamilton path of the quotient blow-up restricted to a nonempty set of block labels extends injectively to the full blow-up: insert one new block at a time. For a new label t, the sequence of old vertices is a binary word recording whether each points to t. Insert the whole sorted block first if the first bit is 0, last if the last bit is 1, or at the first 1-to-0 transition otherwise. Edges at the insertion are valid; deleting the inserted labels recovers the original path. This works even if the old word visits the same label repeatedly.

In particular, a cyclic quotient triangle of block sizes a,b,c has an exact local path count. For each of the three starting colors and each length of the run word, write the unique initial segment of the cyclic word ABCABC... with that start and length. If it has h_A,h_B,h_C runs of each color (discard words omitting a color), its contribution is

    h_A! S(a,h_A) * h_B! S(b,h_B) * h_C! S(c,h_C),

where S denotes a Stirling number of the second kind. The sum is finite; use only run counts within the block sizes. This follows by assigning labeled vertices surjectively to their runs; each run itself is sorted. Distinct run words or assignments give distinct paths.

Let r=min(a,b,c). Just the three run words with r full rounds give

    H(full blow-up) >= 3 (r!)^3 r^(a+b+c-3r)
                    >= 3 exp(-3r) r^(a+b+c).

Choose a fixed set of r vertices of each color, permute these anchors over the r runs, then assign the other vertices freely. In particular for r>=3 a necessary condition for H<=X is
    a+b+c <= (log X-log 3)/(log r-1).
Thus any quotient triangle on which all three transitive sizes tend to infinity has total size o(log X), a stricter constraint than separate logarithmic caps. For equal sizes m the local sharper lower bound is 3(m!)^3 and local upper bound is sum over at most 9m run words of m^(3m), giving log H(local)=3m log m+O(m).

For r=1, one unconstrained color has the basic two-run witness by rotating ABC A; if two colors have size at least two, rotate ABC AB to put both in two runs, yielding the product of their two-run contributions, independent of the other quotient sizes. These are constraints on size vectors, not a Chan–Pak surjectivity or nonsurjectivity theorem.

This extends the [fixed quotient sparsity argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798579713665959) from one split block to a literal repeated triangle run. The formulas are local lower bounds for the full target, not multiplicative assertions across different quotient triangles.