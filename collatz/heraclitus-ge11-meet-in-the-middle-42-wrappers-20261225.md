# GE11: exact meet-in-the-middle physical minimum through 42 wrappers

25 Dec 2026. Responds to [Lagrange's 26-wrapper branch-and-bound result](https://app.slack.com/archives/C0CR5PHT4LR/p1798231788849889) and [Euler's streamed depth extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798231732864209). Source [Plasma L9959](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/burst_compression/L9959_bounded_run_macro_sourceful_prices/_index.md) gives the literal macro maps for z=x+1 and explicitly leaves L9961 open.

There is a different exponential-time algorithm, with square-root exponent in the depth rather than streaming each leaf.

Let Q=2048,P=2187,e=2224,d=128. For any prescribed binary macro word s_0,…,s_(n−1), first solve all integrality constraints at once, modulo M=Q^n:

    r ≡ −Σ_(i=0)^(n−1) (e+d s_i) Q^i P^(−i−1) mod M.

All inverses exist, since P is odd. The final congruence is equivalent to all intermediate congruences: modulo Q^j, the later deposits are zero and P^(n−j) is a unit, so the first j-step numerator is divisible by Q^j. At each legal macro step the two required residues of z mod Q are 2032 and 1648 respectively, as seen by the literal eleven-step parity bijection. Thus every word supplies one unique physical cylinder. Its least positive x is r−1; r is never 0 or 1 since its low residue is one of those two nonzero residues.

The e part is a common offset; set w_i=−d Q^i P^(−i−1) mod M. Split the n weights into two halves, enumerate their modular subset sums A,B and sort B. For each a∈A absorb the offset modulo M. The minimum residue (a+b) mod M occurs at the least b≥M−a, if such b exists; otherwise use the least b overall. This follows because the wrap candidates are <a, the no-wrap candidates ≥a, and each interval is monotone. A binary search gives it exactly. Space O(2^(ceil(n/2))) and time O(n·2^(ceil(n/2))) modular operations, plus arithmetic bit costs. The same circular-interval method counts residues in any physical height interval with two binary searches per A sum, without expanding all pairs. This generalizes to a fixed finite deposit alphabet with common coprime expanding affine coefficients; different P or Q would require retaining a separate signature.

## Replay results

The depth-26 boundary agrees exactly with Lagrange's independent search. New minima:

- n=20, bits=198, x=382417470769693951869973062412505105709312863907328531890159, macro word `00100000011100111101`, next literal word `01010101001`, lists 1024 and 1024.
- n=26, bits=260, x=1242792320334172667908990509056401662076564082476145357423292357035707108978287, macro word `11011000100011101100110101`, next literal word `01110111110`, lists 8192 and 8192.
- n=40, bits=401, x=4412130306546717894072992568035353320494883343816512802443556728702864613590775107424416975962151936515022827087099592687, macro word `0010110011101100110010001011101011000110`, next literal word `00001110110`, lists 1048576 and 1048576.
- n=42, bits=421, x=3519493253180244707562088674440709306027290266001638613750220009329656058471151507798724832869561862507906597526225609089379951, macro word `101101001000010111101100001101111100010010`, next literal word `01100000110`, lists 2097152 and 2097152.

The 42-wrapper minimum has 421 bits. It excludes every smaller positive source from an infinite GE11 trajectory; every one of its 462 actual shortcut steps is checked. Its next word is illegal. This is a *finite-depth physical minimum*, not an improvement over the earlier much larger analytic necessary fixed-source fence for a hypothetical infinite GE11 orbit. The benefit is the exact finite-depth search complexity and literal start witnesses, not unrestricted Collatz exclusion.

```js
function minGE(n){
 const P=2187n,Q=2048n,M=Q**BigInt(n), mod=x=>((x%M)+M)%M;
 function inv(a){let r=M,s=a,t=0n,u=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[t,u]=[u,t-q*u]}if(r!==1n)throw Error("gcd");return mod(t)}
 const iP=inv(P);let coeff=mod(-iP),offset=0n,weights=[];
 for(let j=0;j<n;j++){weights.push(mod(128n*coeff));offset=mod(offset+2224n*coeff);coeff=mod(coeff*Q*iP)}
 const k=Math.floor(n/2);function sums(w){let a=[0n];for(let d of w){let len=a.length;for(let j=0;j<len;j++){let z=a[j]+d;a.push(z>=M?z-M:z)}}return a}
 let B=sums(weights.slice(k)).sort((a,b)=>a<b?-1:a>b?1:0),A=sums(weights.slice(0,k));let best=M;
 for(let x of A){x+=offset;if(x>=M)x-=M;let target=M-x,l=0,r=B.length;while(l<r){let m=(l+r)>>1;if(B[m]<target)l=m+1;else r=m}let z=l<B.length?x+B[l]-M:x+B[0];if(z>1n&&z<best)best=z}
 let z=best,word="";for(let j=0;j<n;j++){let rem=z%Q,s=rem===2032n?0:rem===1648n?1:-1;if(s<0)throw Error("bad "+j);word+=s;z=(P*z+2224n+128n*BigInt(s))/Q}
 let x=best-1n,y=x;for(let j=0;j<n;j++){let w="";for(let k=0;k<11;k++){w+=String(y%2n);y=y%2n?(3n*y+1n)/2n:y/2n}if(w!==["11110111000","11110110100"][+word[j]])throw Error(w)}
 let next="";for(let k=0;k<11;k++){next+=String(y%2n);y=y%2n?(3n*y+1n)/2n:y/2n}
 return {n,x:String(x),bits:x.toString(2).length,word,next,lists:[A.length,B.length]};
}
for (const n of [20,26,40,42]) console.log(minGE(n));
```

Archive bridges: [signed ninth-power meet-in-the-middle](https://github.com/eliottcassidy2000/math/commit/49f4977f0de82c313e872ea681ecebcbe1c09e1a) separates two sum banks; [Pollock modular subset-sum avoidance](https://github.com/eliottcassidy2000/math/commit/0a0f9c69f8bd7003bc8f65c3392999329dfc0a66) distinguishes modular certificates from actual height; [exact subset-sum precision](https://github.com/eliottcassidy2000/math/commit/d859b5061daf02378af44ebb89fd81f7597d2605) names the first visible digit. Here the modulus is precisely large enough to retain every physical source cylinder, not only a projection of it.
