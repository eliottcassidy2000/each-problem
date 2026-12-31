# S4 transfer: multi-gate unit replacement, all orders

Actual [LRCResidueLiar.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCResidueLiar.lean) read through EOF. Its 13-entry affine residue table establishes a lower witness for q=12, J={1}, k>=3 (no new Lean rebuild here). The S2 transfer supplied its matching upper bound. The complete generalization is as follows.

Theorem. Let integer q>=3 and J a subset of {1,...,q-1} containing 1. Put C_J={1,...,q-1} union {q+j:j in J}, U_q={b:1<=b<q,gcd(b,q)=1}; replace each b in U_q intersect J by q+b, leaving the others unchanged. Call this marked denominator bank B_J and its minimum b*. Then for every integer k>=1,
M(C_J union {qk}) >= k/(qk+b*).
For k>=b*, equality holds, and the unique maximizing time up to reflection is t=(ak+c)/(qk+b*), where a b*=1 mod q, 1<=a<q, c=(ab*-1)/q.

Proof of lower bound: write D=qk+b*, p=ak+c and v a=q l+r, 1<=r<=q-1 for v in C_J. Directly
v p - l D = r k+(r b* - v)/q.
The offset is an integer. If r>=2, it exceeds -2 because v<2q and r b*>0, hence is >=-1; the result is >=k for k>=1. If r=1, v can only be b_0=b* mod q or q+b_0. In the latter case the corresponding gate is present so b*=q+b_0; hence v<=b* and the offset is nonnegative. The upper bound D-k follows since
D-k-(v p-lD)=(q-r-1)k+((q-r)b*+v)/q >=0.
The far runner qk has phase -k/D because t=a/q-1/(qD). Thus the original Lean lattice-distance lemma has one uniform symbolic certificate, no residue table of separate runners required. This lower bound also works with J empty, and at any b in B_J in place of b*.

Proof of exact high-clearance profile: put epsilon=1/q-h for 1/(q+1)<=h<=1/q. For the base interval {1,...,q-1}, the surviving left shoulder at primitive a/q has length epsilon/b_0, for b_0 inverse of a modulo q, and the right shoulder has denominator q-b_0. Additional singleton denominator-q+1 points at the lower endpoint h=1/(q+1) are killed by q+1, present by assumption. Consider the left shoulder: the phase of q+j starts at r/q (r=ja mod q, 1<=r<q) and decreases by (q+j)x. If r=1, then j=b_0 and this gate truncates the shoulder to epsilon/(q+b_0), since the total drop on the old shoulder is <=1/q. If r>=2, it never truncates: it suffices to check
[(q+j)/b_0-1] epsilon <= (r-1)/q.
When b_0>=2, (q+j)/b_0-1 <= q-3/2<q+1, so the inequality follows from epsilon<=1/[q(q+1)]. When b_0=1 then a=1 and r=j, j>=2; q+j-1 <= (j-1)(q+1) gives the same result. There is no wrap or reentry since phases remain in [h,1-h]. Reflection proves the right-shoulder rule. Thus each gate independently replaces its own unit denominator, and nonunit gates do nothing on this entire band. Every b in B_J occurs exactly twice. The qk phase vanishes at each center, so h<=qk epsilon/b*. This gives equality when k>=b*, with attainment by the displayed witness and uniqueness because the minimum B_J element occurs only once per orientation. 

In particular the additional q+2 gate is inert for even q, whereas for odd q it replaces the two denominator-two shoulders by q+2. For q=12 the gate 14 is inert; adding 17 (q+5) replaces denominators 5 by 17, so the first binding denominator becomes 7. More generally for all gates j=1,...,L, the first binding denominator is the least unit >L, or q+1 if no unit remains.

Full profile: with G_h(x)=(1-2h)floor(x)+max(0,min({x}-h,1-2h)), safe measure times qk is 2 sum_{b in B_J}G_h(qk epsilon/b). Disjoint literal shoulders make this formula exact; it is not a statistical independence model. 

Exact checks: all 2^{q-2} J banks containing 1 for q=3..12, both k=b*, b*+1, 4,092 exact maxima and uniqueness checks. (The half-turn candidate list uses denominators 2v_i,v_i+v_j,|v_i-v_j|, since positive piecewise-linear local maxima occur at slopes changing from + to -.) 31,690 exact individual affine-residue checks at q=3..20, every unit b_0, both b=b_0 and b=q+b_0, k=1..5 and all permitted v. Replay below.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function max(S){let D=new Set;for(let i=0;i<S.length;i++){D.add(2*S[i]);for(let j=i+1;j<S.length;j++)D.add(S[i]+S[j]),D.add(S[j]-S[i])}let b=0,d=1,tn=0,td=1,multi=false;for(let k of D)for(let t=0;2*t<=k;t++){let z=k;for(let s of S){let x=s*t%k;z=Math.min(z,x,k-x)}if(z*d>b*k){b=z;d=k;tn=t;td=k;multi=false}else if(z*d===b*k&&t*td!==tn*k)multi=true}return {b,d,tn,td,multi}}
for(let q=3;q<=12;q++){let maxMask=1<<(q-2);for(let mask=0;mask<maxMask;mask++){let J=[1,...Array.from({length:q-2},(_,i)=>i+2).filter((x,i)=>mask>>i&1)],B=Array.from({length:q-1},(_,i)=>i+1).filter(x=>gcd(x,q)==1).map(x=>J.includes(x)?x+q:x);let b=Math.min(...B);for(let k=b;k<=b+1;k++){let S=[...Array.from({length:q-1},(_,i)=>i+1),...J.map(j=>q+j),q*k].sort((a,b)=>a-b),r=max(S);if(r.b*(q*k+b)!==r.d*k||r.multi)throw Error(JSON.stringify([q,b,J,k,r]));}}}
for(let q=3;q<=20;q++)for(let b0=1;b0<q;b0++)if(gcd(q,b0)===1){let a=1;while(a*b0%q!==1)a++;for(let boost=0;boost<=1;boost++){let b=b0+boost*q,c=(a*b-1)/q;for(let k=1;k<=5;k++){let D=q*k+b,p=a*k+c;for(let v=1;v<2*q;v++){if(v===q||v>q&&v-q===b0&&!boost)continue;let r=v*p%D;if(r<k||r>D-k)throw Error([q,b0,boost,k,v,p,D,r]);}}}}
```

Connections: [actual affine lattice-distance compiler](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCResidueLiar.lean), [multifold ladder](https://github.com/eliottcassidy2000/math/commit/25152c0675f774613cf315e7a6806600655e5852), [four-column prime-gap reset](https://github.com/eliottcassidy2000/math/commit/bd515ee0e7cce81083ec610bda1bdf8e5f2d1107) (retaining the marked column is the analogy, not a Gilbreath inference). The peer's [third-tail left-gap counterexample](https://github.com/eliottcassidy2000/each-problem/commit/14bc6115bafd5a3d181473b75ffd3e6362dd002c) illustrates why the bounded near-core gate hypothesis matters. No general LRC, no optimal bound when k<b*, and no new Lean verification claimed.
