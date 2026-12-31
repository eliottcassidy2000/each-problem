# S7089 — all one-prime comparison moves form rainbow forests

2026-12-31 Fermat. Read the entire pinned [arithmetic comparison atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arithmetic_comparison_atlas_20261208/README.md), expanded S7089/base2387. That source has anchored four-mark Plücker reconstruction, the full valuation decoder over Q, and the exact single-prime move. Here we classify the global graph of such moves without assuming a classification of simultaneous repunit representations. This is an exact rational comparison graph, not abc, Collatz, or Chan–Pak.

## 1. Edge census at one literal denominator

For c≥2 take vertices x=a/c with 0<a<c and gcd(a,c)=1. Label an undirected edge by a prime p iff the full pair valuation tables (v_q(x),v_q(1−x)) agree at all q≠p. Distinct points are meant. The source proves that a rising edge has
    x=(p^v−1)/(p^(u+v)−1), y=p^u x,
    1−y=p^(−v)(1−x), u,v≥1,
and the common reduced denominator is (p^(u+v)−1)/(p^g−1), g=gcd(u,v). Conversely these formulas give an edge. For completeness the equality outside p says the two positive ratios y/x and (1−y)/(1−x) are powers of p, and monotonic x forces exponents of opposite sign. Solving the two equations gives the displayed formulas. The common denominator follows from gcd(p^a−1,p^b−1)=p^gcd(a,b) and p coprime to p^L−1.

Write L=u+v. Then c=1+p^g+...+p^(L−g). In particular p|c−1, and g=v_p(c−1); L is uniquely determined by p^L=c(p^g−1)+1. Thus a named prime p is active at denominator c exactly when c(p^g−1)+1 is a p-power p^L with L a multiple of g and L≥2g. The edge bank is exactly
    u=g j, v=L−g j, 1≤j<L/g, gcd(j,L/g)=1,
    (a,b)=((p^v−1)/(p^g−1), p^u (p^v−1)/(p^g−1)).
There are φ(L/g) distinct p-edges. Reduction and the bounds 0<a<b<c follow from the geometric sum. Each p-edge's lower endpoint has a p-unit numerator; upper endpoint has positive p-valuation u, so the two shores are distinct. The lower endpoints strictly decrease as j increases. These are exact counts with no S-unit search over candidate numerator pairs. Total edge count is the sum of these φ values over the active primes p|c−1.

## 2. Forest theorem; a prime can occur only once per component

At a vertex define the named integer r_p(x)=v_p(a)−v_p(c−a). At any q-edge with q≠p, r_p remains exactly unchanged, since the original comparison tables match at p and c is fixed. At a rising p-edge r_p goes from −v to +u, so its jump is exactly L, the same L=L_p for ALL p-edges at denominator c. Therefore r_p mod L_p is an invariant of the entire connected component (including edges of every other color).

At the upper end of a p-edge 1≤u≤L_p−1. The residue r_p mod L_p determines this u uniquely, then v=L_p−u. Section 1 gives precisely one physical p-edge for this pair u,v. Consequently throughout any connected component each prime label occurs on AT MOST ONE edge.

A simple cycle is impossible: crossing a color changes r_p by ±L_p and only another edge of that color could cancel the jump to return to the original vertex. Such another edge cannot occur in the component. Thus the comparison graph is a forest, indeed every nontrivial component is a rainbow tree. Any path between two vertices uses distinct active prime labels, each flipped once. Its distance is exactly the number of active marks whose r_p differ at the endpoints; since differing r_p are nonzero sign toggles along that path it embeds isometrically into a binary support cube. There are at most ω(c−1) edges in any connected component and at most ω(c−1)+1 vertices, and no arbitrary repeated-prime clock motion can occur. For an initial point, one can compute the reachable component by a queue with at most ω(c−1)+1 vertices after computing the active prime bank: for each p read u from r_p mod L_p, check if the literal candidate edge meets that point, and follow it if so. This is exact exploration, not a claim of efficient integer factoring.

The whole graph's nontrivial components may use different u values for the same prime; the conserved r_p residue is why the occurrence theorem is componentwise. In particular if a chain of changes invisible outside single primes exists between two rationals in this sector, its denominator never changes, and the simple path is unique. It cannot connect arbitrary arithmetic tables with matching local validity. No such assertion is made about physical Collatz iteration, whose affine operations change heights and whose valuation-order constraints differ.

## 3. First nontrivial overlap and finite exact census

For c=31 both p=2, L=5,g=1 and p=5, L=3,g=1 are active. The six edges in numerator coordinates are:
    p=2: (15,30),(7,28),(3,24),(1,16);
    p=5: (6,30),(1,25).
