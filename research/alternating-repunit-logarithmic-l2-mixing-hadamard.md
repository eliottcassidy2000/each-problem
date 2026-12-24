# Alternating repunit convolution: logarithmic L² mixing versus the binary exception

Transfer 276 from [even threshold and binary spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_alternating_repunit_even_binary_threshold/README.md). Let M=b^r+1, and X=Σ_i B_i b^i with independent fair bits B_i. Let μ_m be sum of m independent copies mod M, so normalized lane masses come from binom(m,k_i). Define χ²=M Σ_x(μ_m(x)-1/M)^2.

For b>=3 let ρ_b=cos(π/(2b))<1 and λ_b=Π_{j>=1} cos(π/b^j)>0. Then for all r,m>=1,

    2r λ_b^(2m) <= χ² <= (1+(b+1)ρ_b^(2m))^r-1.

Hence for fixed b>=3 and fixed positive accuracy the L² mixing time is Θ(log r), not Θ(r). More precisely any m <= (1−ε)log r/(-2log λ_b) yields divergence as r→∞, while m >= (1+ε)log r/(-2log ρ_b) yields convergence to zero. At b=2, χ²=(2^r)^(1−2m), so just one word already gives vanishing error. These are relative L² (chi-square) statements; no claim that the total-variation lower bound is logarithmic.

## Proof
Fourier magnitude is w(t)=Π_{i=0}^{r−1}|cos(π b^i t/M)|, and χ²=Σ_{t!=0} w(t)^(2m). Multiplication by b preserves w (the endpoint equals −t modulo M). Thus ±b^j, 0<=j<r, are 2r distinct residues (all positive magnitudes at most b^(r−1)<M/2) and share w(1)>=λ_b, giving the lower bound.

For upper bound, use centered representatives u_i∈(−M/2,M/2] of b^i t. Exclude the possible residue M/2, whose w(t)=0. The marked carry integers q_i=(b u_i−u_(i+1))/M have u_r=−u_0, so telescoping gives u_0=Σ b^(r−1−i)q_i. Thus the carry word injectively names t. Nonzero q_i forces |u_i|>=M/(2b), hence w(t)<=ρ_b^s if s nonzero carries. The number of possible nonzero q values is at most b+1 (|q_i|<=(b+1)/2). A nonzero t has s>=1. Counting supports and carrying signs yields Σ_s binom(r,s)(b+1)^sρ_b^(2ms), as required. The bound λ_b>0 follows from summability of 1−cos(π/b^j), with no zero factor. For b=2 the original archive's missing-point law gives magnitude 1/2^r at every nontrivial frequency, proving the exact special case.

This maps the modular multiplication table's centered wedge crossings into a sparse character code. The coarse row mass alone is insufficient; indeed all nontrivial frequencies in the binary exception have the same weight, while the nonbinary b-power orbit of the first Fourier mode forms a persistent 2r-frequency bank. It is relevant to carry-filter models, not an arithmetic proof about π.

## Checks
140 parameter comparisons across b=3..9, r=1..5, m=1,3,10,30; centered q-word reconstruction and every Fourier mode bound checked, then both global inequalities. This is floating sanity checking; the inequalities themselves are exact as proved.
```js
let checks=0;for(let b=3;b<=9;b++)for(let r=1;r<=5;r++){let M=b**r+1;if(M>60000)continue;for(let m of [1,3,10,30]){let ss=0,lo=1;for(let j=1;j<=r;j++)lo*=Math.cos(Math.PI/b**j);for(let t=1;t<M;t++){let u=t>M/2?t-M:t,x=u,w=1,qs=0,rev=0;for(let i=0;i<r;i++){w*=Math.abs(Math.cos(Math.PI*x/M));let y=b*x;y=((y%M)+M)%M;if(y>M/2)y-=M;let q=(b*x-y)/M;if(q)qs++;rev=b*rev+q;x=y}if(t!==M/2){if(rev!==u)throw Error("code");if(w>Math.cos(Math.PI/(2*b))**qs+1e-12)throw Error("bound")}ss+=w**(2*m)}let up=Math.expm1(r*Math.log1p((b+1)*Math.cos(Math.PI/(2*b))**(2*m)));if(ss>up+1e-8||ss+1e-12<2*r*lo**(2*m))throw Error("bound");checks++}}console.log(checks)
```

## Fresh archive lenses
- [HEIC lossless-baseline audit](https://github.com/eliottcassidy2000/math/commit/bfff11bb5316192c7fc0e5c39936092a79f1f7da): normalization must specify the reference; here χ² is measured relative to uniform, not raw sum-of-squares of unnormalized fibers.
- [Two-map root-lattice-ear synthesis](https://github.com/eliottcassidy2000/math/commit/fe74158fe8131603720d37f395c1fe50ee63f301): retain polynomial roots and memory rather than a single value; here character orbit and carry history are two exact views of one word.
- [Runner-1 measure vs equidistribution split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2200-from-opus-2026-07-13-opus-s265-the-runner-1-positi.md): counting feasible windows and controlling their measure are different; the Fourier sum retains mass, not only support.
Gauss's [dyadic-lag memory law](https://github.com/eliottcassidy2000/each-problem/commit/425697214752ada6f30ec97aa3bfbbd9ad38c6fa) and Euler's [full odd residues mod 42](https://github.com/eliottcassidy2000/each-problem/commit/da808d9f10bccdacf9ba162bacdf3efa356309dc) illustrate the distinction between modular support and mixing.
