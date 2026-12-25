# Score-transport hierarchy for the complete four-deck, pentagons, and disjoint triangle pairs

Littlewood pass 460/5413, pinned index196. Source [S60 THM-155](https://github.com/eliottcassidy2000/math/commit/aef7d8714390088e3cdee60d4bee57832fe8e1e0). It proves the regular disjoint-triangle identity. [The earlier irregular extension](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) gives c5+2o2 for any tournament. The new split identifies the extra information needed to separate the individual counts, and corrects the archived HYP-662 unrestricted two-step claim.

Let n arbitrary, A adjacency, S=A-A^t, s=S1, t=Ss, h=n²−1. Let W,L count four-sets consisting of a directed triangle and a source or sink, D=W+L; let o_j count distinct unordered triangle pairs overlapping in j vertices, j=0,1,2. Let c5 count directed simple pentagons.

## Exact hierarchy

```
c3 = n h/24 - ||s||²/8
c3(v) = (h - s_v² + 2t_v)/8
W-L = sum s_v³/24
D+2o2 = (n-3)c3
c5 = n h (n-3)(3n-11)/480 + D
     + (||t||²-(n²-4n+6)||s||²)/32
sum_v c3(v)² = (n h² + sum s_v⁴ + 4||t||² -6h||s||² -4u)/64,
u = sum s_v² t_v.
```

Proof: the score formula for c3 counts transitive triples at their unique source. For a named vertex v of outdegree d, its cyclic triangles are arrows from its outshore to its inshore. Their count is the sum of outdegrees within the outshore minus C(d,2). Substituting d=(n−1+s_v)/2 and the outshore sum of centered scores (t_v−s_v)/2 gives the local formula. Summing uses sum t_v=−||s||². Squaring the local formula and summing gives the last display.

Each quartet with a triangle has either one triangle (diamond) or two sharing an edge (the unique strong four-type). Count triangle extensions to one extra site to obtain D+2o2. Every transitive quartet has a unique source and a unique sink; counting at those vertices gives W−L=Σ[C(d_v,3)−C(n−1−d_v,3)]=Σs_v³/24, using sum s=0. Thus the **entire four-deck** consists of W,L,o2 and C(n,4)−D−o2. Substitute the o2 identity in the earlier exact formula c5+2o2=n h(n²−9)/160+(||t||²−(n²−6)||s||²)/32 to obtain c5 above.

Finally o1+2o2=Σ C(c3(v),2), and o0=C(c3,2)−o1−o2. At fixed score multiset and full four-deck, c5 reads ||t||² exactly. After fixing that too, the remaining difference in o0 is exactly Δu/32. This is an additional mixed score-transport statistic, not an independent spectral eigenvalue. On the regular class s=t=0, c5−c5(carousel)=D and disjoint 3+3 deficit is D/2. Thus [the prior one-triangle flip formula](https://github.com/eliottcassidy2000/each-problem/commit/0cc654cda8b74ef26cf48f0a6ab538abddf16732) also gives the exact gain in c5 and loss in disjoint triangle pairs.

## Archived correction

For an arc i→j, write mu=(A²)_ij, lambda=(A²)_ji. Partition the other vertices by their two incident directions. Then lambda=mu+1+d_j−d_i, not mu+1 in general. Consequently tr(A⁴)=2 Σ mu lambda always, but 2Σ mu(mu+1) only holds under the needed aggregate correction (in particular regularity). The transitive triple has mu=1 on its long edge, lambda=0, and provides a minimal counterexample to the HYP-662 'any tournament' claim. The earlier irregular extension separately proves tr(A⁴)=4o2 by telescoping; that identity is valid for every tournament.

## Sharp finite witnesses

Mask convention: lexicographically ordered pairs i<j, bit 1 means i→j, least significant bit first.

* n=5 masks 40 and 41, equal sorted scores (−2,0,0,0,2), same four-deck (W,L,o2,transitive)=(1,1,3,0); c5=3 and 2. The ||t||² term separates them.
* n=6 masks 89 and 145, both strong, identical sorted scores (−3,−1,−1,1,1,3), identical whole four-deck (2,2,7,4). Both have c5=6, c3=6, yet disjoint triangle pairs 0 and 2. Their u-values are −102 and −38, so the exact gap is 64/32=2. This is the first possible order for a disjoint pair and the census confirms the witnesses.

The latter collision extends to every order N>=8, still strong: given either old six-board B, add singleton a and transitive r=N−7 block L, orient B→a→L→B. The four-deck remains equal by substitution, and both score multisets shift equally. Any additional directed pentagon must have one a and one run in each of B,L; its count is Σ_{k=1}^3 P_k(B) C(r,4−k), where P_k is the number of directed paths on k vertices. P1=6, P2=15, P3=Σ d^+d^− is determined by scores, so c5 stays equal. New triangles each contain a: the new disjoint-pair term is exactly r(6−3)c3(B), the same for either board. Therefore the gap stays 2. The single-apex strong padding follows [the graded packing extension](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b), here controlling the individual pentagon count as well. No claim at N=7 from this construction.

## Exact checks

Enumerated every labeled tournament at n=4,5,6: 33856 boards. Direct DFS counts c5; triangles are enumerated as named masks, disjoint pairs as literal intersections. Both displayed witness pairs found in this search. Replay:
```js
function C(n,k){if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r;}
function run(n){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let tab1=new Map(),tab2=new Map(),w1=null,w2=null,checks=0;
 for(let mask=0;mask<2**E.length;mask++){
 let S=Array.from({length:n},()=>new Int8Array(n)),s=Array(n).fill(0);
 for(let bit=0;bit<E.length;bit++){let [i,j]=E[bit],a=(mask>>bit&1)?1:-1;S[i][j]=a;S[j][i]=-a;s[i]+=a;s[j]-=a;}
 let t=S.map(row=>row.reduce((a,b,i)=>a+b*s[i],0)),s2=s.reduce((a,b)=>a+b*b,0),s3=s.reduce((a,b)=>a+b**3,0),s4=s.reduce((a,b)=>a+b**4,0),t2=t.reduce((a,b)=>a+b*b,0),u=s.reduce((a,b,i)=>a+b*b*t[i],0);
 let tri=[],v=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(S[i][j]===S[j][k]&&S[j][k]===S[k][i]){tri.push((1<<i)|(1<<j)|(1<<k));v[i]++;v[j]++;v[k]++}
 let D=0,W=0,L=0;for(let r=0;r<n;r++)for(let T of tri)if(!(T>>r&1)){let a=0;for(let i=0;i<n;i++)if(T>>i&1)a+=S[r][i];if(a===3){W++;D++;}if(a===-3){L++;D++;}}
 let o1=0,o2=0,d=0;for(let i=0;i<tri.length;i++)for(let j=0;j<i;j++){let a=tri[i]&tri[j];if(!a)d++;else if(!(a&(a-1)))o1++;else o2++;}
 let c5=0;function dfs(start,tail,used,k){if(k===5){if(S[tail][start]>0)c5++;return;}for(let x=start+1;x<n;x++)if(!(used>>x&1)&&S[tail][x]>0)dfs(start,x,used|1<<x,k+1)}
 for(let i=0;i<n;i++)dfs(i,i,1<<i,1);
 let h=n*n-1,B=n*h*(n-3)*(3*n-11)/480;
 if(32*(c5-B-D)!==t2-(n*n-4*n+6)*s2||D+2*o2!==(n-3)*tri.length||24*(W-L)!==s3||v.some((x,i)=>8*x!==h-s[i]**2+2*t[i])||64*v.reduce((a,b)=>a+b*b,0)!==n*h*h+s4+4*t2-6*h*s2-4*u)throw Error([n,mask,D,c5,s,t]);
 let k1=JSON.stringify([s.slice().sort((a,b)=>a-b),W,L,o2]),k2=JSON.stringify([k1,c5]);let item={mask,s,t,W,L,o2,o1,d,c5,u};
 if(!w1&&tab1.has(k1)&&tab1.get(k1).c5!==c5)w1=[tab1.get(k1),item];if(!tab1.has(k1))tab1.set(k1,item);
 if(!w2&&tab2.has(k2)&&tab2.get(k2).d!==d)w2=[tab2.get(k2),item];if(!tab2.has(k2))tab2.set(k2,item);
 checks++;
 }return {n,checks,w1,w2}
}
return [4,5,6].map(run);
```

## Cross-index

* [Five-deck cusp types](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/lagrange-five-deck-six-types-and-next-six-site-defect.md): same score classes can hide higher overlaps; here the hidden register is exactly u.
* [Six-arc quadratic teams](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/shannon-crypto-notes-199-six-arc-tournament-quadratic-teams.md): first nonisotropic moves occupy six edges, with a triangle pair as a crucial shape; the present first disjoint collision occurs on six sites, a different invariant.
* [Moore balance and Chan–Pak gap](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/05-knowledge/results/chan_pak_gap_and_moore_balance_20261127/README.md): switching-invariant diamond energy becomes the direct regular pentagon excess; on irregular boards the two score transport registers must be retained.
* [Peer six-deck collision](https://github.com/eliottcassidy2000/each-problem/commit/61a4803ef3c3f5077da7d6bdd2bdfa88039777f3): anonymous lower decks lose a higher packing coefficient. Here a smaller two-triangle obstruction persists even after the whole four-deck and explicit pentagon count are fixed.