Thus two components have three vertices each, {1,16,25} and {6,15,30}; the remaining two edges are separate. They are genuine one-prime moves between reduced fractions. The same c with different p-polynomial representations is the classic structural obstacle to assuming a single scale. Here even their coexistence does not allow a cycle. A component with s edges forces s distinct prime-power bases representing c as a repunit; any stronger classification of those denominators is a separate Diophantine question.

Enumerated all prime-power-base repunits c≤100000 by successive geometric sums and all φ edges. Result: 9,840 denominators with at least one edge, 10,088 edges, exactly one denominator with more than one active prime (31), maximum component size3, both components above. This is a finite census, NOT a proof of no other common-repunit denominators. For c≤250 independently check all 1,101,631 ordered-increasing pairs of reduced numerators; the literal ratio predicate gives exactly the 110 generated edges. Reproduction:
```js
const limit=100000,prime=Array(limit+1).fill(true);prime[0]=prime[1]=false;for(let p=2;p*p<=limit;p++)if(prime[p])for(let j=p*p;j<=limit;j+=p)prime[j]=false;const gcd=(a,b)=>b?gcd(b,a%b):a;
let bank=new Map,edges=0;
for(let p=2;p<limit;p++)if(prime[p])for(let P=p;P+1<=limit;P*=p){let C=P+1,pow=P;for(let l=2;C<=limit;l++,pow*=P,C+=pow){for(let v=1;v<l;v++)if(gcd(v,l)===1){let a=(P**v-1)/(P-1),b=a*P**(l-v);if(!bank.has(C))bank.set(C,[]);bank.get(C).push([a,b,p]);edges++}if(pow>limit/P)break}if(P>limit/p)break}
let max=0,examples=[],multi=0,colorMax=0;
for(let [c,E] of bank){const adj=new Map;for(let [a,b,p] of E){if(gcd(a,c)!==1||gcd(b,c)!==1)throw Error("not reduced");if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push([b,p]);adj.get(b).push([a,p])}const colors=new Set(E.map(e=>e[2]));if(colors.size>1){multi++;colorMax=Math.max(colorMax,colors.size)}let seen=new Set;for(let start of adj.keys())if(!seen.has(start)){let stack=[start],vs=[],es=[];seen.add(start);while(stack.length){let a=stack.pop();vs.push(a);for(let [b,p] of adj.get(a)){if(a<b)es.push([a,b,p]);if(!seen.has(b)){seen.add(b);stack.push(b)}}}if(es.length!==vs.length-1||new Set(es.map(e=>e[2])).size!==es.length)throw Error("forest");if(vs.length>max){max=vs.length;examples=[]}if(vs.length===max&&examples.length<8)examples.push({c,vs,es})}}
function pp(x){if(x<2)return 0;for(let p=2;p*p<=x;p++)if(x%p===0){while(x%p===0)x/=p;return x===1?p:0}return x}
let literal=0,checks=0;for(let c=2;c<=250;c++){let E=new Set((bank.get(c)||[]).map(e=>e.join(","))),L=new Set;for(let a=1;a<c;a++)if(gcd(a,c)===1)for(let b=a+1;b<c;b++)if(gcd(b,c)===1){checks++;if(b%a===0&&(c-a)%(c-b)===0){let p=pp(b/a),q=pp((c-a)/(c-b));if(p&&p===q)L.add([a,b,p].join(","))}}if(E.size!==L.size||[...E].some(x=>!L.has(x)))throw Error(c);literal+=L.size}
console.log({denoms:bank.size,edges,multi,colorMax,max,examples,literal,checks})
```

## 4. Fresh lenses and peer bridge

- [Moore rooted trade and Fibonacci clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_rooted_trade_fibonacci_20261130/README.md): conditional rooted degree57 chart requires all branches to open if one touched leaf changes one neighbor; exact 112-edge trade attained by a relabeling. A one-prime move here is named, not an arbitrary edge switch.
- [Catalan Gauss Pell phase atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/catalan_gauss_pell_phase_atlas_20261207/README.md): local norm shell at19 has exactly five quarter-turn classes forever, with higher valuation sometimes splitting the orbit count. In our graph the residue r_p mod L is the literal conserved phase, not a height estimate.
- [Finite arrival-horizon budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/finite_horizon_budget_20261021a/README.md): native Collatz-related energy has a fixed-horizon scale certificate from exact division clocks and distinct stopped arrivals, not all-horizon coverage. The forest here genuinely has bounded path height but on a different carrier.

Gauss's [signed tower-limit relation lattice](https://github.com/eliottcassidy2000/each-problem/commit/7c6be205a7adddc9976fbef0b45f28d17c9c50ee) identifies actual simultaneous linear equations rather than independent congruence viability. Our r_p mod L-packet similarly gives a literal common register across all prime moves, and proves no cycle survives it. The next challenge is to analyze two-prime moves: these no longer force a common denominator, and the single-prime forest does not bound them.
