# S315 extension: global self-converse Hamilton spectrum below 225

Source [S315 self-converse count classification below 75](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session315_dyadic_pairing_20261113/SPECTRUM_AND_SIEVE.md). The complete finite target interval triples. **Exactly 29 positive odd integers below 225 have no self-converse tournament realization:**
7, 19, 21, 23, 35, 39, 43, 47, 53, 55, 59, 63, 101, 103, 107, 109, 113, 119, 131, 163, 167, 181, 183, 185, 203, 205, 207, 209, 215.

Notably the entire prime quartet {101,103,107,109} is absent, although all four are attainable as ordinary tournaments. 163 is another echo with a genuine symmetry obstruction, not just a numerical coincidence.

## Why the census is all-order for this interval

An ordinary self-converse tournament has a unique ordinal decomposition L→C→L^op, where C is empty or self-converse strong (singleton allowed). Thus H=H(L)^2 H(C). [Busch's sharp strong bound, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf/) is 3*5^((n−3)/3), 5^((n−1)/3), or 9*5^((n−5)/3) for n respectively 0,1,2 mod 3. It is increasing and is 225 at n=11. Hence for any H<225, a nonempty central C has at most ten vertices. The possible H(L)<15 are 1,3,5,9,11,13 by oddness and the archived ordinary exclusion of 7; all six are attained by our strong-row census. Include H(C)=1 for the empty C. The exact support is the union of central counts multiplied by squares of those six numbers, truncated below 225. Of the resulting support, ONLY 121 is not already realized by a strong self-converse core of order <=10. In particular no arbitrary large padding can restore any of the 29 holes.

## Smaller exhaustive census using pair-site representatives

The paired-site model gives independent A tournament bits, G undirected bits, and if odd, center u bits. Instead of running all A,G,u assignments, choose A from its labeled-permutation orbit representatives, then still run ALL G,u. Any original chart can be brought to this form using the same permutation on all coordinates. This is exhaustive for support, not an unweighted class count. Generate A representatives by marking every site permutation of each first unseen A mask. Strongness is checked by reachability in both directions from vertex zero. Then endpoint subset DP counts H exactly.

```
1: A reps=1, charts=1, strong charts=1, min=1; under 225=1
2: A reps=1, charts=1, strong charts=0, min=none; under 225=
3: A reps=1, charts=2, strong charts=1, min=3; under 225=3
4: A reps=1, charts=2, strong charts=1, min=5; under 225=5
5: A reps=1, charts=8, strong charts=6, min=9; under 225=9,11,13,15
6: A reps=2, charts=16, strong charts=13, min=17; under 225=17,29,33,37,41,45
7: A reps=2, charts=128, strong charts=119, min=25; under 225=25,27,31,33,41,45,49,51,61,65,67,69,71,75,77,79,81,83,85,87,91,93,95,99,105,111,115,117,123,125,127,129,133,135,137,139,141,143,145,147,151,153,155,157,159,171,175,189
8: A reps=4, charts=256, strong charts=238, min=45; under 225=45,49,57,65,73,85,89,105,117,133,149,153,157,161,165,169,173,177,189,193,197,201,217,221
9: A reps=4, charts=4096, strong charts=3965, min=75; under 225=75,81,91,97,105,111,117,123,127,129,135,141,165,179,187,189,191,193,195,199,201,211,213,217,219,223
10: A reps=12, charts=12288, strong charts=12023, min=125; under 225=125,153,161,165,169,193,201,221
```

## Ordinary witnesses for symmetry-only gaps

Literal outgoing masks, using bit j for arc i→j. Each is verified by exact path DP, not by a residue count:
```
101: (92,41,114,100,106,1,34)
103: (90,116,41,34,108,1,44)
107: (124,137,10,128,238,206,142,5)
109: (14,84,32,86,101,75,5)
113: (48,41,115,37,74,80,11)
131: (72,25,35,116,101,3,38)
163: (4,5,224,119,71,211,131,27)
167: (30,140,8,80,6,31,55,125)
181: (108,245,112,230,9,208,16,85)
```
In particular the first two 101,103 and the later 107,109 all share the same global exclusion only in the self-converse sector. They do not give four new Chan–Pak gaps.

## Standalone exact replay

```js
let rows=[];
for(let m=0;m<=5;m++){
 let ps=[];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)ps.push([i,j]);let P=ps.length,perms=[[]];
 for(let i=0;i<m;i++)perms=perms.flatMap(a=>Array.from({length:i+1},(_,k)=>[...a.slice(0,k),i,...a.slice(k)]));
 let reps=[],visited=new Uint8Array(1<<P);
 for(let mask=0;mask<1<<P;mask++){if(visited[mask])continue;reps.push(mask);let A=Array(m).fill(0);ps.forEach(([i,j],k)=>{if(mask>>k&1)A[i]|=1<<j;else A[j]|=1<<i});for(let p of perms){let code=0;ps.forEach(([i,j],k)=>{if(A[p[i]]>>p[j]&1)code|=1<<k});visited[code]=1}}
 for(let eps=0;eps<2;eps++){let n=2*m+eps;if(!n||n>10)continue;let F=1<<n,dp=new Int32Array(F*n),seen=new Set(),strong=0;
 for(let am of reps)for(let gm=0;gm<1<<P;gm++)for(let um=0;um<1<<(eps*m);um++){
 let arcs=new Int32Array(n),inm=new Int32Array(n);let add=(i,j)=>{arcs[i]|=1<<j;inm[j]|=1<<i};for(let i=0;i<m;i++)add(i,m+i);
 ps.forEach(([i,j],k)=>{if(am>>k&1){add(i,j);add(m+j,m+i)}else{add(j,i);add(m+i,m+j)}if(gm>>k&1){add(i,m+j);add(j,m+i)}else{add(m+j,i);add(m+i,j)}});
 if(eps)for(let i=0;i<m;i++){if(um>>i&1){add(i,2*m);add(2*m,m+i)}else{add(2*m,i);add(m+i,2*m)}}
 function reaches(adj){let R=1,prev;do{prev=R;for(let i=0;i<n;i++)if(R>>i&1)R|=adj[i]}while(prev!==R);return R===F-1}
 if(!reaches(arcs)||!reaches(inm))continue;strong++;dp.fill(0);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<F;s++)for(let v=s;v;v&=v-1){let i=31-Math.clz32(v&-v),val=dp[s*n+i];if(!val)continue;for(let w=arcs[i]&~s;w;w&=w-1){let bit=w&-w,j=31-Math.clz32(bit);dp[(s|bit)*n+j]+=val}}
 let h=0;for(let i=0;i<n;i++)h+=dp[(F-1)*n+i];if(h<225)seen.add(h)}
 rows.push([n,strong,[...seen].sort((a,b)=>a-b)])}}
 let C=new Set([1,...rows.flatMap(r=>r[2])]),all=new Set();for(let h of C)for(let a of [1,3,5,9,11,13])if(h*a*a<225)all.add(h*a*a);
 console.log(Array.from({length:112},(_,i)=>2*i+1).filter(h=>!all.has(h)));
```
All DP path counts on at most ten vertices are bounded by 10!, within signed 32-bit range.

## Fresh roots and comparison

- [S20cs principal odd/even paths and explicit EGF](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c): the two-vertex paired site growth preserves marked data; it is not a one-variable spectrum recurrence.
- [S48 duplication-drop tight residue classes](https://github.com/eliottcassidy2000/math/commit/32395940a08175e93689c19157daabae4bc79028): an arithmetic residue representation does not settle a specific physical object, as the earlier dyadic clock already shows.
- [S311 bounded band residual](https://github.com/eliottcassidy2000/math/commit/4046a219e0e6843689eb167f04674915608f3e0b): finite global cutoff and finite exhaustive check are distinct tasks; both are supplied here for this target interval.
- Euclid [two-place odd affine cycle gluing](https://github.com/eliottcassidy2000/each-problem/commit/42d71daeef170979d57151e7abe6b8208f1e19ac): identical coarse modular addresses do not guarantee the same dynamical realization. Here all missing exact counts occur in each dyadic neighborhood by S315, and nine have explicit ordinary witnesses, but self-converse realizations are ruled out.
