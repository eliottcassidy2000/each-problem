# Two upward AP swaps: a complete physical witness sector at the missing unit seam

Archive [codex S569, T646](https://github.com/eliottcassidy2000/math/commit/6d693deb7f292d9b6c0cc036262bceb3a5f5b62e) and [the multi-swap two-line safe-box compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/263bc38a6d58febcc2f279f328858a4dff3f9068). The latter gives exact fixed-tuple geometry but does not show every two-swap safe. Here is a genuine two-replacement existence theorem with both baseline witnesses destroyed.

Let n≥4, remove two distinct a,d from {1,...,n−1}, put back two distinct b,c≥n. Assume at least one removed speed a is a unit modulo n. If **both** replacements are multiples of n, there is a time t with min surviving distance≥1/n. This is a complete infinite two-swap sector, including arbitrary replacement heights (no upper bound). Also, if one replacement is a multiple of n and no smaller than the other replacement, the bound holds whenever both removed speeds are units mod n. The latter statement includes the both-multiple case but does not require it.

## A named interval exposed by any unit deletion

Choose j with ja≡1 mod n. Along actual times t=j/n−δ with
[
0≤δ≤1/[n(n−1)],
]
every original retained runner is weakly safe. For k≤n−1 the residue jk mod n is in1..n−1, and the sole residue1 belongs to the deleted a. All retained residues r≥2 give fractional phase r/n−kδ≥1/n and ≤(n−1)/n. No wrap occurs. Thus deleting one unit creates an entire literal fixed-center safe corridor for all old runners, and deleting another cannot harm it. Only the two new runners need be paid.

## Both new runners multiples of n

Write b=nB,c=nC, with 1≤B<C after relabeling. Put u=nδ so 0≤u≤1/(n−1), and new distances are ||Bu||,||Cu||. We prove that any distinct positive integers B,C have within this interval a common distance ≥1/n, for n≥4.

If B=1 and n∤C, take u=1/n: both distances qualify. If B=1 and n|C, take u=1/n+1/(nC). Since C≥n this still lies below 1/(n−1); new C phase is integer+1/n, and unit runner is safe since 1/n≤u≤1/(n−1)≤1−1/n.

If B≥2 start at u0=1/(nB), giving Bu0=1/n. If the C runner is bad, move forward to the end of its current open danger interval; displacement ≤2/(nC). The resulting u≤(1/B+2/C)/n. For B≥3 this is ≤1/n; for B=2,C≥4 it is also ≤1/n. The lone case B=2,C=3 was already safe at u0. In all the moved cases (1/n≤Bu≤(1+2B/C)/n<3/n≤1−1/n) for n≥4, so the first runner stays safe. Also u≤1/(n−1). This proves the desired two-runner phase intersection using actual intervals, not a common-center average. Returning t=j/n−u/n gives a literal safe time for all n−1 runners.

## One divisible replacement dominates, both deleted sites units

Suppose b=nB≥c and a,d are different units modulo n. Choose a removed unit a' not congruent to c modulo n (at least one of a,d works). As above choose j a'≡1 and δ=1/(n b)≤1/[n(n−1)]. The b runner has phase integer−1/n. If n∤c then cj mod n=r∈{2,...,n−1}; the excluded r=1 would imply c≡a'. Its phase after the shift is r/n−c/(n b), lying in [1/n,(n−1)/n] since c≤b. Thus the second runner qualifies as well. If n|c, use the first theorem. This proves the stated sector even with only one divisible replacement.

## What's left

This covers all hard tuples with both replacements n-multiples and a missing unit, and many one-multiple tuples. If neither new speed is divisible by n, baseline t=1/n already works. A nontrivial remaining branch includes no removed units, or a single n-multiple smaller than the other replacement, or a lone unit deletion sharing the other replacement's residue. The exact [two-line missing-speed compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/263bc38a6d58febcc2f279f328858a4dff3f9068) retains those named phase cases including gcd2; an average over freely shifted centers does not certify the required physical corridor. The peer [common-center signed triple seam](https://github.com/eliottcassidy2000/each-problem/commit/0fb506ffc45fb690b582ab54cd8dffb5b35c2f4c) is complementary, but the present witness needs no assumed pairwise independence. The [complete one-swap classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/9cba9275d1a4f2f4c18b972a6f59d397f6a8869a) remains the only full single-hole result claimed. No unrestricted two-swap or LRC conclusion.

**Additional simple sector:** If at least one deleted site is a unit and the smaller replacement b is a multiple of n with b≥3n, the other replacement c≥b can be arbitrary. In the retained corridor choose δ between 1/(nb) and 3/(nb); both endpoints are within 1/[n(n−1)], and the b runner remains safe since its fractional phase magnitude is between1/n and3/n≤1−1/n. The interval has length2/(nb)≥2/(nc), at least the entire length of one open bad interval of c. Consequently c cannot be bad throughout this closed interval. This covers the large-multiple smaller-replacement branch without needing a second unit deletion or an averaged phase argument.
