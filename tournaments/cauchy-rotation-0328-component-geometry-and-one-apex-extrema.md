# KP S31: Omega components are exactly cyclic SCCs; sharp extremal one-apex Hamilton count

Historical [kind-pasteur Mar7 S31](https://github.com/eliottcassidy2000/math/commit/375a3c17d9642536020d3dbbeb5e02f5c4ef8ee6), THM-075 attempts H=21 via components. The H=7 and21 gaps are already established in the later archive; [rotation282 exact core bank](https://github.com/eliottcassidy2000/each-problem/commit/eef6ad5675d8b6e2625a9873a0c986176a472697) gives the small-cycle classification. Here is a direct structural component theorem and sharp min/max formula for the strong one-feedback-vertex family.

Every odd cycle lies in an SCC. Every cyclic SCC has a directed odd cycle using all its sites except at most one (elementary cycle extension proof [rotation306](https://github.com/eliottcassidy2000/each-problem/commit/406cfab98c3c78952a06a14882c015879ecedc94)). That cycle meets every other cycle in the SCC. Hence the odd-cycle conflict graph contributed by each cyclic SCC has a universal vertex and diameter at most2; different SCCs have no conflict edges. The connected components of Omega are exactly the odd-cycle banks of nontrivial SCCs. Their union of supports is precisely the SCC, since in a strong tournament each vertex has both kinds of neighbors and some directed edge from an out-neighbor to an in-neighbor. A cycle is universal within its SCC's conflict graph iff deleting its support leaves a transitive tournament (its vertices form a feedback set). For k disjoint cycles, H>=3^k+2(a−k), where a is total cycle count: all subsets of the k cycles plus the other singletons contribute distinctly. Equality means all multi-cycle independent sets lie inside that chosen bank.

## Sharp min/max within strong one-apex tournaments

Delete hub h; the remaining tournament is a transitive chain 0,...,m−1. Let w_i=1 iff h→i. Strong iff w_0=1 and w_(m−1)=0 (otherwise source/sink; conversely there is spanning directed cycle). Every directed cycle uses h. It starts at an out-neighbor i, ends at an in-neighbor j>i, and chooses an even-size subset of the intervening increasing vertices to give odd total length. Hence the actual odd-cycle count is
a(w)=Σ_(i<j,w_i=1,w_j=0) g(j−i), g(d)=2^max(d−2,0),
and H=1+2a.

For a minimum, endpoints contribute g(m−1). Each interior k contributes either pair (0,k) or (k,m−1), at cost ≥g(min(k,m−1−k)). Choose the interior bits 0...01...1, taking the cheaper endpoint attachment. Monotonicity of g ensures such a choice, and there are no extra interior 1-before-0 pairs. Thus EXACTLY
a_min=g(m−1)+Σ_(k=1..m−2)g(min(k,m−1−k)).
For m=2q>=4, a_min=2^(2q−3)+2^(q−1); for m=2q+1>=5, a_min=2^(2q−2)+3·2^(q−2); small m2 gives1, m3 gives2. Equality requires cheaper endpoint attachment at each site and no interior inversion. For even m>=6 the minimizing word is unique; odd m>=5 has exactly two choices of the central bit, and m4 has three due g(1)=g(2). These are named word counts, not isomorphism class counts.

For maximum, at fixed p ones and q=m−p zeros, swap any adjacent 01 to10. This adds the new adjacent pair, delays any earlier 1's paired zero and advances any later 0's paired one, strictly increasing a. Thus unique maximum word of each inventory is 1^p0^q. Summing its geometric weights gives a=[(2^p−1)(2^q−1)+1]/2: the boundary adjacent pair contributes extra1/2 over the geometric expression. The maximum is attained iff |p−q|<=1, by minimizing 2^p+2^q. Hence
H_max=2+(2^floor(m/2)−1)(2^ceil(m/2)−1),
H_min=1+2a_min.
At n3..9 the minima are 3,5,9,15,25,45,81, maxima 3,5,11,23,51,107,227. In particular strong feedback-one H21 is impossible at n>=7 (min25), and direct word enumeration excludes it below. This does not assume all Ω-cliques have feedback one.

Replay:
```js
for(let m=2;m<=16;m++){
 let mn=Infinity,mx=-Infinity,nmin=0,has21=false;
 for(let b=0;b<2**(m-2);b++){
  const w=[1,...Array.from({length:m-2},(_,i)=>(b>>i)&1),0];
  let a=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(w[i]&&!w[j])a+=2**Math.max(j-i-2,0);
  let H=1+2*a;if(H<mn){mn=H;nmin=0}if(H===mn)nmin++;mx=Math.max(mx,H);
  if(H===21)has21=true;
 }
 console.log(m+1,mn,mx,nmin,has21);
}
```

Roots KP S31 component factorization, S306 long odd cycle, S309 hub register, S317 weighted regularity. Peer [exact feedback bound](https://github.com/eliottcassidy2000/each-problem/commit/f2666a239bb059fa0055fa8ebe8cae72a23a3e8a) concerns general feedback geometry; here literal paths through the ordered complement give both extremal H for feedback1. No general maximal/minimal or unrestricted Chan–Pak claim.
