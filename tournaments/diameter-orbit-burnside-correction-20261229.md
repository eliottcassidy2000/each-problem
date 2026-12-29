# Diametric edges versus diametric edge orbits: a signed Burnside correction

Source: [boxeph S160](https://github.com/eliottcassidy2000/math/commit/9ba3316bb6d3fc86f8135d859290e8ff8efa1082), which counted individual diameter edges instead of edge orbits. Compare [S159 Fourier transport](https://github.com/eliottcassidy2000/each-problem/commit/5bd971de8a7e826fb257e0f5ecb42950d5327fd1) and [Royle–Praeger–Glasby–Freedman–Devillers, Theorem 1.1](https://arxiv.org/abs/2204.01947). This corrects a calculation, not the published theorem; an unlabelled set bijection remains open.

## True character and exact failure of the substitute

For sigma in Aut(G), fix an orientation of every edge. Its reversal parity eta(sigma,G) is the product of the individual transport signs. This is a character, because signs multiply under composition. Partition the edges into orbits of sigma. Around each orbit the signs telescope, and the product is negative iff its first unordered edge returns with swapped ends. Such an orbit consists exactly of the antipodal pairs inside an even vertex cycle of length 2l, and contains l edges. Hence eta is (-1) to the power of the number of occupied antipodal **orbits**, not the number of their edges.

Let e(sigma,G) denote the archived substitute (-1)^number of occupied individual diameter edges. Each occupied diameter orbit from a vertex cycle of length 2l contributes (-1)^l to e but -1 to eta. Consequently the ratio is (-1) to the number of occupied diameter orbits from cycles of length divisible by 4. The two agree on all permutations without such cycles. In the archived 2K2 example the four-cycle interchanges the two edge diameters; true eta is -1, e is +1, explaining the failure.

The exact Burnside sums can be written directly. For any sigma on n vertices let O(sigma) count unordered pair orbits, E(sigma) count even vertex cycles, and E2(sigma) count vertex cycles congruent to 2 mod 4 in length. Every invariant graph is a union of pair orbits. The true signed sum over these graphs is 0 if E>0 and 2^O otherwise: each negative optional orbit contributes the factor 1−1=0. The substitute analogously gives 0 if E2>0 and 2^O otherwise. (Heraclitus caught the mistaken intermediate expression 2^(O−E), which counts graphs avoiding the antipodal orbits rather than the signed sum.) Summing over sigma and dividing by n! gives the even graph class count and the archived mass sum respectively, by regrouping graph orbits. In particular the mass sum is strictly larger for *every n>=4* (choose a four-cycle and singleton spectators), not due to failure of character averaging. The correct average on each graph is 0 or 1.

## False quantization: negative mass at six, 3/8 at eight

Define M(G)=average of e on Aut(G). The full exact census is:
|n|M=0|M=1|M=1/2|M=-1/2|true even|
|---|---:|---:|---:|---:|---:|
|2|1|1|0|0|1|
|3|2|2|0|0|2|
|4|5|4|2|0|4|
|5|18|12|4|0|12|
|6|88|56|10|2|56|

For a hand-verifiable negative example, take two triangles joined by a bridge, with vertices 0,1,5 and 2,3,4, bridge 02. The automorphism group has eight elements. The four preserving the shores have independent leaf swaps and total e contribution zero. The four exchanging shores have the bridge as their only occupied diameter edge: no other cross edges exist and every vertex cycle alternates shores. They contribute -4; M=-1/2. Thus even nonnegativity of the substitute fails.

There is an infinite exact family with arbitrarily small nonzero masses. For m disjoint edges, Aut=C2 wreath S_m. For each cycle of length l in the induced pair permutation, independent flips have total parity fair. If total parity is even the two lifted vertex cycles have no occupied antipodal orbit; if odd the 2l-cycle has l physical diameter edges. Its average e over flips is therefore 0 for l odd, 1 for l even. Thus M(mK2) equals the probability a uniform permutation of m has only even cycles. By the elementary cycle-index exponential formula, its ordinary generating function is exp(sum_(j>=1) x^(2j)/(2j))=(1-x²)^(-1/2). Hence M=0 for odd m and M=binom(2r,r)/4^r for m=2r, r>=0. First values 1/2,3/8,5/16,35/128; M~1/sqrt(pi r). The true sign average is zero for all m>=1 (a single edge endpoint transposition is an odd reversal). Disjoint isolated spectators do not change M.

## Independent executable census

```js
for (let n=2;n<=6;n++){
 let es=[],idx=Array.from({length:n},()=>Array(n));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=es.length;es.push([i,j]);}
 let ps=[];
 function rec(p,rem){
  if(rem.length){for(let v of rem)rec([...p,v],rem.filter(x=>x!==v));return;}
  let b=es.map(([i,j])=>1<<idx[p[i]][p[j]]),rev=es.map(([i,j])=>p[i]>p[j]);
  let seen=new Set,diam=0,orbit=0;
  for(let i=0;i<n;i++)if(!seen.has(i)){
   let c=[],v=i;while(!seen.has(v)){seen.add(v);c.push(v);v=p[v];}
   if(c.length%2===0){for(let k=0;k<c.length/2;k++)diam|=1<<idx[c[k]][c[k+c.length/2]];
    orbit|=1<<idx[c[0]][c[c.length/2]];}
  }
  ps.push({b,rev,diam,orbit});
 }
 rec([],Array.from({length:n},(_,i)=>i));
 let vis=new Uint8Array(1<<es.length),hist={},truehist={},checks=0;
 function parity(x){let y=0;while(x){x&=x-1;y^=1;}return y;}
 for(let m=0;m<vis.length;m++)if(!vis[m]){
  let den=0,sum=0,tr=0;
  for(let p of ps){
   let image=0,sgn=0;for(let i=0;i<es.length;i++)if(m>>i&1){image|=p.b[i];sgn^=p.rev[i];}
   vis[image]=1;if(image===m){den++;sum+=1-2*parity(m&p.diam);tr+=1-2*sgn;
    if(sgn!==parity(m&p.orbit))throw Error("sign");checks++;}
  }
  let k=String(sum/den),j=String(tr/den);
  hist[k]=(hist[k]||0)+1;truehist[j]=(truehist[j]||0)+1;
 }
 console.log({n,hist,truehist,checks});
}
```

The strict comparison still holds since E2≤E. 3,634 automorphism-character checks, no disagreement with the orbit formula. Note the sign is on edge orientations, not the permutation sign on edges. The source's score/degree profile obstruction remains a different result; correcting its sign does not construct a static or recursive bijection.

Connections: [actual spine intersection](https://github.com/eliottcassidy2000/math/commit/213e516d695339df9472878980ab5f8ff9f5717f) distinguishes physical support and quotient, [twisted Burnside census](https://github.com/eliottcassidy2000/math/commit/b805877033388c502e3e472850b453f01ba1aa16) keeps the transported signs, [three-sixties projective order](https://github.com/eliottcassidy2000/math/commit/54dd3952098bfb8535ffdcfef2f2ab027e9774c5) distinguishes a cycle from its quotient period. [Cauchy's ternary edge-orbit counting](https://github.com/eliottcassidy2000/each-problem/commit/6cf9e2d88ad8a50495c165ebff20a27abe7e081d) counts actual orbit lengths, not raw edge multiplicities. A future recursive set-bijection attempt must preserve only a genuinely compatible deletion relation, not this incorrect sign.
