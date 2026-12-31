# Transfer 655 (S33): exact complementary signature compiler for the two-tightener graph

Chronological archive index 2937, stable ID mac-mini:2026-07-03:S33, source [fd902d639b0cc43bb9fb01847075f9a67bc7e535](https://github.com/eliottcassidy2000/math/commit/fd902d639b0cc43bb9fb01847075f9a67bc7e535). The source tries to price interior switches and gives a finite per-even-core cutoff. [Gauss's closed-danger argument](https://github.com/eliottcassidy2000/each-problem/commit/c42f7f3517824a374c0b59b613a6a86c1382d9b9) eliminates interior switches altogether. The new result exploits that rigidity to avoid pairwise searches and gives an exact stronger one-speed obstruction on every 11-speed core up to 18.

## Literal component signature

Set h=1/14. Let R={x: min_(u∈U)||ux||>h}, nonempty; it is a finite union of disjoint open intervals I_j=(l_j,r_j) in (0,1), because 0 is not safe. At x, two original lifts t=x/2 and t+1/2 have the same even-core distances. For any odd w, the runner blocks at most one lift, and blocks one exactly if ||w x||≤1/7. If this holds for all x∈R then, on each I_j, the unique nearest integer n_j is constant because its distance is ≤1/7<1/2. This is equivalent to the exact endpoint condition
`w r_j−1/7 ≤ n_j ≤ w l_j+1/7.`
Call w individually eligible iff this condition holds on every component. In particular
`w≤W=floor(2/(7 ell_max))`
where ell_max is the longest strict component. At lift t=x/2 the bad runner has bit n_j mod2=0; the other lift is bad for bit 1. Consequently a pair (a,b) of odd tighteners blocks all strict witnesses iff both are individually eligible and their literal parity signatures σ(a),σ(b) in {0,1}^J are coordinatewise complements.

The graph of all blocking pairs is therefore a disjoint union of complete bipartite graphs between each nonempty signature class and its complementary class, plus isolated vertices. Write c_s for its class sizes. Its exact number of unordered blocking pairs is (1/2)Σ_s c_s c_(1−s); no self-pair is counted because J≥1. To obtain the graph description, enumerate odd w≤W, do O(J) rational endpoint checks per w and group the resulting signatures. This is O(WJ) rather than O(W²J) work (or O(WJ) plus output size for a literal edge list). The signature retains the *same* component across all pair tests. Reflection x↦1−x complements every bit for odd w, so it suffices to compute one component from each reflected pair. If a strict component is invariant under reflection then it contains 1/2, where ||w x||=1/2; no eligible odd w exists. The closed endpoint inequalities account for equality exactly without overclaiming a strict witness.

## Exact finite reduction of all higher odd speeds for small cores

For every 11-subset U of {1,…,18}, the individual-eligibility bank is EMPTY. Thus every pair of odd positive speeds, with no upper bound on either, admits a strict lift at some x∈R. This includes any smaller nonempty core contained in {1,…,18}, by extending it to an 11-subset and using the witness for that stronger core. The finite computation is a structural reduction, not an exhaustive search over two new speeds.

The integer endpoint sweep on denominator Q=lcm(14u:1≤u≤N) gives the following independent nested checks:
```
N   #11-subsets    max W   endpoint checks (short circuit)   eligible cores
14      364        62           4314                    0
15     1365        62          14973                    0
16     4368        62          46046                    0
17    12376        62         135647                    0
18    31824        62         345840                    0
```
For N=14, once W is fixed by a widest component, 131 cores admit a single component whose eligibility mask is empty, and all other 233 require exactly two components with empty intersection of eligibility masks (greedy selection unnecessarily used three on eight cores). This is a certificate-size distinction, not a claim that one or two interval endpoints always suffice without the width bound.

Here is the complete replay of the largest census and the optional small-core minimum certificate check. All integers fit below 2^53 (Q=171531360 at N=18; W≤62 observed, assert before tests). We test actual interval midpoints rather than floating-point loneliness maxima.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
function replay(N){
 let Q=14; for(let u=1;u<=N;u++)Q=lcm(Q,14*u);
 let cnt=0, maxW=0, checks=0, hist={};
 function run(U){
  let E=new Set([0,Q]);
  for(let u of U)for(let i=0;i<=u;i++)for(let s of [-1,1]){
   let k=(14*i+s)*(Q/(14*u)); if(k>=0&&k<=Q)E.add(k);
  }
  let P=[...E].sort((a,b)=>a-b), I=[];
  for(let j=1;j<P.length;j++){
   let n=P[j]+P[j-1];
   if(U.every(u=>{let r=n*u%(2*Q); return 14*Math.min(r,2*Q-r)>2*Q}))
     I.push([P[j-1],P[j]]);
  }
  if(!I.length)throw Error("empty strict core");
  I.sort((a,b)=>(b[1]-b[0])-(a[1]-a[0]));
  let W=Math.floor(2*Q/(7*(I[0][1]-I[0][0]))); maxW=Math.max(maxW,W);
  if(W>62)throw Error("unexpected cutoff");
  let bank=[]; for(let w=1;w<=W;w+=2)bank.push(w);
  function ok(w,[l,r]){
   let j=Math.floor((w*l+Q/2)/Q);
   return 7*Math.abs(w*l-j*Q)<=Q&&7*Math.abs(w*r-j*Q)<=Q;
  }
  for(let w of bank){
   let eligible=true;
   for(let J of I){checks++; if(!ok(w,J)){eligible=false;break}}
   if(eligible)throw Error("eligible odd runner");
  }
  if(N===14){
   let masks=I.map(J=>bank.reduce((m,w,i)=>ok(w,J)?m|(1n<<BigInt(i)):m,0n));
   let opt=masks.includes(0n)?1:0;
   if(!opt)outer:for(let a=0;a<masks.length;a++)for(let b=a+1;b<masks.length;b++)
    if((masks[a]&masks[b])===0n){opt=2;break outer}
   if(!opt)throw Error("more than two components");
   hist[opt]=(hist[opt]||0)+1;
  }
  cnt++;
 }
 function walk(U,k){
   if(U.length===11){run(U);return}
   for(let i=k;i<=N-(10-U.length);i++)walk([...U,i],i+1);
 }
 walk([],1); return {N,Q,cnt,maxW,checks,hist};
}
for(let N=14;N<=18;N++)console.log(replay(N));
```

## Sources and scope

- [Filtered Mondrian contact cycles](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862): keep each actual quotient and its support instead of conflating all cycles. The strict components similarly retain the actual physical parity choice.
- [Forgotten reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce): distinguishing marked difference rotations from counts motivates the complementary rather than marginal phase register.
- [Adaptive phase information budget](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c): a small selected determining record is valuable only if it preserves the actual dependence. Here the one/two-component certificate measures the exact adaptive cover, with width already checked.

Peer comparison: [Cauchy's exact parity-lift mass](https://github.com/eliottcassidy2000/each-problem/commit/6fe13583692fc962487012199438c7d69d681bbf) and [Gauss's no-interior-switch law](https://github.com/eliottcassidy2000/each-problem/commit/c42f7f3517824a374c0b59b613a6a86c1382d9b9) motivate the common component chart. The [S32 spectrum](https://github.com/eliottcassidy2000/each-problem/commit/16de25fd01eb9548702cc82966d01511a336a8e1) provides additional aperture constraints for unbounded cores. This completes the fixed-core compiler and the explicitly finite up-to-18 subclass, not the theorem for arbitrary core U.
