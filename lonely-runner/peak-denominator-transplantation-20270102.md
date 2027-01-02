# Exact peak-denominator transplantation: from a prime-grid tail bank to a continuous tight maximum

Chronological transfer 2570. Read [actual S49 and HYP-2909](https://github.com/eliottcassidy2000/math/commit/e9b90c21587755903a8bd1f0406a70fa085a97fa). The source correctly proves opposite binders at reduced height 1/14 and divisibility of their sum by 14; it does NOT prove that their sum is exactly 14 or that the maximizing time has denominator 14. The [existing exact pair-deck theorem](https://github.com/eliottcassidy2000/each-problem/commit/baa77f643e98a8e8c6b335d6aa4ac1f5110e5def) already enumerates every local peak of prescribed height. The [existing nonunit shell tariff](https://github.com/eliottcassidy2000/each-problem/commit/961b8e33128e5b85824157f68c709afa9b1cc9d8) also keeps primitive lift labels. Here we give an exact factorization for an explicit family: it transplants the entire denominator-resolved grid obstruction to global optimizing times, and constructs primitive tight banks with an arbitrary squarefree prescribed denominator multiplier and unique high binding pairs.

## 1. Factorization of the entire equality-time deck

Let q>=3, g>=2, gcd(q,g)=1, U a nonempty finite list of positive integers, and define
S=g{1,...,q-1} union qU,    h=1/q.
For d>=1 let
G_d(U) = #{b mod d : gcd(b,d)=1, min_{u in U} ||u b/d|| >= h}.
At d=1 use the unique residue 0 with gcd(0,1)=1; G_1=0 because U nonempty.

Then M(S)<=h. The exact number of times in [0,1) at which S has clearance h and reduced denominator qd, for each d|g, is
                         phi(q) G_d(U).
No other denominators can occur at that height. Hence M(S)=h iff some G_d(U)>0 for d|g; otherwise M(S)<h. This is not a statement about the natural Lonely Runner threshold for the larger bank S.

Proof: the consecutive core g[1,q-1] has maximum 1/q. Equality forces the q points 0,gt,...,(q-1)gt to have their q gaps all 1/q (every pairwise distance is a nonzero core distance), so gt=a/q mod1 with gcd(a,q)=1. All candidate times are t=(a+qj)/(qg), j=0,...,g-1. Their satellite conditions are
||q u t|| = ||u(a+qj)/g|| >= 1/q.
For each fixed unit a mod q, j maps bijectively to b=a+qj mod g since gcd(q,g)=1. The reduced denominator of t is qd where d=g/gcd(b,g); write b/g=c/d in lowest terms. The tests just become those defining G_d(U). The count is independent of a, giving the factor phi(q). Since the core never exceeds h, a nonempty equality deck proves the global maximum exactly, while an empty one gives strict inequality by compactness.

For prime g the deck is particularly simple: the only possible equality divisor is d=g, and the entire continuous question at h is exactly the literal prime-grid survival question for U. The number of maxima is phi(q) times the number of safe unit numerators. This is a two-way transplantation, not a claim of independence between arbitrary clocks. Previously derived [prime-grid finite rational carriers](https://github.com/eliottcassidy2000/each-problem/commit/02619a44d73786668dd603b64a23f70bd86c3fe8) can be applied directly to this satellite bank.

For g composite, the equality-time denominator enumerator is
phi(q) sum_{d|g} G_d(U) Z^(qd).
The ordinary total grid count that includes nonunit numerators is sum_{d|g}G_d(U), which loses exactly the denominator factor d. The primitive grid count is the top-shell coefficient, not the whole equality deck.

## 2. Prescribe the unique maximizing denominator, all binders and count

Take squarefree g coprime to q, and choose
U={g/p : p prime dividing g},    r=omega(g).
The resulting S contains q-1+r distinct speeds. Distinctness follows because q is coprime to every p|g, so the qg/p satellites are not multiples of g; their gcd together with the core gcd g is 1 since g is squarefree. Thus S is primitive. It is a covering bank in the literal sense of having at least one speed divisible by every integer from 2 through q: the core covers 2..q-1 and the satellites cover q.

Every proper divisor d<g misses some prime p of g; the corresponding u=g/p is divisible by d. Consequently all those shells have G_d=0, including d=1. At d=g the satellite for p tests exactly ||b/p||>=1/q. The CRT gives
G_g(U)= product_{p|g} (p-2 ceil(p/q)+1).
Indeed the bad residues in F_p are exactly those with either centered magnitude <p/q, numbering 2 ceil(p/q)-1 (counting zero once). Each local factor is positive for q>=3 and p>=2, since the farthest residue has distance floor(p/2)/p>=1/3; the allowed residue is nonzero. Thus M(S)=1/q, and EVERY maximizing time has reduced denominator exactly qg. Their number is exactly phi(q) product_{p|g}(p-2 ceil(p/q)+1).

At such a time, `gt=a/q` for a unit a. Since p coprime q, nonzero distances with denominator p cannot equal 1/q; every satellite is strictly above the maximum height. The only active runners are the two distinct core speeds g v and g(q-v), where v=a^-1 mod q in [1,q-1]. Their sum is EXACTLY qg, and their signs are opposite. This gives the actual binding pair at each global maximum, not merely its divisibility class.

Among literal zero-guard strategies for killing every proper divisor shell while retaining the top shell, r satellites are necessary. Each maximal proper divisor g/p must divide some u. If a single u were divisible by both g/p and g/p' for distinct primes, their lcm g would divide it and kill the top shell too. Thus omega(g) distinct satellites necessary, achieved by this construction. This minimality is only for literal zero guards, not for arbitrary nonzero-residue obstructions.

In particular for q=14 and any prime g>14, the primitive 14-speed set
{g,2g,...,13g,14}
is covering and has M=1/14 with all maximizing times of denominator 14g and all opposite binding sums 14g, not 14. With g=17 there are exactly 84 maxima, all with reduced denominator 238, and binding sum 238. No pair has sum 14. This is a sharp counterexample to treating primitivity, tightness, and covering ALONE as forcing the exact sum14. It is NOT a counterexample to the 13-speed tight-locus conjecture or LRC(14): the family has one additional runner for prime g, and omega(g) additional runners in general. The runner-count hypothesis is essential.

## 3. Verification

Exact integer replay over q=3..12, 2<=g<=50 coprime q, seven satellite banks per pair: 2,037 cases, 261,548 candidate-numerator checks, all denominator shell counts agree. Another 2,310 squarefree q,g constructions (q=3..20,g<=300) agree on exact product count and exclusion of all nonunit b. Independent literal rational-max scan of q14,g17 checks every numerator at every sum of two speeds (including identical speeds for cusp), yielding exact M=1/14, 84 optimizing reduced fractions, only denominator238.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function phi(n){let c=0;for(let i=0;i<n;i++)if(gcd(i,n)===1)c++;return c}
let checks=0,cases=0;
for(let q=3;q<=12;q++)for(let g=2;g<=50;g++)if(gcd(q,g)===1)
for(let U of [[1],[2],[1,2],[3,5],[2,7,11],[g],[g-1,g+1]]){
 let actual={};for(let a=1;a<q*g;a++){if(gcd(a%q,q)!==1)continue;
 if(U.every(w=>q*Math.min(w*a%g,g-w*a%g)>=g)){let d=g/gcd(a,g);actual[d]=(actual[d]||0)+1}checks++}
 for(let d=1;d<=g;d++)if(g%d===0){let n=0;for(let r=0;r<d;r++)if(gcd(r,d)===1&&U.every(w=>q*Math.min(w*r%d,d-w*r%d)>=d))n++;
 if((actual[d]||0)!==phi(q)*n)throw Error([q,g,U,d])}cases++
}
function pf(g){let ps=[];for(let p=2;p*p<=g;p++)if(g%p===0){ps.push(p);g/=p;if(g%p===0)return null}if(g>1)ps.push(g);return ps}
let forced=0;
for(let q=3;q<=20;q++)for(let g=2;g<=300;g++){let ps=pf(g);if(!ps||gcd(q,g)!==1)continue;let U=ps.map(p=>g/p),N=0;
 for(let a=0;a<g;a++)if(U.every(w=>q*Math.min(w*a%g,g-w*a%g)>=g)){if(gcd(a,g)!==1)throw Error("bad denominator");N++}
 if(N!==ps.reduce((n,p)=>n*(p-2*Math.ceil(p/q)+1),1))throw Error("count");forced++
}
if(cases!==2037||checks!==261548||forced!==2310)throw Error("census");
let q=14,g=17,S=Array.from({length:q-1},(_,i)=>g*(i+1)).concat(q),Q=new Set;
for(let x of S)for(let y of S)if(x<=y)Q.add(x+y);
let H=[0,1],T=new Set;
for(let d of Q)for(let a=0;a<d;a++){
 let u=Math.min(...S.map(s=>{let r=a*s%d;return Math.min(r,d-r)}));
 if(u*H[1]>H[0]*d){H=[u,d];T.clear()}
 if(u*H[1]===H[0]*d){let v=gcd(a,d);T.add([a/v,d/v].join("/"))}
}
if(14*H[0]!==H[1]||T.size!==84||[...T].some(x=>x.split("/")[1]!=="238"))throw Error("literal global scan");
```

The factorization places the prime-grid arithmetic observer inside a literal continuous equality deck, illustrating exactly which information is lost when one reports only the maximum height. It neither closes the source's exact-sum refinement at the required cardinality q-1 nor implies any new Sierpiński prime witness.
