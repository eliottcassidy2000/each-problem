# The two sigmas permute a literal three-coordinate simplex (rotation 247)
[Opus S2](https://github.com/eliottcassidy2000/math/commit/ee1b454dcbb62cd948871f193eb26322f47b54f2) verifies the S3 action and asks for its significance. For a free chord (i,j), put a=i,b=j−i−2,c=n−1−j; a+b+c=n−3=D. The pin sigma (i,j)↦(j−i−2,j) swaps a,b; tournament sigma (i,j)↦(n−1−j,n−1−i) swaps a,c. Thus there is a faithful S3 action on the triangular set for n≥4 (n3 trivial). This is the coordinate action, not the group of tournament relabelings.

Let M=binom(n−1,2) be the number of sites, f=floor(D/2)+1, δ=[3|D]. Define F=(M+f)/2=floor((n−1)^2/4), R=(M+2δ)/3, P=(M+3f+2δ)/6. These count site orbits of a reflection, 3-cycle, and S3 respectively, by the elementary orbit-counting formula. P counts nondecreasing triples summing to D, equivalently partitions of D into at most three parts. Binary masks fixed by these groups therefore number 2^F,2^R,2^P.

## Full stabilizer strata
- Whole S3: 2^P.
- Exactly C3: 2^R−2^P.
- Exactly one reflection: 3(2^F−2^P), aggregated over all three.
- Trivial: 2^M−2^R−3·2^F+3·2^P.
Proof: any two distinct reflections generate S3, as does a reflection and a rotation. These are the only possible proper nontrivial subgroups. This also yields (2^M+3·2^F+2·2^R)/6 unmarked coordinate orbits. Conditional on GS (fixed by the tournament reflection), precisely 2^P of the 2^F masks remain GS after pin reflection: invariance under the two distinct conjugate reflections forces all S3. Thus the survival probability is exactly 2^(P−F). For n=8, F=12, P=5, so survival is 1/128.

## Complement firewall
No coordinate mask is sent to its bitwise complement by any S3 permutation. Each orbit of the chosen permutation would have to alternate; identity or 3-cycle has odd cycles, while every transposition has a fixed site (e.g. the two equal coordinates zero). Therefore the complement acts freely on the coordinate orbit set for every n≥3, and there are (2^M+3·2^F+2·2^R)/12 classes under S3 plus complement. Actual unlabelled tournaments can nevertheless be isomorphic to free complement, as the [order-ten GS census](https://github.com/eliottcassidy2000/each-problem/commit/3cebb6f38863396fd952633d2bd0c5414cc507de) shows. That is a different quotient, not a contradiction.

## Replay
All 2,131,018 binary masks on n3..8; computed every coordinate action, exact stabilizer size, and tested for complement transporter. At n8 counts trivial=2084832, reflection=12192, C3=96, S3=32. 
```js
function census(n){let D=n-3,C=[];for(let a=0;a<=D;a++)for(let b=0;b<=D-a;b++)C.push([a,b,D-a-b]);let key=x=>x.join(','),idx=new Map(C.map((x,i)=>[key(x),i])),ps=[[0,1,2],[0,2,1],[1,0,2],[2,1,0],[1,2,0],[2,0,1]],perm=ps.map(p=>C.map(x=>idx.get(key(p.map(i=>x[i]))))),M=C.length,F=Math.floor((n-1)**2/4),R=(M+2*(D%3==0))/3,P=new Set(C.map(x=>key(x.slice().sort((a,b)=>a-b)))).size;let h={};if(M>21)return [n,M,F,R,P];for(let b=0;b<2**M;b++){let f=perm.map(p=>p.reduce((s,j,i)=>s+((b>>i&1)<<j),0)),k=f.filter(x=>x==b).length;if(f.includes((2**M-1)^b))throw Error("complement");h[k]=(h[k]||0)+1}if((h[6]||0)!==2**P||(h[3]||0)!==2**R-2**P||(h[2]||0)!==3*(2**F-2**P)||(h[1]||0)!==2**M-2**R-3*2**F+3*2**P)throw Error("count");return [n,M,F,R,P,h]}

```

Three archive lenses: [pin-grid source](https://github.com/eliottcassidy2000/math/blob/ee1b454dcbb62cd948871f193eb26322f47b54f2/04-computation/sigma_structure.py), [palindrome symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S174.md), [Hamilton path orbit mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session196/symmetry/PROOF.md). Gauss's [marked-spine subgroup lines](https://github.com/eliottcassidy2000/each-problem/commit/9577468c5713cefb0c4d5ef9c6db3eb0555ffff9) similarly distinguishes subgroup overlap from weighted orbit count. Next test actual tournament isomorphisms among coordinate orbits; a coordinate stabilizer is not an automorphism of the underlying tournament.
