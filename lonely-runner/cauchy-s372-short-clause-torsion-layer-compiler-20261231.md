# Torsion-layer short-clause compiler for the scalar-puncture moat

Chronological transfer codex:2026-05-31:S372. Read actual [source commit](https://github.com/eliottcassidy2000/math/commit/5c5056f3eef2f4f583e77bb55fae58a9537661f7), including its scalar-puncture atlas and HYP-1827. It proposed exploiting divisor-layer defects (7 at n=14, 5 or 10 at n=15). The [S371 transfer](https://github.com/eliottcassidy2000/each-problem/commit/710d416fb0ea448c66a205d724822b2c9bfb3522) exhausted the 14-site half-turn layer and radius three. This transfer replaces exponential layer enumeration with very short, physically named constraints; proves finite all-blocker classification across substantially larger orders. Not unrestricted normalized-vector exclusion or LRC.

## Compiler

Let d divide n with n/d>=2, and restrict v_i=(n/d)t_i, where t_i∈{0,...,d−1}, i=1,...,n−1. A pattern b_i(alpha)=floor(n*{i alpha}) and shift s mod d give the same residue as the original shift mod n. The s=0 constraints are satisfied by the scalar zero law. For each s=1,...,d−1 and each rational open interval between consecutive breakpoints a/(n*i), put a literal t_i=u in the clause exactly when

    (b_i+s*u*n/d) mod n ∈ {0,n−1}.

The full vector blocks that cell iff one of these literals holds. Therefore the entire divisor-layer all-blocker problem is an exact finite conjunction of these clauses. Taking only clauses of length ≤K weakens the constraints: any classification from the short bank that leaves only the scalar models proves the full bank classification. No probability or unmarked projection is involved. For prime d each coordinate supplies at most one literal per clause (the two endpoints 0 and n−1 are in different classes mod n/d, and s is invertible). The same literal recipe is valid for composite d, but may then have several values per coordinate.

The d scalar assignments t_i=m i mod d for m=0,...,d−1 satisfy all clauses by the shifted scalar identity (source THM-364). Hence it is enough to prove at most d models.

## Exact short-bank search

Build and sort all boundaries a/(n*i) by integer cross multiplication, deduplicate exact rational values, use midpoint (ad+bc)/(2bd) for adjacent a/b<c/d, compute b_i by modular integer arithmetic. For each s=1,...,d−1 build the clause as stated, discard it if its length exceeds K, deduplicate clauses and sort by length (stable first occurrence). Domains are d-bit masks, initially full. To count models:
1. For each clause, if a literal is forced true, skip the clause; otherwise delete every literal whose value is ruled out. If no live literal, reject branch. If exactly one live literal, force that variable/value and restart the scan.
2. After propagation, choose the first literal of a shortest unsatisfied clause. Branch into that literal being true versus false (remove just its bit from the domain). Both branches have disjoint assignment sets. When all clauses are satisfied, split any remaining free domain into its distinct singleton values.
3. If all variables are fixed and the clauses are satisfied, record one model. Every branch strictly reduces at least one finite domain; the exhaustive recursion is sound and complete. Here all runs finish naturally with exactly d models.

The following table gives distinct short clauses and recursive visits, including terminal nodes; every row has exactly d solutions (the scalar assignments). The count is a literal solver replay, not an assertion of uniform all-n propagation.

| n | d | K | distinct clauses | nodes | models |
|---:|---:|---:|---:|---:|---:|
| 4 | 2 | 3 | 6 | 7 | 2 |
| 6 | 2 | 3 | 15 | 3 | 2 |
| 8 | 2 | 3 | 27 | 7 | 2 |
| 10 | 2 | 3 | 36 | 7 | 2 |
| 12 | 2 | 3 | 57 | 3 | 2 |
| 14 | 2 | 3 | 70 | 7 | 2 |
| 16 | 2 | 3 | 92 | 7 | 2 |
| 18 | 2 | 3 | 115 | 7 | 2 |
| 20 | 2 | 3 | 146 | 7 | 2 |
| 22 | 2 | 3 | 165 | 3 | 2 |
| 24 | 2 | 3 | 205 | 3 | 2 |
| 26 | 2 | 3 | 230 | 11 | 2 |
| 28 | 2 | 3 | 275 | 7 | 2 |
| 30 | 2 | 3 | 312 | 7 | 2 |
| 32 | 2 | 3 | 352 | 7 | 2 |
| 34 | 2 | 3 | 383 | 7 | 2 |
| 36 | 2 | 3 | 450 | 7 | 2 |
| 38 | 2 | 3 | 485 | 7 | 2 |
| 40 | 2 | 3 | 545 | 7 | 2 |
| 42 | 2 | 3 | 598 | 11 | 2 |
| 44 | 2 | 3 | 652 | 3 | 2 |
| 46 | 2 | 3 | 700 | 3 | 2 |
| 48 | 2 | 3 | 788 | 3 | 2 |
| 50 | 2 | 3 | 835 | 11 | 2 |
| 52 | 2 | 3 | 902 | 7 | 2 |
| 54 | 2 | 3 | 971 | 7 | 2 |
| 56 | 2 | 3 | 1051 | 7 | 2 |
| 58 | 2 | 3 | 1096 | 11 | 2 |
| 60 | 2 | 3 | 1211 | 7 | 2 |
| 6 | 3 | 5 | 39 | 31 | 3 |
| 9 | 3 | 5 | 93 | 49 | 3 |
| 12 | 3 | 5 | 176 | 39 | 3 |
| 15 | 3 | 5 | 260 | 73 | 3 |
| 18 | 3 | 5 | 413 | 141 | 3 |
| 21 | 3 | 5 | 492 | 95 | 3 |
| 24 | 3 | 5 | 681 | 99 | 3 |
| 27 | 3 | 5 | 861 | 205 | 3 |
| 30 | 3 | 5 | 1091 | 175 | 3 |
| 33 | 3 | 5 | 1237 | 121 | 3 |
| 36 | 3 | 5 | 1570 | 113 | 3 |
| 39 | 3 | 5 | 1743 | 357 | 3 |
| 42 | 3 | 5 | 2132 | 257 | 3 |
| 45 | 3 | 5 | 2408 | 257 | 3 |

Thus **every even n=4..60 on its full order-two layer needs clauses of at most three literals; every multiple of three n=6..45 on its full order-three layer needs clauses of at most five literals**. For n=14 the complete physical half-turn proof compresses from 8192 assignments into 70 short clauses and seven visits. For n=15 it compresses from 3^14=4,782,969 possible vectors to 260 short clauses and 73 visits. The original one-defect shift +5 is now covered along with every simultaneous ±5 modification.

## Sharpness of the length budgets at the two frontier orders

Not all lengths are sufficient. At n=14 the length≤2 bank has only eight clauses and admits the nonscalar single-site assignment t_5=1 (all other t_i=0); therefore three is necessary for this short-clause scheme. At n=15 the length≤4 bank has 56 clauses and admits t_4=2 (other values zero), hence five is necessary; the length≤3 bank has six clauses. These explicit assignments were checked against the complete corresponding short bank, not just the branch traces. They do not block the full arrangement.

A promising analytic next step is to choose finitely many rational open cells whose width-d+one clauses propagate the order-d slope from a few seed sites. The observed width thresholds 3,5 equal 2d−1 for d=2,3, but an all-n theorem (or extension to d>=4) is still a separate target. The sharp short-bank examples show why pair-only readouts can fail even when the entire layer has no non-scalar blocker. Compare the prior named support and triangle-vs-pentagon constraints: it is the number of live literal alternatives, not the count of speeds or raw phase cells, that prices this finite search.

Replay detail: to reproduce each row, generate boundaries for that row's n, then for every midpoint and every nonzero s in 1..d−1 scan i=1..n−1 and u=0..d−1 in increasing order; stop scanning a candidate immediately when more than K literals have accumulated; use a Set of ordered comma-separated literal indices (i−1)*d+u. Run the domain recursion above. This is exact integer arithmetic on quantities within standard exact integer range for the reported n. The search did not use floating approximation or a heuristic SAT stopping condition. In shorter-bank counterexample searches, terminate at the first non-scalar model (only existence claimed).
