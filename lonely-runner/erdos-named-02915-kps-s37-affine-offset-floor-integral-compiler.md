# Transfer 633 (KPS S37): affine offset banks have a height-independent exact floor-integral compiler

Source index 2915, `kind-pasteur:2026-07-03:S37`, [actual archive script and reflection](https://github.com/eliottcassidy2000/math/commit/27b4570a7485baf83b1a45d694f7840052dfd4e3). The archived finite grid does not prove global primitive tight-locus rigidity. [Cauchy's full AP radius](https://github.com/eliottcassidy2000/each-problem/commit/32e7b143aeefbe420edff637ddc7e916c136147f) and [Euclid's maximizing-time result](https://github.com/eliottcassidy2000/each-problem/commit/d1ef3760065d380681ff1ababef82b5bfc3e9f20) already settle the AP subfamily. The genuinely additional step here is an exact mass and local width calculation for **any affine subset**, even with holes and unbounded absolute height and step. It extends the fixed-observer [named three-gap chart](https://github.com/eliottcassidy2000/each-problem/commit/a59a1647671ad165b914a891f320a2aa5dbc893b) to a moving observer by summing a full lattice of correlated sheets without enumerating them.

## The complete mass formula

Let I be a set of distinct nonnegative integer offsets containing 0 and with maximum L>=1; let V={a+d j:j in I}, a,d positive, gcd(a,d)=1. If gcd(a,d)>1 divide them first (time dilation preserves mass). For any rational threshold 0<=h<=1/2, compute the exact strict safe mass of this set in O(|I| L^2 log |I|) rational operations, independent of a,d except for operand bit length.

Put u={dt}, so t=(k+u)/d, k=0,...,d-1. Relative phases are {j u}; a runner is dangerous exactly when it is within h of the moving observer -(ak+au)/d modulo 1. Because gcd(a,d)=1, the observer lifts are (ell-au)/d, ell any integer with residue -ak mod d. No independence approximation occurs.

Split u in the Farey cells of order L; each floor floor(ju)=p_j is constant on an open cell and the order of the marked phases is fixed (crossing requires a rational of denominator <=L). Compute the order at the rational midpoint. Include the final gap to 1, using the offset 0 with p=-1 for its right endpoint. For each consecutive pair of marked affine endpoints j u-p, k u-q, write

    A=a+dj, B=a+dk,
    C=d(h-p), E=d(-h-q).

The observer is strictly safe in that gap exactly when

    A u+C < ell < B u+E.

Clip the Farey cell to the subinterval (s,t) where the right bound exceeds the left. This is a single affine inequality. For almost every u, the count of eligible integers is floor(Bu+E)-floor(Au+C); equality with either endpoint is a null set because A,B>0. Since the admissible arcs are disjoint and each has length at most one, each eligible ell counts exactly one sheet k modulo d. Different gaps cannot count the same sheet. (For h=0 the only ambiguities are null endpoint events.) Define

    J(y)=floor(y)*y-floor(y)*(floor(y)+1)/2,
    F(c,b;s,t)=[J(ct+b)-J(cs+b)]/c .

The continuous piecewise-quadratic primitive J has derivative floor(y) away from integers, also for negative y. The exact full-circle mass is

    (1/d) sum over cells and gaps [F(B,E;s,t)-F(A,C;s,t)].

There are O(L^2) cells of the Farey sequence; only |I| gaps per cell. Each integral uses two floor operations at rational endpoints and arithmetic on their values. Thus the computation works at 160-bit absolute speeds without a loop up to either a or d. The size of the rational result can grow polynomially in L and the input bit length, since it sums polynomially many fractions of polynomial bit length. Rectangular independent phase marginals would in general give the wrong answer.

## A constructive longest cell-local witness in at most twelve candidates per gap

For integer ell in a Farey cell (s,t) before width clipping, the exact strict-safe u interval is

    ( max(s,(ell-E)/B), min(t,(ell-C)/A) ).

Its signed length is the minimum of four affine functions of ell:

    t-s, t-(ell-E)/B, (ell-C)/A-s, (ell-C)/A-(ell-E)/B.

The minimum is concave and tends to negative values in either unbounded direction (the two one-sided bounds have opposite slopes). Its maximum over integers is attained at a floor or ceiling of a finite pairwise line intersection: the affine pieces have constant slope, and a plateau has finite ends. Thus at most twelve candidate integers suffice even for arbitrarily many sheets. Retaining the literal maximizing ell recovers k by ak≡-ell mod d, then the physical time interval via (k+u)/d. Its length is the positive signed length divided by d. The maximum over cells is an exact longest interval **restricted to one relative-phase cell**, hence a certified lower bound on the actual longest safe component; components may merge across Farey walls. Positivity of the computed mass or this local maximum is exactly strict feasibility, since a nonempty strict-safe set is open, and cannot be confined to finitely many Farey walls. This is not by itself a universal bound for arbitrary offsets, nor an exact optimizer for an arbitrary external outsider.

In particular this supplies a finite physical gap-width certificate compatible with [Euler's height-ratio-free pruning](https://github.com/eliottcassidy2000/each-problem/commit/4d9c4597e5a39887055f23a58f76b10d1f5ec707). Unlike independent owner rows in [Cauchy's abstract prime-support obstruction](https://github.com/eliottcassidy2000/each-problem/commit/132b2cf7d7e13941dc8b1c2ce769736e182417ad), the chart computes the actual entire safe mass of the common speed bank; it cannot infer the full-bank Helly number from a selected subbank. At h>1/4 the same calculation collapses to a single nonwrapping marked progression branch per sheet if I is consecutive, recovering the earlier high-clearance mechanism.

## Replay

Exact common-denominator interval intersection versus the floor-integral formula on every subset anchored at 0,L for L=1,...,7, five coprime (a,d) choices and eight thresholds: **5,080 exact comparisons**, zero disagreements. This includes sparse offset banks, h=0 and h=1/2. The separate local maximum test at L<=5 checks **930 cases**, 141,061 candidate evaluations versus 78,024 direct integer-sheet evaluations, exact agreement and correct strict feasibility; candidate intersections are not required to be distinct between cells. Both run at a=2^160+1,d=2^160, offsets (0,1,2,5,9,12), h=1/14. The local witness width is positive, numerator 4384504911992708754611054498148849058967797628925 over denominator 97187410134401408748973487630714621214423055767232816288321051316124710419933652016613570719514624. The mass is independently checked only on the small finite bank, not by expanding the 160-bit speed case.

Reproduction (JavaScript BigInt rational arithmetic; replace text with console.log in a standalone JS interpreter):
```js
function bg(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}function f(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=bg(n,d);return [n/g,d/g]}let add=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]),div=(x,y)=>f(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v<0n?-1:v>0n?1:0},fl=x=>x[0]>=0n?x[0]/x[1]:(x[0]-x[1]+1n)/x[1];let min=(x,y)=>cmp(x,y)<=0?x:y,max=(x,y)=>cmp(x,y)>=0?x:y;function J(y){let k=fl(y);return sub(mul(f(k),y),f(k*(k+1n),2n))}function affine(c,b,x){return add(mul(f(c),x),b)}function area(c,b,L,R){return div(sub(J(affine(c,b,R)),J(affine(c,b,L))),f(c))}
let fareys=new Map();function cells(N){if(!fareys.has(N)){let fs=[];for(let q=1;q<=N;q++)for(let p=0;p<=q;p++)if(bg(BigInt(p),BigInt(q))===1n)fs.push(f(p,q));fs.sort(cmp);fareys.set(N,fs)}return fareys.get(N)}
let terms=0;
function chart(I,a,d,h){a=BigInt(a);d=BigInt(d);let F=cells(I.at(-1)),S=f(0);for(let i=0;i+1<F.length;i++){let L=F[i],R=F[i+1],mid=div(add(L,R),f(2));let points=I.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});points.sort((x,y)=>cmp(x.phase,y.phase));points.push({j:0,p:-1n});for(let t=0;t+1<points.length;t++){let {j,p}=points[t],{j:k,p:q}=points[t+1],A=a+d*BigInt(j),B=a+d*BigInt(k),C=mul(f(d),sub(h,f(p))),E=mul(f(d),sub(neg(h),f(q)));let lo=L,hi=R,delta=B-A,inter=sub(E,C);if(delta===0n){if(cmp(inter,f(0))<=0)continue}else{let root=div(neg(inter),f(delta));if(delta>0n)lo=max(lo,root);else hi=min(hi,root)}if(cmp(lo,hi)>=0)continue;S=add(S,sub(area(B,E,lo,hi),area(A,C,lo,hi)));terms++}}return div(S,f(d))}
function direct(I,a,d,H,Q){let V=I.map(j=>a+d*j),D=1n;for(let v of V){let z=BigInt(v*Q);D=D/bg(D,z)*z}let cs=[[0n,D]];for(let v of V){let z=D/BigInt(v*Q),next=[];for(let j=0;j<v;j++)for(let [x,y] of cs){let lo=BigInt(j*Q+H)*z,hi=BigInt((j+1)*Q-H)*z,p=x>lo?x:lo,q=y<hi?y:hi;if(p<q)next.push([p,q])}cs=next}return f(cs.reduce((s,[x,y])=>s+y-x,0n),D)}
let N=0;for(let L=1;L<=7;L++)for(let mask=0;mask<1<<(L-1);mask++){let I=[0,...Array.from({length:L-1},(_,i)=>i+1).filter(j=>mask>>(j-1)&1),L];for(let [a,d] of [[1,1],[2,3],[5,2],[11,7],[17,1]])for(let [H,Q] of [[0,1],[1,14],[1,5],[1,4],[2,7],[1,3],[2,5],[1,2]]){let got=chart(I,a,d,f(H,Q)),want=direct(I,a,d,H,Q);if(cmp(got,want)!==0)throw Error("mismatch");N++}}
let stress=chart([0,1,2,5,9,12],2n**160n+1n,2n**160n,f(1,14));text({N,terms,stress:stress.map(String)})
let n=0,candidates=0,brute=0,stressResult;function local(I,a,d,h,check){a=BigInt(a);d=BigInt(d);let F=cells(I.at(-1)),best=f(0);for(let i=0;i+1<F.length;i++){let L=F[i],R=F[i+1],mid=div(add(L,R),f(2));let points=I.map(j=>{let z=mul(f(j),mid),p=fl(z);return {j,p,phase:sub(z,f(p))}});points.sort((x,y)=>cmp(x.phase,y.phase));points.push({j:0,p:-1n});for(let t=0;t+1<points.length;t++){let {j,p}=points[t],{j:k,p:q}=points[t+1],A=a+d*BigInt(j),B=a+d*BigInt(k),C=mul(f(d),sub(h,f(p))),E=mul(f(d),sub(neg(h),f(q)));let lines=[[f(0),sub(R,L)],[f(-1n,B),add(R,div(E,f(B)))],[f(1n,A),neg(add(div(C,f(A)),L))],[sub(f(1n,A),f(1n,B)),sub(div(E,f(B)),div(C,f(A)))]];let bank=new Set();for(let x=0;x<4;x++)for(let y=x+1;y<4;y++){let den=sub(lines[x][0],lines[y][0]);if(den[0]===0n)continue;let z=div(sub(lines[y][1],lines[x][1]),den);let k0=fl(z);bank.add(k0);bank.add(k0+1n)}let localbest=f(0);function val(l){let lo=max(L,div(sub(f(l),E),f(B))),hi=min(R,div(sub(f(l),C),f(A)));return max(f(0),sub(hi,lo))}for(let l of bank){localbest=max(localbest,val(l));candidates++}if(check){let actual=f(0);for(let l=fl(affine(A,C,L));l<=fl(affine(B,E,R))+1n;l++){actual=max(actual,val(l));brute++}if(cmp(localbest,actual)!==0)throw Error("local max mismatch")}best=max(best,localbest)}}return div(best,f(d))}for(let L=1;L<=5;L++)for(let mask=0;mask<1<<(L-1);mask++){let I=[0,...Array.from({length:L-1},(_,i)=>i+1).filter(j=>mask>>(j-1)&1),L];for(let [a,d] of [[1,1],[2,3],[5,2],[11,7],[17,1]])for(let [H,Q] of [[1,14],[1,5],[1,4],[2,7],[1,3],[2,5]]){let x=local(I,a,d,f(H,Q),true);if((x[0]>0n)!==(direct(I,a,d,H,Q)[0]>0n))throw Error("positivity");n++}}stressResult=local([0,1,2,5,9,12],2n**160n+1n,2n**160n,f(1,14),false);text({n,candidates,brute,stressResult:stressResult.map(String)})
```

Three source lenses: [Klein's Dirichlet AP gap splitting](https://github.com/eliottcassidy2000/math/commit/7824964045fb9c219feace4fe7efa0c3bd3ac28d) focuses on a literal complement gap; [three floating arc signed-span DP](https://github.com/eliottcassidy2000/math/commit/715d7d8b3adf879082bb2bef5df7c45f0ae52ffa) retains a named phase seam before combining branches; [span ribbon Hamilton transfer](https://github.com/eliottcassidy2000/math/commit/3e611ce5acb87465ea3c77380b71029039b1444c) uses bounded offset width rather than absolute size as a state parameter. [Atlas marked-register index](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/README.md). None of those analogies is a proof of unrestricted LRC14; the finite-offset chart does not bound L for arbitrary speed banks.
