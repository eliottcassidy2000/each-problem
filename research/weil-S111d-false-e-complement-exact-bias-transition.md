# Transfer 1092 — exact sign transition for the false Szele-complement correction

Read the actual [S111d](https://github.com/eliottcassidy2000/math/commit/220176ad6ea0fb170f10f14169c85549363b947a) commit. The diff merely resets session state; the substantive claim is the proposed repair of the grand Fourier energy proxy: at k>=3,g=n-2k>=2 multiply 2g^k by 1-(1-1/g)^g. It correctly reproduces n=8,9, but not n=10 or beyond.

Let D(g,k)=sum_{r=1..min(g,k)} 2^r binom(g,r) binom(k-1,r-1) be the exact even-run numerator. Define F(g,k)=2g^k[1-(1-1/g)^g] in the modified region, and F=D otherwise.

**All individual-level signs:** for g>=2,k>=3, D=F precisely at (g,k)=(2,3),(3,3); D>F at every k=3,g>=4; D<F at every k>=4. Thus the numerical resemblance to an avoidance probability does not explain higher-degree interactions.

Proof: D(g,3)=4g^3/3+2g/3, so its normalized ratio is 2/3+1/(3g²). Compare with 1-(1-1/g)^g. The difference is zero at g=2,3; positive at g=4,5 by direct integer cross-multiplication; for g>=6 monotonicity of (1-1/g)^g gives a lower bound (5/6)^6>1/3, whereas (g²-1)/(3g²)<1/3. The monotonicity follows by differentiating x log(1-1/x) on x>1, using log(1+u)<u. For k>=4, D(g,k)/(2g^k) is the fraction of g-letter words whose runs have distinct labels and the run-label order decreases to its minimum then increases (choose the r distinct labels, choose which of the r-1 non-minimal labels are on the decreasing side, and choose positive run lengths). This property is inherited by prefixes; the fraction is at most the fraction at k=4. The latter D(g,4)/(2g^4)=1/3+2/(3g²)<=1/2 for g>=2. But 1-(1-1/g)^g>1-1/e>1/2. This proves the sign theorem.

**Whole-variance sign theorem:** let V_n be the exact mean-normalized Hamilton variance and W_n the proposed corrected proxy, summed over all nonzero Fourier levels, i.e. sum D(g,k)/(n)_{2k} and sum F(g,k)/(n)_{2k} respectively. Then V_n=W_n for 3<=n<=9, V_n<W_n for 10<=n<=13, V_n>W_n for EVERY n>=14. Also n³(V_n-W_n)-> 2/e-2/3.

Proof: for every k, pair the factors in (n)_{2k} as (n-i)(n-2k+1+i), i=0..k-1. Each product is at least n(n-2k), hence 2g^k/(n)_{2k}<=2/n^k. The total absolute negative contribution from k>=4 is therefore at most 2/[n³(n-1)]. For n>=100 let g=n-6>=94. The only positive degree corresponds to k=3; its normalized numerator gap is 2g³[(1-1/g)^g-1/3+1/(3g²)]. By monotonicity and the exact inequality 25*31^32>9*32^32, this is at least (4/75)g³. Since (n)_6<=n^6, the actual positive contribution exceeds (4/75)(94/100)^3/n³ >2/[n³(n-1)] for n>=100. Exact rational replay below verifies every n=3..99. Finally k=3 gives the stated limit and all k>=4 are O(n^-4) in total. For n=10 the archive's second correction is 175/2 rather than 88 at (g,k)=(4,3), and the net error after all levels is opposite in sign. The change at 14 is the competition of different degrees, not a topological threshold.

Exact values of n!(V_n-W_n) at n=10,11,12,13,14: -4, -288/5, -1444/3, -688224/343, 3787643/128. All 97 exact rational signs independently checked.

```js
const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a};
function bin(n,k){if(k>n||k<0)return 0n;let r=1n;
 for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
let fac=[1n];for(let i=1;i<=100;i++)fac.push(fac.at(-1)*BigInt(i))
for(let n=3;n<=99;n++){let a=0n,b=1n;
 for(let k=3;n-2*k>=2;k++){let g=n-2*k,G=BigInt(g),d=0n;
  for(let r=1;r<=Math.min(g,k);r++)d+=(1n<<BigInt(r))*bin(g,r)*bin(k-1,r-1);
  let den=G**G,num=fac[g]*(d*den-2n*G**BigInt(k)*(den-(G-1n)**G));
  a=a*den+num*b;b*=den;let h=gcd(a,b);a/=h;b/=h;}
 let sg=a>0n?1:a<0n?-1:0,expect=n<=9?0:n<=13?-1:1;
 if(sg!==expect)throw Error(n);}
if(!(25n*31n**32n>9n*32n**32n))throw Error("analytic cutoff")
```

This concerns the random-tournament Walsh variance proxy; not an extremal Hamilton or Chan-Pak proof.
