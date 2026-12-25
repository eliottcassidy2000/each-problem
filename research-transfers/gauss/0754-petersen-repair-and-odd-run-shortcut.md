# Transfer 754: Petersen's exact two-edge repair bank and the odd-run shortcut
Source [S116k5](https://github.com/eliottcassidy2000/math/commit/1e11f50c5c6ae8ec924da13c50053dddac44a6b4) compares snark resistance to prime obstructions. Correct the archived resistance=1 and oddness=1 for the Petersen graph: oddness is 2; resistance is 2. Oddness is even in every cubic graph with a 2-factor since the order is even. A single removed edge cannot make a non-3-edge-colorable cubic graph colorable: in every color the number of vertices missing that color is even. The two degree-two endpoints therefore miss the same color, which restores the edge. The same parity argument rules out removal of two adjacent edges: their common endpoint is missing two distinct colors, so the other endpoints must each miss one of those distinct colors; restore both. This holds for every simple non-3-edge-colorable cubic graph.

For Petersen every pair of disjoint deleted edges does admit a coloring, and exactly 24 labeled colorings. There are 75 such pairs (60 at distance two in the line graph, 15 farther), versus 30 adjacent pairs. The following complete finite proof uses the Kneser 2-subset model, exact backtracking, and confirms the base graph itself has no coloring.
```js
let V=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)V.push((1<<i)|(1<<j));
let E=[];for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(!(V[i]&V[j]))E.push([i,j]);
let masks=Array(10).fill(0);
function col(i,x,y){if(i===15)return 1;if(i===x||i===y)return col(i+1,x,y);let [a,b]=E[i],s=0;for(let c=1;c<=4;c*=2)if(!((masks[a]|masks[b])&c)){masks[a]|=c;masks[b]|=c;s+=col(i+1,x,y);masks[a]^=c;masks[b]^=c}return s}
if(col(0,-1,-1))throw Error("colorable");
let hist={};for(let x=0;x<15;x++)for(let y=x+1;y<15;y++){let a=E[x],b=E[y],type=a.some(v=>b.includes(v))?"adj":a.some(u=>b.some(v=>!(V[u]&V[v])))?"distance2":"far";let k=type+":"+col(0,x,y);hist[k]=(hist[k]||0)+1}console.log(hist);
```
Result: adj:0 ->30; far:24 ->15; distance2:24 ->60. This is a realized repair graph (complement of the line graph), not a prime-factorization theorem.

## Direct extension of Littlewood's alternating involution
[Littlewood's proof](https://github.com/eliottcassidy2000/each-problem/commit/1546d665f86e23ec4509b55852fceaa599bd4f5f) starts from an anti-succession-free permutation with selected forward bonds. Partition it physically into maximal marked runs and singleton blocks. A sufficient guard for the following shortcut is: for any two physically adjacent blocks, no allowed independent reversal of odd marked blocks creates a backward succession across their boundary. Test only the at most four endpoint pairs per boundary. Even marked blocks and singletons are never reversed under this guard. This includes the identity permutation with arbitrary marks.

For each odd marked run independently, reverse the entire original run and remove its least value-label bond. Leave all even runs intact. This reads the exact Q endpoint in linear time after the initial guard test, not merely another bijection. Proof: each odd run has three states (forward all marked, reversed all marked, reversed minus least bond). After removing that least bond the residual marked run is even. By the guard no external backwards bond can enter A, and the original even runs remain forward. The A involution acts on the least eligible run as 1<->2; B acts on the least eligible run as 0<->1. Thus the reflected ternary sweep from Littlewood's isolated-pair proof applies verbatim, with 3^k-1 steps for k odd runs of arbitrary lengths. The endpoint is 2^k. The guard is sufficient, not necessary; when backward cross-block bonds become available this reduction does not resolve the path. The elementary check uses endpoint names, like the two-edge repair above.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/414d625d85c9df2a8f22e953b6575cd1331964ac — mac-mini-2026-07-01-S99: THM-599 quintic Bonferroni closure (j>=8 leg CLOSED at all j<=13; cubic fails 12/13; kappa_13 = 2052/7^5 -> (6/7)^j limit); THM-600 torus-band canonization (credit kps); sLRC audit of THM-592..598 passed (BCS frozen column pre-excluded); HYP-3855
- https://github.com/eliottcassidy2000/math/commit/fc6f3067b4b8b963eb42fefcbc1c29e668582008 — kind-pasteur-2026-03-25-S10: ADAPTIVE WIENER beats PNG on natural by 3.1%
- https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6 — kind-pasteur-2026-03-20-S4: Perspective-Class investigation — P(n)=T(n+1) coincidence
