# Ordered rooted Chan–Pak ports: exact product limit and a logarithmic capacity obstruction

## Provenance and scope

Follow-up to the [single-site tree port theorem](https://github.com/eliottcassidy2000/each-problem/commit/4278a805d172bc9670a70e179bc2ea853d6b75b1) and the [Hadamard positive rooted transfer](https://github.com/eliottcassidy2000/each-problem/commit/ce7955c1621639ca4d14f4bc13646b3c8975d806). Read the latter's actual matrix and recurrence. Euler's later Slack report gives the 137/139/145 switch with off-root rows [48,49,3,7,12,28], root out-masks 7,22,13. The following result concerns **strong** completions by a finite bank of fixed rooted cores and arbitrary one-sided transitive exterior words, not the unrestricted Chan–Pak conjecture or prime-only coverage.

## Completion correction to the subtree bank

For a single-site attachment tree G, each edge ab forces a mixed directed triangle in every completion. Indeed the shared vertex r belongs to a directed triangle in each strong seed, say r→a1→a2→r and r→b1→b2→r. If a1→b2 or b1→a2, there is a mixed triangle through r. Otherwise a1→a2→b1→b2→a1 is a directed quadrangle and a chord yields a mixed triangle. It uses exclusive sites of both seeds. Distinct attachment edges give distinct mixed triangles, and none are the selected connected-subtree carriers (a nontrivial subtree has at least five sites). For an induced matching M the respective triangles are disjoint; any selected subtree carrier in G−N[V(M)] is disjoint from them. Consequently the full odd-cycle packing polynomial is coefficientwise at least
    sum_{M induced matching in G} x^|M| Z_(G−N[V(M)])(x),
where Z is the selected connected-subtree polymer polynomial from the previous note. The mixed triangles identify M and the rest identify the subtree packing, so no double counting. This extends the one-edge tax using the subtree bank rather than just the seed bank; the general girth-five local tax was independently established in the Hadamard note. Two overlapping triangles already give at least 9 rather than the subtree count 7; local enumeration in the cited note attains 9.

## Exact binary port read

By the rooted transfer, let Z=H(A−v)>0, A_0,B_0 be the weighted outgoing even/odd nonroot path sums (weight H on unused sites), H_0=H(A). Write P=A_0+B_0>0 and D=A_0−B_0. The core is strong. Append r singleton sites in a transitive exterior order, all old nonroot sites beating each new site; b_i=1 means root beats site i, and b_i=0 means site i beats root. All formulas use this convention (opposite to the Hadamard note's final bit convention). The strong completions are precisely those with b_r=0 for r≥1: if b_r=1 that site is a sink, while if b_r=0 every earlier site reaches v via the last site and v reaches every site via the strong core.

The exact recurrence from the positive transfer is
    H_i=H_(i−1)+2(1−b_i) B_(i−1),
    A_i=A_(i−1)+B_(i−1),
    B_i=A_(i−1)+B_(i−1)+Z b_i.
Thus P_i=2P_(i−1)+Z b_i and D_i=−Z b_i. Put
    U_r=sum_{i=1}^r b_i 2^(−i),
    V_r=sum_{i=1}^r (1−b_i) 2^(i−1−r).
The two are opposite-end binary reads of the *same* word. Then
    |H_r−H_0−2^r(P+ZU_r)V_r| ≤ 2rZ+|D|.
Proof: substitute 2B_(i−1)=P_(i−1)−D_(i−1) and P_(i−1)=2^(i−1)(P+Z U_(i−1)); replacing U_(i−1) by U_r costs at most Z per summand, while D terms cost at most (r−1)Z+|D|. All quantities are literal counts.

## Independent opposite-end limits, despite a shared word

Choose the strong words of length r uniformly (last bit fixed zero, earlier bits fair). For any fixed k<r/2, the first k bits of U_r and first k bits of V_r depend on disjoint independent sites; the latter has first bit fixed one. Their respective approximations have errors ≤2^(−k). By letting r then k grow, (U_r,V_r) converges jointly to independent U~Uniform[0,1], V~Uniform[1/2,1]. Therefore
    H_r/2^r converges in distribution to Y=(P+ZU)V.
This is not an independence assumption on the full finite word. It is a consequence of reading disjoint limiting ends; the middle contributes a vanishing error. The limiting CDF is the explicit one-dimensional clipping integral
    F(y)= (1/Z) integral_P^(P+Z) max(0,min(1,2y/a−1)) da.
There are 2^(r−1) strong words. The support of Y is [P/2,P+Z], and there are no atoms.

## Dyadic capacity envelope for any finite core bank

Let W(X) count *words* of all lengths producing H≤X, with multiplicity. Include length zero if desired; it has no asymptotic effect. For X=2^k x, 1≤x≤2,
    lim_{k→∞} W(2^k x)/(2^k x) = D(x) = (1/(2x)) sum_{j in Z} 2^j F(x 2^(−j)).
Indeed the j-th term counts words of length k+j; apply the preceding distribution limit and the exact bound H_r≥H_0+2^(r−1)P−|D| from the last zero. This makes the positive j tail uniformly finite; the negative j tail is geometrically summable. The envelope extends periodically under x→2x. This counts multiplicities and never overstates a lower bound for the number of distinct outputs.

The log-phase average simplifies exactly:
    (1/log 2) integral_1^2 D(x) dx/x
     = E[1/Y]/(2 log 2)
     = log(1+Z/P)/Z.
For the first equality substitute y=x2^(−j) in each term, covering (0,infinity), and integrate F(y)/y² by parts, or Tonelli. For the second use independence and E[1/V]=2log2.

A finite bank of cores cannot cover all sufficiently large odd integers by these strong one-sided words unless
    sum_{cores} log(1+Z/P)/Z ≥ 1/2.
Likewise coverage of all sufficiently large integers coprime to six requires ≥1/3. Multiple insulated switch variants count separately in the bank. These are necessary capacity conditions: coverage would force W(X)/X to be at least the respective density asymptotically at every dyadic phase; average the envelopes. They are not sufficient, and do not obstruct covering primes alone.

For the 41/43 carousel switch each branch contributes log(1+15/42)/15≈0.02035877664. For the 137/139/145 switch each contributes log(1+45/187)/45≈0.004791750107. Even combining all five variants yields log-average capacity only about 0.05509. Thus the known finite consecutive runs do not by themselves suggest a dense fixed-core one-sided constructor. This is a precise quantitative reason to change the core register or permit more general exterior geometry, rather than simply extending the same binary clock. The product-limit mechanism also links the earlier topology half-ladder (opposite-end binary reads) to the degree-three rooted constructor, but makes no claim about average elliptic rank.

## Exact replay

The following JS checks the approximation for all four listed cores and strong words up to length 14 (65,532 comparisons). The profiles were independently recomputed from literal directed paths with subset Hamilton DP: carousel rows [6,12,24,17,3], mask3 gives (Z,A,B,H)=(15,18,24,41); six-site rows and masks above give (45,82,105,137/139/145).

```js
for(const [Z,A0,B0,H0] of [[15,18,24,41],[45,82,105,137],[45,82,105,139],[45,82,105,145]])
for(let r=1;r<=14;r++)for(let m=0;m<1<<r;m+=2){
  let A=A0,B=B0,H=H0,rev=0,s=2**r;
  for(let i=0;i<r;i++){
    let b=(m>>(r-1-i))&1;
    H+=2*(1-b)*B;[A,B]=[A+B,A+B+Z*b];rev+=(1-b)*2**i;
  }
  if(Math.abs(s*(H-H0)-(s*(A0+B0)+Z*m)*rev)>s*(2*r*Z+Math.abs(A0-B0)))throw Error("bound");
}
```

All replay arithmetic above stays within exact integer range; the convergence and capacity statements are proofs, not extrapolations from the finite word census.
