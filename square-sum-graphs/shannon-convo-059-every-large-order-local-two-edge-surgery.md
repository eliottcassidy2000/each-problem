# Conversation segment 59 — two-edge square-sum insertion at every large order

Read lines 25048–25563 of the user-authorized conversation corpus. The excerpt identifies the 32→33 insertion, the signed 23,25→31,33 lift, fourth-power address isometry and prime/composite octal distinction. Extend the 32→33 square-shell move to all sufficiently large new vertices, with a sharp distinction between a local switch and an actual Hamilton cycle.

## 1. The exact arithmetic-progression shell family

For integers h>=1 and even k> (4+sqrt(6))h, put

    n=k²/2+h²
    a=k²/2-4kh+5h², b=k²/2-h²,
    c=k²/2-2kh+4h², d=k²/2-2kh.

All four are distinct positive integers less than n, in order a<d<c<b. Their five relevant sums satisfy

    a+b=c+d=(k-2h)²,
    a+c=(k-3h)²,
    b+n=k², d+n=(k-h)².

Thus the four consecutive-in-step-h square shells allow the exact two-edge switch ab,cd -> ac,bn,nd. At h=1,k=8 this is the transcript's n=33, (a,b,c,d)=(5,31,20,16). This generalizes the square-root progression rather than merely dilating a graph.

## 2. All large n: a linear interval with a physical parity guard

The progression family is sparse, but allowing the two old square roots to differ gives a uniform local extension theorem.

**Theorem.** For every integer n>=10^6 there are at least floor(sqrt(n)/480) distinct marked quadruples of distinct a,b,c,d in [1,n-1] such that ab,cd,ac,bn,dn are all square-sum edges, and b is even while d is odd. Each quadruple is therefore a physically admissible two-edge insertion template at n. No assumption of a Hamilton cycle is needed for the arithmetic statement.

Proof. Let r=sqrt(n), L=ceil(21r/20), U=floor(27r/20), K=ceil(r/8). Seek x,y in [L,U] and odd w with

    S=5x+6y=n+(61-w²)/2.

The integer S lies in the interior interval [11L+K,11U-K] for some positive odd w. Indeed its length is at least 3.05r-24. As w runs through odd integers, consecutive S differ by 2w+2; in the relevant positive S range this is at most 2sqrt(2n+61)+2, strictly less than the interval length when r>=1000. The interval is positive and below n, so it is crossed by the decreasing S values. Choose the largest odd w with S>=11L+K. The gap bound ensures S<=11U-K.

Write D=U-L and s=S-11L. Then s,11D-s>=K. Solve 5u+6v=s in 0<=u,v<=D with x=L+u,y=L+v. The allowed real v interval is

    [max(0,(s-5D)/6), min(D,s/6)].

Its length is at least K/6: if s<=5D use s/6, if 5D<=s<=6D the length is 5D/6, otherwise use (11D-s)/6. D>=0.3r-2≥K/5. The integrality of u demands one v residue mod 5. Imposing y opposite in parity to n selects exactly one residue mod 10. The interval contains at least floor(K/60)≥floor(r/480) such integers. In addition S mod2=n mod2 because w²≡1 mod8; since 5x+6y=S, x has parity n. Thus x≠y.

Set

    a=n-10x+25, b=x²-n,
    c=n-12y+36, d=y²-n.

Then a+b=(x-5)², c+d=(y-6)², a+c=w², b+n=x², d+n=y². The short roots x,y belong to [1.05r,1.35r], so 0<b,d≤0.8225n. The old endpoints satisfy a,c≥n-16.2r>0.8225n, and are <n. They are distinct because a-c is odd; b,d are distinct by opposite parity. All quadruples vary with y; the b and d coordinates individually vary, so they give distinct templates. The parity guard b even, d odd follows immediately.

Exact integer replay for 10,000 successive n starting at one million yielded 159,159 templates for the specified w selection (minimum 2); every edge and distinctness check passed. The proof above is the all-n result, not merely this finite test.

## 3. The remaining global graph issue is now a named coorientation

For any Hamilton cycle of G_(n-1) containing ab and cd, choose a cyclic traversal. If it visits them as a→b and c→d, deleting both leaves paths b…c and d…a. Adding ac, b–n–d joins these two paths to a single Hamilton cycle of G_n. Reversing BOTH old arcs is equivalent. If they are oppositely cooriented, the same switch closes two separate cycles instead. Thus the local theorem does NOT imply a Hamilton extension for every cycle, or even existence of a Hamilton cycle containing the necessary pair. The physical target is incidence of cooriented old edges, rather than existence of squares alone.

This is stronger than an isolated square-sum example: every sufficiently large new vertex has Omega(sqrt(n)) explicit candidates, all with one even and one odd neighbor and disjoint old endpoint ranges. To close an inductive Hamiltonicity proof one needs a cycle family that realizes at least one of those marked old pairs at each step. The transcript's 23,25 and 31,33 join is the first small member, not a global coverage certificate.

## References and directions

- [Archived signed octal rails](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-offset-larger-sieve-and-marked-octal-rails_20261215.md): the new roots' parity acts as a literal branch mark.
- [Archived ternary pairs and doubling defect](https://github.com/eliottcassidy2000/math/blob/main/research/collatz-seven-ternary-pairs-square-sum-and-doubling-defect.md): shell progression at k=8 explains the starting seam.
- [Archived Chan–Pak figurate operations](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-figurate-operations-and-moore-transition.md): two old paths must be joined in the correct orientation, not merely counted.
- [Peer period-four obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a8693a60020ebd9e06f5d60fb54e3680294a9b4b) sharply restricts a uniform four-reflection path; our local 5-edge template at every large n does not impose periodicity.
- [Prior octal connector tariff](https://github.com/eliottcassidy2000/each-problem/commit/26e16cb976ea0dd957f4d02ab4edab5ca5835cda): aggregate parity cuts are weaker than the named coorientation.

No claim of global Collatz convergence, square-sum Hamiltonicity, or unrestricted tournament Chan–Pak coverage.
