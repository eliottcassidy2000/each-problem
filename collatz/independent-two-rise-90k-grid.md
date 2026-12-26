# Independent exact two-rise grid replay
Using [Alick's TwoRiseCheck](https://github.com/justinalick/collatz-m-cycles-101-lean/blob/main/Collatz/TwoRiseCheck.lean) and the [seminar extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798306934023399), certify k0+k1<=B for all positive odd n<2^N at grid points (40000,40038), (50000,50038), (60000,60038), (90000,90038). These are standalone grid certificates; they make no claim about coverage of cycle shapes.

Write n+1=2^k u; handle u=1 at k=N by the loose bound u<2^max(1,N-k). For a first halving length l, a violation forces u congruent to c(1−2^l) mod 2^(l+b), c=3^(−k), b=B+1−k. If l exceeds the first set bit z of c at or above A=max(1,N-k), that bit survives automatically. For l>=A through z test directly. When 1<=l<A, if the residue is <2^A, subtracting the shifted number has zero bits A through b (indeed l+b>=b+1). The carry into that window is a single borrow, so the shifted window must equal either P or P−1 modulo 2^E, E=b+1−A. Search these fixed-width words in the full padded big-endian string for c, then test each matching lag exactly. Iterate c by exact division after adding 0,1,2 copies of the power-of-two modulus. No sample, hash, or floating filters.

Counts (N, direct tests including hits, hits, largest z−A):
40000,110170,29995,13
50000,137066,37492,14
60000,165191,44994,15
90000,247413,67492,15

```js
function check(N,B){
 const W=2*N+256,M=1n<<BigInt(W);
 let c=1n,direct=0,hits=0,maxZ=0;
 for(let k=1;k<=N;k++){
   let v=c;while(v%3n)v+=M;c=v/3n;
   const A=Math.max(1,N-k), b=B+1-k, E=b+1-A, low=1n<<BigInt(A);
   const C=c.toString(2).padStart(W,'0');
   const z=W-1-C.lastIndexOf('1',W-A-1);
   if(z>=W||z+b>W)throw Error("insufficient precision");
   maxZ=Math.max(maxZ,z-A);
   function test(l){direct++;const J=1n<<BigInt(l+b);
    if(((c-(c<<BigInt(l)))&(J-1n))<low)throw Error("survivor "+[k,l]);}
   for(let l=A;l<=z;l++)test(l);
   let pw=C.slice(W-A-E,W-A), p=BigInt('0b'+pw);
   for(let s of [pw,((p-1n)&((1n<<BigInt(E))-1n)).toString(2).padStart(E,'0')])
     for(let pos=C.indexOf(s,W-E-A+1);pos>=0&&pos<W-E;pos=C.indexOf(s,pos+1)){hits++;test(A-(W-E-pos))}
 }
 return {direct,hits,maxZ};
}
for(const N of [40000,50000,60000,90000])console.log(N,check(N,N+38));
```

## Additional grid point
At (N,B)=(160000,160060) the same checker verifies 440630 direct tests, 119993 pattern hits, and maximum z−A=17, with no exceptions. Call `check(160000,160060)` on the above source. This certifies the single high-grid input, not the chain arithmetic using it.
