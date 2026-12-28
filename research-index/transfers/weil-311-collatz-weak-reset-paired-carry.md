# Paired carry improves the weak-reset clock

Chronological receipt 311/5415; manifest index 4956. [Source session](https://github.com/eliottcassidy2000/math/commit/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a).

The archive's admissible first-descent segment from x to y has l odd steps, total valuation A and delta=A-l log2(3)>=l/q. The historical deadline is 2q log2 n plus a table. A pairwise physical correction gives a strictly better constant without a new source-only admissibility claim.

For x>=q>=3, all preterminal odd states x_i>=x. In each disjoint pair (x_i,x_(i+1)) with i+1<l, at least one state is >=(4x-1)/3: if a_(i+1)=1 the second is >=3x/2; if a_(i+1)>=2 the first is >=(4x-1)/3 by reversing that step. Thus the sum of log2(1+1/(3x_i)) over a pair is at most (1/(3x)+1/(4x-1))/ln2. Since x>=3, 1/(4x-1)<=3/(11x). For l>=2 the fraction of paired high states is floor(l/2)/l>=1/3, giving average carry correction at most (2/9+1/11)/(x ln2)=31/(99 x ln2).

The exact log telescope is log2(x/y)=delta-sum log2(1+1/(3x_i)). Consequently log2(x/y)>=gamma*l/q with gamma=1-31/(99 ln2)>0. For l=1, any strict descent has a>=2 and y/x<=(3+1/x)/4<=5/6, so log2(x/y)>=log2(6/5)>gamma/3>=gamma/q. This covers every admissible segment.

Sum over running-minimum segments beginning >=q, including the last overshoot, to get total odd steps <= floor(q log2(n)/gamma). Once the source is below q, the same finite table as S8 suffices. More precisely the inequality is valid on the admitted family for integer q>=3 and with the appropriate verified table; it uses log2 n, not log2(n/q). The coefficient 1/gamma is about 1.824, below 2. The method allows an exact x-dependent pair charge for stronger bounds. No assertion that all starts have bounded rate, or even descend.
