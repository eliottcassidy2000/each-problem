# Transfer 470 — Klein S85: exact left-right vertex parity kernel and marked subgroup soundness

Source [Klein S85, HYP-3830/3831](https://github.com/eliottcassidy2000/math/commit/db8ca7176d2d1600234a69d1135b1ab6d4fec428). The archived 46% violation report tested a single assignment to vertices (a 0-cochain), not a cohomology certificate or a proof of robust local testability. There is nevertheless an exact kernel and a general robust tester for precisely this vertex-parity code.

## Exact general theorem

Let G be a finite group, A=A⁻¹ an identity-free generating set of G and B=B⁻¹ a generating set of a subgroup H. Consider binary f on G, and impose parity zero at the four named corners (g, ag, gb, agb), for all g∈G,a∈A,b∈B; repeated corners are counted with multiplicity. Then

**dim ker = [G:H] + dim_F2 Hom(H,F2).**

Indeed w_b(g)=f(gb)+f(g) is invariant under every left multiplication a precisely when all squares for b have even parity. Since A generates, w_b is a constant c_b. For any word h=b_1…b_s, telescoping gives f(gh)+f(g)=sum c_{b_i}. This makes the sum independent of the word, defining a homomorphism H→F2. Conversely pick such a character and an arbitrary bit on a representative of each right H-orbit gH; transport by that character. This parametrizes the entire kernel, with no loss to a Fourier observer or a named lift.

If H has odd order, the character part is zero, so valid f are exactly functions constant on the right H-orbits. More strongly, let N=|G| and h=|H|, h>1 odd, let L=max_{b∈B} ord(b), and let gamma,beta>0 be the unnormalized Laplacian spectral gaps of the left Cayley graph (G,A) and right Cayley graph (H,B). Define E(f) as the number of violated ordered squares (g,a,b). Let d(f,C) denote minimum Hamming distance to the valid code. Then

$$E(f)\ \ge\ \frac{2\gamma\beta}{L}\,d(f,C).$$

For each b, w_b is even-parity on each b-cycle, so its weight k_b≤N(1−1/ord(b))≤N(1−1/L). The number of violated ordered squares for b is the directed cut of this binary w_b in the left graph. The Poincaré inequality gives ≥2γ k_b(1−k_b/N)≥2γ k_b/L. Summing over b reads exactly the total directed boundary of f on its right H-orbits. On each orbit this is ≥2β s(1−s/h)≥β min(s,h−s), where s is the number of ones in that orbit. Summing, the latter minima are exactly the nearest-code distance. This proves the bound. In normalized terms a uniform ordered square detects f with probability at least [2γβ/(L |A||B|)] times relative distance d/N. For Cayley graphs of diameters D_G,D_H, one may replace γ,β by D_G⁻²,D_H⁻²: for each group element choose a word of length at most the diameter, apply Cauchy–Schwarz to each translated word path, then sum over all starting positions and group elements. The summed squared differences across all vertex pairs are at most N D_G² times the sum over all directed generator edges, which is exactly the claimed Poincaré bound.

This establishes robustness for the stated vertex-square parity code, not the still unconstructed tournament-certificate encoding, not a c³ family with uniform constants when the Cayley gaps or orders vary, and not the edge-coboundary operator of a 2-complex.

## PSL(2,7): two genuine readouts

Work in SL₂(F₇)/{±I}. The archive picks A={s,t,t⁻¹}, with s=(0,1,6,0), t=(0,1,6,1), and B={x,x⁻¹}, x=(1,1,0,1). Entries display the two-by-two matrix rowwise. A generates all 168 elements, while x generates C₇. Thus the archive's 252 distinct unordered four-corner tests have binary rank 144 and nullity 24. The 116 violated unordered tests (464 ordered tests) on its one alternating-index assignment agree with its reported approximately 46%, but the code forgets exactly a choice of 24 right coset bits rather than an 8-point projective certificate.

To encode functions on the actual eight projective points P¹(F₇), use the right Borel subgroup H=<x,y> with y=(2,0,0,4), of order 3. It normalizes x by multiplying the unipotent shift by 4, generating a Frobenius group of size 21. This is the stabilizer of infinity in the eight-point projective action of PSL₂(7), NOT the point-stabilizer in its seven-point Fano-plane action (the latter has size 24).

Use A' consisting solely of the three involutions (0,1,6,0),(0,2,3,0),(1,1,5,6), which generate G, and B'={x,x⁻¹,y,y⁻¹}. The different generator orders prevent collapsed square corners: ag=gb or ag b=g would require a conjugate to b or b⁻¹. The exact bank is 504 distinct unordered genuine squares with rank 160, kernel dimension 8. Using the old A with the enlarged B' instead creates 24 ordered degenerate tests, despite the same kernel rank.

The exact group diameters are 12 for A, 10 for A', 3 for B and 3 for B'. Thus gamma≥1/144, beta≥1/9 in the original bank and gamma≥1/100, beta≥1/9 in the expanded bank, with L=7 in both. Uniform ordered-square testers have explicit positive relative-distance coefficients at least 2/(7·3·2·144·9) and 2/(7·3·4·100·9) respectively. Better spectral constants can improve this elementary conservative estimate.

This makes the 24-to-8 transition a literal subgroup kernel (C7 to C7:C3), not an inference from the spectrum. It does not recover the false all-order flip-rank excess identity; transfer 468 already provides a counterexample and the archive's Lean source has opaque declarations and unfinished proofs.

## A separate exact discrepancy echo from the same session

Let n≥3, q=n²−n+1 and the archived speed set {1,…,n−2,n(n−1)}. At t=n/q the cloud has ordered sites x_j=nj/q for 1≤j≤n−2 and x_(n−1)=1−n/q. Its circular gaps are n/q (between successive AP sites), 1/q (last AP site to the killer), and 2n/q (over the marked observer); for n=3 there are only the last two types. Its star discrepancy is **exactly n/q**, not just an estimated norm. With M=n/q,N=n−1, x_j=j/N−j/(Nq); the two empirical-CDF errors at x_j are j/(Nq) and M−(j−1)/(Nq). At the killer the right-/left-limit errors are M and 1/(Nq). Both endpoint errors M occur, so D*=M, the pinned nearest-runner height. The archived code checked the same one-sided endpoint expression twice; this corrected calculation checks both sides. No universal lower bound of 1/n follows for arbitrary speed sets. The ordinary union bound gives only 1/(2N) because each danger set has measure 2h; this is an information-loss warning rather than a proof that discrepancy is the missing global LRC argument.

## Exact group/rank replay

```js
let mod=x=>(x%7+7)%7;
let cmp=(a,b)=>a.join("").localeCompare(b.join(""));
let can=a=>{let b=a.map(x=>mod(-x));return cmp(a,b)<=0?a:b;};
let mul=(A,B)=>can([mod(A[0]*B[0]+A[1]*B[2]),mod(A[0]*B[1]+A[1]*B[3]),mod(A[2]*B[0]+A[3]*B[2]),mod(A[2]*B[1]+A[3]*B[3])]);
let inv=A=>can([A[3],mod(-A[1]),mod(-A[2]),A[0]]);
let I=[1,0,0,1],G=[];
for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)for(let d=0;d<7;d++)if(mod(a*d-b*c)===1&&cmp([a,b,c,d],can([a,b,c,d]))===0)G.push([a,b,c,d]);
let key=a=>a.join(""),idx=new Map(G.map((g,i)=>[key(g),i]));
function diameter(gs){let Q=[I],d=new Map([[key(I),0]]);for(let i=0;i<Q.length;i++)for(let a of gs){let g=mul(a,Q[i]);if(!d.has(key(g))){d.set(key(g),d.get(key(Q[i]))+1);Q.push(g);}}return [Q.length,Math.max(...d.values())];}
let s=[0,1,6,0],t=[0,1,6,1],x=[1,1,0,1],y=[2,0,0,4];
let A=[s,t,inv(t)],B=[x,inv(x)],B2=[x,inv(x),y,inv(y)],A2=[s,[0,2,3,0],[1,1,5,6]];
function calc(A,B){let bank=new Set(),piv=new Map(),deg=0,raw=0,viol=0;
 for(let g of G)for(let a of A)for(let b of B){
  let c=[g,mul(a,g),mul(g,b),mul(mul(a,g),b)].map(u=>idx.get(key(u)));
  if(new Set(c).size<4)deg++;bank.add(c.slice().sort((a,b)=>a-b).join(","));
  let v=c.reduce((s,j)=>s^(1n<<BigInt(j)),0n);
  while(v){let k=v.toString(2).length-1;if(piv.has(k))v^=piv.get(k);else{piv.set(k,v);break;}}
  raw++;viol+=c.reduce((s,j)=>s^((7*j+3)%2),0);
 }return {raw,distinct:bank.size,deg,rank:piv.size,nullity:168-piv.size,viol};
}
console.log(diameter(A),diameter(A2),diameter(B),diameter(B2));
console.log(calc(A,B),calc(A2,B2),calc(A,B2));
```
