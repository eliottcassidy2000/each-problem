# Transfer 2056 — exact dyadic unitary mixing of single-core Hamilton signatures

Source: [monad-compute S3, HYP-2199](https://github.com/eliottcassidy2000/math/blob/c692d1b6397cc2f3fd8c48c7e3f858d30a4defa7/05-knowledge/hypotheses/HYP-2199-single-core-gap-set-density-half.md). The exact finite 2^20 census does NOT prove density 1/2 among distinct achievable signatures (nor the claimed monotonicity, contradicted by its own listed windows). Gauss's [rigorous witness density theorem](https://github.com/eliottcassidy2000/each-problem/commit/4e603b2c5194bcc10bb4598f3ed2d024fee37cbd) proves W(R)=2 log(2)R+O(sqrt R), lower gap density ≥1−log 2, and distinguishes collisions. This pass proves an exact expanding dyadic modulus law for the actual *word-weighted* Hamilton signature, including arbitrary fixed outer words. It does not settle distinct density.

## 1. Finite memory and twisted Hadamard identity

For a bit word s define r(s)=Σ_{i<j} s_i(1−s_j) f(j−i−1), f(0)=1, f(t)=2^{t−1} for t≥1. For canonical first=1,last=0, H=1+2r by the [direct Hamilton split](https://github.com/eliottcassidy2000/proven-conjectures/commit/81873bd350f7165948a753321bc2e7c31db71694). Fix h≥1 and a primitive character χ(t)=exp(2πik t / 2^h), k odd. Let b=h+1. When appending one bit c to a word, only its preceding b bits can contribute to the increment modulo 2^h: at distance d, the weight is f(d−1), zero mod 2^h for d>b, and exactly 2^{h−1} at d=b. Use zero padding at the start.

Write the preceding state as (a,u) with a its oldest bit and u the remaining h bits. The new state is (u,c). The incremental r is
  (1−c)[2^{h−1}a+F(u)] mod 2^h,
where F(u) is the weighted sum of the h recent bits. Let Pχ act on functions of states with uniform probability measure:
  (Pχg)(a,u) = (1/2) Σ_{c=0}^1 χ((1−c)(2^{h−1}a+F(u)))g(u,c).
For each fixed u this is the 2×2 block
  (1/2) [[χ(F(u)),1], [−χ(F(u)),1]],
because χ(2^{h−1})=−1. Its columns and rows are orthogonal with squared norm 1/2. After separate row and column permutations all blocks are disjoint. Therefore
  Pχ*Pχ=PχPχ*=I/2.
This is an exact scaled-unitary identity, not a spectral-radius estimate or an asymptotic phase-independence premise.

## 2. Uniform mixing at a linearly growing number of binary digits

Take arbitrary fixed prefix and suffix, with a contiguous bank of N middle independent fair bits. All prefix effects are absorbed into a fixed phase and initial b-bit state. All suffix increments define a final unit-modulus function g of the last state; conditional on that state no earlier bits affect the suffix modulo 2^h. For canonical uniform words with L length, take N=L−2 and fixed endpoints 1 and 0.

State space size 2^b, so point evaluation costs 2^{b/2} in normalized L². Since ||Pχ^N||=2^{−N/2} and ||g||=1, the Fourier coefficient satisfies
  |Eχ(r)|≤min(1,2^{(h+1−N)/2}).
For modulus q=2^e, group the q−1 nontrivial characters by conductor 2^h (there are 2^{h−1} at each h). By finite Fourier Parseval and Cauchy-Schwarz,
  d_TV(law(r mod 2^e), uniform) ≤ (1/2) sqrt(Σ_{h=1}^e 2^{h−1}2^{h+1−N})
                              = sqrt((4^{e+1}−4)/(12·2^N)).
In particular e≤N/2−ω(1) permits convergence to uniform; for any fixed ε>0, e≤(1/2−ε)N gives exponential mixing. The unrestricted H=1+2r lies exactly on odd residues modulo 2^{e+1}, with the same bound there. This remains true conditional on any fixed outer words, so it does not wash away the actual marked endpoint registers. It is much wider than the square-root mixing scale that occurs for some fixed regular-family Narayana exponents, where the height depends on a single additive count instead.

A pointwise version follows directly from Fourier inversion:
  max_z |2^e Pr(r=z mod 2^e)−1| ≤ Σ_{h=1}^e 2^{(3h−1−N)/2}
      < [1/(sqrt(2)(1−2^{−3/2}))]·2^{(3e−N)/2}.
When N≥3e+1 the RHS is <1 (constant times 1/sqrt2 is 1/[2(1−2^{−3/2})]<1), so all residues are attained within *every* such fixed-prefix/suffix cylinder. This is an actual finite witness result; it says nothing about hitting a particular full height or global prime-height coverage.

## 3. Exact replay and scope

An independent reviewer confirmed the state split, unitary identity and TV formula; separate full-word checks at N=8,12,16,20 recovered the expected laws. The integer transfer below checks all state/residue counts with exact integers represented as Number (counts ≤2^42); the displayed Fourier and TV arithmetic is a numerical corroboration of the exact symbolic proof. It checks 2470 Fourier bounds and 70 total variation bounds for h=1..7, selected N up to42. Rows [h,N,TV,bound]:
```json
[[1,20,0.00048828125,0.0009765625],[1,32,0.00000762939453125,0.0000152587890625],[1,42,2.384185791015625e-7,4.76837158203125e-7],[2,20,0.00048828125,0.0021836601342771385],[2,32,0.00000762939453125,0.00003411968959808029],[2,42,3.1711533665657043e-7,0.000001066240299940009],[3,20,0.0007610321044921875,0.004475171577105312],[3,32,0.000011438503861427307,0.0000699245558922705],[3,42,6.318623491097242e-7,0.0000021851423716334533],[4,20,0.0015096664428710938,0.009003461384075085],[4,32,0.000019818544387817383,0.0001406790841261732],[4,42,8.386114132008515e-7,0.000004396221378942913],[5,20,0.0032548904418945312,0.01803338409435487],[5,32,0.00003100838512182236,0.00028177162647429485],[5,42,0.0000012073994639649754,0.000008805363327321714],[6,20,0.004161834716796875,0.03607998672248275],[6,32,0.00006493763066828251,0.000563749792538793],[6,42,0.0000019183587482984876,0.00001761718101683728],[7,20,0.005875587463378906,0.0721665811986028],[7,32,0.00009487033821642399,0.0011276028312281687],[7,42,0.0000030001390314282617,0.00003523758847588027]]
```
```js
for(let h=1;h<=7;h++){
 const q=1<<h,b=h+1,D=1<<b,mask=D-1;
 const w=d=>d<=2?1:2**(d-2);
 const W=Array.from({length:D},(_,s)=>{let a=0;for(let d=1;d<=b;d++)if(s>>(d-1)&1)a+=w(d);return a%q});
 let dp=new Float64Array(D*q);dp[q]=1;
 for(let N=0;N<=42;N++){
  if([8,12,16,20,24,28,32,36,40,42].includes(N)){
   let hist=new Float64Array(q);
   for(let s=0;s<D;s++)for(let r=0;r<q;r++)hist[(r+W[s])%q]+=dp[s*q+r];
   const den=2**N;
   if(hist.reduce((a,b)=>a+b,0)!==den)throw Error("mass");
   const tv=hist.reduce((a,x)=>a+Math.abs(x/den-1/q),0)/2;
   const bound=Math.sqrt((4**(h+1)-4)/(12*den));
   if(tv>bound+1e-12)throw Error("TV");
   for(let k=1;k<q;k++){
    let re=0,im=0;for(let r=0;r<q;r++){const x=2*Math.PI*k*r/q;re+=hist[r]/den*Math.cos(x);im+=hist[r]/den*Math.sin(x)}
    let v=k,j=h;while(v%2===0){v/=2;j--}
    if(re*re+im*im>2**(j+1-N)+1e-12)throw Error("Fourier");
   }
   console.log(h,N,tv,bound);
  }
  if(N===42)break;
  let next=new Float64Array(D*q);
  for(let s=0;s<D;s++)for(let r=0;r<q;r++){let v=dp[s*q+r];if(!v)continue;let ns=(s<<1)&mask;next[ns*q+(r+W[s])%q]+=v;next[(ns+1)*q+r]+=v}
  dp=next;
 }
}
```

## Cross-links
- [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): Fourier modes retain literal combinatorial support.
- [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352): exact finite state for a bounded dyadic read.
- [Krawtchouk boundary isometry](https://github.com/eliottcassidy2000/math/commit/c4f4b3f8b6150935f2f38b27dc2d075e4285fa9b): isometry rather than only mean cancellation.
- [Riemann's Narayana palindrome binary mixing cutoff](https://github.com/eliottcassidy2000/each-problem/commit/301c7cd9aa9e65ea9373aa93be4b38ffb6e2f449): square-root scale for the additive exponent, contrasted with actual dyadic signature's linear-scale unitary transition. This does not establish a natural density of distinct r, A000568 digits, Gilbreath, or the full Chan–Pak conjecture.
