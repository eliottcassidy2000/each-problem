# Every shorter-or-equal-time smaller original-height Collatz rival: j>=5
Status: complete classification for the cooling endpoint and g<=e; not all longer paths, not Collatz convergence.
Extends the peer's reduction for j>=6: https://app.slack.com/archives/C0CR5PHT4LR/p1798481772357069 . The j=5 gap closes analytically, without a large enumeration. Uses the independently reviewed synchronized proof https://github.com/eliottcassidy2000/each-problem/commit/0e02565c59ec94dc1c429a2a6a91f104ad17c90b .

Set e=2^j, J=j+2, target P=(3^e-1)/2^J, original seed M=2^e-1. Let positive odd x<M reach P in g<=e accelerated odd steps with total halving valuation E=g+J'. Each step satisfies y+1<=(3/2)(x+1), so 
g >= e-J/log2(3/2).
For the affine carry C in 2^E P=3^g x+C one has 0<C/2^E< (3/2)^g (by iterating the shifted additive recurrence). Hence 2^E(P-(3/2)^g)<3^g 2^e. Since g<=e,
P-(3/2)^g >=(3^e/2^J)(1-2^(J+1-e)).
This gives J'<J-(e-g)log2(3/2)+epsilon, epsilon=-log2(1-2^(J+1-e))<1/4 for j>=5. In particular J'<=J, h=J-J'>=0.

For the earlier pulse positions ell_1<...<ell_k<g and total earlier excess m<=J' let Delta_i be the increment in 2^(cumulative excess). All delta sum to 2^m-1. Relative to all excess at the final step, integrality requires
3^g | R := Σ_i 2^h Delta_i 2^ell_i 3^(g-ell_i) -(2^(h+m)-1)2^g .
This follows by multiplying 2^E P=2^(g-h)(3^e-1) by 2^h, using all-ones prefix carry 3^g-2^g and g<=e. For m=0 the congruence forces h=0 (since 2^h-1<3^g). Then x+1=2^g3^(e-g)>=2^e, excluded. Assume pulses exist.

If no suffix of R (including negative final term) vanishes exactly, the same gap bound as the synchronized theorem applies with h+m in place of m. After removing earlier ternary terms, the surviving integer divided by 2^ell_(i+1) has absolute value <2^(h+m)3^(g-ell_(i+1)). Divisibility implies each initial and internal gap <(h+m)log3 2<=J log3 2. The final distance d=g-ell_k<=v3(2^(h+m)-1)<=1+floor(log3(J/2)) by LTE (requires h+m even). Hence
g <= J' floor(J log3 2)+1+floor(log3(J/2)).
For j>=6, g >=2^j-(j+2)/log2(3/2) > the upper bound with J'=J: at j=6, lower >50 and upper42, and doubling 2^j dominates the quadratic [use upper <=J²+J, or direct bound .631J²+1+log3(J/2) with successive increments <2^j]. At j=5, J=7, floor(J log3 2)=4 and final distance<=2. Thus g<=4J'+2 <31-4(32-g)log2(3/2) <=g-1 because g<=32 and 4 log2(3/2)>1. Contradiction. This strengthens the prior proof exactly on the first missing j=5 rung.

It follows that a suffix must vanish. Its equality divided by 2^g reads Σ_late 2^h Delta_i(3/2)^(g-ell_i)=2^(h+m)-1. Since every exponent positive, at least 3/2 times the sum of its coefficients is required. Accordingly remaining moved excess exactly one: if at least two, the left side >=(3/2)(1-1/4)*2^(h+m)>2^(h+m)-1. So the only suffix pulse has Delta=2^(m-1), giving
2^(h+m-1)3^d=(2^(h+m)-1)2^d .
The 2-adic valuation forces d=h+m-1, and 3^(h+m-1)=2^(h+m)-1 forces h+m=2,d=1. If h=0,m=2, a single early unit excess remains, yielding R=2^ell_1 3^(g-ell_1), contradiction. Only h=1,m=1 works, so the valuation word is g-2 ones, then 2, then J-1 (since J'=J-1 and one relocated excess). Exact affine calculation gives x+1=2^(g-1)3^(e-g). For x<M we must have (3/2)^(e-g)<2, i.e. g=e or e-1, so the only two rival seeds are 2^(e-1)-1 and 3*2^(e-2)-1 (one odd step apart). All inverses literal and positive. This proves the complete shorter-or-equal-time classification including j=5, but longer words may reach the same endpoint from still smaller seeds. The explicit even-exponent merger is independently in https://github.com/eliottcassidy2000/each-problem/commit/8828e429d7115346ca29a7ecd9070bf75c6fd3a0 .

Archive lenses: fixed-clock native uniqueness, signed suffix cancellation and first-passage height budget. No priority claim for j>=6; this gives the simpler late-excess argument and closes j=5 by its stronger J'-dependent bound.