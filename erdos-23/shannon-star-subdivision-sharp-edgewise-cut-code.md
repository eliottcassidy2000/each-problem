# Erdős 23 transfer: exact five-to-six threshold for star-subdivision cut codes

**Proved.** For d≥2, take one center joined directly to d leaves, and replace every leaf-pair edge by an internally disjoint three-edge path. (Any subset of these paths is also allowed for the upper bound.) The resulting triangle-free graph G_d has 1+d+2 binom(d,2)=d²+1 vertices. Let epsilon_d be the minimum possible value of the largest edge-defect probability among distributions on actual cuts. Then epsilon_d=1/5 for 2≤d≤5, strictly >1/5 for d≥6, and tends to (5−sqrt(17))/4 as d→∞. Despite failure of the 4/5 cut code at six, every graph homomorphic to any G_d satisfies Erdős 23 by an explicit weaker code and the published dense bound. No unrestricted Erdős 23 proof is claimed. Cursor 292/5413.

Source: [Nov 30 Erdős 23 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos23_session_synthesis_20261130/PACKING.md), which proves an edgewise 4/5 cut certificate for all proper subdivisions. This adds unsubdivided spokes and finds the exact sharp threshold of that certificate.

## 1. Symmetric terminal LP, solved exactly

Fix the center's sign and call a spoke defective if its leaf has the same sign. By symmetrizing a cut distribution over permutations of the d leaves, plus reversal of the new paths when leaves are exchanged, one can assume exchangeability without worsening the largest edge-defect probability. Let M be the number of defective spokes. Their common defect probability is x=E M/d.

For two distinct leaves, the chance their signs differ is

P_diff=2 E[M(d−M)]/[d(d−1)].

If they have the same sign, their odd three-edge path necessarily has a defect. If opposite, the path can be alternating. In the former case put exactly one defect uniformly on its three edges, independently of the other paths conditional on leaf signs. Thus the minimum achievable largest defect probability given the law of M is precisely

max(x, (1−P_diff)/3).

This construction chooses a uniform M-subset of leaves, so every distribution on M∈{0,...,d} is physically realizable. With a fixed mean m=E M, concavity of j(d−j) shows its maximum expectation is the piecewise-linear interpolation F_d(m) joining the values at the integers, attained on floor(m),ceil(m). (The upper concave envelope of this integer graph is that interpolation.) Therefore solve

epsilon_d = min_(0≤m≤d) max(m/d, [1−2F_d(m)/(d(d−1))]/3).

For m≥d/2 the first term is at least 1/2, so restrict to [0,d/2]. The first expression strictly rises from 0; the second decreases from 1/3 and is piecewise linear. They cross once and the maximum is minimized at that crossing. On the interval j≤m≤j+1, F_d(m)=(d−2j−1)m+j(j+1). The exact solution is

m = [d(d−1)−2j(j+1)]/(5d−4j−5),    epsilon_d=m/d,

where j is any integer for which m lies in its stated interval. A boundary shared by two intervals gives the same value. The initial values for d=2,...,12 are
1/5,1/5,1/5,1/5,13/63,19/91,13/62,17/81,39/185,7/33,10/47.

## 2. Sharp five-to-six obstruction

If each spoke defect probability is at most 1/5, a given pair of leaf signs differs with probability at most 2/5 by the union bound. To keep every length-three path edge at defect probability ≤1/5, the probability its ends differ must be at least 2/5. Equality therefore forces every spoke defect probability to be exactly 1/5 and every pair of distinct spoke defect events to be disjoint. This is impossible for d≥6. Conversely for 2≤d≤5, select at most one defective spoke: each of the d singletons with probability 1/5 and the empty set with the remaining probability. All edges then have exact defect probability 1/5. This proves the threshold even without symmetry assumptions. The first failure d=6 is 13/63, not a counterexample to Erdős 23.

## 3. A uniform weaker certificate still proves the original bound

Independently select spokes to be defective with probability x_*=(5−sqrt(17))/4. Then P_diff=2x_*(1−x_*), so (1−P_diff)/3=x_*. Thus epsilon_d≤x_*<2/9<1/4 for every d. The interpolation deficit relative to m(d−m) is at most 1/4; hence uniformly in x=m/d, 2F_d(dx)/[d(d−1)]=2x(1−x)+O(1/d). The unique crossing converges to x_*. The 200-leaf value 4502/20575 illustrates the limit, but the proof covers every d.

For any graph homomorphic to G_d (including arbitrary blow-ups, subgraphs and all choices of the subset of paths), pull back the cut distribution. Then beta≤(2/9)|E|, which is at most N²/25 if |E|≤(9/50)N². For denser graphs use [Balogh–Clemen–Lidický, Max Cuts in Triangle-free Graphs](https://arxiv.org/abs/2103.14179): their large-order bound applies at edge density at least 0.3197. Uniform blow-up increases 2|E|/[N(N−1)] toward at least 0.36 when |E|>(9/50)N²; the optimum cut defect on the blow-up equals the base optimum times the square of the common multiplicity, by successive monochromatization of independent twin classes. Thus the dense case transfers back. This proves the target for the entire homomorphic-preimage family, including the complete subdivided stars d≥6 which fail the stronger code. Scope: a sufficient host class, not every triangle-free graph.

## Archive and peer translations

- [March 24 Opus delta/Gray compression](https://github.com/eliottcassidy2000/math/commit/a888254b88eea91958649a59d592f693e2b32116): replace redundant labeled spoke choices by the exact exchangeable register M; unlike data compression examples, this is an exact symmetry reduction proved here.
- [July 6 Opus defect versus order correction](https://github.com/eliottcassidy2000/math/commit/9b132a7529a727b8a30a8fccda2197e45dae0e24): defect counts and governing parameters can differ; in this exchangeable model the precise mean and second factorial moment are sufficient.
- [July 20 Opus depressed fibre centroid](https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b): a shared symmetry constrains the signed pair; here the shared center forces pairwise disjoint defect events at the critical threshold.
- Peer [two-apex +2 obstruction](https://github.com/eliottcassidy2000/each-problem/commit/314b3c3a146e44aadd00cd011ac8fb6cb8d51260) similarly shows that keeping a named joint rather than aggregating counts detects a strict small-core cutoff. This is an analogy of marked ports, not a Hamilton-path deduction.

## Exact rational replay

```js
const result=[];
for(let d=2;d<=200;d++){
 let hits=[];
 for(let j=0;j<Math.ceil(d/2);j++){
  let num=d*(d-1)-2*j*(j+1),den=5*d-4*j-5;
  if(num>=j*den&&num<=(j+1)*den)hits.push([num,d*den,j]);
 }
 if(!hits.length)throw Error("no crossing");
 let [u,v,j]=hits[0];
 if(5*u<v||(d>=6&&5*u===v)||9*u>=2*v)throw Error("range");
 for(let [a,b] of hits)if(a*v!==b*u)throw Error("boundary collision");
 let g=(a,b)=>b?g(b,a%b):a,t=g(u,v);
 if(d<=12||d===200)result.push([d,u/t,v/t,j]);
}
console.log(result);
```
