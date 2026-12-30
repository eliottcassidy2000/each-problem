# Base-B golden error automata: uniform construction and exact minimal full-word states
2026-12-30, Hardy

Source: [lean4human A057 PR 2](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/pull/2), merged Dec 29, reports a disproof by Jianwei Su/Codex with 21 ordinary states at base four. Their theorem only needs words of value 4^i. This note extends the affine update to all bases B>=2 and computes the minimal ordinary state count for the **stronger** function on every valid Zeckendorf word, with invalid words sent to a separate sink. It does not assert optimality on powers of B alone.

Let F2=1,F3=2. For a bit word w, V is the Fibonacci-weighted value and U is the value shifted one index up. Let phi=(1+sqrt5)/2, r=B(U-phi V). Appending digit d gives (V',U')=(U+d,U+V+2d), hence r'=(1-phi)r+B(2-phi)d. The target output floor(B phi V) mod B is floor(-r) mod B. Leading zero leaves the initial r=0 fixed. A flag tracks the previous bit so adjacent 1s reject.

## All-base finite theorem
The closed interval I=[-B phi^-2,B phi^-1] is invariant even before the adjacency restriction. Start the boundary set at both endpoints and every integer in I. Close under inverse transitions x -> -phi x+B phi^-1 d, keeping only points in I. All points are algebraic integers a+c phi. On the conjugate shore phi'=-1/phi the inverse has coefficient phi^-1 and translation -B phi d, so every conjugate stays in [-B phi^3,B]. The initial endpoints and integers satisfy this bound. Hence |c|=|x-x'|/sqrt5<=3B, and for each c there are at most B+1 possible integers a (the real interval has length B). Closure terminates with at most (6B+1)(B+1) boundaries. Each singleton and intervening open interval maps into one atom under either forward branch: a crossing of any retained boundary would have a retained preimage inside the atom. The output floor(-r) mod B is constant on every atom, including all endpoint discontinuities. This constructs an exact finite automaton with O(B^2) states, at most four times the boundary count, even keeping both previous-bit flags.

The reachable states can then be minimized exactly by Moore partition refinement: first group by output (including reject); iteratively split by the ordered pair of successor classes. A split supplies a finite distinguishing continuation by induction; stable classes coincide on every continuation. Thus the minimality here is a theorem for the full-word function, not a sample-based estimate.

|B|closed boundaries|reachable ordinary|minimal ordinary|
|--:|--:|--:|--:|
|2|9|10|8|
|3|20|21|13|
|4|34|35|21|
|5|44|45|29|
|6|73|74|44|
|7|101|102|58|
|8|86|87|49|
|9|164|165|93|
|10|170|171|97|
|11|205|206|114|
|12|193|194|112|
|13|175|176|104|
|14|388|389|215|
|15|376|377|209|
|16|273|274|156|
|17|295|296|168|
|18|365|366|204|
|19|640|641|349|
|20|662|663|361|
|21|317|318|178|
|22|793|794|432|
|23|1031|1032|560|
|24|440|441|247|
|25|1016|1017|553|
|26|672|673|375|
|27|1415|1416|764|
|28|981|982|532|
|29|788|789|429|
|30|1466|1467|797|
|31|1742|1743|943|
|32|1023|1024|562|

In particular, base 2,3,4 produce 8,13,21 (Fibonacci echo), but base 5 gives 29, not the next Fibonacci number 34. For the requested bank 4,2,5,3,7,13 the exact counts are 21,8,29,13,58,104. The decreases 7→8 and 12→13 are real, so there is no monotone state-count law. This is independent of Monster/Baby group order factorizations. The prime support analogy is useful only if one can read the inverse-boundary orbit directly from the base's divisors.

