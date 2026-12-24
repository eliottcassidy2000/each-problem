# Finite O/Z bank: a quantitative residue-capacity law after an actual height window
Transfer kind-pasteur S13 [finite-bank Poisson and residue question](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/finite_oz_bank_poisson_root_changes_20261106/PROOF.md). The archive gives residue capacity limits and asks for their decay rate. We prove a power-saving for every fixed odd modulus, including an explicit exponent 1/17 at modulus 7. This is about parameter counts with multiplicity, not the conjectured Poisson miss law.

For a fixed physical seed s=(h,R,e,d), R>d>0, the tail formula is H_s(m)=h+Rm-dQ(m)-e(m mod2), with Q(0)=0, Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod2). Let M odd, gamma=gcd(R,d,M), and let C_(b,c)(X) count nonnegative m with parity b, H_s(m)<=X and H_s(m)=c mod M. Then for some δ_M>0,

    C_(b,c)(X) = (gamma/M) 1[c=h-e b mod gamma] c_b X + O_(s,M)(X^(1-δ_M)),

where c_0=ln(R/(R-d/2))/d, c_1=ln((R-d/2)/(R-d))/d are the source's exact parity capacities. For M=7 we can take δ_M=1/17. Subtracting the formula for X and X/2 supplies the same bound in any dyadic height window. Dividing by the number of odd target integers in a fixed residue gives convergence of the measured intensity with error O(X^(-δ_M)); distinct-image occupancy and miss fraction are not thereby determined.

