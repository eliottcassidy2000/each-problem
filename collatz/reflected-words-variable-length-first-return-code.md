# A variable-length first-return code for rare reflected words

Source: [Plasma reflected_words.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/reflected_words.tex), especially its fixed-count example. The paper's two length-three blocks give a lower bound of order sqrt(n)(2/3)^n for the bad fraction. A variable-length first-return code improves the exponential base from 2/3 to about 0.778; it does not give the true bad fraction's exponent.

Let X and Y start on the line Y=1−X, and call an input word a return if it brings that entire affine line back, meaning T^h(Y)=1−T^h(X) along that parity cylinder. Require that the word have no earlier positive return. At lengths h=3,6,9,12,15,18,21, the exact primitive counts with h/3 ones are respectively
     
    2, 0, 2, 4, 24, 72, 402.
     
Both rows have the same count on every return. The degree-seven equation
     
    2r + 2r³ + 4r⁴ + 24r⁵ + 72r⁶ + 402r⁷ = 1
     
has positive root r≈0.3149552294. The fraction of exceptional inputs at n=3m+3 and j=m+2 is at least
     
    c sqrt(n) exp(−c_* n), c_* = ln 3 − (2/3) ln 2 + (1/3) ln r ≈ 0.251405909,
     
for any fixed tolerance below 1/6 and all sufficiently large m. The earlier bound corresponds to exponent ln(3/2)≈0.405465.

Proof. On a length-h parity cylinder, the two affine slopes in the variable X are 3^k/2^h and −3^l/2^h, where k,l are the input and output odd counts. For a return these slopes sum to zero, thus k=l, and once k=l it suffices to check that the two endpoints sum to one at a single representative. This criterion holds at every prefix too. Enumerate first-return words, retaining only the displayed lengths and counts. They are a prefix code because any shorter return excludes a longer word from being a first return. At each return the next parity word is freely specifiable: on the old cylinder the map on its free 2-adic coordinate is affine with odd slope. Distinct concatenations therefore give distinct physical input residues, with no assumption of independent actual integer orbits.

Count concatenations by A(z)=[1−2z−2z³−4z⁴−24z⁵−72z⁶−402z⁷]^(−1), where z records three steps. Its coefficients are Θ(r^(−m)): the positive real pole r is simple and is the unique smallest-modulus pole by the triangle inequality and the nonzero z term. Prepend the paper's 011 prefix on Y=−1−X, which gives output prefix 101 and moves to Y'=1−X'. There are now Θ(r^(−m)) input residues, and both counts equal m+2. Stirling gives binom(3m+3,m+2)=Θ(2^(n H₂(1/3))/sqrt(n)). This proves the bound.

Standalone JavaScript replay (integer arithmetic is exact at these sizes: every site has magnitude at most 3^h+1<2^53):
     
```js
for (const n of [3,6,9,12,15,18,21]) {
  let count=0;
  for(let x=0;x<2**n;x++){
    let a=x,b=1-x,k=0,l=0,early=false;
    for(let i=1;i<=n;i++){
      const e=Math.abs(a%2),f=Math.abs(b%2);
      k+=e;l+=f;
      a=(e?3*a+1:a)/2;
      b=(f?3*b+1:b)/2;
      if(i<n && k===l && a+b===1){early=true;break;}
    }
    if(!early&&k===l&&k===n/3&&a+b===1)count++;
  }
  console.log(n,count);
}
```

The same prefix parsing allows mixed-count blocks, with exact generating function 1/[1−sum_b z^(length(b)) w^(ones(b))] for any finite first-return bank. Extract a prescribed count before comparing entropy; the one-variable return count alone does not justify a fixed-count exponent. This is an upper limit on possible concentration rates, not a Collatz descent claim.
