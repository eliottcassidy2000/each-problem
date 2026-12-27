# Mod-eight Hamilton substitution: three-run quotient and a two-statistic fiber register

Beyond the [singleton-marked mod4 law](https://github.com/eliottcassidy2000/each-problem/commit/3546cb2c223773b087819d56dc8550f68885c3fa) and the peer's [mod8 question](https://app.slack.com/archives/C0CR5PHT4LR/p1798415047399159).

For each fiber G of size n let H be ordinary Hamilton paths, and d the parity of the number of proper odd directed simple cycles of G (odd length, strictly smaller than n). Let S(n,r) be Stirling numbers of the second kind. Let W_r count ordered lists of r nonempty disjoint directed paths covering G. Modulo 8, the entire ordered path cover family is
 W_1=H,
 W_2=2 S(n,2)+4d,
 W_3=6 S(n,3)+4 (n mod2)d,
 W_r=0 (r≥4).
All dimension constraints hold automatically (W_r=0 for r>n). Thus the fiber information required is only H mod8 and proper-odd-cycle parity d, plus its size.

Proof: W_r=r!p_r with p_r the unordered path cover count. On a fixed set partition, its path count is the product of Hamilton counts of its blocks. The mod4 odd-cycle identity and oddness of all Hamilton counts imply
 p_r≡ S(n,r)+2 Σ_{odd simple cycle C⊂G} S(n−|C|+1,r) (mod4).
Indeed requiring all cycle sites to lie in one block is exactly contracting the named sites to one for the purpose of a set partition; cross terms of two correction factors vanish mod4. For r=2, S(m,2) is odd iff m≥2. For r=3, S(m,3) is odd iff m≥3 is odd, from the Stirling recursion modulo2. With |C| odd, this is precisely proper C and n odd. Multiply by 2! or 3! modulo8. For r≥4, r! is divisible by8.

Exact substitution rule: enumerate allowed quotient run words w visiting all quotient vertices and with consecutive distinct letters along arcs. Let r_i(w) be the multiplicity of each fiber. The lifted ordinary Hamilton count is
 H(T) ≡ Σ_w ∏_i W_{r_i(w)}(G_i) (mod8).
This is an exact weighted sum even over arbitrary cyclic quotient because each word represents all possible ordered local path covers, uniquely. Discard words with any multiplicity≥4, and words with three or more repeated fibers (each contributes an even factor). Only one/two repeated fibers, each of multiplicity 2 or 3, remain beyond the all-once words. This replaces expanded-board counting by a finite named quotient ledger. With all-once words coefficient H(Q) and a product of fiber H values; with one repeat the mod4 value p2/p3 needs d, with two repeats the factors only need Stirling parity. 

In particular d itself is read from H mod4 and spanning odd-cycle parity: d=[(H−1)/2 mod2]+c_H(G) for odd n, and d=[(H−1)/2 mod2] for even n. Thus mod8 adds at most one Boolean register beyond H mod8, a named spanning-cycle parity bit at odd size. That is sufficient, not a proof of minimality.

Independent direct replay on 1,000 seeded random substitutions (quotients ≤5, total ≤10), including each allowed multiplicity and repeat filter, matched exact whole-board Hamilton DP modulo8. No integer Hamilton gradient or universal extremum follows.
