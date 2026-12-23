# S259 continuation — exact finite sum/product transport components and H0 death clocks

Status: all-order theorem for N≥256, not a Collatz or twin-prime proof. Cauchy's chronological math-source rotation, 137/5413. Source: [S259 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session259_arithmetic_graph_growth_20261111/SYNTHESIS.md), especially transport/RESEARCH.md §6 question 2. Source graph has nodes n≥5 and strict nonunit distinct-parent edges a+b→ab (2≤a<b). T_N is its induced prefix, and C_N is the weak component containing 5.

## Exact component theorem

For N≥256 put A=(N+4)/2 and B=(N+9)/3. The complete list of components other than C_N is:

* a singleton {s} for every prime or prime-square s with A<s≤N;
* a two-vertex edge {s,2s−4} for every prime or prime-square s with B<s≤A and s−2 prime.

Nothing else. These components are disjoint; all s are odd (the exceptional even prime and its square are outside the range). The listed pair's even member cannot be a source. Thus writing P(x)=# prime or prime-square integers ≤x and J(B,A)=# such s in (B,A] with s−2 prime, we have
`|C_N|=N−4−P(N)+P(A)−2J(B,A)`.
The source exception condition is a literal twin-prime test for prime s, not an independence heuristic.

## Proof

The old shift u=n−4 and a=2,4 lanes give the certified core n≤floor((N−4)/4)+4=floor(N/4)+3 (including all n≥5 in that range). For every strict factorization n=ab with 5≤a<b, a+b≤5+N/5≤floor(N/4)+3 for N≥256, by monotonicity of x+N/x on 5≤x≤sqrt(N). Thus these n are in the core component.

Every even n≤A is in C_N: outside the core it has strict parents 2,n/2 and sum n/2+2≤N/4+3. Every odd n≤B is also in C_N: outside the core n>67, use the a=3 transport to 3(n−3)≤N, then the alternative pair 6,(n−3)/2. Its sum (n+9)/2≤(N+36)/6≤floor(N/4)+3 for N≥256. This is a length-two detour into the old core. The pairs are distinct and legal throughout.

For any odd n>B or even n>A, unless it is prime, prime-square, or ap with p prime and a∈{2,3,4}, there is a strict factorization into two factors ≥5: choose the largest prime factor p≥5 and cofactor n/p (if the cofactor is exactly p the number is a prime square); a smaller cofactor is either 1,2,3,4. If every prime factor is 2 or 3, use 6 when both occur, 8 for pure powers of 2, or 9 for pure powers of 3. Here n>B≥88; the exceptional equal pairs 36,64,81 are excluded. All ap cases are handled as follows. For a=3 the parent p+3 is even and ≤A; for a=4 the parent p+4 is odd and ≤B; both are in C_N. For a=2 the parent s=p+2 is odd and ≤A. If s≤B or s is a nonsource, it is already in C_N (odd nonsource cases were handled above). Otherwise s is a source and the pair {s,2s−4} is exactly a listed exception.

Finally, a source s (prime or prime square) has no incoming edges. If s>A its least outgoing product 2s−4>N, so it is isolated. Otherwise if s>B only the a=2 outgoing edge is present, since a=3 gives 3s−9>N and larger a gives larger products. When s−2 is prime, 2s−4 has only the strict factor pair 2,s−2 and itself is >A (N≥256). Thus both vertices have no other neighbor. When s−2 is composite, 2(s−2) has a strict factorization with both factors ≥5: largest prime factor ≥5 has cofactor ≥6 (s−2 odd composite), necessarily distinct since the cofactor is even; if all prime factors ≤3 then 6 is valid with other parent sufficiently large. This product is in C_N, hence so is s. This establishes the exhaustive list with no probability assumption.

## Exact persistence and asymptotics

At any source birth s≥257 (so all later cutoffs are in theorem range), the extra H0 component born at s survives until
`d(s) = 2s−4 if s−2 is composite; d(s)=3s−9 if s−2 is prime.`
Indeed before the first product it is isolated; if the twin test passes, between the two thresholds it is a separate edge component. At the second threshold the alternative factor-six detour enters the core. All nonsources have incoming edges at birth. This describes all reduced H0 intervals born after 256, independent of coefficient field. The remaining early intervals can be read from the finite prefix at 256. It differs fundamentally from the multiplicand reachability barcode [m,2m) and its strict square corrections: here doubling comes with a shift and prime adjacency determines the threefold extension.

Without invoking prime asymptotics the formula is exact. By PNT and the classical two-linear-form Brun/Selberg upper sieve (e.g. [Ford, Sieve methods](https://ford126.web.illinois.edu/sieve2023.pdf), polynomial n(n−2)), J(B,A)=O(N/log²N+sqrt N), and P(N)−P(A)~N/(2log N). Hence N−4−|C_N|~N/(2log N). No lower bound for twins is used. In fact the number of separate edges encodes twins directly with at most sqrt N prime-square contamination. This is a faithful finite graph read of a twin-prime count in a moving interval, not a new proof of its asymptotic.

## Reproducible exact check (JS; all 256≤N≤3000 and N=10000,100000,1000000)

~~~js
function test(N){
 let parent=Array.from({length:N+1},(_,i)=>i);
 function root(x){while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x]}return x}
 for(let i=2;i*i<N;i++)for(let j=i+1;i*j<=N;j++)parent[root(i*j)]=root(i+j);
 let p=new Uint8Array(N+1).fill(1);p[0]=p[1]=0;
 for(let i=2;i*i<=N;i++)if(p[i])for(let j=i*i;j<=N;j+=i)p[j]=0;
 let ex=new Set(),pairs=0,singles=0;
 for(let s=Math.floor((N+9)/3)+1;s<=N;s++){
  let t=Math.sqrt(s);
  if(!p[s]&&!(Number.isInteger(t)&&p[t]))continue;
  if(2*s-4>N){ex.add(s);singles++}
  else if(p[s-2]){ex.add(s);ex.add(2*s-4);pairs++}
 }
 for(let n=5;n<=N;n++)if((root(n)!==root(5))!==ex.has(n))throw [N,n];
 return {pairs,singles,outside:ex.size};
}
for(let N=256;N<=3000;N++)test(N);
for(let N of [10000,100000,1000000])console.log(N,test(N));
~~~

All 4,457,880 small-prefix membership controls passed. Large (pairs,singletons,outside): (39,566,644), (193,4476,4862), (1266,37002,39534).

## Dictionary and cross-session connections

S259's distinct-parent matching loses only the diagonal, and its missed-diagonal prime-square atom is precisely a second kind of source here. Its strict summand Frobenius conductor weld now has a different, explicitly proved two-clock topological counterpart. The shifted 2,3,4 lanes recover the old modular odd-table 3x−1 branch but the factor-six detour is an extra physical lane; choosing it is not a deterministic Collatz descent. The twin-prime sandwich theme is not a cosmetic reuse of a constant: a successful prime-minus-two test is exactly what delays an entire component's first merger. Kaczynski's S210 matching-complex retraction ([peer proof](https://github.com/eliottcassidy2000/each-problem/commit/d235c64e8b1f738b7bf38ac27bb4d7504a6f7dfb)) distinguishes retained topology from numerical incidence; here the H0 receiver captures twin adjacency invisible in aggregate sum/product pair counts. Directed ancestry remains open.
