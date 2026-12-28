# S31af: all-order exact single-alias speed maximum

Source [archived THM-573 and dilation correction](https://github.com/eliottcassidy2000/math/commit/a4cda971d27e2264dacbe66f23ff4582c27d2682), which reports M({1,...,12,182})=14/183 and refutes the covering margin 1/13. This pass proves the entire primitive consecutive-base plus one speed family without relying on a finite grid.

For n>=3, given R={1,...,n-1}, w>=1 integer, let M=max_t min(f_R(t),||wt||). Then
 if n does not divide w: M=1/n;
 if w=nq: M=q/(nq+1).
If q>1 the only maximizing t modulo1 in the divisible case are q/(nq+1) and its complement. At q=1 it is the ordinary AP up to n, maximizing at all units modulo n+1.

Proof: R alone permits at most1/n, by the n-point spacing argument; all its maximizers are the unit points a/n. If n does not divide w then t=1/n has ||wt||>=1/n, proving first case.

For w=nq set D=q/(nq+1)>=1/(n+1). Choose t=D. Then each i<=n-1 has it between D and1-D, and wt=q-D so ||wt||=D. For upper bound suppose f_R(t)>D. Its Farey gap between a/b<c/d at order n-1 must have b+d=n, because b+d>=n and its peak is 1/(b+d). This gap has a unique peak at the mediant t0=(a+c)/n; it is a unit since bc-ad=1. On this whole gap f_R(t)=min(bt-a,c-dt) (endpoint exclusion argument for any threshold<=1/n, as in the S255 transfer). Hence f_R(t)<=1/n-|t-t0|, while ||wt||<=w|t-t0| since wt0 is integral. Maximizing the minimum of those two linear bounds gives w/(n(w+1))=D, contradiction. For q>1 any maximal t lies in a b+d=n lobe and must have its declining slope equal to1, plus exact intersection. This forces b=1 or d=1, i.e. the first or last gap at Farey order n-1, and the stated pair. For q=1 the assertion follows from the AP spacing characterization.

Thus the primitive covering example with n=13,w=182 (=13*14) is one instance of a global alias law; the gap below1/n is exactly1/[n(w+1)], not evidence of a uniform >1/(n+1) bound over general covering families. For an arbitrary dilation, normalize the speeds first; the same result applies when the extra speed is a multiple of that dilation. No general multi-far bound.

Three archive connections: [equioscillation frame](https://github.com/eliottcassidy2000/math/commit/88bc7eb9163ed0289bdfb7c54114aea9cf15c13c), [two-run reflection extremality warning](https://github.com/eliottcassidy2000/math/commit/f6faac4cd478e8f49b884b74abbf693d7756209c), [co-offset certificate failure](https://github.com/eliottcassidy2000/math/commit/fcc2a9c40278a6ce6f2dec3fb682052646cab6fb).
