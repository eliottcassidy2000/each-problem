# Sublinear equal-clock Collatz translation compiler on 5- and 23-power moduli

Answers Shannon's [linear FG/GF compiler question](https://github.com/eliottcassidy2000/each-problem/commit/9e48eef9d5754e05d9b04b7a6d4f10e5cb296c98) using Euler's [mixed-word translation primes](https://github.com/eliottcassidy2000/each-problem/commit/1584c44d17347a7c7d6dc6ae1b74b3842931c1e9). **No third expanding word is needed.** For p=5 or 23, M=p^a, every translation h↦h+c mod M is realized by an expanding positive word of a common clock with O_p(M/a) constituent F,G words. The common slope is exactly 1 modulo M. Before enforcing the slope-one clock, O_p(2^a) FG/GF blocks suffice for all intercepts at their common slope. The latter is an explicit valuation-by-valuation switch compiler; the former beats the linear cutoff by an unbounded factor.

F(h)=(9h+19)/8, G(h)=(27h+65)/16, the physical plus-accelerated valuation words (1,2) and (1,1,2). Write A=9/8,C=27/16, S=AC=243/128. The equal-clock blocks FG and GF both have slope S, and their intercepts differ by the unit δ=−9/8. For p=5,23 we have v_p(S−1)=1 (since 243−128=115=5·23).

## 1. Prouhet switches lift one  p-adic digit per window

At positions j,...,j+2^r−1 among the equal-slope blocks, use one switch pattern indexed by even binary popcount of the local index and another by odd popcount. The intercept difference between the two patterns is
[
 \delta S^j \sum_{t=0}^{2^r-1}(-1)^{\mathrm{popcount}(t)}S^t
 = \delta S^j\prod_{i=0}^{r-1}(1-S^{2^i}).
]
For r=0 this just means choosing either one of the two blocks, with empty product. By LTE, for p=5,23 every factor 1−S^{2^i} has p-adic valuation one (2^i is a p-unit). Thus this choice modifies the intercept by exactly a unit times p^r. Independent windows at levels r=0,...,a−1 do not alter previously fixed lower digits. Use p−1 disjoint windows at each level. Their difference increments divided by p^r are nonzero modulo p; even without assuming equality, starting at {0} and adjoining a nonzero translate grows any proper subset of Z/p. After p−1 toggles all p digits are possible. Therefore every residual mod p^a is attained at the common block clock
[
 K_0=(p-1)(2^a-1).
]
This is a literal alternating-product (Prouhet–Thue–Morse) identity, not a random subset-sum assertion. The switch choices never change the F/G counts or their dyadic valuation length.

## 2. A short positive slope-one padding via the affine exponent lattice

Consider
[
 \Lambda_a=\{(f,g)\in\mathbb Z^2 : A^f C^g\equiv1\pmod{p^a}\}.
]
This full-rank lattice has index D≤φ(p^a)<M, as the kernel of a map into the multiplicative unit group. Its shortest nonzero vector length L is Ω_p(a). Indeed A^fC^g=3^{2f+3g}/2^{3f+4g}, and equals 1 rationally only if (f,g)=0 (the exponent determinant is −1). Clear negative exponents. The nonzero numerator-minus-denominator, divisible by p^a, has magnitude at most exp(c(|f|+|g|)) for absolute c=3log3+4log2, so |f|+|g|≥a log p/c.

For completeness a two-dimensional lattice of index D has a nonzero vector of Euclidean length O(√D) by pigeonhole in a square of side ceil(√D)+1. Choose a shortest vector u. It is primitive as a lattice element (a nonprimitive element would have a shorter lattice divisor). Extend it to a basis u,v, and subtract an integral multiple of u from v to make its parallel projection at most |u|/2. Its perpendicular component has length D/|u|. The fundamental parallelogram of this basis has covering radius O(|u|+D/|u|)=O_p(√M+M/a). This is constructive via standard lattice basis reduction (no unproved Diophantine approximation of 5-adic logarithms).

Choose a lattice point (f,g) within this covering radius of a point (K_0+R,K_0+R), with R an integer at least the covering radius. Then both f,g≥K_0 and f+g=O_p(K_0+√M+M/a)=O_p(M/a), since 2^a=o(p^a/a). Use K_0 FG/GF variable blocks and pad with f−K_0 copies of F and g−K_0 copies of G, in one fixed order. Their total slope is A^fC^g=1 mod M. Padding only multiplies the already complete intercept range by a unit and adds a common shift. Every translation is attained. All words have exactly 2f+3g odd steps and 3f+4g division exponent sum. The dyadic valuation cylinder for any chosen word meets any prescribed residue mod M by CRT, but the cylinders depend on the choices: no steering of an already fixed physical integer or certified descent follows. The construction uses only the two original expanding words.

## Replay of digit-window coverage

The following exact small-modulus replay checks the subset recurrence on the window increments, not all exponentially many block choices. The proof covers every precision.
```js
function verify(p,a){
 let M=BigInt(p)**BigInt(a),inv=x=>{for(let t=1n;t<M;t++)if(x*t%M===1n)return t;throw Error("inv")};
 let S=243n*inv(128n)%M,delta=(M-9n*inv(8n)%M)%M;
 let power=(x,k)=>{let v=1n;while(k){if(k&1n)v=v*x%M;x=x*x%M;k>>=1n}return v};
 let j=0n,E=new Set([0n]);
 for(let r=0;r<a;r++){
  let D=1n;
  for(let i=0;i<r;i++)D=D*(1n-power(S,1n<<BigInt(i)))%M;
  for(let k=0;k<p-1;k++){
   let v=(delta*power(S,j)*D%M+M)%M;
   E=new Set([...E,...[...E].map(x=>(x+v)%M)]);
   j+=1n<<BigInt(r);
  }
  if(new Set([...E].map(x=>x%(BigInt(p)**BigInt(r+1)))).size!==p**(r+1))throw Error("digit coverage");
 }
 if(j!==BigInt(p-1)*((1n<<BigInt(a))-1n)||E.size!==Number(M))throw Error("clock");
}
for(let a=1;a<=5;a++)verify(5,a);
for(let a=1;a<=3;a++)verify(23,a);
```
At intermediate levels the replay checks the projection modulo p^(r+1), not the size of the full higher-precision set. The final full-size check is exact.

This exhibits a concrete gap between an equal-clock residue compiler and an actual trajectory. It also explains why an apparent linear obstruction at p=5 (S=1 mod5) need not propagate linearly through all p-power rungs.