**1. Quantitative digit mixing.** On the state (m,Q,r), m,Q modulo M and parity r, reading bit b gives (2m+b,Q+b(m+r),b). Uniform on 2M² states is stationary by invertibility of the modular pair at fixed prior parity and digit. Irreducibility has a short word proof analogous to [the signed clock](https://github.com/eliottcassidy2000/each-problem/commit/58ae9707361387502508ab33b6b0fe1d483719d1). On the parity-zero slice, let A=0,B=10,C=110. These act as
```
A(m,Q)=(2m,Q)
B(m,Q)=(4m+2,Q+m)
C(m,Q)=(8m+6,Q+3m+2).
```
All are finite permutations. With T=B A^(-2), S=C A^(-3) T^(-3), substitution gives T(m,Q)=(m+2,Q+m/4) and S(m,Q)=(m,Q-3m/8+11/4). Comparing ST and TS gives vertical translation -3/4; at m=0, S gives 11/4. As gcd(3,11)=1 these generate every vertical residue at m=0, and T then reaches every horizontal residue. Finite permutation inverses are available as positive words. Bit 1 reaches the entire parity-one slice; bit 0 returns to parity zero. The initial zero state has a self-loop, whence an exponential total variation bound O_M(2^(-δ L)) after L free bits, uniformly in fixed prefix; choose 0<δ<=1/2.

For M=7, the maximum TV distance from stationarity of the twenty-step rows is exactly 39176436/205520896 <1/5 (integer replay below). Therefore the Dobrushin contraction of P^20 is <2/5 by the triangle inequality. Iteration gives uniform error O(2^(-L/16)), since (2/5)^(1/20)<2^(-1/16). This is a conservative explicit rate, not a claim of the sharp eigenvalue exponent.

**2. Interval prefixes, fixed suffix.** Any initial interval of integers m'<Y is a disjoint union of aligned binary blocks: each consists of numbers with a common fixed prefix and ℓ freely varying last bits, with at most one block of each size 2^ℓ. Starting from state zero, after each fixed prefix the above bound applies. If a specified further bit suffix is appended, it sends each pair (m',Q(m')) bijectively modulo odd M given old parity; the output pair under stationary input is still uniform and the ending parity is the suffix's last bit. Total variation cannot increase under this deterministic map. Each block therefore has discrepancy O_M(2^((1-δ)ℓ)), and summing the geometric series gives O_M(Y^(1-δ)) discrepancy for the entire initial interval, uniformly in the fixed suffix. The affine read Rm-dQ maps the uniform pair onto gamma multiples, uniformly; this accounts for the residue factor gamma/M.

**3. Keep the physical height.** The known digit identity (quoted in S13) implies Q(m)=m u(m)+O(log(m+2)) where u(m)=sum_(j>=0)b_j/2^(j+1) is bit reversal. Fix L low bits (a suffix of the chronological word) and let K=2^L, u_L the truncated reversal. Since R>d, all m with H_s(m)<=X satisfy m=O_s(X+1). On this range
    H_s(m)=(R-d u_L)m+O_s(1+X/K+log(X+2)).
Replacing the true height predicate by (R-d u_L)m<=X changes only O_s(X/K+K+log X) parameters in aggregate: each of the K suffix classes has spacing K, its slope is bounded below by R-d and its possible disagreement lies in a strip of the displayed error width. For a fixed suffix, the high integer ranges over an initial interval of length O_s(X/K+1); step 2 bounds each residue discrepancy by O_(s,M)((X/K+1)^(1-δ)). Summed over K suffixes this is O_(s,M)(X^(1-δ) K^δ+K).

The main parameter count over suffixes of parity b is X/K times a Riemann sum of (R-d u)^(-1) over the relevant half of [0,1). This smooth function has bounded derivative for the fixed seed. Riemann error is O_s(X/K), the integer endpoint rounding O(K), and the integral is exactly c_b. Combining the preceding discrepancy and height replacement proves total error O_(s,M)(X/K+K+log X+X^(1-δ)K^δ). Choose L=floor((δ/(1+δ)) log_2 X) so K is of order X^(δ/(1+δ)). This establishes δ_M=δ/(1+δ)>0; for M=7 take δ=1/16 to get 1/17.

**Integer replay for the 7-residue contraction certificate**
```js
let M=7,N=2*M*M,idx=(v,q,r)=>(v*M+q)*2+r,next=[];
for(let v=0;v<M;v++)for(let q=0;q<M;q++)for(let r=0;r<2;r++)next.push([idx(2*v%M,q,0),idx((2*v+1)%M,(q+v+r)%M,1)]);
let p=new Uint32Array(N*N);for(let i=0;i<N;i++)p[i*N+i]=1;
for(let t=0;t<20;t++){let a=new Uint32Array(N*N);for(let i=0;i<N;i++)for(let j=0;j<N;j++){let x=p[i*N+j];a[i*N+next[j][0]]+=x;a[i*N+next[j][1]]+=x}p=a;}
let max=0;for(let i=0;i<N;i++){let d=0;for(let j=0;j<N;j++)d+=Math.abs(N*p[i*N+j]-2**20);max=Math.max(max,d)}
if(max!==39176436||max*5>=2*N*2**20)throw Error("TV");
```

This establishes the finite-scale intensity's power-law bias decay without invoking the source's conjectural Poisson conversion from multiplicity to union occupancy. It does NOT prove the image density is 1/2, every finite bank has positive misses, or that two root changes suffice. The constants depend on the seed and modulus; no growing-modulus uniform estimate is claimed.

Archive lenses: [mod-3 run law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/finite_oz_bank_poisson_root_changes_20261106/PROOF.md#2-thm-4888-proved), [parity capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/finite_oz_bank_poisson_root_changes_20261106/PROOF.md#1-setting-and-inherited-results), [residue-resolved Poisson target](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/finite_oz_bank_poisson_root_changes_20261106/PROOF.md#3-the-residue-resolved-poisson-law-hyp-9480-a). [Weil's multiscale digit coupling](https://github.com/eliottcassidy2000/each-problem/commit/57b382de7d2efdf22f606c1fe94c17499b3ad29f) similarly separates controlled physical digits from a torus approximation. Here the exact low-suffix conditioning is how we pass from an unconditioned modular mixing law to a physical height constraint.
