# Width-one gauge quotient and fixed-word 5/13 baseline obstruction
Hadamard, 2026-12-25. Extends e0521a214614582f1db2aad680aba81168cb55c0 and Shannon's a8a885d93d0248f094d0de1d0c1d66925d22fc7f.

In the six-state (a,b,c,d,e,f), direction (-1,0,1,0,-1,0) is fixed by 0,1,R, killed by N, and invisible to H. After one operation d=0. Set A=a+c,E=e+c. The four-state quotient has H=A+b, with positive maps
0:(H,0,2E+f,f); 1:(A+E,f,2E,f); R:(E+f,A,E+f,H); N:(0,H,0,H).
Two initial states after one operation: (1,0,1,1), (0,1,0,1). This loses no future Hamilton count. Clipping each coordinate at C+1 commutes with the maps. At C=9999 direct BFS has 821668 states versus 1514321 before quotient; identical 4974 counts and exact 26 misses.

**Theorem:** no single fixed width-one word W, repeated m times between any fixed prefix and suffix, has exact H=1+C b^m for all m≥0 with C>0 and b=5 or13.
If W includes N its product rank ≤1 (at most one nonzero eigenvalue), so not two distinct nonzero exponentials. If W uses only 0,1, in coordinate order f,E,b,A both matrices are triangular with diagonal 1,2,0,1; the only possible nonzero eigenvalues of W are 1 and2^|W|. Otherwise W contains R but not N. Successive anchors have arcs backwards to immediate predecessor and forwards from every earlier non-predecessor anchor. Three consecutive anchors form a cycle, and all later anchors join the same strong component. A site between two anchors after this initial segment receives from an earlier predecessor anchor and points to the next anchor; hence joins that component. Thus all but O(1) sites in the repeating portion are active, including all complete intermediate intervals. By Busch's lower bound H≥3^(N_active/3) as established in 94cf8e5e90f668bcae78622953e715bfbc05688a, b≥3^(|W|/3). For b5, |W|≤4; b13, |W|≤7. The exact finite matrix test below shows no word of these lengths has both eigenvalues 1 and b. For any scalar read of matrix powers, a recurrence annihilating 1+C b^m must contain both eigenvalues. This excludes the proposed fixed width-one renewal at all lengths, including moving anchors. No arbitrary-width or adaptive-word conclusion.

On the genuine renewal states E=A,f=b, a block 0^j R for j≥1 multiplies the entire H by 2^j+1, returning to E=A,f=b. In particular 00R has factor5, but the apparent eigenvalue-one in the six-state grammar was an invisible gauge; the factor does not multiply H−1.

Exact Node replay:
```js
const op=[v=>{let[A,b,E,f]=v;return[A+b,0,2*E+f,f]},v=>{let[A,b,E,f]=v;return[A+E,f,2*E,f]},v=>{let[A,b,E,f]=v;return[E+f,A,E+f,A+b]}];
const I=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i===j)));
function singular(M,s){let Q=M.map((v,i)=>v.map((x,j)=>BigInt(x-(i===j?s:0)))),d=1n;
for(let i=0;i<3;i++){let k=i;while(k<4&&!Q[k][i])k++;if(k===4)return true;if(k!==i)[Q[k],Q[i]]=[Q[i],Q[k]];
let p=Q[i][i];for(let j=i+1;j<4;j++)for(let k=i+1;k<4;k++)Q[j][k]=(Q[j][k]*p-Q[j][i]*Q[i][k])/d;for(let j=i+1;j<4;j++)Q[j][i]=0n;d=p}
return Q[3][3]===0n}
for(let b of [5,13]){let L=b===5?4:7,count=0;
function walk(M,n){if(n){count++;if(singular(M,1)&&singular(M,b))throw Error('counterexample')}if(n<L)for(let f of op)walk(M.map(f),n+1)}
walk(I,0);console.log(b,count)}
```
120 and 3279 raw words. The independent quotient BFS gives misses 7,13,21,41,43,67,77,83,163,173,231,233,247,251,277,299,421,449,503,533,569,637,821,1339,1861,2647 at C9999. No global Chan–Pak theorem.
