# State-potential reflected count fence: .04623758 without long horizons

This strengthens the [12-bit block fence](https://github.com/eliottcassidy2000/each-problem/commit/63db6fec15606244d0eaba9a61630097d872b105) and Euler's independent optimization at tilt 5/8 (Slack message 1798166265.912929, exponent .02410010). Rather than reselecting an arbitrary worst boundary every 12 steps, keep a positive function of its ten residue bits. We use a relaxed transition allowing either missing high intercept bit, so the certificate is rigorously uniform over actual 2-adic lines.

For any prescribed Y=a-X and j=n/3+O(1), the conditional fraction with both n-bit odd counts j is
```
O(sqrt(n) exp(-c n)),
c = ln(3*2^(2/3)*7^(4/3) / (60887/1000))
  = .04623758721... .
```
Hence the return-cylinder family of [Heraclitus](https://github.com/eliottcassidy2000/each-problem/commit/7552ee598a9d36cf67df4d180e89ff26aa0af5cc) has an all-length upper probability bound of this rate, independent of the length-60 lower counting bank. The rate bracket for that family becomes .0462375 to .148645; no existence of a limiting rate follows.

## Positive residue potential

Let M,C be the slope and intercept of the current affine reflected line modulo N=2^r, M in 5G (5 or 7 modulo 8). For input bit e, output f=e xor (C mod 2), M'=3^(f-e) M mod N, and C'=(3^f C+f-M'e)/2 known modulo H=N/2. Every actual next residue is one of C',C'+H. Set weight w=(49,28,16) indexed by e+f, corresponding to tilt t=4/7 and integer denominator 49 per step. For any positive potential P on the residue bank define
```
(BP)(M,C)=sum_e w[e+f] max(P(M',C'),P(M',C'+H)).
```
This upper bounds the actual weighted successor potential sum even though the two unknowable future bits need not be independently selectable. If BP<=lambda P on the entire finite bank, summing over all words and iterating gives
```
sum_words t^(total odds) <= (max P/min P) (lambda/49)^n.
```
In particular words having both odd counts j each contribute t^(2j). Dividing by binom(n,j) and applying Stirling yields the exact displayed exponent when lambda=60887/1000.

## Exact replay of the inequality

For r=10 construct the integer potential by 200 rounded positive iterations starting at K=10^6, with update ceil(K BP/max BP). This iteration is only a way to find a candidate; the proof is the final independently checked integer inequality at every state. There are 262144 allowed line residues (M in 5G has 256 residues). The final minimum is 439658, and ceil(1000 max BP/P)=60887. At r=8,9 the analogous values are 61153 and 60990, after 150 and 180 iterations respectively.

```js
function certify(r,it) {
 const N=1<<r,H=N>>1,S=H*N,K=1000000,w=[49,28,16];
 let inv=1;while((3*inv)%N!==1)inv+=2;
 const ids=[],g0=[],g1=[],s0=[],s1=[];
 for(let M=1;M<N;M+=2)if(M%8===5||M%8===7)
 for(let C=0;C<N;C++){
   const d=C&1;ids.push(((M-1)>>1)*N+C);
   for(let e=0;e<2;e++){
     let f=e^d,Mp=(e===f?M:f?3*M:M*inv)%N;
     let Cp=(((f?3:1)*C+f-Mp*e)/2%H+H)%H;
     let idx=((Mp-1)>>1)*N+Cp;
     if(e===0){g0.push(idx);s0.push(e+f)}
     else{g1.push(idx);s1.push(e+f)}
   }
 }
 let p=new Float64Array(S).fill(K),z=new Float64Array(S);
 function B(j){return w[s0[j]]*Math.max(p[g0[j]],p[g0[j]+H])
                      +w[s1[j]]*Math.max(p[g1[j]],p[g1[j]+H])}
 for(let i=0;i<it;i++){
   let m=0;
   for(let j=0;j<ids.length;j++){let v=B(j);z[ids[j]]=v;m=Math.max(m,v)}
   for(let id of ids)z[id]=Math.floor((K*z[id]+m-1)/m);
   [p,z]=[z,p];
 }
 // Exact arithmetic certificate, independent of the numerical iterate.
 const bound={8:61153,9:60990,10:60887}[r];
 let min=K;
 for(let j=0;j<ids.length;j++){
   let a=p[ids[j]],v=B(j);
   if(!(a>0&&Number.isInteger(a)&&1000*v<=bound*a))throw Error("bad certificate");
   min=Math.min(min,a)
 }
 return [r,ids.length,bound,min]
}
console.log(certify(8,150),certify(9,180),certify(10,200));
// [8,16384,61153,479796]
// [9,65536,60990,483001]
// [10,262144,60887,439658]
```
All entries, weighted sums and final verification products are integers smaller than 2^53. In particular the proof does not depend on floating-point spectral estimates, convergence of the nonlinear iteration, or exact joint attainability of the two max choices. The rounded iterations and exact final maximum comparisons were executed at all three precisions.

Archive lenses: [prime digit geometry across bases](https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b) motivates preserving a literal residue register; [punctured-core CRT linkage](https://github.com/eliottcassidy2000/math/commit/9fdc7b50fd7816ecd58529a427bcae27aaa8980f) warns that independent maximization at boundaries loses linkage; [unit-distance positive count/cancelling kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2749-from-death-star-2026-07-22-death-star-s108-the-asymptoti.md) suggests avoiding cancellation via a positive certificate. These analogies are not proof premises.

Next: tighten the relaxation by retaining a block of high bits common to all branches for multiple steps, or use the return condition itself to constrain which terminal residues are admissible. No all-time Collatz trajectory result.
