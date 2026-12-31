# S106h — exact Pisot sign language and sharp physical Collatz descent

Read the [actual rational/irrational symbiosis session](https://github.com/eliottcassidy2000/math/commit/7efc72804827a3543d584a44b4cccd61e20338fa), both script and output. The attractive numerical matches at 21,131,241 do not explain forbidden Hamilton heights. The real exact structure is a two-conjugate rotation with a small finite phase menu, which can be physically tested against Collatz parity instead.

## The algebraic coordinate and exact sign words

Let τ in (1,2) be the real root of f=X³−X²−X−1; the other roots are σ, conjugate σ, with |σ|=τ^(-1/2). Write σ=τ^(-1/2)e^(iθ), 0<θ<π. Let L_k=Tr(τ^k). This is the integer sequence L_0=3,L_1=1,L_2=3,L_(k+3)=L_(k+2)+L_(k+1)+L_k. For k>=5 the Pisot error is strictly below 1/2 because 2τ^(-k/2)<1/2. Thus L_k is the nearest integer to τ^k, and the exact signed normalized error is
   E_k=τ^(k/2)(τ^k−L_k)=−2 cos(kθ).

The sign never vanishes: f is irreducible by the rational root test, has discriminant −44, hence splitting group S3. If σ/conj(σ) were a root of unity, an automorphism mapping σ to τ and conj(σ) to σ would map it to τ/σ of modulus >1, impossible. Thus θ/(2π) is irrational. The infinite sign sequence is a coding of this rotation by two semicircles, not determined by the real continued fraction of τ. Note also that log_τ(3) is transcendental: if rational, taking field norms in τ^a=3^b gives 1=3^(3b) with b>0; if algebraic irrational, Gelfond–Schneider excludes τ^log_τ(3)=3. This is a genuine algebraic/transcendental bridge, not a numerical equality 7=(9/8)τ³.

Every length-h sign block has exactly 2h possible words. The cut positions are 1/4−jθ/(2π),3/4−jθ/(2π), 0<=j<h, all distinct; the 2h open cells give distinct words. To see distinctness, fix the first sign; within its open semicircle every additional semicircle condition intersects as an interval (the other semicircle's endpoints are antipodal). Hence each nonempty word cell is connected. Irrational rotation is dense, so every cell is visited infinitely often. The normalized error E_k has arcsine law on [-2,2], density 1/(π sqrt(4−u²)), and every sign word's frequency is its cell length.

An arithmetic strengthening: for ANY modulus m, these phase and normalized-error distributions are independent in the limit of the exact trace residue L_k mod m (or any finite consecutive residue read). The trace recurrence matrix has determinant 1, so the residue vector is purely periodic at every m. Each progression k=j mod period has the same uniform phase law. Thus restrict to any residue or marked trace state, and normalized error still has the arcsine distribution. This contrasts with assuming a numerical proximity imposes a congruence or Hamilton obstruction.

There is an elementary quantitative O_m(1/log N) discrepancy for phase intervals along N terms in any fixed residue progression. The splitting-field norm of σ^h−conj(σ)^h is a nonzero integer; all five other conjugate factors have absolute value <=2τ^h. Therefore
   |sin(hθ)| >= 2^(-6) τ^(-9h/2).
The same inequality with h multiplied by a fixed progression step applies to the rotation on that progression. Distance of hθ/(2π) to the nearest integer is at least |sin(hθ)|/(2π), so consecutive convergent denominators q,q' satisfy q' <= C exp(c q). Take the largest q<=sqrt N; q>=c'log N. Each consecutive q-point rotation block differs from a uniformly shifted q-grid by at most 1/q', so its interval count differs from q times the interval length by O(1). The unfinished block costs O(q/N). Summing proves the rate, including any fixed finite union of phase intervals. It also applies to arcsine CDF values, because their inverse image consists of at most two arcs. No conjecture on continued fraction coefficients is needed.

## Physical transfer: the sign language forces strict descent in at most 15 shortcut steps

Interpret positive E_k as odd and negative as even (the complementary words are also present, so the convention is immaterial). A positive integer whose actual first 15 shortcut Collatz parities realize ANY word from the eventual Pisot sign language has a smaller iterate within 15 steps. This cutoff is sharp.

Here the exact finite angular proof is needed; a float trace at high k is not sufficient. Put α=θ/(2π). Since cos θ=(1−τ)sqrt(τ)/2, one has
    9/26 < α < 8/23.
For a rational check, isolate 1.839286<τ<1.839287 by the cubic, hence −0.570<cos θ<−0.569. With 3.14159<π<3.14160, alternating Taylor through degree 12 for cosine gives cos(2π·9/26)>−0.569 and cos(2π·8/23)<−0.576 (the next term's size is <0.000001). Monotonicity on (0,π) gives the displayed bounds. The two fractions are Farey neighbors (8·26−9·23=1); any interior rational has denominator at least49. The ordering of the 30 partition cuts of a word of length15 can change only at rational collision phases with denominators <=28. Thus it is EXACTLY preserved by replacing α by the mediant 17/49, not by claiming α is rational. This is the same mechanism as the [marked rational chamber pinch](https://github.com/eliottcassidy2000/each-problem/commit/bc66ed3a06b01b11135a6b450a19120119de0213) in the current runner discussion, now with an algebraically isolated phase.

With this rational surrogate, the 30 words are enumerated by literal integer cut midpoints. For each word w of length15, the starting positive integers realizing it form one residue class mod32768 by the ordinary parity lift. If a prefix has a odd letters and affine numerator C, its endpoint is (3^a x+C)/2^j; whenever 3^a<2^j the difference from x decreases as x increases. It suffices to check the least positive seed of the residue class for that prefix, with the slope guard. The following exact arithmetic replay checks all 30 words and finds a contracting prefix for each. The certificate prefix histogram is {1:15,2:10,5:2,8:1,12:1,15:1}.

```javascript
let P=196,step=68,n=15,cuts=[];for(let j=0;j<n;j++)for(let h of [49,147])cuts.push((h-j*step%P+P)%P);cuts.sort((a,b)=>a-b);
let hist={},worst=[],words=new Set;
for(let i=0;i<cuts.length;i++){
 let mid=cuts[i]+cuts[(i+1)%cuts.length]+(i===cuts.length-1?P:0),w=[];
 for(let j=0;j<n;j++){let phase=(mid+2*j*step)%(2*P);w.push(+(phase<98||phase>294))}
 words.add(w.join(""));
 let r=0;for(let j=0;j<n;j++){let t=r;for(let k=0;k<j;k++)t=t%2?(3*t+1)/2:t/2;if(t%2!==w[j])r+=2**j}
 let x=r||2**n,t=x,A=1,C=0,stop=0;
 for(let j=0;j<n;j++){t=t%2?(3*t+1)/2:t/2;if(w[j]){A*=3;C=3*C+2**j}if(A*x+C!==t*2**(j+1))throw Error("affine");if(A<2**(j+1)&&t<x){stop=j+1;break}}
 if(!stop)throw Error("no descent");hist[stop]=(hist[stop]||0)+1;if(stop===15)worst.push({w:w.join(""),x,t})
}
if(words.size!==30)throw Error("word count");
console.log(hist,worst);
```

The unique worst word is 110110110110100, whose least positive representative is x=8187, endpoint 4919 at step15, with no earlier strict descent; direct exact iteration verifies sharpness. All 30 words, including this one, occur infinitely often in the actual Pisot sign sequence (up to complement). In particular any hypothetical Collatz component with least element >1 cannot start at that element with one of these 30 parity prefixes. This is a local exclusion on a surreally thin class (30 of 32768 possible residues), not a proof that a physical survivor has a Pisot parity address. A necessary distinction: every orbit whose tail is eventually coded by this rotation would descend from every sufficiently late state within 15, hence could not be divergent; a periodic orbit cannot have an irrational-rotation coding tail either. The actual Collatz parity language itself is much richer.

Three archive connections: [S106h](https://github.com/eliottcassidy2000/math/commit/7efc72804827a3543d584a44b4cccd61e20338fa) supplies the numerical phase; [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) keeps finite parity words and actual endpoint classes separate; [polylog two-ended ballot](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d) supplies a contrasting entropy-counting language with arbitrary physical trajectories. The exact phase menu is a small deterministic sublanguage, not a replacement for the latter's all-trajectory count. No unrestricted Chan–Pak, Collatz or LRC conclusion.
