# Convo.md lines 40789–41138: exact dyadic-neighbor cutoff

Sequential reading now covers 2440/47917 lines from the fixed random start. This section revisits conditional abc factorial-triangularity, Wilson next-prime offsets, the blue square/oblong metagraph tower and Chan–Pak multiplicative atoms.

**Unconditional restricted theorem.** If n! is triangular and its positive square-root address y=sqrt(8n!+1) is one away from a power of 2, then n! is 1, 6 or 120. In particular the Mersenne-root pattern 3,7,31 has no further solution, even if the Mersenne number is composite.

Proof: write y=2^k±1. The case k=1 gives either y=1 (no positive factorial) or 3 (1!). For k>=2,
n!=2^{k-2}(2^{k-1}±1).
The parenthesis is odd, so k=v_2(n!)+2. Hence n!<=2^{2v_2(n!)+1}+2^{v_2(n!)} < 2^{2v_2(n!)+2} <=4^n, since v_2(n!)=n-s_2(n)<=n-1. But 9!=362880>4^9=262144 and n!>4^n persists by induction for n>=9. For n=1..8, exact square tests 8n!+1 identify n=1,3,5: 9,49,961, with y=3,7,31. This proves the stated restricted theorem. It does not exclude square roots far from a power of 2.

A further exact certificate independent of square testing: for any a>=1 and sign ±, if y=2^k±a, a odd, then y²-1=2^{2k}±2^{k+1}a+(a²-1). For k>v_2(a²-1) (a>1), the valuation v_2(y²-1)=v_2(a²-1) is fixed. Thus n-s_2(n)+3=v_2(a²-1) bounds n independently of k. Since v_2(n!)>=floor(n/2), necessarily n<=2(v_2(a²-1)-3)+1. Consequently every fixed odd displacement has an effective finite factorial-index cutoff, including the exceptional displacement 1 by the first theorem. A fixed finite set of displacements yields a finite search; it does not bound the actual unknown displacement of an arbitrary solution.

This relates the Mersenne/Zeckendorf seam to the arithmetic tensor support split: the dyadic valuation is an exact independent mark, not a visual coincidence. In the same corpus segment, the fixed-spine reflection bit register grows by n every two vertices; it is again a binary address space with a marked boundary, but does not constrain the factorial's unknown displacement. The Chan–Pak atom reduction remains a separate all-order conjectural realization task.