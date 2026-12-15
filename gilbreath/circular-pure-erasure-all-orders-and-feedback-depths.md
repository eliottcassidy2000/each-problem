# Pure-erasure circular verdicts: every order and every feedback depth

Contract the verdict region to 2m alternating circular runs. A report asks membership in a circular interval; repeats are allowed. There are D−1 marked erasures and no lies. Let T_h(m,D) be the worst-case minimum number of reports in at most h batches. Then the **exact unrestricted recurrence** is
```
T_1(m,D) = mD,     T_h(m,0) = 0,
T_h(m,D) = min_{0≤t≤mD} [ t + max(
  T_(h−1)(m, max(D−t,0)),
  max_{1≤j<m} T_(h−1)(ceil(j/2), max(D−floor(t j/m),0))
)].
```
Here t is an integer, and an absent or out-of-budget adversary branch contributes zero. In particular the balanced diametric opening is optimal for **each** prescribed opening length. This composes [the exact two-batch arc argument](https://github.com/eliottcassidy2000/each-problem/commit/84394a1b27a550246d697ae40ff3196765262bd6), not just its two extreme arc lengths.

## Exact recursion

For a first batch of t reports, erasing all t leaves the full problem with D−t whenever feasible. For each j, average the number of nonconstant opening reports over the 2m translated arcs of j+1 consecutive runs. An interval report has at most two transition boundaries, each internal to exactly j such arcs. Some arc costs at most floor(tj/m) erasures to keep fully live. Erase precisely its nonconstant reports and give the common values for the rest. The restricted arc, after closing its circular order and merging equal-verdict ends if needed, has 2ceil(j/2) alternating runs. Every allowed continuation restricts to an interval strategy on that circle. Thus the corresponding term is a lower bound even if the transcript leaves additional runs outside the arc.

Conversely put a balanced floor-difference sequence of t copies on the m diametric queries. If no reply arrives, use the optimal smaller-batch strategy on the full circle. Otherwise one reply restricts the survivors to a half-circle of at most m runs. If their extreme positions span j internal gaps there, all the j associated diametric types are different and must have been erased in their entirety; their combined multiplicity is at least floor(tj/m) by telescoping the balanced sequence. The survivor set has at most 2ceil(j/2) alternating runs on its induced circle; it may have fewer. Its optimal smaller-batch strategy lifts to the original interval menu (a circular arc across the induced seam lifts through the complement of the live half). Monotonicity in distance and number of alternating runs gives the claimed upper bound. The same induction works for m=1, where the inner max is absent. The search range allows using only one batch and any t>mD cannot improve the optimum.

## Sharp leading coefficient at any fixed feedback depth

For fixed m,h, let c_h(m) be the leading coefficient as D tends to infinity. Rounding t and the residual distances changes the recurrence only by O_(m,h)(1), by induction on h. In particular T_h(m,D)=c_h(m)D+O_(m,h)(1). The exact coefficient is the minimum of
```
x + max( c_(h−1)(m)·(1−x)_+ ,
         max_{1≤j<m} c_(h−1)(ceil(j/2))·(1−j x/m)_+ )
```
over x≥0, with c_1(m)=m. This is a piecewise-linear convex minimization for each m,h. For example c_2(5)=9/5, with both the one-gap and three-gap bounds tight at x=1; intersecting only two decreasing bounds gives a spurious answer.

For **fixed h and growing m**, there is a particularly simple leading law:
`c_h(m) ∼ (m/2^(h−1))^(1/h).`
The asymptotically optimal first batch has 1/h of the total worst-case leading budget. This recovers sqrt(m/2) for two batches and gives cube-root (m/4)^(1/3) for three.

To see this, suppose c_(h−1)(m)∼C m^β with β=1/(h−1). Trial x of order m^(1/h) gives an objective of that order, using c_(h−1)(j)≤const·j^β. Any optimizing x is bounded above on that scale by its own cost. It is bounded away from zero on that scale too: for x=o(m^(1/h)), take j of order m/max(x,1) with jx/m≤1/2 and j<m. Then the associated continuation is of order (m/max(x,1))^β, larger than m^(1/h). Thus write x=y m^(1/h) with y in a positive compact interval. The all-erased term now vanishes. Set z=jx/m; maximizing over these j amounts asymptotically to maximizing z^β(1−z) on [0,1]. Uniformity for z bounded away from zero follows from the induction asymptotic, and small z has negligible contribution by the bound const·j^β. The maximum is at z=1/h and has value h^(−β)(h−1)/h. Dividing the objective by m^(1/h) leaves
`y + C (2h)^(-β) (h−1)/h · y^(-β).`
At the minimizer the continuation equals (h−1)y. The new leading constant C_new therefore obeys C_new^h=C^(h−1)/2. Starting from C_1=1 gives C_h=2^(-(h−1)/h). This takes D large first at fixed m,h; it does not assert a uniform joint limit in D,m,h.

## Replay
```js

function cost(m,D,R,M=new Map()){
 if(!D||!m)return 0;if(m===1)return D;if(R===1)return m*D;
 const key=[m,D,R].join();if(M.has(key))return M.get(key);
 let best=m*D;
 for(let t=0;t<best;t++){
  let tail=cost(m,Math.max(0,D-t),R-1,M);
  for(let l=1;l<m&&t+tail<best;l++)tail=Math.max(tail,cost(Math.ceil(l/2),Math.max(0,D-Math.floor(t*l/m)),R-1,M));
  best=Math.min(best,t+tail);
 }
 M.set(key,best);return best;
}
function asym(N,R){
 let prev=Array.from({length:N+1},(_,i)=>i);
 for(let r=2;r<=R;r++){
  const out=[0,1]; 
  for(let m=2;m<=N;m++){
   const f=x=>{let y=Math.max(0,prev[m]*(1-x));for(let l=1;l<m;l++)y=Math.max(y,prev[Math.ceil(l/2)]*(1-l*x/m));return x+y;};
   let a=0,b=prev[m];
   for(let i=0;i<45;i++){const x=(2*a+b)/3,y=(a+2*b)/3;if(f(x)>f(y))a=x;else b=y;}
   out[m]=f((a+b)/2);
  }prev=out;
 }
 return prev[N];
}

const want=[[24,16,15,14,14],[36,18,16,15,14],[48,20,17,15,15],
            [60,22,18,16,16],[72,24,18,16,16]];
for(let m=2;m<=6;m++){
 const a=Array.from({length:5},(_,i)=>cost(m,12,i+1));
 if(String(a)!==String(want[m-2]))throw Error(a);
 console.log(2*m,a);
}
```

This is for reusable interval reports under *pure marked erasures*. It is not a mixed-lie result, a guarantee about a restricted physical label bank, or a statement about the distribution of primes.
