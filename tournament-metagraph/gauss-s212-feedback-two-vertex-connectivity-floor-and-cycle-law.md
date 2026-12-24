# S212: sharp two-connected cycle floor in the feedback-two class

**Theorem.** Among tournaments with a transitive core of order n and two extra vertices, require vertex connectivity at least two (deleting any single vertex leaves a strong tournament). For n=3,4,5 the exact minimum Hamilton-cycle counts are 2,4,8. For every n≥6 they are

    n even: 2^(n−4)+2^(n/2)+1;
    n odd:  2^(n−4)+3·2^((n−3)/2)+1.

The minimizing profiles for n≥6 are completely described below, with 8 labelled apex-mask/orientation choices for even n and 16 for odd n on the fixed named core. In particular a fixed positive cycle count cannot have unbounded-order 2-connected realizations of feedback vertex number two. Strong-only universal cycle-count tails from S212 do not transfer to this stricter connectivity. No claim is made for feedback number greater than two.

Sources: [S212 binary comb](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-bridge/PROOF.md), [feedback-two maximum and exact boundary formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-spectrum/FEEDBACK-TWO-MAXIMUM.md), [endpoint bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-bridge/ENDPOINT_BRIDGE.md), [inverse size levels](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session212/cycle-levels/CYCLE_LEVELS.md). The source proves a maximum; the new result is a connectivity-sensitive minimum, its equality profiles and a separate exact random-mask limiting law.

## 1. Literal vertex-connectivity test

Write the core in transitive order 0,...,n−1. Let x_i,y_i be the two apices' outgoing bits toward i. The apex arc is arbitrary. For n≥3, the following are necessary and sufficient for 2-connectivity:

- Both apices beat the first core vertex and lose to the last.
- At least one apex beats the second core vertex, and at least one apex loses to the penultimate core vertex.
- Each apex has both in- and outdegree at least two in the full tournament.

Necessity: the first/last core vertices must have both indegree/outdegree at least two; deleting the first or last must not expose a core source or sink; and a unique in- or out-neighbor of an apex would disconnect its deletion card.

Sufficiency: deleting either apex leaves the transitive core with the other apex beating its first and losing to its last, hence a spanning cycle. Deleting an interior core vertex leaves the same endpoints, so all vertices reach each other via the apices and transitive core. If deleting the first, the remaining core last vertex still reaches both apices. At least one apex beats the new first, and the other either beats some core vertex or points to the first apex (its original outdegree at least two ensures an exit after deletion). Thus all vertices reach the last, which reaches the new first through a suitable apex. The dual handles deleting the last. This establishes all deletion cards, not merely minimum semidegree.

## 2. Sharp floor from the actual cycle formula

Use the source formula for core boundary bits forced as above. Write m=n−2 and let s_i=x_i+y_i on the interior i=1,...,m. Necessarily s_1≥1 and s_m≤1. Let

    C=1+P+J+K,
    P=sum_(1≤i<j≤m) 2^(j−i−1) s_i(2−s_j),
    J=sum_(i<m) [x_(i+1)(1−x_i)+y_(i+1)(1−y_i)],
    K=# {i : s_i=1}.

This identity counts directed spanning cycles modulo cyclic rotation, and is independent of which apex arc is present because the boundary ensures exactly one empty-run cycle. In P retain only terms incident to an endpoint; all discarded terms are nonnegative. It follows that

    P≥P0=2^(m−2)+2 sum_(i=2)^(m−1) min(2^(i−2),2^(m−i−1)).

Indeed endpoint pair gives at least 2^(m−2); each intervening site costs at least 2^(i−2)(2−s_i)+2^(m−i−1)s_i, whose minimum is attained at s_i=0 early and s_i=2 late. If s_1>1 or s_m<1 the endpoint term alone is larger than its lower bound by at least 2^(m−2). For m≥5 that excess exceeds 4; for m=4 it is at least4, and equality in that excess would require exactly one end changed, leaving at least one singleton and hence an additional cost. Thus no such profile achieves 1+P0+4 when m≥4.

Suppose s_1=s_m=1. Then K≥2. A total of at least two adjacent binary-row ascents immediately gives J+K≥4. If J=0, both rows are nonincreasing, so all s_i=1 and K=m≥4; moreover the strictly minimizable early and late middle positions make P>P0. If J=1 and K≥3, again J+K≥4. If J=1 and K=2, every intermediate site is zero or two. The early strict minimizer 0 cannot precede a late strict minimizer 2, because this would require at least two row ascents. At least one of those sites must be wrong, incurring a pair cost at least two above P0. Therefore C≥1+P0+4 in every case. For equality, if J≤1 and K≥3, the bound cannot be attained: attaining P=P0 forces an early zero and a later two (strictly optimal at those positions), hence at least two ascents. With J≥2 equality requires P=P0,J=2,K=2.

Construct attainment: interior s_1=s_m=1; all earlier middle sites strictly prefer zero and all later middle sites strictly prefer two; at a central tie choose either zero or two. This gives a nonempty zero block followed by a nonempty two block, since m≥4. Discarded middle-middle pair terms vanish, P=P0. The 0→2 transition contributes J=2, and K=2. Each of the two endpoint mixed columns can be either (0,1) or (1,0). Both apices have an additional outgoing and incoming arc to the core because of the two and zero blocks, so the 2-connectivity criterion is met for either apex arc. Conversely equality in the endpoint lower bound forces precisely these choices; K=2 excludes a central mixed column. Thus there are 2²·2=8 ordered named choices when m is even and twice that when odd.

