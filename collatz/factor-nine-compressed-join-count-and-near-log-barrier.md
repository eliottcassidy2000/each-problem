# Factor-nine adjacent joins: compressed exact time-33 census and a near-logarithmic obstruction

Inputs: [Gauss's uniform affine join bank](https://github.com/eliottcassidy2000/each-problem/commit/5b2df6899b0d86a77c95d0d407d52f4972452a71) and [Euler's asynchronous slope rigidity](https://github.com/eliottcassidy2000/each-problem/commit/36282e535d77714c85462f2cab7a3e13ea7dc442), with the older [Haar coalescence clock](https://github.com/eliottcassidy2000/math/commit/761f3df8e9ec81214061f4e8227ab40b93959d23). Here we quantify a limitation of trying to cover the physical first-hit shell merely by joining its adjacent pair within the available binary prefix. This is not a nonconvergence result.

For M=1+4k, after two shortcuts the pair M-1,3M-1 becomes (k,9k+2). At any synchronous time the two affine rows on each dyadic cylinder have slopes that are powers of three. Orient them so the second is y=3^r x+c with r>=0; if r=0, swap to make c>=0. The next parity e of x is a fresh independent fair bit in this cylinder: its coefficient in the cylinder parameter is odd, hence splitting the parameter makes the parity exactly fair. The update table is
    c even, e=0: (r,c/2)
    c even, e=1: (r,(3c+1-3^r)/2)
    c odd,  e=0: (r+1,(3c+1)/2)
    c odd,  e=1,r>0: (r-1,(c-3^(r-1))/2)
    c odd,  e=1,r=0: (1,(1-3c)/2)
then take |c| if r=0. Absorb (0,0). These formulas follow by applying the literal shortcut separately to x and y; the affine relation remains exact. Swapping changes which row supplies the fresh parity but not its fairness. Thus the state (r,c), not the entire cylinder history, is enough to count synchronous uniform affine joins. It does NOT preserve the individual residue labels.

From (2,2), at total shortcut times 20,30,31,32,33 the total surviving state counts and cumulative joined eligible residue counts are respectively
    time  states       joins     eligible
    20    9142          30177    2^18
    30    817403     41491901    2^28
    31    1289593    84743802    2^29
    32    2037245   172911376    2^30
    33    3220180   352488422    2^31
The last is 16.414021234959364% of the original eligible M=1 mod4 class. The full Gauss count at time20 is recovered. Exact V8 integer replay (intermediate numerators checked for safe integer range):
```js
let maps=[new Map(),new Map(),new Map([[2,1]])],hits=0;
let powers=Array.from({length:36},(_,i)=>3**i);
for(let t=1;t<=31;t++){
 let ns=Array.from({length:t+3},()=>new Map()),h=0;
 function add(r,c,w){
   if(r===0){c=Math.abs(c);if(c===0){h+=w;return}}
   if(!Number.isSafeInteger(c))throw Error("unsafe");
   let m=ns[r];m.set(c,(m.get(c)||0)+w);
 }
 for(let r=0;r<maps.length;r++)for(let [c,w] of maps[r]){
   if(3*Math.abs(c)+1+powers[r]>Number.MAX_SAFE_INTEGER)throw Error("numerator unsafe");
   if(c%2===0){add(r,c/2,w);add(r,(3*c+1-powers[r])/2,w)}
   else {add(r+1,(3*c+1)/2,w);if(r)add(r-1,(c-powers[r-1])/2,w);
         else add(1,(1-3*c)/2,w)}
 }
 hits=2*hits+h;maps=ns;
 if(t===18||t>=28)console.log(t+2,hits,maps.reduce((a,m)=>a+m.size,0));
}
```

## A quantitative obstruction even including all isolated asynchronous roots

At times where c is odd and r>0 the slope-gap r moves by +/-1 with equal probability; otherwise it stays. The next parity bit is fair conditional on the entire earlier history, including the event that c is now odd. Thus the embedded jump clock up to its first zero is an ordinary simple symmetric walk started at 2. Any affine join must have r=0 first. By time t there have been at most t jumps. Extend the jump bits by independent fair bits if necessary: probability of no simple-walk hit in the first t jumps is a lower bound on the actual cylinder survival probability. Reflection at zero gives
    P_2(tau_0>t)=P(-1<=S_t<=2) ~ 2 sqrt(2/pi) t^(-1/2).
This uses neither an assumption about eventual Collatz convergence nor a theorem that the full join walk is recurrent. In particular the uniform affine join bank necessarily leaves at least this much Haar mass undeclared at time t.

Let the shell be M in [2^K,2^(K+1)), odd and coprime to 3, with M=1 mod4. Choose T=K-ceil(4 log_2(K+1)) (for large K). There are exactly 2^(K-T) representatives of each residue mod2^T in the shell, and at least (2/3)2^(K-T)-1 of them avoid 3. Thus the uniform cylinders still unjoined by T supply >=c 2^K/sqrt(K) actual candidates. On each modulus-2^T residue class, the two arms at each i,j<=T are affine linear functions of M. Identical affine functions require i=j by unique factorization of slopes, and are already accounted for. If these two functions are distinct, an equality is possible at at most one M (or none if parallel). Hence *all* exceptional isolated roots with either time <=T (here both i,j<=T) number at most (T+1)^2 2^(T-2)=O(2^K/K^2). Deducting every such possible physical join still leaves
    Omega(2^K / sqrt(K))
primitive M unresolved by this direct adjacent-pair bank in the shell. In particular its unresolved harmonic mass is Omega(K^(-1/2)), not summable. This is a genuine obstruction to a proof strategy based solely on testing both direct adjacent forward clocks up to almost the full binary length; more residue-class tests at those clocks cannot remove it. It does not show the remaining numbers are counterexamples, nor exclude longer clocks, joins mediated through other members of the ray, or alternative semantic certificates. This complements [the long negative-shadow no-join families](https://github.com/eliottcassidy2000/each-problem/commit/15aa9145e7b03c160b7515b276a05aa4b9882e60): those exhibit long individual obstructions, whereas the slope-gap walk proves a positive shell allocation lower bound.

Three additional archive lenses: [nine-digit negative-shadow policy](https://github.com/eliottcassidy2000/math/commit/84e232fc2a3a7b8a2828325d0dea21920ac39319) shows the value of retaining a small literal arithmetic state; [palindrome affine carry rule](https://github.com/eliottcassidy2000/math/commit/0957ebf16a6f92d330282a0883c37604a2a08eaa) motivates dropping redundant prefixes after capturing slope and intercept; [two-hop tournament profile](https://github.com/eliottcassidy2000/math/commit/51593f6ae98028bc68b6352e13f3d87e7ae2c3d3) illustrates why a count-only quotient must not be substituted for the marked reconstruction. These are parallel mechanisms, not assumptions of the proof.