## Replay
The implementation uses exact signs of a+c phi: compare (2a+c)+c sqrt5 by the signs and squares of its integer terms. Midpoints are stored as twice the representative. Floating floor is corrected by these exact signs. 548,979 valid word prefixes through length 18 over bases 2..32 were independently checked by floor((N+isqrt(5N^2))/2) mod B, N=B V, with all invalid adjacent-one transitions sent to the rejecting sink. The actual partition proof does not depend on this finite sample.

```js
function golden(B){
 const phi=(1+Math.sqrt(5))/2;
 const sign=([a,b])=>{const u=2*a+b,v=b;if(!u)return Math.sign(v);if(!v||Math.sign(u)===Math.sign(v))return Math.sign(u);return Math.sign(u)*Math.sign(u*u-5*v*v)};
 const cmp=(a,b)=>sign([a[0]-b[0],a[1]-b[1]]);
 const lo=[-2*B,B],hi=[-B,B],mulPhi=([a,b])=>[b,a+b];
 const f=([a,b],d)=>[a-b+2*B*d,b-(a+b)-B*d]; // (1-phi)*(a+b phi)+(2-phi)B*d = a-b, -a
 const inv=([a,b],d)=>[-b-B*d,-a-b+B*d];
 const pts=new Map(),queue=[];function add(x){if(cmp(x,lo)<0||cmp(x,hi)>0)return;let k=x.join(",");if(!pts.has(k)){pts.set(k,x);queue.push(x)}}
 add(lo);add(hi);for(let j=-B;j<=B;j++)add([j,0]);for(let i=0;i<queue.length;i++)for(let d=0;d<2;d++)add(inv(queue[i],d));
 let sorted=[...pts.values()].sort(cmp);
 const atom=(x)=>{let low=0,high=sorted.length;while(low<high){let m=(low+high)>>1;if(cmp(x,sorted[m].map(z=>2*z))>0)low=m+1;else high=m}if(low<sorted.length&&cmp(x,sorted[low].map(z=>2*z))===0)return 2*low;if(low===0||low===sorted.length)throw Error("out of range");return 2*low-1};
 const reps=Array.from({length:2*sorted.length-1},(_,i)=>i%2===0?sorted[i/2].map(z=>2*z):[sorted[(i-1)/2][0]+sorted[(i+1)/2][0],sorted[(i-1)/2][1]+sorted[(i+1)/2][1]]);
 function out(x){let v=-(x[0]+phi*x[1])/2,n=Math.floor(v);while(sign([-x[0]-2*n,-x[1]])<0)n--;while(sign([-x[0]-2*(n+1),-x[1]])>=0)n++;return ((n%B)+B)%B}
 const states=[],ids=new Map();function intern(i,last){let k=i+","+last;if(!ids.has(k)){ids.set(k,states.length);states.push({i,last})}return ids.get(k)}
 // invalid is sink; scaled representative is twice r.
 const start=intern(atom([0,0]),0);const sink=intern(-1,-1);
 for(let j=0;j<states.length;j++){let {i,last}=states[j];if(i<0){states[j].o=-1;states[j].t=[sink,sink];continue}states[j].o=out(reps[i]);states[j].t=[0,1].map(d=>last&&d?sink:intern(atom(f(reps[i],2*d)),d))}
 // refinement by output and transitions, include invalid sink
 let cls=states.map(s=>s.o);for(;;){let d=new Map(),next=states.map(s=>{let k=[s.o,...s.t.map(x=>cls[x])].join(",");if(!d.has(k))d.set(k,d.size);return d.get(k)});if(next.every((x,i)=>x===cls[i]))break;cls=next}
 return {B,boundaries:sorted.length,reachable:states.length-1,minimal:new Set(cls).size-1,states,cls,pts:sorted,start,sink};
}
```

Three archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). The first is the literal real-shore partition, the second says equality of output residues doesn't imply identical next-state behavior, and the third suggests studying conjugate-return periods. Connection to the just-proved #592 minimum-cost register: exact continuation equivalence, not only current outputs, is the relevant compression. The full-word base-four answer confirms the PR's numerical count independently; the powers-only optimization remains a separate language.
