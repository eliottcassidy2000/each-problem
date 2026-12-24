# Eleven-step signed Collatz: rational escape-amplitude ratios force a finite carry graph

**Scope.** This extends Lagrange's [signed eleven-step menu](https://github.com/eliottcassidy2000/math/blob/82b580751fced5aa34f7f5f14ceab3fb298b594c/research/lagrange-plasma-eleven-step-signed-power-menu.md), his [equal-amplitude real wall](https://github.com/eliottcassidy2000/math/blob/052a403fd2f3eced29429413abb19718b5b98868/research/lagrange-plasma-eleven-step-real-wall-rigidity.md), and Parmenides's [offset fibers and real projection](https://github.com/eliottcassidy2000/each-problem/blob/a689a37cc638902e1d06dafd9afaa8ce55e59472/collatz/eleven-step-offset-fibers-and-real-projection.md). All three read in full. Lagrange's [smooth-entrance separation](https://github.com/eliottcassidy2000/math/blob/a2052da0aaa9866e1a7f21a0b5da5f1db278ea16/research/lagrange-plasma-eleven-step-smooth-entrance.md) is a separate exact obstruction: the latter handles unequal denominators and lag, whereas here the two rails are compared at equal macro depth.

Put P=2187, Q=2048, a=2363=17(P-Q), b=a+128. The two allowed words are 11110111000 and 11110110100. For ordinary positive integer starts x,y on the plus and minus rails respectively, assume both follow these eleven-step words indefinitely:
```
Q x_(i+1)=P x_i+a+128 e_i
Q y_(i+1)=P y_i-a-128 f_i,  e_i,f_i in {0,1}.
```
Let A_+(x)=lim (Q/P)^i x_i, A_-(y)=lim (Q/P)^i y_i; the limits exist by the bounded geometric deposit series. The plus amplitude is positive. For positive coprime p,q suppose A_-(y)/A_+(x)=p/q. We show that this relation is impossible unless at least one of p,q,p+q,p-q is divisible by Q. It is impossible even in those exceptional classes for every p,q<=16384.

## Exact carry criterion

At each equal macro time the amplitude relation holds with the same ratio. Explicitly A_+(x_i)=x_i+17+128 sum_(j>=0) e_(i+j) Q^j/P^(j+1) and A_-(y_i)=y_i-17-128 sum_(j>=0) f_(i+j) Q^j/P^(j+1). The sums range from 0 to 1/139. The input residues of the plus words are -17,-401 (mod Q), and the minus residues are their negatives. Both residues agree mod128 with the appropriate shifted fixed point. Consequently
```
q y_i-p x_i = 17(p+q)+128 k_i,
0 <= k_i <= floor((p+q)/139),  k_i integral,
Q k_(i+1) = P k_i - p e_i - q f_i.
```
The last identity follows on subtracting the two signed macro updates with weights q,p. Define a directed *multigraph* on the indicated finite integer interval. Include one edge for each pair (e,f) whose next k is integral and remains in range, retaining parallel labels.

If none of p,q,p+q,p-q vanishes mod Q, the four deposits 0,p,q,p+q have distinct residues, and a given k has at most one successor label. More generally, if no strongly connected component contains a vertex with two internal outgoing **labelled** edges, every infinite path eventually follows a cycle with periodic labels: the condensation graph is finite and acyclic, and a strongly connected component with an infinite internal path and internal outdegree <=1 is a directed cycle.

In either case e_i is eventually periodic. A positive ordinary integer x_i cannot follow an eventually periodic plus word indefinitely. For a period of length l (in macro blocks) the repeated affine update has form x'=(P^l x+B)/Q^l with B>0. Unrolling backward across r repetitions forces x=-B/(P^l-Q^l) in Q_2 since (Q/P)^(lr) x_(i+lr) tends to zero 2-adically (all x_(i+lr) are integers). This is an equality of rational numbers; the right side is negative. Contradiction. This argument requires neither an averaged random parity law nor a claim that every admissible finite carry path lifts to actual integer starts.

## Finite exceptional census

All unordered coprime pairs 1<=p<=q<=16384 in the four exceptional residue classes were tested. Symmetry of the deposit multiset makes this sufficient for both ratio orders, even though the plus and minus dynamics differ. 109769 such pairs, 4408 with an outdegree>1 somewhere, **zero with recurrent branching**. Together with the general distinct-deposit theorem this excludes all ordinary positive starts with rational escape ratio of reduced height <=16384. At unrestricted height only the exceptional congruences remain. No claim of existence or nonexistence for an irrational amplitude ratio or a single infinite positive itinerary.

Exact JavaScript replay (all intermediate integers within the exact safe integer range):
```js
function check(p,q){let K=Math.floor((p+q)/139),D=[0,p,q,p+q],E=Array.from({length:K+1},(_,k)=>D.map(d=>(2187*k-d)/2048).filter(x=>Number.isInteger(x)&&x>=0&&x<=K));let ids=Array(K+1).fill(-1),low=Array(K+1),stack=[],on=Array(K+1).fill(false),id=0,comp=Array(K+1),nc=0;
function go(v){ids[v]=low[v]=id++;stack.push(v);on[v]=true;for(let w of E[v]){if(ids[w]===-1){go(w);low[v]=Math.min(low[v],low[w])}else if(on[w])low[v]=Math.min(low[v],ids[w]);}if(low[v]===ids[v]){let w;do{w=stack.pop();on[w]=false;comp[w]=nc}while(w!==v);nc++}}
for(let v=0;v<=K;v++)if(ids[v]<0)go(v);
return {nondet:E.some((edges,i)=>edges.filter(j=>comp[j]===comp[i]).length>1),branches:E.filter(x=>x.length>1).length}}
let gcd=(a,b)=>b?gcd(b,a%b):a;let N=16384,rows=0,branch=0,bad=0;
for(let p=1;p<=N;p++){let qs=new Set();if(p%2048===0){for(let q=p;q<=N;q++)qs.add(q)}else{for(let base of [0,p%2048,(2048-p%2048)%2048])for(let q=base;q<=N;q+=2048)if(q>=p&&q>0)qs.add(q)}
for(let q of qs){if(gcd(p,q)!==1)continue;let r=check(p,q);rows++;if(r.branches)branch++;if(r.nondet)bad++;}}
if(rows!==109769||branch!==4408||bad!==0)throw Error("census");
```

## Three historical translations

- [Gilbreath mixed-period phase automaton](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/research/gilbreath-periodic-residue-ceilings-polynomial-phase-automaton.md): its residue and drift coordinates make a finite state reachability test exact without enumerating words. Here the bounded real amplitude relation licenses the finite integer register, not merely a modulo-Q projection.
- [Chan–Pak all-one guard carry](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/05-knowledge/results/kaczynski_chanpak_all_one_guard_finite_carry_automaton_20261211.md): unique residue digits and a bounded carry imply an eventually periodic guard. Our recurrence is expanding in the real norm rather than contracting, so the preexisting real wall must enforce boundedness.
- [S635 rational shadow carriers](https://github.com/eliottcassidy2000/math/blob/625beb6e2bf2c4444370bc201484494093978de0/07-reflections/rational-shadow-carriers-s635.md): a rational speed ratio produces a finite reset clock, whereas an irrational rank needs a relation lattice. The exact analogue is the finite carry graph versus the irrational real projection, not an automatic proof for either physical problem.

Next question: characterize the exceptional residue classes at arbitrary height by bounding recurrent branching. The fixed equal-amplitude theorem is the height-one case. Smooth rational starts with odd denominators still have their own entrance condition; no inference about arbitrary powers of an integer follows here.
