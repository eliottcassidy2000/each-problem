# Fixed excess valuation collisions: a finite carry automaton and the exact first defect

This is an independent refinement of the [uniform all-depth fixed-cost endpoint window](https://github.com/eliottcassidy2000/each-problem/commit/53a1434f9de7ecdeb779b06970211d4003ce8d6c). Checking the proof: reverse integral words with the same endpoint residue and total cost have distinct positive odd starting integers, lying in the named interval of width less than 2^(K−r), so the uniform exponential rate is exactly 1/2. We also classify the first nontrivial collisions **inside a single exact-cost layer**, not merely their bound. This does not remove the r prefactor across all costs or show deterministic Collatz convergence.

Let k_i≥1 be forward valuation counts, i=1,…,r, K=r+e their total. Write E_i=Σ_(j≤i)(k_j−1). Then the terminal residue modulo 3^r is determined by
    2^K y ≡ Σ_(i=0)^(r−1) 3^(r−1−i) 2^i 2^E_i mod 3^r.
List the e extra units in order of their sites s_h∈{1,…,r}, with repeats allowed. Since 2^E_i=1+Σ_(s_h≤i)2^(h−1), the right-hand sum differs from the baseline by
    Σ_(h=1)^e 2^(h−1)(3^(r−s_h)2^s_h−2^r).
This includes units at s_h=r, whose contribution is zero, and the last term is constant for a fixed excess e. For two words, equality of terminal reads is **equivalent** to
    Σ_(j=1)^r Δ_j 3^(r−j)2^j ≡0 mod3^r,
where Δ_j is the difference of the sums of 2^(h−1) over extra units placed at site j in the two words.

## The complete finite machine

Read sites j=r,r−1,…,1 backward. Record counts a,b of extra units already assigned on the two rails, carry c, and a flag d saying that at least one site differs. At each step choose x∈[0,e−a], y∈[0,e−b] new extra units. Their weighted difference is
    Δ=2^(e−a)−2^(e−a−x)−2^(e−b)+2^(e−b−y).
Require 3|(c+Δ), then set c' = 2(c+Δ)/3 and advance (a,b,d) to (a+x,b+y,d or x≠y).
Start (0,0,0,0), and accept exactly (e,e,c,1) with arbitrary c. To see necessity and sufficiency, at the last site divide the congruence by 3, and factor out 2^(r−1) (a unit modulo 3^(r−1)); the carry contributed by the eliminated term is 2Δ_r/3. Repeating reads the entire congruence one digit at a time. There is no final carry restriction because after r steps the modulus is one.

The machine is finite: |Δ|≤2^e−1 and induction gives |c|≤2(2^e−1). It recognizes pairs of different words with the same cost and terminal residue for *arbitrary r*. Its pair-count generating function is rational. Moreover when both counts stay fixed we must have x=y=0, so c→2c/3; the only directed cycles are c=0 self-loops. Contracting these loops leaves a DAG, i.e. the rational generating function is a finite sum of z^ℓ/(1−z)^h. Thus each fixed excess has an eventually polynomial exact pair-collision count, not merely a bounded-depth census.

## First collision and complete e=4 classification

Reachable-state BFS gives 1,2,7,14 states respectively for e=0,1,2,3; none can reach an accepting state. Thus **every terminal residue at fixed total cost r+e with e≤3 has at most one valuation word, for every r**.

At e=4 there are 29 reachable states, of which 9 lie on some accepting path. Up to exchanging the two rails, every accepting backward path is one of
    (0,0)^a (0,2)(3,2)(1,0)
    (0,0)^a (0,2)(1,0)(0,0)^b(2,2)(1,0),
with a,b≥0, entries giving the pair of extra-unit counts (x,y). The productive edges appear in the finite certificate below. Therefore at r≥3 the exact unordered collision-pair count is 1+(r−3) = r−2 (for r=3 only the first pattern). At smaller r it is zero. Every such pair has one forward first entry 1 and one first entry 0 in extra counts. The equality graph is a disjoint union of cliques, yet the pair formula gives a bipartition; consequently every nontrivial fiber has exactly two words. The number of distinct terminal residues in the e=4 layer is exactly binom(r+3,4)−max(0,r−2). For r=3, the explicit earliest pair of valuation words (2,4,1) and (1,3,3) has S=7 and terminal 11 mod27: its affine numerators are 85,31, differing by 54. A common appended k=1 raises r and cost together and lifts the collision to every subsequent depth.

## All-depth executable finite certificate
```js
function graph(e){
 let states=[[0,0,0,0]],ids=new Map([[states[0].join(),0]]),edges=[];
 for(let st of states){
  let i=ids.get(st.join()),[a,b,c,dif]=st;
  for(let x=0;x<=e-a;x++)for(let y=0;y<=e-b;y++){
   let D=c+2**(e-a)-2**(e-a-x)-2**(e-b)+2**(e-b-y);if(D%3)continue;
   let ns=[a+x,b+y,2*D/3,dif||+(x!==y)],key=ns.join();
   if(!ids.has(key)){ids.set(key,states.length);states.push(ns)}
   edges.push([i,ids.get(key),x,y]);
  }
 }
 let acc=states.map((a,i)=>a[0]===e&&a[1]===e&&a[3]?i:-1).filter(x=>x>=0),good=new Set(acc);
 for(let i=0;i<states.length;i++)for(let [u,v] of edges)if(good.has(v))good.add(u);
 return {states:states.length,good:[...good].map(i=>[i,states[i]]),edges:edges.filter(([u,v])=>good.has(u)&&good.has(v)),acc};
}
for(let e=0;e<=4;e++)console.log(e,graph(e));
```
The productive e=4 transitions with (source,target,x,y) are:
```text
0 0 0 0
0 1 0 2
0 5 2 0
1 13 1 0
1 16 3 2
5 19 0 1
5 22 2 3
13 13 0 0
13 16 2 2
16 27 1 0
19 19 0 0
19 22 2 2
22 28 0 1
```
27 and 28 alone are accepting. Independent direct word enumeration through depth 20 agrees with all e≤4 counts. Additional finite controls for e=5,6 show larger polynomial growth but are not needed for the exact e≤4 theorem.

## Mathematical connections
- [Golden all-radix periodic and transient machine](https://github.com/eliottcassidy2000/proven-conjectures/commit/55053b0e30db1a4637cdfe1851fd346435594212): here the machine's only cycles are self-loops, so the generating function has no nontrivial periodic poles. The carry and extra-unit register together are necessary.
- [Ternary table returns](https://github.com/eliottcassidy2000/math/commit/edd4760a8dfee654e3513bdedfdce109d2130216): the first collision is a three-site repair but costs four additional halvings, a literal threshold rather than a numerical echo.
- [Inverse-budget entropy](https://github.com/eliottcassidy2000/math/commit/5b262fab246d4d8ba12cfe464156ed2080afd503): the fixed-excess result describes the exact low-cost tail, whereas the uniform exponential law charges up to linear excess. A uniform rational-language estimate with e growing with r remains necessary to remove the global r factor.
- [Linear-time terminal envelope](https://github.com/eliottcassidy2000/each-problem/commit/92149f6ea6b9e138694e81b1affd06192eba18fa) tracks the moving residue distribution. It aggregates the named exact-cost fibers that this automaton retains individually.