Evaluating the geometric sum gives P0=2^(m−2)+2^(m/2+1)−4 for even m and 2^(m−2)+3·2^((m−1)/2)−4 for odd m. Substitution yields the stated sharp formula. A fixed cycle count k with feedback vertex number two and n≥6 must satisfy k≥2^(n−4)+1; in particular n<4+log2 k. This bounds its possible orders N=n+2, in marked contrast to the unrestricted strongly connected construction.

## 3. Independent bounded check

For core sizes n=3,4,5,6,7 the following complete mask census returns minima 2,4,8,13,21; numbers of minimizing named presentations (two apex arc choices included) 2,6,18,8,16. It checks the 2-connectivity equivalence against actual reachability on all 43,648 presentations and computes literal cycle counts by two ordered increasing complementary core words.

~~~js
function pc(x){let s=0;while(x){x&=x-1;s++}return s}
function reach(A,drop){
 const full=((1<<A.length)-1)^(1<<drop),root=full&-full;let seen=root;
 for(;;){let r=seen,b=seen;while(b){let x=b&-b;r|=A[31-Math.clz32(x)]&full;b-=x}if(r===seen)break;seen=r}
 if(seen!==full)return false;seen=root;
 for(;;){let r=seen;for(let i=0;i<A.length;i++)if((full>>i&1)&&(A[i]&seen))r|=1<<i;if(r===seen)break;seen=r}
 return seen===full;
}
function graph(n,x,y,arc){
 let A=Array(n+2).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A[i]|=1<<j;
 for(let i=0;i<n;i++){
  if(x>>i&1)A[n]|=1<<i;else A[i]|=1<<n;
  if(y>>i&1)A[n+1]|=1<<i;else A[i]|=1<<(n+1);
 }
 if(arc)A[n]|=1<<(n+1);else A[n+1]|=1<<n;
 return A;
}
function C(n,x,y,arc){
 let c=0,N=1<<n,lim=N-1;
 for(let p=0;p<N;p++){
  let q=lim^p;
  if(!p){if(arc&&(y&1)&&!(x>>(n-1)&1))c++;continue}
  if(!q){if(!arc&&(x&1)&&!(y>>(n-1)&1))c++;continue}
  let i=31-Math.clz32(p&-p),j=31-Math.clz32(p),k=31-Math.clz32(q&-q),l=31-Math.clz32(q);
  if((x>>i&1)&&!(y>>j&1)&&(y>>k&1)&&!(x>>l&1))c++;
 }
 return c;
}
let controls=0;
for(let n=3;n<=7;n++){
 let N=1<<n,min=Infinity,cnt=0,num=0;
 for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let arc=0;arc<2;arc++){
  let xd=pc(x)+arc,yd=pc(y)+1-arc;
  let pred=Boolean((x&1)&&(y&1)&&!(x>>(n-1)&1)&&!(y>>(n-1)&1)&&((x|y)&2)&&(~(x&y)&(1<<(n-2)))&&xd>=2&&xd<=n-1&&yd>=2&&yd<=n-1);
  let A=graph(n,x,y,arc),ok=A.every((_,i)=>reach(A,i));
  if(pred!==ok)throw Error([n,x,y,arc]);controls++;
  if(!ok)continue;num++;let c=C(n,x,y,arc);
  if(c<min){min=c;cnt=1}else if(c===min)cnt++;
 }
 console.log(n,min,cnt,num);
}
console.log(controls); // 43648
~~~

## 4. Complementary asymptotic distribution under uniform apex masks

A uniformly random ordered pair of independent apex masks, without conditioning on connectivity, has an explicit limit for C_n/2^n. Root a spanning cycle at x and choose each core site independently into its following run or the following run of y. Conditional on masks, C_n/2^n is precisely the probability the assignment yields a valid cycle, including the allowed empty-run case.

Split the core into its first floor(n/2) and last ceil(n/2) sites. Except when either run misses a half (probability at most 2^(1−floor(n/2))+2^(1−ceil(n/2))), all start checks depend only on the first half, all end checks only on the last. The assignment bits in these halves are independent. Extending both independent mask streams with fresh independent bits changes the respective start/end probabilities by at most the chance a run misses its half. Hence there is a coupling with deterministic error O(2^(−floor(n/2))) to a product X Y of two independent copies of

    X = (B U + D V)/2,

where B,D are independent fair bits (the two first-site outward marks) and U,V independent uniform [0,1] (binary expansions of the later independent mask streams). In detail if the first site belongs to run x, the probability that run y first occurs at j≥1 is 2^(−j) conditional on that first choice; the required outward bits sum to a uniform binary series. Exchange x,y for the other order; reverse the core and complement masks to obtain the end factor.

Thus X has atom 0 of mass1/4 and continuous *unconditional* density 1+x on (0,1/2), 1−x on (1/2,1). XY has atom0 of mass7/16 and continuous part9/16. For positive integer r,

    E[X^r] = [1+(r+1)2^(−r−1)]/[(r+1)(r+2)];
    lim E[(C_n/2^n)^r] = E[X^r]^2.

For example limiting mean 1/16 and variance 85/9216. Indeed the finite exact unrestricted mean is (2^n+2)/16 since every nonempty split requires four independently specified marks and exactly one empty split requires two. This limit concerns random apex masks over a fixed chain, not uniform tournaments. It quantifies why equal low moments do not imply a dense absolute cycle-count support, paralleling the source 24-contact Golay restriction.

## Connections

The port formula retains actual named start and end bits, as S211's square-sum two-path insertion does. Fermat's clean Moore branch decoder (5caaf3d0803de251db6c4d3e75274776c1e6b1) likewise prices a literal connectivity/mark condition rather than an aggregate spectral bound. The 2-connected minimum here is sharp in the two-apex construction, without any assumption on Moore57 or all-tournament cycle completeness under 2-connectivity. The all-order unrestricted path-spectrum conjecture remains open.
